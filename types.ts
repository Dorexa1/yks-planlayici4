export interface UserProfile {
  id: string;
  userId: string;
  examYear: number;
  targetUniversity: string | null;
  targetDepartment: string | null;
  tytNet: number;
  aytNet: number;
  estimatedRank: number | null;
  wakeTime: string;
  sleepTime: string;
  dailyStudyGoal: number;
  dailyQuestionGoal: number;
  weakSubjects: string[];
  strongSubjects: string[];
  onboardingDone: boolean;
}

export interface TaskType {
  id: string;
  title: string;
  subject: string;
  priority: string;
  deadline: string;
  estimatedDuration: number;
  actualDuration: number | null;
  xpReward: number;
  completed: boolean;
  missed: boolean;
  completedAt: string | null;
  notes: string | null;
  createdAt: string;
}

export interface StatsType {
  totalXp: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  totalStudyHours: number;
  totalQuestions: number;
  productivityScore: number;
}

export interface AchievementType {
  key: string;
  title: string;
  description: string;
  xp: number;
  category: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface QuestionSessionType {
  id: string;
  subject: string;
  topic: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  date: string;
  notes: string | null;
}

export interface DailyLogType {
  date: string;
  studyHours: number;
  questionsSolved: number;
  tasksCompleted: number;
  tasksMissed: number;
  xpEarned: number;
  pomodorosCompleted: number;
}
