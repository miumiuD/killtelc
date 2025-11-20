import { UserProgress } from "../types";

export interface CoachReaction {
  base: string;       // The character body (e.g., Chicken)
  expression: string; // The facial expression/mood emoji
  mood: 'angry' | 'happy' | 'neutral' | 'excited' | 'suspicious';
  title: string;
  message: string;
}

/**
 * Business Logic for the Coach
 * Updated to focus on Time-Based Milestones (Daily Minutes)
 */
export const getCoachReaction = (progress: UserProgress): CoachReaction => {
  const { streakDays, dailyMinutes } = progress;
  
  // MILESTONE 1: 0 - 5 Minutes (The Warm Up)
  if (dailyMinutes < 5) {
    if (streakDays > 1) {
      return {
        base: '🐤',
        expression: '👀',
        mood: 'neutral',
        title: 'Ready to fly?',
        message: "Streak is safe, but your brain needs a workout. Let's go!"
      };
    }
    return {
      base: '🐤',
      expression: '💤',
      mood: 'neutral',
      title: 'Wake Up!',
      message: "I'm bored. Feed me knowledge. Start a deck now!"
    };
  }

  // MILESTONE 2: 5 - 15 Minutes (Momentum Building)
  if (dailyMinutes < 15) {
    return {
      base: '🐤',
      expression: '😏',
      mood: 'happy',
      title: 'Good Start',
      message: "Okay, you're warming up! 20 mins is right around the corner."
    };
  }

  // MILESTONE 3: 15 - 29 Minutes (Almost There)
  if (dailyMinutes < 30) {
    return {
      base: '🦅',
      expression: '🔥',
      mood: 'excited',
      title: 'Keep Pushing!',
      message: "You're on fire today! Just a few more minutes to hit the goal."
    };
  }

  // MILESTONE 4: 30+ Minutes (Goal Crushed)
  return {
    base: '🦉', // Wisdom form
    expression: '👑',
    mood: 'happy',
    title: 'LEGENDARY!',
    message: "Goal crushed! You're basically fluent now. (Joking, keep studying)."
  };
};