// ASCEND - TypeScript Types
// Self-mastery app type definitions

// Core Identity Types
export interface Trait {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  description: string;
  icon: string;
}

export interface Archetype {
  id: string;
  name: string;
  description: string;
  motto: string;
  primaryTraits: string[];
  icon: string;
}

export interface IdentityProfile {
  archetypeId: string;
  customMotto: string;
  traits: Trait[];
  ascensionLevel: number;
  totalPowerScore: number;
  focusPathId: string | null;
  manifesto: string;
  values: string[];
  currentTrial: string | null;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  createdAt: Date;
  lastActive: Date;
  dayStreak: number;
  identity: IdentityProfile;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'dark' | 'darker';
  notifications: boolean;
  reminderTime: string;
  terminologyStyle: 'nietzschean' | 'standard';
}

// Ascension Paths (Goals)
export interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedAt: Date | null;
  order: number;
}

export interface AscensionPath {
  id: string;
  title: string;
  category: PathCategory;
  description: string;
  longTermObjective: string;
  whyItMatters: string;
  progress: number;
  currentPhase: string;
  milestones: Milestone[];
  difficultyTier: 'initiate' | 'adept' | 'master' | 'legend';
  estimatedCompletion: string;
  consistencyScore: number;
  isActive: boolean;
  isLocked: boolean;
  associatedDisciplineIds: string[];
}

export type PathCategory = 
  | 'intellect' 
  | 'physical' 
  | 'financial' 
  | 'creative' 
  | 'social' 
  | 'spiritual';

// Disciplines (Habits)
export interface DisciplineLog {
  date: string;
  completed: boolean;
  notes?: string;
}

export interface Discipline {
  id: string;
  title: string;
  description: string;
  purpose: string;
  category: DisciplineCategory;
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  frequency: 'daily' | 'weekly' | 'custom';
  customDays?: number[];
  reminderTime: string | null;
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
  logs: DisciplineLog[];
  associatedTraitId: string | null;
  associatedPathId: string | null;
  isActive: boolean;
  createdAt: Date;
}

export type DisciplineCategory = 
  | 'morning' 
  | 'deepwork' 
  | 'body' 
  | 'mind' 
  | 'evening' 
  | 'social';

// Battles (Daily Tasks)
export interface Battle {
  id: string;
  title: string;
  description: string;
  category: BattleCategory;
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  timeBlock?: string;
  duration?: number;
  completed: boolean;
  completedAt: Date | null;
  associatedPathId: string | null;
  associatedDisciplineId: string | null;
  date: string;
}

export type BattleCategory = 
  | 'discipline' 
  | 'path' 
  | 'challenge' 
  | 'reflection';

// Reflection (Journal)
export interface ReflectionEntry {
  id: string;
  title: string;
  content: string;
  date: Date;
  promptCategory: PromptCategory;
  promptQuestion: string;
  tags: string[];
  linkedTraitIds: string[];
  linkedPathIds: string[];
  emotionalClarity?: number;
  disciplineRating?: number;
}

export type PromptCategory = 
  | 'self-overcoming' 
  | 'weakness' 
  | 'discipline' 
  | 'clarity' 
  | 'purpose' 
  | 'power' 
  | 'failure-analysis' 
  | 'victory-log';

export interface ReflectionPrompt {
  id: string;
  category: PromptCategory;
  question: string;
}

// Analytics / Evolution Log
export interface AnalyticsSummary {
  powerScore: number;
  powerScoreChange: number;
  disciplineConsistency: number;
  completedBattles: number;
  totalBattles: number;
  reflectionFrequency: number;
  bestDay: string;
  weakestPattern: string;
  dominantStrength: string;
  weeklyData: DayData[];
  monthlyData: WeekData[];
  traitGrowth: TraitGrowth[];
}

export interface DayData {
  date: string;
  powerScore: number;
  disciplinesCompleted: number;
  totalDisciplines: number;
  battlesCompleted: number;
  totalBattles: number;
  reflected: boolean;
}

export interface WeekData {
  week: string;
  averagePowerScore: number;
  consistency: number;
}

export interface TraitGrowth {
  traitId: string;
  traitName: string;
  startLevel: number;
  currentLevel: number;
  growth: number;
}

// Challenges
export interface Challenge {
  id: string;
  title: string;
  description: string;
  philosophy: string;
  rules: string[];
  duration: number;
  progress: number;
  startDate: Date | null;
  endDate: Date | null;
  isActive: boolean;
  isCompleted: boolean;
  relatedDisciplineIds: string[];
  reward: string;
}

// Daily Review
export interface DailyReview {
  date: string;
  battlesCompleted: number;
  totalBattles: number;
  disciplinesCompleted: number;
  totalDisciplines: number;
  focusScore: number;
  clarityScore: number;
  dayWorthRepeating: boolean;
  resistances: string[];
  overcame: string[];
  improvements: string[];
  verdict: 'advanced' | 'disciplined' | 'drifted' | 'failed';
}

// App State
export interface AppState {
  user: User | null;
  isOnboarded: boolean;
  currentView: string;
  selectedArchetype: Archetype | null;
  selectedTraits: Trait[];
  selectedPaths: AscensionPath[];
  selectedDisciplines: Discipline[];
}

// Navigation
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}
