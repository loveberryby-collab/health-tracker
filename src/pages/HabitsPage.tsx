import { useState, useEffect } from 'react';
import { CheckSquare } from 'lucide-react';
import DateSelector from '../components/DateSelector';
import { getToday, loadHabits, saveHabits } from '../utils/storage';
import type { HabitsEntry } from '../types';

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  emoji: string;
}

function HabitToggle({ label, checked, onChange, emoji }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-3 w-full p-4 rounded-xl border-2 transition ${
        checked ? 'border-emerald-400 bg-emerald-50' : 'border-slate-100 bg-white'
      }`}
    >
      <span className="text-xl">{emoji}</span>
      <span className={`text-sm font-medium flex-1 text-left ${checked ? 'text-emerald-700' : 'text-slate-500'}`}>{label}</span>
      <div
        className={`w-6 h-6 rounded-md flex items-center justify-center transition ${
          checked ? 'bg-emerald-500' : 'bg-slate-200'
        }`}
      >
        {checked && (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7L6 10L11 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}

export default function HabitsPage() {
  const [date, setDate] = useState(getToday());
  const [habits, setHabits] = useState<HabitsEntry | null>(null);

  useEffect(() => {
    setHabits(loadHabits(date));
  }, [date]);

  function update(patch: Partial<HabitsEntry>) {
    if (!habits) return;
    const updated = { ...habits, ...patch };
    setHabits(updated);
    saveHabits(updated);
  }

  if (!habits) return null;

  const trainingOptions: { value: HabitsEntry['eveningTrainingType']; label: string }[] = [
    { value: 'none', label: 'Нет' },
    { value: 'strength', label: 'Силовая' },
    { value: 'cardio', label: 'Кардио' },
  ];

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <CheckSquare size={22} className="text-emerald-500" />
        <h1 className="text-xl font-bold text-slate-800">Привычки</h1>
      </div>
      <DateSelector date={date} onChange={setDate} />

      <div className="space-y-2 mb-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Утро</p>
        <HabitToggle emoji="🏋️" label="Зарядка" checked={habits.morningExercise} onChange={(v) => update({ morningExercise: v })} />
        <HabitToggle emoji="🧘" label="Раскатка на валике" checked={habits.morningRoller} onChange={(v) => update({ morningRoller: v })} />
        <HabitToggle emoji="💊" label="Витамины" checked={habits.vitamins} onChange={(v) => update({ vitamins: v })} />
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Вечер</p>

        <div className="bg-white rounded-xl border-2 border-slate-100 p-4">
          <p className="text-sm font-medium text-slate-600 mb-3">🏃 Тренировка</p>
          <div className="flex gap-2">
            {trainingOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => update({ eveningTrainingType: opt.value })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
                  habits.eveningTrainingType === opt.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <HabitToggle emoji="🧘" label="Раскатка на валике" checked={habits.eveningRoller} onChange={(v) => update({ eveningRoller: v })} />
        <HabitToggle emoji="💆" label="Массаж" checked={habits.massage} onChange={(v) => update({ massage: v })} />
        <HabitToggle emoji="✨" label="Магний перед сном" checked={habits.magnesium} onChange={(v) => update({ magnesium: v })} />
      </div>
    </div>
  );
}
