// ASCEND - Zustand Store
// Central state management for the self-mastery app

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  User,
  Archetype,
  Trait,
  AscensionPath,
  Discipline,
  Battle,
  ReflectionEntry,
  Challenge,
  DailyReview,
  AnalyticsSummary,
} from '@/types';
import {
  currentUser,
  archetypes,
  traits,
  ascensionPaths,
  disciplines,
  todaysBattles,
  reflectionEntries,
  challenges,
  analyticsSummary,
  quotes,
} from '@/data/mockData';

// Store State Interface
interface AscendState {
  // User & Identity
  user: User | null;
  isOnboarded: boolean;
  
  // Data Collections
  archetypes: Archetype[];
  traits: Trait[];
  paths: AscensionPath[];
  disciplines: Discipline[];
  battles: Battle[];
  reflections: ReflectionEntry[];
  challenges: Challenge[];
  
  // Current Selections
  selectedArchetype: Archetype | null;
  selectedPathId: string | null;
  selectedDisciplineId: string | null;
  selectedReflectionId: string | null;
  
  // UI State
  currentView: string;
  sidebarOpen: boolean;
  mobileNavOpen: boolean;
  showOnboarding: boolean;
  
  // Daily State
  dailyQuote: { text: string; author: string };
  
  // Analytics
  analytics: AnalyticsSummary | null;
}

// Store Actions Interface
interface AscendActions {
  // Onboarding
  setOnboarded: (value: boolean) => void;
  selectArchetype: (archetype: Archetype) => void;
  completeOnboarding: (userData: Partial<User>) => void;
  
  // User Actions
  updateUser: (updates: Partial<User>) => void;
  updateIdentity: (updates: Partial<User['identity']>) => void;
  
  // Battle Actions
  completeBattle: (battleId: string) => void;
  uncompleteBattle: (battleId: string) => void;
  addBattle: (battle: Omit<Battle, 'id'>) => void;
  
  // Discipline Actions
  completeDiscipline: (disciplineId: string) => void;
  addDiscipline: (discipline: Omit<Discipline, 'id'>) => void;
  updateDiscipline: (id: string, updates: Partial<Discipline>) => void;
  deleteDiscipline: (id: string) => void;
  
  // Path Actions
  activatePath: (pathId: string) => void;
  deactivatePath: (pathId: string) => void;
  completeMilestone: (pathId: string, milestoneId: string) => void;
  
  // Reflection Actions
  addReflection: (reflection: Omit<ReflectionEntry, 'id'>) => void;
  updateReflection: (id: string, updates: Partial<ReflectionEntry>) => void;
  deleteReflection: (id: string) => void;
  
  // Challenge Actions
  startChallenge: (challengeId: string) => void;
  updateChallengeProgress: (challengeId: string, progress: number) => void;
  completeChallenge: (challengeId: string) => void;
  
