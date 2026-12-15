import React, { useState } from 'react';
import { Award, Check, RotateCcw, Star, X } from 'lucide-react';
import { AGE_GROUP_INFO, SUBJECTS } from '../data/curriculum';
import { AgeGroup, ChildProfile, DifficultyLevel } from '../types/learning';
import { BADGE_CATALOG } from '../utils/storage';

interface ParentModalProps {
  profile: ChildProfile;
  onUpdateProfile: (next: ChildProfile) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const ParentModal: React.FC<ParentModalProps> = ({
  profile,
  onUpdateProfile,
  onResetProgress,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(profile.name);
  const [confirmReset, setConfirmReset] = useState(false);

  const ages: AgeGroup[] = ['4-5', '5-7', '8-10'];
  const difficulties: { id: DifficultyLevel; label: string; desc: string }[] = [
    { id: 'easy', label: 'Dễ', desc: 'Số nhỏ, câu nhẹ nhàng' },
    { id: 'medium', label: 'Vừa', desc: 'Chuẩn theo độ tuổi' },
    { id: 'hard', label: 'Thử thách', desc: 'Câu hỏi nâng cao hơn' },
  ];

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (trimmed) {
      onUpdateProfile({ ...profile, name: trimmed });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-modal-title"
    >
      <div className="bg-white border-2 border-sky-200 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="parent-modal-title" className="font-display text-2xl font-extrabold text-slate-800">
              Góc Phụ Huynh & Tiến Độ Học Tập
            </h2>
            <p className="text-sm text-slate-500">
              Điều chỉnh độ tuổi, trình độ và theo dõi kết quả học tập của bé
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng Góc Phụ Huynh"
            className="tactile-card min-w-[48px] min-h-[48px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Child Profile & Name */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-800">1. Thông tin của bé</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={24}
                placeholder="Nhập tên của bé..."
                className="flex-1 min-h-[50px] px-4 rounded-2xl border-2 border-sky-200 focus:border-sky-500 focus:outline-none font-bold text-base text-slate-800"
              />
              <button
                type="button"
                onClick={handleSaveName}
                className="tactile-card min-h-[50px] px-5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white border-b-4 border-sky-700 font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-5 h-5" />
                <span>Lưu tên</span>
              </button>
            </div>
          </section>

          {/* Age Group Selection */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-800">
              2. Nhóm tuổi & Chương trình học
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ages.map((age) => {
                const info = AGE_GROUP_INFO[age];
                const active = profile.ageGroup === age;
                return (
                  <button
                    key={age}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, ageGroup: age })}
                    className={`tactile-card p-4 rounded-2xl border-2 border-b-4 text-left cursor-pointer ${
                      active
                        ? 'bg-sky-50 border-sky-500 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-display text-lg font-extrabold text-sky-700">{info.label}</p>
                    <p className="text-xs font-bold text-slate-500 mb-1">
                      {info.badge} · {info.questionCount} câu/vòng
                    </p>
                    <p className="text-xs text-slate-600 leading-snug">{info.summary}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Difficulty & Audio Preferences */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-800">
              3. Mức độ & Giọng đọc tự động
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {difficulties.map((d) => {
                const active = profile.difficulty === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onUpdateProfile({ ...profile, difficulty: d.id })}
                    className={`tactile-card min-h-[60px] p-3 rounded-2xl border-2 border-b-4 text-center cursor-pointer ${
                      active
                        ? 'bg-amber-100 border-amber-500 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="font-display font-extrabold text-base">{d.label}</p>
                    <p className="text-xs text-slate-600 hidden sm:block">{d.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <div>
                <p className="font-bold text-slate-800">Tự động đọc câu hỏi khi bắt đầu</p>
                <p className="text-xs text-slate-500">
                  Giúp bé 4–7 tuổi chưa đọc thạo vẫn tự chơi được
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateProfile({ ...profile, autoReadEnabled: !profile.autoReadEnabled })
                }
                className={`tactile-card min-h-[48px] px-5 rounded-2xl border-2 border-b-4 font-bold cursor-pointer ${
                  profile.autoReadEnabled
                    ? 'bg-emerald-500 border-emerald-700 text-white'
                    : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                {profile.autoReadEnabled ? 'Đang bật' : 'Đang tắt'}
              </button>
            </div>
          </section>

          {/* Learning Progress by Subject */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-800">
                4. Thống kê học tập theo môn
              </h3>
              <span className="text-sm font-bold text-amber-700 inline-flex items-center gap-1 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                Tổng: {profile.totalStars} sao · Chuỗi {profile.streakDays} ngày
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SUBJECTS.map((sub) => {
                const st = profile.stats[sub.id];
                const acc =
                  st.questionsAnswered > 0
                    ? Math.round((st.questionsCorrect / st.questionsAnswered) * 100)
                    : 0;
                return (
                  <div
                    key={sub.id}
                    className={`rounded-2xl border-2 ${sub.accentBorder} ${sub.accentBg} p-4 space-y-1`}
                  >
                    <p className={`font-display font-extrabold text-lg ${sub.accentText}`}>
                      {sub.title}
                    </p>
                    <p className="text-sm font-bold text-slate-700 tabular-nums">
                      {st.roundsCompleted} vòng · {st.starsEarned} sao
                    </p>
                    <p className="text-xs font-semibold text-slate-600 tabular-nums">
                      Độ chính xác: {acc}% ({st.questionsCorrect}/{st.questionsAnswered})
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Badges */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-800">
              5. Bộ sưu tập huy hiệu ({profile.unlockedBadges.length}/{BADGE_CATALOG.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BADGE_CATALOG.map((badge) => {
                const unlocked = profile.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-3 flex items-center gap-3 ${
                      unlocked
                        ? 'bg-amber-50 border-amber-300 text-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked ? 'bg-amber-400 text-white' : 'bg-slate-200 text-slate-400'
                      }`}
                    >
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm truncate">{badge.title}</p>
                      <p className="text-xs leading-snug">{badge.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Reset Progress */}
          <section className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Dữ liệu được lưu trực tiếp trên máy tính bảng này.
            </p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="min-h-[44px] px-4 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Đặt lại tiến độ</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setNameInput('Bé Min');
                  }}
                  className="min-h-[44px] px-4 rounded-xl bg-rose-600 text-white text-sm font-bold cursor-pointer"
                >
                  Xác nhận xóa hết
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-3 rounded-xl bg-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
