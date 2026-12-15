export type AgeGroup = '4-5' | '5-7' | '8-10';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type SubjectId = 'math' | 'vietnamese' | 'english';

export type GameMode =
  | 'multiple-choice'
  | 'count-visual'
  | 'drag-or-tap-build'
  | 'match-pairs'
  | 'order-words'
  | 'memory-flip'
  | 'odd-one-out'
  | 'sequence-pattern'
  | 'true-false';

export type IllustrationKey =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'strawberry'
  | 'watermelon'
  | 'grape'
  | 'cat'
  | 'dog'
  | 'duck'
  | 'fish'
  | 'bird'
  | 'rabbit'
  | 'lion'
  | 'frog'
  | 'elephant'
  | 'butterfly'
  | 'sun'
  | 'star'
  | 'moon'
  | 'flower'
  | 'tree'
  | 'house'
  | 'car'
  | 'bus'
  | 'book'
  | 'pencil'
  | 'schoolbag'
  | 'ball'
  | 'cake'
  | 'icecream'
  | 'umbrella'
  | 'clock'
  | 'heart'
  | 'shape-circle'
  | 'shape-square'
  | 'shape-triangle'
  | 'shape-rectangle'
  | 'color-red'
  | 'color-blue'
  | 'color-yellow'
  | 'color-green'
  | 'color-pink'
  | 'color-orange';

export interface QuestionOption {
  id: string;
  label: string;
  subLabel?: string;
  illustration?: IllustrationKey;
  speakText?: string;
  speakLang?: 'vi-VN' | 'en-US';
}

export interface MatchPair {
  id: string;
  left: string;
  leftIllustration?: IllustrationKey;
  leftSpeak?: string;
  leftLang?: 'vi-VN' | 'en-US';
  right: string;
  rightIllustration?: IllustrationKey;
  rightSpeak?: string;
  rightLang?: 'vi-VN' | 'en-US';
}

export interface SequenceItem {
  label?: string;
  illustration?: IllustrationKey;
  isMissing?: boolean;
}

export interface Question {
  id: string;
  subject: SubjectId;
  topicTag: string;
  mode: GameMode;
  prompt: string;
  readingPassage?: string;
  speakPrompt?: string;
  speakLang?: 'vi-VN' | 'en-US';
  hint: string;
  explanation: string;
  // Visual aids
  illustration?: IllustrationKey;
  visualCount?: number;
  compareGroups?: {
    leftCount: number;
    leftItem: IllustrationKey;
    rightCount: number;
    rightItem: IllustrationKey;
  };
  equationDisplay?: string;
  // For multiple-choice / count-visual / odd-one-out / sequence-pattern / true-false
  options?: QuestionOption[];
  correctOptionId?: string;
  // For sequence-pattern
  sequenceItems?: SequenceItem[];
  // For true-false
  statementCard?: string;
  // For drag-or-tap-build & order-words
  tilePool?: string[];
  targetSlots?: string[];
  slotPrefix?: string;
  slotSuffix?: string;
  joinWithSpace?: boolean;
  // For match-pairs & memory-flip
  pairs?: MatchPair[];
}

export interface SubjectProgress {
  roundsCompleted: number;
  questionsAnswered: number;
  questionsCorrect: number;
  starsEarned: number;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  subject?: SubjectId;
  unlockedAt?: string;
}

export interface ChildProfile {
  name: string;
  ageGroup: AgeGroup;
  difficulty: DifficultyLevel;
  soundEnabled: boolean;
  autoReadEnabled: boolean;
  totalStars: number;
  streakDays: number;
  lastPlayedDate: string;
  stats: Record<SubjectId, SubjectProgress>;
  unlockedBadges: string[];
}

export interface RoundResult {
  subject: SubjectId;
  totalQuestions: number;
  correctCount: number;
  starsEarned: number;
  newlyUnlockedBadges: BadgeItem[];
}
