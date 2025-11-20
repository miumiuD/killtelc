export enum CardStatus {
  New = 'new',
  Learning = 'learning',
  Mastered = 'mastered'
}

export interface Flashcard {
  id: string;
  front: string; // German word
  frontDesc?: string; // Example sentence or gender hint
  back: string; // Meaning
  backDesc?: string; // Grammar explanation
  status: CardStatus;
  isStarred: boolean;
  lastReviewDate?: number;
}

export interface Theme {
  id: string;
  title: string;
  description: string;
  color: string; // Tailwind color class prefix (e.g., 'indigo', 'rose')
  icon: string; // Icon name
  cards: Flashcard[];
}

export interface UserProgress {
  username: string; // Added username
  totalXp: number;
  streakDays: number;
  lastStudyDate: number;
  // Gamification Data
  dailyGoal: number; // Target cards per day (e.g. 20)
  dailyProgress: number; // Cards done today
  dailyMinutes: number; // Minutes studied today
  totalCardsLearned: number;
  accuracy: number; // 0-100 percentage
}

// Gemini Response Types
export interface GeneratedCard {
  germanWord: string;
  englishMeaning: string;
  exampleSentence: string;
  grammarNote: string;
}