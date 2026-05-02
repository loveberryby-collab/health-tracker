import { useState, useEffect } from 'react';
import { Moon, Dumbbell, Utensils, Check, X } from 'lucide-react';
import DateSelector from '../components/DateSelector';
import ProgressBar from '../components/ProgressBar';
import { getToday, loadSleep, loadHabits, loadNutrition, getDayTotals } from '../utils/storage';
import type { SleepEntry, HabitsEntry, NutritionEntry } from '../types';

export default function Dashboard() {
  const [date, setDate] = useState(getToday());
  const [sleep, setSleep] = useState<SleepEntry | null>(null);
  const [habits, setHabits] = useState<HabitsEntry | null>(null);
  const [nutrition, setNutrition] = useState<NutritionEntry | null>(null);

  useEffect(() => {
    setSleep(loadSleep(date));
    setHabits(loadHabits(date));
    setNutrition(loadNutrition(date));
  }, [date]);

  if (!sleep || !habits || !nutrition) return null;

  const totals = getDayTotals(nutrition);
  const habitsList = [
    { label: 'Зарядка', done: habits.morningExercise },
    { label: 'Раскатка (утро)', done: habits.morningRoller },
    { label: 'Витамины', done: habits.vitamins },
    { label: 'Тренировка', done: habits.eveningTrainingType !== 'none' },
    { label: 'Раскатка (вечер)', done: habits.eveningRoller },
    { label: 'Массаж', done: habits.massage },
    { label: 'Магний', done: habits.magnesium },
  ];
  const doneCount = habitsList.filter((h) => h.done).length;

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      <h1 className="text-xl font-bold text-slate-800 mb-4">HealthTracker</h1>
      <DateSelector date={date} onChange={setDate} />

      {/* Sleep card */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-3">
        <div className="flex items-center gap-2 mb-2">
          <Moon size={18} className="text-indigo-500" />
          <h2 className="font-semibold text-sm text-slate-700">Сон</h2>
        </div>
        <p className="text-slate-500 text-sm">
          Легла в: <span className="font-medium text-slate-700">{sleep.bedtime || '—'}</span>
        </p>
      </div>

      {/* Habits card */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <Dumbbell size={18} className="text-emerald-500" />
          <h2 className="font-semibold text-sm text-slate-700">
            Привычки ({doneCount}/{habitsList.length})
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {habitsList.map((h) => (
            <div key={h.label} className="flex items-center gap-2 text-sm">
              {h.done ? (
                <Check size={16} className="text-emerald-500 shrink-0" />
              ) : (
                <X size={16} className="text-slate-300 shrink-0" />
              )}
              <span className={h.done ? 'text-slate-700' : 'text-slate-400'}>{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition card */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="flex items-center gap-2 mb-3">
          <Utensils size={18} className="text-orange-500" />
          <h2 className="font-semibold text-sm text-slate-700">Питание</h2>
        </div>
        <ProgressBar current={totals.calories} goal={nutrition.dailyCalorieGoal} label="Калории" unit=" ккал" color="bg-orange-400" />
        <ProgressBar current={totals.protein} goal={nutrition.dailyProteinGoal} label="Белки" unit=" г" color="bg-red-400" />
        <ProgressBar current={totals.fat} goal={nutrition.dailyFatGoal} label="Жиры" unit=" г" color="bg-yellow-400" />
        <ProgressBar current={totals.carbs} goal={nutrition.dailyCarbsGoal} label="Углеводы" unit=" г" color="bg-blue-400" />
      </div>
    </div>
  );
}
