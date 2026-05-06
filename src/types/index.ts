export interface SleepEntry {
  date: string;
  bedtime: string;
}

export interface HabitsEntry {
  date: string;
  morningExercise: boolean;
  morningRoller: boolean;
  vitamins: boolean;
  eveningTrainingType: 'none' | 'strength' | 'cardio';
  eveningRoller: boolean;
  massage: boolean;
  magnesium: boolean;
}

export interface Macros {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface MealEntry {
  name: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export type MealSlot = 'breakfast' | 'snack1' | 'lunch' | 'snack2' | 'dinner';

export interface NutritionEntry {
  date: string;
  dailyCalorieGoal: number;
  dailyProteinGoal: number;
  dailyFatGoal: number;
  dailyCarbsGoal: number;
  meals: Record<MealSlot, MealEntry[]>;
}

export interface DayData {
  sleep: SleepEntry;
  habits: HabitsEntry;
  nutrition: NutritionEntry;
}

export const MEAL_SLOT_LABELS: Record<MealSlot, string> = {
  breakfast: 'Завтрак',
  snack1: 'Перекус 1',
  lunch: 'Обед',
  snack2: 'Перекус 2',
  dinner: 'Ужин',
};

export const MEAL_SLOTS: MealSlot[] = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner'];
