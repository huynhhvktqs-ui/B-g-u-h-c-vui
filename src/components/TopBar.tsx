import React from 'react';
import { ArrowLeft, Settings, Star, Volume2, VolumeX } from 'lucide-react';
import { AgeGroup, ChildProfile } from '../types/learning';
import { AGE_GROUP_INFO } from '../data/curriculum';

interface TopBarProps {
  profile: ChildProfile;
  isPlaying: boolean;
  activeSubjectTitle?: string;
  onBackHome: () => void;
  onToggleSound: () => void;
  onOpenParents: () => void;
  onQuickAgeChange: (age: AgeGroup) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  profile,
  isPlaying,
  activeSubjectTitle,
  onBackHome,
  onToggleSound,
  onOpenParents,
  onQuickAgeChange,
}) => {
  const ages: AgeGroup[] = ['4-5', '5-7', '8-10'];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-sky-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand or Back Button */}
        <div className="flex items-center gap-3 shrink-0">
          {isPlaying ? (
            <button
              type="button"
              onClick={onBackHome}
              className="tactile-card min-h-[48px] px-4 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 border-2 border-sky-200 border-b-4 font-display font-bold text-base sm:text-lg flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Trang chủ</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackHome}
              className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Bé Vui Học
            </button>
          )}
        </div>

        {/* Zone 2: Age switcher on Home OR Active Subject context when playing */}
        <div className="hidden md:flex items-center justify-center min-w-0">
          {isPlaying && activeSubjectTitle ? (
            <div className="text-base font-display font-bold text-slate-700 whitespace-nowrap truncate">
              {activeSubjectTitle} · {AGE_GROUP_INFO[profile.ageGroup].label}
            </div>
          ) : (
            <div
              className="flex items-center gap-1 p-1 bg-sky-50 border border-sky-200 rounded-2xl"
              role="group"
              aria-label="Chọn độ tuổi"
            >
              {ages.map((age) => {
                const active = profile.ageGroup === age;
                return (
                  <button
                    key={age}
                    type="button"
                    onClick={() => onQuickAgeChange(age)}
                    className={`min-h-[44px] px-3.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    {AGE_GROUP_INFO[age].label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Zone 3: Sound toggle + Stars + Parent Corner */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className="min-h-[48px] px-3 sm:px-4 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center gap-1.5 text-amber-800 font-display font-bold text-base sm:text-lg tabular-nums whitespace-nowrap shrink-0"
            aria-label={`Tổng số sao: ${profile.totalStars}`}
          >
            <Star className="w-5 h-5 fill-amber-400 text-amber-500 shrink-0" />
            <span>{profile.totalStars}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={profile.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            className={`tactile-card min-w-[48px] min-h-[48px] px-3 rounded-2xl border-2 border-b-4 flex items-center justify-center gap-1.5 font-bold text-sm whitespace-nowrap shrink-0 cursor-pointer ${
              profile.soundEnabled
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                : 'bg-slate-100 border-slate-300 text-slate-600'
            }`}
          >
            {profile.soundEnabled ? (
              <Volume2 className="w-5 h-5 shrink-0" />
            ) : (
              <VolumeX className="w-5 h-5 shrink-0" />
            )}
            <span className="hidden lg:inline">
              {profile.soundEnabled ? 'Âm thanh' : 'Đã tắt'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenParents}
            className="tactile-card min-h-[48px] px-3.5 sm:px-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white border-b-4 border-orange-700 font-bold text-sm sm:text-base flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Settings className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Phụ huynh</span>
          </button>
        </div>
      </div>
    </header>
  );
};
