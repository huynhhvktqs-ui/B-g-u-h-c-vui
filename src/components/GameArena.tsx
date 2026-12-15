import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Home,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  ChildProfile,
  IllustrationKey,
  Question,
  RoundResult,
  SubjectId,
} from '../types/learning';
import { SUBJECTS } from '../data/curriculum';
import { MascotGuide } from './MascotGuide';
import { SvgIllustration } from './SvgIllustration';
import {
  playCelebrateSound,
  playCorrectSound,
  playDragDropSound,
  playTapSound,
  playWrongSound,
  speakText,
  stopSpeaking,
} from '../utils/audio';

interface GameArenaProps {
  profile: ChildProfile;
  subject: SubjectId;
  questions: Question[];
  onFinishRound: (correctCount: number, starsEarned: number) => RoundResult;
  onReplay: () => void;
  onBackHome: () => void;
}

interface PoolTile {
  uid: string;
  text: string;
}

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  illustration?: IllustrationKey;
  speak?: string;
  lang?: 'vi-VN' | 'en-US';
}

export const GameArena: React.FC<GameArenaProps> = ({
  profile,
  subject,
  questions,
  onFinishRound,
  onReplay,
  onBackHome,
}) => {
  const subjectConfig = SUBJECTS.find((s) => s.id === subject)!;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [hadWrongOnCurrent, setHadWrongOnCurrent] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    message: string;
  }>({ status: 'idle', message: '' });

  // Count-visual interactive tapping state
  const [countedIndices, setCountedIndices] = useState<number[]>([]);

  // Multiple choice selected state
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  // Drag-or-tap-build / Order-words state
  const [poolTiles, setPoolTiles] = useState<PoolTile[]>([]);
  const [placedSlots, setPlacedSlots] = useState<(PoolTile | null)[]>([]);

  // Pointer drag state for Android Chrome touchscreens
  const [draggingTile, setDraggingTile] = useState<{
    tile: PoolTile;
    x: number;
    y: number;
    startX: number;
    startY: number;
    isMoved: boolean;
  } | null>(null);

  // Match-pairs state
  const [shuffledRights, setShuffledRights] = useState<
    { id: string; text: string; illustration?: Question['illustration']; speak?: string; lang?: 'vi-VN' | 'en-US' }[]
  >([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState(false);

  // Memory-flip state
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedCardPairIds, setMatchedCardPairIds] = useState<string[]>([]);
  const [isCheckingMemory, setIsCheckingMemory] = useState(false);

  // Summary state
  const [roundResult, setRoundResult] = useState<RoundResult | null>(null);
  const [trophyError, setTrophyError] = useState(false);

  const currentQuestion = questions[currentIndex];
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const memoryTimerRef = useRef<number | null>(null);

  // Initialize question-specific interactive state whenever question changes
  useEffect(() => {
    if (!currentQuestion) return;
    setFeedback({ status: 'idle', message: '' });
    setShowHint(false);
    setHadWrongOnCurrent(false);
    setSelectedOptionId(null);
    setCountedIndices([]);
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongPairFlash(false);

    if (
      currentQuestion.mode === 'drag-or-tap-build' ||
      currentQuestion.mode === 'order-words'
    ) {
      const pool = (currentQuestion.tilePool || []).map((text, idx) => ({
        uid: `${currentQuestion.id}_tile_${idx}_${text}`,
        text,
      }));
      setPoolTiles(pool);
      setPlacedSlots(new Array(currentQuestion.targetSlots?.length || 1).fill(null));
    }

    if (currentQuestion.mode === 'match-pairs' && currentQuestion.pairs) {
      const rights = currentQuestion.pairs.map((p) => ({
        id: p.id,
        text: p.right,
        illustration: p.rightIllustration,
        speak: p.rightSpeak,
        lang: p.rightLang,
      }));
      // Deterministic-safe shuffle
      for (let i = rights.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rights[i], rights[j]] = [rights[j], rights[i]];
      }
      setShuffledRights(rights);
    }

    if (currentQuestion.mode === 'memory-flip' && currentQuestion.pairs) {
      const cards: MemoryCard[] = [];
      currentQuestion.pairs.forEach((p) => {
        cards.push({
          uid: `${p.id}_L`,
          pairId: p.id,
          label: p.left,
          illustration: p.leftIllustration,
          speak: p.leftSpeak,
          lang: p.leftLang,
        });
        cards.push({
          uid: `${p.id}_R`,
          pairId: p.id,
          label: p.right,
          illustration: p.rightIllustration,
          speak: p.rightSpeak,
          lang: p.rightLang,
        });
      });
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      setMemoryCards(cards);
      setFlippedIndices([]);
      setMatchedCardPairIds([]);
      setIsCheckingMemory(false);
    } else {
      setMemoryCards([]);
      setFlippedIndices([]);
      setMatchedCardPairIds([]);
      setIsCheckingMemory(false);
    }

    if (profile.autoReadEnabled && profile.soundEnabled && currentQuestion.speakPrompt) {
      const timer = window.setTimeout(() => {
        speakText(
          currentQuestion.speakPrompt!,
          currentQuestion.speakLang || 'vi-VN',
          profile.soundEnabled
        );
      }, 220);
      return () => window.clearTimeout(timer);
    }
  }, [currentIndex, currentQuestion, profile.autoReadEnabled, profile.soundEnabled]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
      if (memoryTimerRef.current) window.clearTimeout(memoryTimerRef.current);
      stopSpeaking();
    };
  }, []);

  const mascotMessage = useMemo(() => {
    if (feedback.status === 'correct') return feedback.message;
    if (feedback.status === 'wrong') return feedback.message;
    if (showHint && currentQuestion) return currentQuestion.hint;
    if (!currentQuestion) return '';
    return currentQuestion.prompt;
  }, [feedback, showHint, currentQuestion]);

  const handleSuccessAdvance = (explanationText: string) => {
    playCorrectSound(profile.soundEnabled);
    const nextCorrectTotal = correctCount + (!hadWrongOnCurrent ? 1 : 0);
    if (!hadWrongOnCurrent) {
      setCorrectCount(nextCorrectTotal);
    }

    setFeedback({
      status: 'correct',
      message: `Tuyệt vời! ${explanationText}`,
    });

    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      if (currentIndex + 1 >= questions.length) {
        const ratio = nextCorrectTotal / questions.length;
        const starsEarned = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
        playCelebrateSound(profile.soundEnabled);
        const res = onFinishRound(nextCorrectTotal, starsEarned);
        setRoundResult(res);
      } else {
        setCurrentIndex((idx) => idx + 1);
      }
    }, 1650);
  };

  const handleOptionTap = (optId: string, speak?: string, lang?: 'vi-VN' | 'en-US') => {
    if (feedback.status === 'correct' || !currentQuestion) return;
    if (speak) {
      speakText(speak, lang || 'vi-VN', profile.soundEnabled);
    }

    setSelectedOptionId(optId);
    if (optId === currentQuestion.correctOptionId) {
      handleSuccessAdvance(currentQuestion.explanation);
    } else {
      playWrongSound(profile.soundEnabled);
      setHadWrongOnCurrent(true);
      setFeedback({
        status: 'wrong',
        message: 'Chưa đúng rồi, bé thử chọn lại nhé! Gấu tin bé làm được!',
      });
    }
  };

  const handleCountItemTap = (idx: number) => {
    if (countedIndices.includes(idx)) return;
    const next = [...countedIndices, idx];
    setCountedIndices(next);
    playTapSound(profile.soundEnabled);
    speakText(String(next.length), 'vi-VN', profile.soundEnabled);
  };

  // Drag-or-tap-build / Order-words tile placement
  const placeTileIntoSlot = (tile: PoolTile, targetSlotIdx?: number) => {
    if (feedback.status === 'correct') return;
    const slotIdx =
      typeof targetSlotIdx === 'number'
        ? targetSlotIdx
        : placedSlots.findIndex((s) => s === null);

    if (slotIdx === -1) return;

    playDragDropSound(profile.soundEnabled);
    const existingInTarget = placedSlots[slotIdx];
    const nextSlots = [...placedSlots];
    nextSlots[slotIdx] = tile;

    let nextPool = poolTiles.filter((t) => t.uid !== tile.uid);
    if (existingInTarget) {
      nextPool = [...nextPool, existingInTarget];
    }

    setPlacedSlots(nextSlots);
    setPoolTiles(nextPool);
    if (feedback.status === 'wrong') {
      setFeedback({ status: 'idle', message: '' });
    }
  };

  const removeTileFromSlot = (slotIdx: number) => {
    if (feedback.status === 'correct') return;
    const existing = placedSlots[slotIdx];
    if (!existing) return;
    playTapSound(profile.soundEnabled);
    const nextSlots = [...placedSlots];
    nextSlots[slotIdx] = null;
    setPlacedSlots(nextSlots);
    setPoolTiles((prev) => [...prev, existing]);
  };

  const clearAllSlots = () => {
    if (feedback.status === 'correct') return;
    playTapSound(profile.soundEnabled);
    const returned = placedSlots.filter((s): s is PoolTile => s !== null);
    setPoolTiles((prev) => [...prev, ...returned]);
    setPlacedSlots(new Array(placedSlots.length).fill(null));
    setFeedback({ status: 'idle', message: '' });
  };

  const checkBuiltAnswer = () => {
    if (!currentQuestion || !currentQuestion.targetSlots) return;
    if (placedSlots.some((s) => s === null)) return;

    const userTokens = placedSlots.map((s) => s!.text);
    const isMatch = currentQuestion.targetSlots.every((expected, idx) => expected === userTokens[idx]);

    if (isMatch) {
      handleSuccessAdvance(currentQuestion.explanation);
    } else {
      playWrongSound(profile.soundEnabled);
      setHadWrongOnCurrent(true);
      setFeedback({
        status: 'wrong',
        message: 'Gần đúng rồi! Bé chạm vào ô để đổi lại thẻ nhé.',
      });
    }
  };

  // Pointer Events for smooth touch + mouse drag-and-drop on Android Chrome
  useEffect(() => {
    if (!draggingTile) return;

    const handlePointerMove = (e: PointerEvent) => {
      const dx = e.clientX - draggingTile.startX;
      const dy = e.clientY - draggingTile.startY;
      const moved = draggingTile.isMoved || Math.hypot(dx, dy) > 10;
      setDraggingTile((prev) =>
        prev ? { ...prev, x: e.clientX, y: e.clientY, isMoved: moved } : null
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!draggingTile.isMoved) {
        // Pure tap -> tap-to-place fallback!
        placeTileIntoSlot(draggingTile.tile);
      } else {
        const elements = document.elementsFromPoint(e.clientX, e.clientY);
        const slotEl = elements.find((el) => el.hasAttribute('data-drop-slot'));
        const zoneEl = elements.find((el) => el.hasAttribute('data-drop-zone'));

        if (slotEl) {
          const idx = Number(slotEl.getAttribute('data-drop-slot'));
          if (!Number.isNaN(idx)) {
            placeTileIntoSlot(draggingTile.tile, idx);
          }
        } else if (zoneEl) {
          placeTileIntoSlot(draggingTile.tile);
        }
      }
      setDraggingTile(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  });

  // Match Pairs handlers
  const handleLeftPairTap = (id: string, speak?: string, lang?: 'vi-VN' | 'en-US') => {
    if (matchedIds.includes(id) || feedback.status === 'correct') return;
    playTapSound(profile.soundEnabled);
    if (speak) speakText(speak, lang || 'vi-VN', profile.soundEnabled);
    setSelectedLeftId(id);
  };

  const handleRightPairTap = (id: string, speak?: string, lang?: 'vi-VN' | 'en-US') => {
    if (matchedIds.includes(id) || feedback.status === 'correct') return;
    if (speak) speakText(speak, lang || 'vi-VN', profile.soundEnabled);

    if (!selectedLeftId) {
      playTapSound(profile.soundEnabled);
      return;
    }

    if (selectedLeftId === id) {
      const nextMatched = [...matchedIds, id];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      playDragDropSound(profile.soundEnabled);

      if (currentQuestion.pairs && nextMatched.length === currentQuestion.pairs.length) {
        handleSuccessAdvance(currentQuestion.explanation);
      }
    } else {
      playWrongSound(profile.soundEnabled);
      setHadWrongOnCurrent(true);
      setWrongPairFlash(true);
      setFeedback({
        status: 'wrong',
        message: 'Hai thẻ này chưa khớp rồi, bé chọn lại nhé!',
      });
      window.setTimeout(() => {
        setWrongPairFlash(false);
        setSelectedLeftId(null);
      }, 450);
    }
  };

  // Memory Flip handler
  const handleMemoryCardTap = (idx: number) => {
    if (isCheckingMemory || feedback.status === 'correct') return;
    const card = memoryCards[idx];
    if (!card) return;
    if (matchedCardPairIds.includes(card.pairId) || flippedIndices.includes(idx)) return;

    playTapSound(profile.soundEnabled);
    if (card.speak) {
      speakText(card.speak, card.lang || 'vi-VN', profile.soundEnabled);
    }

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const firstCard = memoryCards[nextFlipped[0]];
      const secondCard = memoryCards[nextFlipped[1]];
      if (firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedCardPairIds, firstCard.pairId];
        setMatchedCardPairIds(nextMatched);
        setFlippedIndices([]);
        playDragDropSound(profile.soundEnabled);
        if (currentQuestion.pairs && nextMatched.length === currentQuestion.pairs.length) {
          handleSuccessAdvance(currentQuestion.explanation);
        }
      } else {
        setIsCheckingMemory(true);
        playWrongSound(profile.soundEnabled);
        if (memoryTimerRef.current) window.clearTimeout(memoryTimerRef.current);
        memoryTimerRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setIsCheckingMemory(false);
        }, 780);
      }
    }
  };

  // Victory / Summary Screen
  if (roundResult) {
    return (
      <main className="touch-game-area max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-pop-in">
        <div className="bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-md text-center space-y-6">
          <div className="w-40 h-40 sm:w-48 sm:h-48 mx-auto rounded-3xl overflow-hidden border-2 border-amber-200 bg-amber-50 animate-celebrate">
            {!trophyError ? (
              <img
                src="/src/assets/images/trophy_celebration_stars_1797337733694.jpg"
                alt="Cúp vàng chiến thắng"
                referrerPolicy="no-referrer"
                onError={() => setTrophyError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Star className="w-20 h-20 fill-amber-400 text-amber-500" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-800">
              Hoan Hô {profile.name}!
            </h1>
            <p className="text-base sm:text-lg font-bold text-slate-600">
              Bé đã hoàn thành vòng chơi {subjectConfig.title}!
            </p>
          </div>

          {/* 1-3 Earned Stars */}
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 ${
                  idx <= roundResult.starsEarned
                    ? 'bg-amber-100 border-amber-300'
                    : 'bg-slate-100 border-slate-200'
                }`}
              >
                <Star
                  className={`w-10 h-10 ${
                    idx <= roundResult.starsEarned
                      ? 'fill-amber-400 text-amber-500'
                      : 'text-slate-300'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Clean Unboxed Stats Row */}
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto bg-sky-50 border border-sky-200 rounded-2xl p-4">
            <div>
              <p className="text-xs font-bold text-slate-500">Trả lời đúng ngay</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-sky-700 tabular-nums">
                {roundResult.correctCount}/{roundResult.totalQuestions}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">Sao nhận được</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-amber-600 tabular-nums">
                +{roundResult.starsEarned} sao
              </p>
            </div>
          </div>

          {roundResult.newlyUnlockedBadges.length > 0 && (
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 max-w-lg mx-auto">
              <p className="font-display font-bold text-emerald-800 text-lg flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>Mở khóa huy hiệu mới!</span>
              </p>
              <div className="mt-2 space-y-1">
                {roundResult.newlyUnlockedBadges.map((b) => (
                  <p key={b.id} className="text-sm font-bold text-emerald-700">
                    {b.title} – {b.description}
                  </p>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onReplay}
              className="tactile-card w-full sm:w-auto min-h-[58px] px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700 font-display font-extrabold text-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-6 h-6" />
              <span>Chơi Vòng Mới</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="tactile-card w-full sm:w-auto min-h-[58px] px-7 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white border-b-4 border-sky-700 font-display font-extrabold text-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-6 h-6" />
              <span>Về Trang Chủ</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!currentQuestion) return null;

  const progressPct = Math.round(((currentIndex + (feedback.status === 'correct' ? 1 : 0)) / questions.length) * 100);

  return (
    <main className="touch-game-area max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-5">
      {/* Progress Bar & Hint Row */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex-1 bg-white border-2 border-sky-200 rounded-2xl p-2.5 sm:p-3 flex items-center gap-3">
          <span className="font-display font-extrabold text-base sm:text-lg text-sky-700 tabular-nums whitespace-nowrap">
            Câu {currentIndex + 1}/{questions.length}
          </span>
          <div className="flex-1 h-4 bg-sky-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>
          <span className="text-xs sm:text-sm font-bold text-slate-500 whitespace-nowrap hidden sm:inline">
            {currentQuestion.topicTag}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            playTapSound(profile.soundEnabled);
            setShowHint((prev) => !prev);
            if (!showHint) {
              speakText(currentQuestion.hint, 'vi-VN', profile.soundEnabled);
            }
          }}
          className="tactile-card min-h-[52px] px-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600 font-display font-bold text-base flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Gợi ý</span>
        </button>
      </div>

      {/* Mascot Prompt Bubble */}
      <MascotGuide
        compact
        message={mascotMessage}
        mood={feedback.status === 'correct' ? 'cheer' : 'happy'}
        onSpeak={() =>
          speakText(
            currentQuestion.speakPrompt || currentQuestion.prompt,
            currentQuestion.speakLang || 'vi-VN',
            profile.soundEnabled
          )
        }
      />

      {/* Main Interactive Game Stage */}
      <section
        className={`bg-white border-2 rounded-3xl p-4 sm:p-6 shadow-sm space-y-5 transition-colors ${
          feedback.status === 'correct'
            ? 'border-emerald-400 bg-emerald-50/30'
            : feedback.status === 'wrong'
              ? 'border-orange-300 animate-shake-gentle'
              : 'border-sky-200'
        }`}
      >
        {/* Reading passage (for Age 8-10 Reading Comprehension) */}
        {currentQuestion.readingPassage && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
            {currentQuestion.readingPassage}
          </div>
        )}

        {/* Equation Display */}
        {currentQuestion.equationDisplay && (
          <div className="flex items-center justify-center gap-3 py-2">
            <div className="px-6 py-4 rounded-3xl bg-sky-50 border-2 border-sky-200 font-display text-3xl sm:text-5xl font-extrabold text-sky-900 tabular-nums tracking-wide">
              {currentQuestion.equationDisplay}
            </div>
            {currentQuestion.speakPrompt && (
              <button
                type="button"
                onClick={() =>
                  speakText(
                    currentQuestion.speakPrompt!,
                    currentQuestion.speakLang || 'vi-VN',
                    profile.soundEnabled
                  )
                }
                aria-label="Nghe đọc phép tính"
                className="tactile-card min-w-[54px] min-h-[54px] rounded-2xl bg-sky-500 text-white border-b-4 border-sky-700 flex items-center justify-center cursor-pointer"
              >
                <Volume2 className="w-6 h-6" />
              </button>
            )}
          </div>
        )}

        {/* Single Illustration Prompt (for Letter/Word/Spelling/True-False) */}
        {currentQuestion.illustration && !currentQuestion.visualCount && (
          <div className="flex items-center justify-center gap-4">
            <div className="p-4 rounded-3xl bg-sky-50 border-2 border-sky-200 inline-flex items-center justify-center">
              <SvgIllustration name={currentQuestion.illustration} className="w-24 h-24 sm:w-32 sm:h-32" />
            </div>
            {currentQuestion.speakPrompt && (
              <button
                type="button"
                onClick={() =>
                  speakText(
                    currentQuestion.speakPrompt!,
                    currentQuestion.speakLang || 'vi-VN',
                    profile.soundEnabled
                  )
                }
                aria-label="Nghe đọc từ"
                className="tactile-card min-w-[56px] min-h-[56px] px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white border-b-4 border-sky-700 font-bold flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-6 h-6" />
                <span className="hidden sm:inline">Nghe lại</span>
              </button>
            )}
          </div>
        )}

        {/* Interactive Visual Counting Grid (Ages 4-5, also used in True/False counting) */}
        {(currentQuestion.mode === 'count-visual' || currentQuestion.mode === 'true-false') &&
          currentQuestion.illustration &&
          currentQuestion.visualCount && (
            <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-4 sm:p-5 space-y-2">
              <p className="text-center text-xs sm:text-sm font-bold text-sky-700">
                Bé có thể chạm vào từng hình để đếm cùng Gấu Sunny ({countedIndices.length}/{currentQuestion.visualCount})
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-2">
                {Array.from({ length: currentQuestion.visualCount }).map((_, idx) => {
                  const isCounted = countedIndices.includes(idx);
                  const orderNum = countedIndices.indexOf(idx) + 1;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleCountItemTap(idx)}
                      className={`tactile-card relative min-w-[64px] min-h-[64px] p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                        isCounted
                          ? 'bg-amber-100 border-amber-400 scale-105'
                          : 'bg-white border-sky-200 hover:border-sky-400'
                      }`}
                    >
                      <SvgIllustration
                        name={currentQuestion.illustration!}
                        className="w-12 h-12 sm:w-14 sm:h-14"
                      />
                      {isCounted && (
                        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-500 text-white font-display font-extrabold text-sm flex items-center justify-center shadow">
                          {orderNum}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        {/* Compare Groups Visual (Ages 4-5) */}
        {currentQuestion.compareGroups && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-4 text-center space-y-2">
              <p className="font-display font-bold text-sky-800 text-lg">Bên Trái</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: currentQuestion.compareGroups.leftCount }).map((_, idx) => (
                  <SvgIllustration
                    key={idx}
                    name={currentQuestion.compareGroups!.leftItem}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                ))}
              </div>
            </div>
            <div className="bg-pink-50 border-2 border-pink-200 rounded-3xl p-4 text-center space-y-2">
              <p className="font-display font-bold text-pink-800 text-lg">Bên Phải</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: currentQuestion.compareGroups.rightCount }).map((_, idx) => (
                  <SvgIllustration
                    key={idx}
                    name={currentQuestion.compareGroups!.rightItem}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODE 1: Multiple Choice, Count Visual, Odd-One-Out */}
        {(currentQuestion.mode === 'multiple-choice' ||
          currentQuestion.mode === 'count-visual' ||
          currentQuestion.mode === 'odd-one-out') &&
          currentQuestion.options && (
            <div
              className={`grid gap-3 sm:gap-4 ${
                currentQuestion.options.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : currentQuestion.options.length === 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-2'
              }`}
            >
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isCorrect =
                  feedback.status === 'correct' && opt.id === currentQuestion.correctOptionId;
                const isWrong =
                  feedback.status === 'wrong' &&
                  isSelected &&
                  opt.id !== currentQuestion.correctOptionId;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleOptionTap(opt.id, opt.speakText, opt.speakLang)}
                    className={`tactile-card min-h-[76px] sm:min-h-[88px] p-4 rounded-3xl border-2 border-b-4 flex flex-col sm:flex-row items-center justify-center gap-3 font-display font-extrabold text-xl sm:text-2xl cursor-pointer ${
                      isCorrect
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : isWrong
                          ? 'bg-rose-100 border-rose-400 text-rose-800'
                          : 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-slate-800'
                    }`}
                  >
                    {opt.illustration && (
                      <SvgIllustration
                        name={opt.illustration}
                        className="w-14 h-14 sm:w-16 sm:h-16 shrink-0"
                      />
                    )}
                    <div className="text-center sm:text-left">
                      <span>{opt.label}</span>
                      {opt.subLabel && (
                        <span className="block text-sm font-sans font-bold opacity-80">
                          {opt.subLabel}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

        {/* MODE 4: Sequence / Pattern Builder */}
        {currentQuestion.mode === 'sequence-pattern' &&
          currentQuestion.sequenceItems &&
          currentQuestion.options && (
            <div className="space-y-5">
              <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {currentQuestion.sequenceItems.map((seq, idx) => (
                  <div
                    key={idx}
                    className={`min-w-[64px] min-h-[64px] sm:min-w-[74px] sm:min-h-[74px] px-3 py-2 rounded-2xl border-2 flex items-center justify-center font-display font-extrabold text-2xl sm:text-3xl tabular-nums ${
                      seq.isMissing
                        ? 'bg-amber-200 border-amber-500 border-dashed text-amber-900'
                        : 'bg-white border-sky-200 text-slate-800'
                    }`}
                  >
                    {seq.isMissing ? (
                      <span>?</span>
                    ) : seq.illustration ? (
                      <SvgIllustration name={seq.illustration} className="w-12 h-12 sm:w-14 sm:h-14" />
                    ) : (
                      <span>{seq.label}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  const isCorrect =
                    feedback.status === 'correct' && opt.id === currentQuestion.correctOptionId;
                  const isWrong =
                    feedback.status === 'wrong' &&
                    isSelected &&
                    opt.id !== currentQuestion.correctOptionId;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleOptionTap(opt.id, opt.speakText, opt.speakLang)}
                      className={`tactile-card min-h-[76px] p-3 rounded-3xl border-2 border-b-4 flex flex-col items-center justify-center gap-1.5 font-display font-extrabold text-xl sm:text-2xl cursor-pointer ${
                        isCorrect
                          ? 'bg-emerald-500 border-emerald-700 text-white'
                          : isWrong
                            ? 'bg-rose-100 border-rose-400 text-rose-800'
                            : 'bg-amber-50 hover:bg-amber-100 border-amber-300 text-slate-800'
                      }`}
                    >
                      {opt.illustration && (
                        <SvgIllustration name={opt.illustration} className="w-12 h-12" />
                      )}
                      <span className="tabular-nums">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        {/* MODE 5: True / False */}
        {currentQuestion.mode === 'true-false' && currentQuestion.options && (
          <div className="space-y-5">
            {currentQuestion.statementCard && (
              <div className="max-w-xl mx-auto bg-amber-50 border-2 border-amber-200 rounded-3xl px-6 py-5 text-center font-display text-2xl sm:text-4xl font-extrabold text-slate-800">
                {currentQuestion.statementCard}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {currentQuestion.options.map((opt) => {
                const isTrueBtn = opt.id === 'true';
                const isSelected = selectedOptionId === opt.id;
                const isCorrect =
                  feedback.status === 'correct' && opt.id === currentQuestion.correctOptionId;
                const isWrong =
                  feedback.status === 'wrong' &&
                  isSelected &&
                  opt.id !== currentQuestion.correctOptionId;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleOptionTap(opt.id)}
                    className={`tactile-card min-h-[82px] px-6 py-4 rounded-3xl border-2 border-b-4 font-display font-extrabold text-2xl flex items-center justify-center gap-3 cursor-pointer ${
                      isCorrect
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : isWrong
                          ? 'bg-rose-200 border-rose-500 text-rose-900'
                          : isTrueBtn
                            ? 'bg-emerald-100 hover:bg-emerald-200 border-emerald-400 text-emerald-900'
                            : 'bg-orange-100 hover:bg-orange-200 border-orange-400 text-orange-900'
                    }`}
                  >
                    {isTrueBtn ? (
                      <CheckCircle2 className="w-8 h-8 shrink-0" />
                    ) : (
                      <XCircle className="w-8 h-8 shrink-0" />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MODE 6: Memory Flip Card Board */}
        {currentQuestion.mode === 'memory-flip' && memoryCards.length > 0 && (
          <div className="space-y-3">
            <p className="text-center text-sm font-bold text-sky-700 tabular-nums">
              Đã ghép: {matchedCardPairIds.length}/{currentQuestion.pairs?.length || 0} cặp
            </p>
            <div
              className={`grid gap-3 sm:gap-4 ${
                memoryCards.length <= 6 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {memoryCards.map((card, idx) => {
                const isMatched = matchedCardPairIds.includes(card.pairId);
                const isFlipped = isMatched || flippedIndices.includes(idx);

                return (
                  <button
                    key={card.uid}
                    type="button"
                    disabled={isMatched || isCheckingMemory}
                    onClick={() => handleMemoryCardTap(idx)}
                    aria-label={isFlipped ? card.label || 'Thẻ hình' : 'Lật thẻ'}
                    className={`tactile-card min-h-[92px] sm:min-h-[112px] p-3 rounded-3xl border-2 border-b-4 flex flex-col items-center justify-center gap-1.5 font-display font-extrabold text-lg sm:text-xl transition-colors cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                        : isFlipped
                          ? 'bg-amber-50 border-amber-400 text-slate-900'
                          : 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white'
                    }`}
                  >
                    {!isFlipped ? (
                      <span className="font-display text-3xl font-extrabold">?</span>
                    ) : (
                      <>
                        {card.illustration && (
                          <SvgIllustration
                            name={card.illustration}
                            className="w-14 h-14 sm:w-16 sm:h-16"
                          />
                        )}
                        {card.label && (
                          <span className="text-center leading-tight">{card.label}</span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MODE 2: Drag-or-Tap Build & Order Words */}
        {(currentQuestion.mode === 'drag-or-tap-build' ||
          currentQuestion.mode === 'order-words') && (
          <div className="space-y-5">
            <p className="text-center text-sm font-bold text-slate-500">
              Kéo thả thẻ vào ô trống hoặc chạm vào thẻ để xếp nhanh
            </p>

            {/* Target Drop Zone */}
            <div
              data-drop-zone="true"
              className="min-h-[96px] bg-sky-50 border-2 border-dashed border-sky-300 rounded-3xl p-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {currentQuestion.slotPrefix && (
                <span className="font-display text-2xl sm:text-4xl font-extrabold text-slate-800 tabular-nums">
                  {currentQuestion.slotPrefix}
                </span>
              )}

              {placedSlots.map((slotTile, idx) => (
                <button
                  key={idx}
                  type="button"
                  data-drop-slot={idx}
                  onClick={() => removeTileFromSlot(idx)}
                  className={`min-w-[64px] min-h-[64px] px-4 py-2 rounded-2xl border-2 font-display font-extrabold text-xl sm:text-2xl flex items-center justify-center transition-all cursor-pointer ${
                    slotTile
                      ? 'bg-amber-300 border-amber-500 border-b-4 text-slate-900'
                      : 'bg-white border-sky-300 text-sky-400'
                  }`}
                >
                  {slotTile ? slotTile.text : '?'}
                </button>
              ))}

              {currentQuestion.slotSuffix && (
                <span className="font-display text-2xl sm:text-4xl font-extrabold text-slate-800 tabular-nums">
                  {currentQuestion.slotSuffix}
                </span>
              )}
            </div>

            {/* Draggable / Tappable Tile Pool */}
            <div className="flex flex-wrap items-center justify-center gap-3 min-h-[72px]">
              {poolTiles.map((tile) => (
                <button
                  key={tile.uid}
                  type="button"
                  onPointerDown={(e) => {
                    if (feedback.status === 'correct') return;
                    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                    setDraggingTile({
                      tile,
                      x: e.clientX,
                      y: e.clientY,
                      startX: e.clientX,
                      startY: e.clientY,
                      isMoved: false,
                    });
                  }}
                  className="touch-draggable tactile-card min-w-[68px] min-h-[64px] px-5 py-2 rounded-2xl bg-white hover:bg-sky-50 border-2 border-sky-300 border-b-4 font-display font-extrabold text-xl sm:text-2xl text-slate-800 shadow-sm cursor-grab active:cursor-grabbing"
                >
                  {tile.text}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={clearAllSlots}
                disabled={placedSlots.every((s) => s === null) || feedback.status === 'correct'}
                className="tactile-card min-h-[54px] px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 border-2 border-slate-300 border-b-4 font-display font-bold text-lg cursor-pointer"
              >
                Xếp lại
              </button>
              <button
                type="button"
                onClick={checkBuiltAnswer}
                disabled={placedSlots.some((s) => s === null) || feedback.status === 'correct'}
                className="tactile-card min-h-[54px] px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white border-b-4 border-emerald-700 font-display font-extrabold text-xl flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-6 h-6" />
                <span>Kiểm Tra</span>
              </button>
            </div>
          </div>
        )}

        {/* MODE 3: Match Pairs (Touch two-column matching) */}
        {currentQuestion.mode === 'match-pairs' && currentQuestion.pairs && (
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-3">
              {currentQuestion.pairs.map((p) => {
                const isMatched = matchedIds.includes(p.id);
                const isSelected = selectedLeftId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleLeftPairTap(p.id, p.leftSpeak, p.leftLang)}
                    className={`tactile-card w-full min-h-[68px] px-4 py-3 rounded-2xl border-2 border-b-4 font-display font-extrabold text-xl sm:text-2xl flex items-center justify-center gap-2 cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-75'
                        : isSelected
                          ? 'bg-amber-300 border-amber-500 text-slate-900 scale-[1.02]'
                          : 'bg-sky-50 hover:bg-sky-100 border-sky-300 text-slate-800'
                    }`}
                  >
                    <span>{p.left}</span>
                    {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {shuffledRights.map((r) => {
                const isMatched = matchedIds.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleRightPairTap(r.id, r.speak, r.lang)}
                    className={`tactile-card w-full min-h-[68px] px-4 py-3 rounded-2xl border-2 border-b-4 font-display font-extrabold text-lg sm:text-xl flex items-center justify-center gap-2 cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-800 opacity-75'
                        : wrongPairFlash
                          ? 'bg-rose-50 border-rose-300 text-rose-700'
                          : 'bg-pink-50 hover:bg-pink-100 border-pink-300 text-slate-800'
                    }`}
                  >
                    {r.illustration && (
                      <SvgIllustration name={r.illustration} className="w-11 h-11 shrink-0" />
                    )}
                    {r.text && <span>{r.text}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Explicit Status Banner (Non-hue-only state signaling) */}
        {feedback.status !== 'idle' && (
          <div
            role="status"
            className={`rounded-2xl px-4 py-3 flex items-center justify-center gap-2.5 font-bold text-base sm:text-lg ${
              feedback.status === 'correct'
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                : 'bg-orange-100 text-orange-900 border border-orange-300'
            }`}
          >
            {feedback.status === 'correct' ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            ) : (
              <XCircle className="w-6 h-6 text-orange-600 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </section>

      {/* Floating Dragged Tile Visual */}
      {draggingTile && draggingTile.isMoved && (
        <div
          className="fixed z-50 pointer-events-none px-5 py-3 rounded-2xl bg-amber-300 border-2 border-amber-500 font-display font-extrabold text-2xl text-slate-900 shadow-xl"
          style={{
            left: 0,
            top: 0,
            transform: `translate3d(${draggingTile.x - 36}px, ${draggingTile.y - 36}px, 0) scale(1.08)`,
          }}
        >
          {draggingTile.tile.text}
        </div>
      )}
    </main>
  );
};
