import { useState } from 'react';
import { GameArena } from './components/GameArena';
import { HomeHub } from './components/HomeHub';
import { ParentModal } from './components/ParentModal';
import { TopBar } from './components/TopBar';
import { generateRoundQuestions, SUBJECTS } from './data/curriculum';
import { AgeGroup, ChildProfile, Question, RoundResult, SubjectId } from './types/learning';
import { playTapSound, stopSpeaking } from './utils/audio';
import {
  loadProfile,
  recordRoundCompletion,
  resetProfile,
  saveProfile,
} from './utils/storage';

export default function App() {
  const [profile, setProfile] = useState<ChildProfile>(() => loadProfile());
  const [activeGame, setActiveGame] = useState<{
    subject: SubjectId;
    topic: string;
    questions: Question[];
    sessionKey: number;
  } | null>(null);
  const [showParentModal, setShowParentModal] = useState(false);

  const handleUpdateProfile = (next: ChildProfile) => {
    setProfile(next);
    saveProfile(next);
  };

  const handleQuickAgeChange = (age: AgeGroup) => {
    playTapSound(profile.soundEnabled);
    handleUpdateProfile({ ...profile, ageGroup: age });
  };

  const handleToggleSound = () => {
    const nextSound = !profile.soundEnabled;
    if (!nextSound) {
      stopSpeaking();
    } else {
      playTapSound(true);
    }
    handleUpdateProfile({ ...profile, soundEnabled: nextSound });
  };

  const handleStartGame = (subject: SubjectId, topic: string) => {
    playTapSound(profile.soundEnabled);
    const questions = generateRoundQuestions(
      subject,
      profile.ageGroup,
      profile.difficulty,
      topic
    );
    setActiveGame({
      subject,
      topic,
      questions,
      sessionKey: Date.now(),
    });
  };

  const handleReplay = () => {
    if (!activeGame) return;
    playTapSound(profile.soundEnabled);
    const questions = generateRoundQuestions(
      activeGame.subject,
      profile.ageGroup,
      profile.difficulty,
      activeGame.topic
    );
    setActiveGame({
      ...activeGame,
      questions,
      sessionKey: Date.now(),
    });
  };

  const handleBackHome = () => {
    stopSpeaking();
    playTapSound(profile.soundEnabled);
    setActiveGame(null);
  };

  const handleFinishRound = (correctCount: number, starsEarned: number): RoundResult => {
    if (!activeGame) {
      return {
        subject: 'math',
        totalQuestions: 0,
        correctCount: 0,
        starsEarned: 0,
        newlyUnlockedBadges: [],
      };
    }

    const { updatedProfile, newlyUnlockedBadges } = recordRoundCompletion(
      profile,
      activeGame.subject,
      activeGame.questions.length,
      correctCount,
      starsEarned
    );
    setProfile(updatedProfile);

    return {
      subject: activeGame.subject,
      totalQuestions: activeGame.questions.length,
      correctCount,
      starsEarned,
      newlyUnlockedBadges,
    };
  };

  const handleResetProgress = () => {
    const fresh = resetProfile();
    setProfile(fresh);
  };

  const activeSubjectTitle = activeGame
    ? SUBJECTS.find((s) => s.id === activeGame.subject)?.title
    : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF5FF] via-[#F5FAFF] to-[#FFFDF5] text-slate-800 pb-6">
      <TopBar
        profile={profile}
        isPlaying={Boolean(activeGame)}
        activeSubjectTitle={activeSubjectTitle}
        onBackHome={handleBackHome}
        onToggleSound={handleToggleSound}
        onOpenParents={() => setShowParentModal(true)}
        onQuickAgeChange={handleQuickAgeChange}
      />

      {activeGame ? (
        <GameArena
          key={activeGame.sessionKey}
          profile={profile}
          subject={activeGame.subject}
          questions={activeGame.questions}
          onFinishRound={handleFinishRound}
          onReplay={handleReplay}
          onBackHome={handleBackHome}
        />
      ) : (
        <HomeHub
          profile={profile}
          onStartGame={handleStartGame}
          onQuickAgeChange={handleQuickAgeChange}
          onOpenParents={() => setShowParentModal(true)}
        />
      )}

      {showParentModal && (
        <ParentModal
          profile={profile}
          onUpdateProfile={handleUpdateProfile}
          onResetProgress={handleResetProgress}
          onClose={() => setShowParentModal(false)}
        />
      )}
    </div>
  );
}
