import React, { useState } from 'react';
import { Award, Play, Sparkles } from 'lucide-react';
import { AGE_GROUP_INFO, SUBJECTS } from '../data/curriculum';
import { AgeGroup, ChildProfile, SubjectId } from '../types/learning';
import { MascotGuide } from './MascotGuide';
import { speakText } from '../utils/audio';

interface HomeHubProps {
  profile: ChildProfile;
  onStartGame: (subject: SubjectId, topic: string) => void;
  onQuickAgeChange: (age: AgeGroup) => void;
  onOpenParents: () => void;
}

export const HomeHub: React.FC<HomeHubProps> = ({
  profile,
  onStartGame,
  onQuickAgeChange,
  onOpenParents,
}) => {
  const [selectedTopics, setSelectedTopics] = useState<Record<SubjectId, string>>({
    math: 'all',
    vietnamese: 'all',
    english: 'all',
  });

  const ageInfo = AGE_GROUP_INFO[profile.ageGroup];
  const difficultyLabel =
    profile.difficulty === 'easy'
      ? 'Mức Dễ'
      : profile.difficulty === 'medium'
        ? 'Mức Vừa'
        : 'Thử Thách';

  const ages: AgeGroup[] = ['4-5', '5-7', '8-10'];

  const handleTopicChange = (subject: SubjectId, topicId: string) => {
    setSelectedTopics((prev) => ({ ...prev, [subject]: topicId }));
  };

  return (
    <main className="touch-game-area max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5 sm:space-y-6">
      {/* Compact Welcome & Mobile/Portrait Age Selector Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="lg:col-span-7 bg-white border-2 border-sky-200 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-4">
          <MascotGuide
            message={`Chào ${profile.name}! Hôm nay bé muốn khám phá hòn đảo kiến thức nào?`}
            onSpeak={() =>
              speakText(
                `Chào ${profile.name}! Hôm nay bé muốn khám phá hòn đảo kiến thức nào?`,
                'vi-VN',
                profile.soundEnabled
              )
            }
          />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-sm text-slate-600">
            <div className="flex flex-wrap items-center gap-2 font-semibold">
              <span className="text-sky-700 font-bold">{ageInfo.label}</span>
              <span aria-hidden="true">·</span>
              <span>{ageInfo.badge}</span>
              <span aria-hidden="true">·</span>
              <span>{difficultyLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{ageInfo.questionCount} câu/vòng</span>
            </div>
            <button
              type="button"
              onClick={onOpenParents}
              className="min-h-[44px] px-3 rounded-xl text-orange-700 hover:bg-orange-50 font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Huy hiệu ({profile.unlockedBadges.length}/6)</span>
            </button>
          </div>
        </div>

        {/* Tablet Age Group Quick Selector Card (Great for Portrait & Landscape) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-800 text-balance">
              Học Mà Chơi, Chơi Mà Học
            </h1>
            <p className="text-sm text-slate-600 mt-1">{ageInfo.summary}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {ages.map((age) => {
              const active = profile.ageGroup === age;
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => onQuickAgeChange(age)}
                  className={`tactile-card min-h-[54px] px-2 py-2 rounded-2xl border-2 border-b-4 font-display font-bold text-sm sm:text-base flex flex-col items-center justify-center cursor-pointer ${
                    active
                      ? 'bg-amber-400 border-amber-600 text-slate-900'
                      : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  <span className="whitespace-nowrap">{AGE_GROUP_INFO[age].label}</span>
                  <span className="text-[11px] font-sans font-semibold opacity-80 whitespace-nowrap">
                    {AGE_GROUP_INFO[age].badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Big 3D Adventure Subject Cards */}
      <section aria-label="Chọn môn học">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {SUBJECTS.map((sub) => {
            const topics = sub.topicsByAge[profile.ageGroup];
            const activeTopic = selectedTopics[sub.id];
            const stats = profile.stats[sub.id];

            return (
              <article
                key={sub.id}
                className={`bg-white border-2 ${sub.accentBorder} rounded-3xl overflow-hidden shadow-sm flex flex-col`}
              >
                {/* Visual 4:3 World Illustration */}
                <button
                  type="button"
                  onClick={() => onStartGame(sub.id, activeTopic)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-sky-100 group cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <img
                    src={sub.image}
                    alt={sub.worldName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/70 via-slate-900/25 to-transparent flex items-end p-4">
                    <div className="text-left">
                      <p className="text-xs font-bold text-amber-200">{sub.worldName}</p>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                        {sub.title}
                      </h2>
                    </div>
                  </div>
                </button>

                {/* Body & Topic Selector */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-sm sm:text-base font-semibold text-slate-600 leading-snug">
                      {sub.description}
                    </p>

                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <span>{stats.roundsCompleted} vòng đã chơi</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{stats.starsEarned} sao đạt được</span>
                    </div>

                    {/* Interactive Topic Filter Tabs */}
                    <div
                      className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl ${sub.accentBg} border ${sub.accentBorder}`}
                      role="group"
                      aria-label={`Chủ đề ${sub.title}`}
                    >
                      {topics.map((t) => {
                        const isSelected = activeTopic === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => handleTopicChange(sub.id, t.id)}
                            className={`min-h-[44px] px-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap truncate cursor-pointer ${
                              isSelected
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {t.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Chunky 3D Play Button >= 56px */}
                  <button
                    type="button"
                    onClick={() => onStartGame(sub.id, activeTopic)}
                    className={`tactile-card w-full min-h-[58px] px-5 rounded-2xl ${sub.buttonBg} text-white border-b-4 font-display font-extrabold text-xl flex items-center justify-center gap-2.5 cursor-pointer`}
                  >
                    <Play className="w-6 h-6 fill-current" />
                    <span>Vào Học Ngay</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Daily Adventure Strip */}
      <section className="bg-white border-2 border-pink-200 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800">
              Thao tác dễ dàng trên máy tính bảng
            </h3>
            <p className="text-sm text-slate-600">
              Bé có thể chạm để chọn, kéo thả thẻ chữ hoặc bấm vào biểu tượng loa để nghe đọc câu hỏi.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const randomSub = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)].id;
            onStartGame(randomSub, 'all');
          }}
          className="tactile-card min-h-[52px] px-6 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white border-b-4 border-pink-700 font-display font-bold text-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          Chơi Ngẫu Nhiên
        </button>
      </section>
    </main>
  );
};
