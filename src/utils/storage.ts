import type { SleepEntry, HabitsEntry, NutritionEntry, MealSlot, MealEntry } from '../types';

const STORAGE_PREFIX = 'ht_';

function getKey(section: string, date: string): string {
  return `${STORAGE_PREFIX}${section}_${date}`;
}

export function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });
}

export function getDefaultSleep(date: string): SleepEntry {
  return { date, bedtime: '' };
}

export function getDefaultHabits(date: string): HabitsEntry {
  return {
    date,
    morningExercise: false,
    morningRoller: false,
    vitamins: false,
    eveningTrainingType: 'none',
    eveningRoller: false,
    massage: false,
    magnesium: false,
  };
}

export function getDefaultNutrition(date: string): NutritionEntry {
  const saved = localStorage.getItem(`${STORAGE_PREFIX}nutrition_goals`);
  const goals = saved ? JSON.parse(saved) : { calories: 2000, protein: 120, fat: 65, carbs: 250 };
  return {
    date,
    dailyCalorieGoal: goals.calories,
    dailyProteinGoal: goals.protein,
    dailyFatGoal: goals.fat,
    dailyCarbsGoal: goals.carbs,
    meals: {
      breakfast: [],
      snack1: [],
      lunch: [],
      snack2: [],
      dinner: [],
    },
  };
}

export function loadSleep(date: string): SleepEntry {
  const raw = localStorage.getItem(getKey('sleep', date));
  return raw ? JSON.parse(raw) : getDefaultSleep(date);
}

export function saveSleep(entry: SleepEntry): void {
  localStorage.setItem(getKey('sleep', entry.date), JSON.stringify(entry));
}

export function loadHabits(date: string): HabitsEntry {
  const raw = localStorage.getItem(getKey('habits', date));
  return raw ? JSON.parse(raw) : getDefaultHabits(date);
}

export function saveHabits(entry: HabitsEntry): void {
  localStorage.setItem(getKey('habits', entry.date), JSON.stringify(entry));
}

export function loadNutrition(date: string): NutritionEntry {
  const raw = localStorage.getItem(getKey('nutrition', date));
  return raw ? JSON.parse(raw) : getDefaultNutrition(date);
}

export function saveNutrition(entry: NutritionEntry): void {
  localStorage.setItem(getKey('nutrition', entry.date), JSON.stringify(entry));
}

export function saveNutritionGoals(goals: { calories: number; protein: number; fat: number; carbs: number }): void {
  localStorage.setItem(`${STORAGE_PREFIX}nutrition_goals`, JSON.stringify(goals));
}

export function getMealTotals(meals: MealEntry[]): { calories: number; protein: number; fat: number; carbs: number } {
  return meals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      fat: acc.fat + m.fat,
      carbs: acc.carbs + m.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  );
}

export function getDayTotals(nutrition: NutritionEntry): { calories: number; protein: number; fat: number; carbs: number } {
  const slots: MealSlot[] = ['breakfast', 'snack1', 'lunch', 'snack2', 'dinner'];
  return slots.reduce(
    (acc, slot) => {
      const t = getMealTotals(nutrition.meals[slot]);
      return {
        calories: acc.calories + t.calories,
        protein: acc.protein + t.protein,
        fat: acc.fat + t.fat,
        carbs: acc.carbs + t.carbs,
      };
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  );
}