  // UI Actions
  setCurrentView: (view: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  selectPath: (pathId: string | null) => void;
  selectDiscipline: (disciplineId: string | null) => void;
  selectReflection: (reflectionId: string | null) => void;
  
  // Daily Review
  submitDailyReview: (review: DailyReview) => void;
  
  // Computed
  getActivePaths: () => AscensionPath[];
  getCompletedBattlesToday: () => number;
  getCurrentStreak: () => number;
  getPowerScore: () => number;
}

// Create Store
export const useAscendStore = create<AscendState & AscendActions>()(
  persist(
    (set, get) => ({
      // Initial State
      user: currentUser,
      isOnboarded: true,
      
      archetypes,
      traits,
      paths: ascensionPaths,
      disciplines,
      battles: todaysBattles,
      reflections: reflectionEntries,
      challenges,
      
      selectedArchetype: null,
      selectedPathId: null,
      selectedDisciplineId: null,
      selectedReflectionId: null,
      
      currentView: 'arena',
      sidebarOpen: true,
      mobileNavOpen: false,
      showOnboarding: false,
      
      dailyQuote: quotes[Math.floor(Math.random() * quotes.length)],
      
      analytics: analyticsSummary,
      
      // Actions
      setOnboarded: (value) => set({ isOnboarded: value }),
      
      selectArchetype: (archetype) => set({ selectedArchetype: archetype }),
      
      completeOnboarding: (userData) => set({
        user: { ...currentUser, ...userData } as User,
        isOnboarded: true,
        showOnboarding: false,
      }),
      
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null,
      })),
      
      updateIdentity: (updates) => set((state) => ({
        user: state.user ? {
          ...state.user,
          identity: { ...state.user.identity, ...updates },
        } : null,
      })),
      
      completeBattle: (battleId) => set((state) => ({
        battles: state.battles.map((b) =>
          b.id === battleId
            ? { ...b, completed: true, completedAt: new Date() }
            : b
        ),
      })),
      
      uncompleteBattle: (battleId) => set((state) => ({
        battles: state.battles.map((b) =>
          b.id === battleId
            ? { ...b, completed: false, completedAt: null }
            : b
        ),
      })),
      
      addBattle: (battle) => set((state) => ({
        battles: [...state.battles, { ...battle, id: `b${Date.now()}` }],
      })),
      
      completeDiscipline: (disciplineId) => set((state) => ({
        disciplines: state.disciplines.map((d) =>
          d.id === disciplineId
            ? {
                ...d,
                currentStreak: d.currentStreak + 1,
                logs: [
                  ...d.logs,
                  { date: new Date().toISOString().split('T')[0], completed: true },
                ],
              }
            : d
        ),
      })),
      
      addDiscipline: (discipline) => set((state) => ({
        disciplines: [...state.disciplines, { ...discipline, id: `d${Date.now()}` }],
      })),
      
      updateDiscipline: (id, updates) => set((state) => ({
        disciplines: state.disciplines.map((d) =>
          d.id === id ? { ...d, ...updates } : d
        ),
      })),
      
      deleteDiscipline: (id) => set((state) => ({
        disciplines: state.disciplines.filter((d) => d.id !== id),
      })),
      
      activatePath: (pathId) => set((state) => ({
        paths: state.paths.map((p) =>
          p.id === pathId ? { ...p, isActive: true } : p
        ),
      })),
      
      deactivatePath: (pathId) => set((state) => ({
        paths: state.paths.map((p) =>
          p.id === pathId ? { ...p, isActive: false } : p
        ),
      })),
      
      completeMilestone: (pathId, milestoneId) => set((state) => ({
        paths: state.paths.map((p) =>
          p.id === pathId
            ? {
                ...p,
                milestones: p.milestones.map((m) =>
                  m.id === milestoneId
                    ? { ...m, completed: true, completedAt: new Date() }
                    : m
                ),
              }
            : p
        ),
      })),
      
      addReflection: (reflection) => set((state) => ({
        reflections: [
          { ...reflection, id: `r${Date.now()}` },
          ...state.reflections,
        ],
      })),
      
      updateReflection: (id, updates) => set((state) => ({
        reflections: state.reflections.map((r) =>
          r.id === id ? { ...r, ...updates } : r
        ),
      })),
      
      deleteReflection: (id) => set((state) => ({
        reflections: state.reflections.filter((r) => r.id !== id),
      })),
      
      startChallenge: (challengeId) => set((state) => ({
        challenges: state.challenges.map((c) =>
          c.id === challengeId
            ? {
                ...c,
                isActive: true,
                startDate: new Date(),
                endDate: new Date(Date.now() + c.duration * 24 * 60 * 60 * 1000),
              }
            : c
        ),
      })),
      
      updateChallengeProgress: (challengeId, progress) => set((state) => ({
        challenges: state.challenges.map((c) =>
          c.id === challengeId ? { ...c, progress } : c
        ),
      })),
      
      completeChallenge: (challengeId) => set((state) => ({
        challenges: state.challenges.map((c) =>
          c.id === challengeId
            ? { ...c, isCompleted: true, isActive: false, progress: c.duration }
            : c
        ),
      })),
      
      setCurrentView: (view) => set({ currentView: view }),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
      
      selectPath: (pathId) => set({ selectedPathId: pathId }),
      
      selectDiscipline: (disciplineId) => set({ selectedDisciplineId: disciplineId }),
      
      selectReflection: (reflectionId) => set({ selectedReflectionId: reflectionId }),
      
      submitDailyReview: () => set((state) => state),
      
      // Computed
      getActivePaths: () => get().paths.filter((p) => p.isActive),
      
      getCompletedBattlesToday: () =>
        get().battles.filter((b) => b.completed).length,
      
      getCurrentStreak: () => get().user?.dayStreak || 0,
      
      getPowerScore: () => get().user?.identity.totalPowerScore || 0,
    }),
    {
      name: 'ascend-storage',
      partialize: (state) => ({
        user: state.user,
        isOnboarded: state.isOnboarded,
        battles: state.battles,
        disciplines: state.disciplines,
        reflections: state.reflections,
        challenges: state.challenges,
      }),
    }
  )
);

// Selector hooks for better performance
export const useUser = () => useAscendStore((state) => state.user);
export const useArchetypes = () => useAscendStore((state) => state.archetypes);
export const useTraits = () => useAscendStore((state) => state.traits);
export const usePaths = () => useAscendStore((state) => state.paths);
export const useDisciplines = () => useAscendStore((state) => state.disciplines);
export const useBattles = () => useAscendStore((state) => state.battles);
export const useReflections = () => useAscendStore((state) => state.reflections);
export const useChallenges = () => useAscendStore((state) => state.challenges);
export const useAnalytics = () => useAscendStore((state) => state.analytics);
