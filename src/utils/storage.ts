import { AgeGroup, BadgeItem, ChildProfile, SubjectId } from '../types/learning';

const STORAGE_KEY = 'be_vui_hoc_profile_v1';

export const BADGE_CATALOG: BadgeItem[] = [
  {
    id: 'first_star',
    title: 'Ngôi Sao Đầu Tiên',
    description: 'Hoàn thành bài học đầu tiên cùng Gấu Sunny',
  },
  {
    id: 'math_explorer',
    title: 'Nhà Thám Hiểm Số Học',
    description: 'Hoàn thành 3 vòng chơi môn Toán học',
    subject: 'math',
  },
  {
    id: 'vietnamese_storyteller',
    title: 'Hoa Trạng Nguyên Nhí',
    description: 'Hoàn thành 3 vòng chơi môn Tiếng Việt',
    subject: 'vietnamese',
  },
  {
    id: 'english_traveler',
    title: 'Công Dân Cầu Vồng',
    description: 'Hoàn thành 3 vòng chơi môn Tiếng Anh',
    subject: 'english',
  },
  {
    id: 'star_collector_20',
    title: 'Thợ Săn 20 Ngôi Sao',
    description: 'Tích lũy được 20 ngôi sao vàng lấp lánh',
  },
  {
    id: 'perfect_round',
    title: 'Siêu Trí Tuệ 100%',
    description: 'Trả lời đúng tất cả câu hỏi trong một vòng chơi',
  },
];

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDefaultProfile(): ChildProfile {
  return {
    name: 'Bé Min',
    ageGroup: '5-7',
    difficulty: 'medium',
    soundEnabled: true,
    autoReadEnabled: true,
    totalStars: 0,
    streakDays: 1,
    lastPlayedDate: getTodayDateString(),
    stats: {
      math: { roundsCompleted: 0, questionsAnswered: 0, questionsCorrect: 0, starsEarned: 0 },
      vietnamese: { roundsCompleted: 0, questionsAnswered: 0, questionsCorrect: 0, starsEarned: 0 },
      english: { roundsCompleted: 0, questionsAnswered: 0, questionsCorrect: 0, starsEarned: 0 },
    },
    unlockedBadges: [],
  };
}

export function loadProfile(): ChildProfile {
  if (typeof window === 'undefined') return getDefaultProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProfile();
    const parsed = JSON.parse(raw) as Partial<ChildProfile> & { ageGroup?: string };
    const defaults = getDefaultProfile();
    const normalizedAge: AgeGroup =
      parsed.ageGroup === '4-5' || parsed.ageGroup === '8-10' ? parsed.ageGroup : '5-7';
    return {
      ...defaults,
      ...parsed,
      ageGroup: normalizedAge,
      stats: {
        math: { ...defaults.stats.math, ...parsed.stats?.math },
        vietnamese: { ...defaults.stats.vietnamese, ...parsed.stats?.vietnamese },
        english: { ...defaults.stats.english, ...parsed.stats?.english },
      },
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return getDefaultProfile();
  }
}

export function saveProfile(profile: ChildProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProfile(): ChildProfile {
  const fresh = getDefaultProfile();
  saveProfile(fresh);
  return fresh;
}

export function recordRoundCompletion(
  profile: ChildProfile,
  subject: SubjectId,
  totalQuestions: number,
  correctCount: number,
  starsEarned: number
): { updatedProfile: ChildProfile; newlyUnlockedBadges: BadgeItem[] } {
  const today = getTodayDateString();
  let streakDays = profile.streakDays;
  if (profile.lastPlayedDate && profile.lastPlayedDate !== today) {
    const prev = new Date(profile.lastPlayedDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    streakDays = diffDays === 1 ? streakDays + 1 : 1;
  }

  const prevSubject = profile.stats[subject];
  const updatedSubject = {
    roundsCompleted: prevSubject.roundsCompleted + 1,
    questionsAnswered: prevSubject.questionsAnswered + totalQuestions,
    questionsCorrect: prevSubject.questionsCorrect + correctCount,
    starsEarned: prevSubject.starsEarned + starsEarned,
  };

  const totalStars = profile.totalStars + starsEarned;
  const stats = {
    ...profile.stats,
    [subject]: updatedSubject,
  };

  const newlyUnlockedIds: string[] = [];
  const hasBadge = (id: string) => profile.unlockedBadges.includes(id) || newlyUnlockedIds.includes(id);

  if (!hasBadge('first_star') && starsEarned > 0) newlyUnlockedIds.push('first_star');
  if (!hasBadge('math_explorer') && stats.math.roundsCompleted >= 3) newlyUnlockedIds.push('math_explorer');
  if (!hasBadge('vietnamese_storyteller') && stats.vietnamese.roundsCompleted >= 3)
    newlyUnlockedIds.push('vietnamese_storyteller');
  if (!hasBadge('english_traveler') && stats.english.roundsCompleted >= 3)
    newlyUnlockedIds.push('english_traveler');
  if (!hasBadge('star_collector_20') && totalStars >= 20) newlyUnlockedIds.push('star_collector_20');
  if (!hasBadge('perfect_round') && correctCount === totalQuestions && totalQuestions > 0)
    newlyUnlockedIds.push('perfect_round');

  const updatedProfile: ChildProfile = {
    ...profile,
    totalStars,
    streakDays,
    lastPlayedDate: today,
    stats,
    unlockedBadges: [...profile.unlockedBadges, ...newlyUnlockedIds],
  };

  saveProfile(updatedProfile);

  const newlyUnlockedBadges = BADGE_CATALOG.filter((b) => newlyUnlockedIds.includes(b.id));
  return { updatedProfile, newlyUnlockedBadges };
}
