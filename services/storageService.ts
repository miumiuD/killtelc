import { Theme, UserProgress } from '../types';
import { INITIAL_THEMES } from '../constants';

const THEMES_KEY = 'linguaflash_themes';
const PROGRESS_KEY = 'linguaflash_progress';

export const getThemes = (): Theme[] => {
  const stored = localStorage.getItem(THEMES_KEY);
  if (!stored) {
    localStorage.setItem(THEMES_KEY, JSON.stringify(INITIAL_THEMES));
    return INITIAL_THEMES;
  }
  return JSON.parse(stored);
};

export const saveThemes = (themes: Theme[]) => {
  localStorage.setItem(THEMES_KEY, JSON.stringify(themes));
};

export const getUserProgress = (): UserProgress => {
  const stored = localStorage.getItem(PROGRESS_KEY);
  if (!stored) {
    const initial: UserProgress = { 
      username: 'Student',
      totalXp: 0, 
      streakDays: 1, 
      lastStudyDate: Date.now(),
      dailyGoal: 10,
      dailyProgress: 2,
      dailyMinutes: 12, // Default demo value
      totalCardsLearned: 0,
      accuracy: 85
    };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(stored);
};

export const saveUserProgress = (progress: UserProgress) => {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};