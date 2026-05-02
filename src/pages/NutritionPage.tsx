import { useState, useEffect } from 'react';
import { Utensils, Plus, Trash2, Settings } from 'lucide-react';
import DateSelector from '../components/DateSelector';
import ProgressBar from '../components/ProgressBar';
import {
  getToday,
  loadNutrition,
  saveNutrition,
  saveNutritionGoals,
  getMealTotals,
  getDayTotals,
} from '../utils/storage';
import { MEAL_SLOTS, MEAL_SLOT_LABELS } from '../types';
import type { NutritionEntry, MealSlot, MealEntry } from '../types';

function emptyMeal(): MealEntry {
  return { name: '', calories: 0, protein: 0, fat: 0, carbs: 0 };
}

export default function NutritionPage() {
  const [date, setDate] = useState(getToday());
  const [data, setData] = useState<NutritionEntry | null>(null);
  const [showGoals, setShowGoals] = useState(false);

  useEffect(() => {
    setData(loadNutrition(date));
  }, [date]);

  function save(updated: NutritionEntry) {
    setData(updated);
    saveNutrition(updated);
  }

  function addMeal(slot: MealSlot) {
    if (!data) return;
    const updated = {
      ...data,
      meals: { ...data.meals, [slot]: [...data.meals[slot], emptyMeal()] },
    };
    save(updated);
  }

  function updateMeal(slot: MealSlot, idx: number, field: keyof MealEntry, value: string | number) {
    if (!data) return;
    const meals = [...data.meals[slot]];
    meals[idx] = { ...meals[idx], [field]: value };

    if (field === 'protein' || field === 'fat' || field === 'carbs') {
      const p = field === 'protein' ? Number(value) : meals[idx].protein;
      const f = field === 'fat' ? Number(value) : meals[idx].fat;
      const c = field === 'carbs' ? Number(value) : meals[idx].carbs;
      meals[idx].calories = Math.round(p * 4 + f * 9 + c * 4);
    }

    const updated = { ...data, meals: { ...data.meals, [slot]: meals } };
    save(updated);
  }

  function removeMeal(slot: MealSlot, idx: number) {
    if (!data) return;
    const meals = data.meals[slot].filter((_, i) => i !== idx);
    const updated = { ...data, meals: { ...data.meals, [slot]: meals } };
    save(updated);
  }

  function saveGoals() {
    if (!data) return;
    saveNutritionGoals({
      calories: data.dailyCalorieGoal,
      protein: data.dailyProteinGoal,
      fat: data.dailyFatGoal,
      carbs: data.dailyCarbsGoal,
    });
    setShowGoals(false);
  }

  if (!data) return null;

  const totals = getDayTotals(data);

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Utensils size={22} className="text-orange-500" />
          <h1 className="text-xl font-bold text-slate-800">Питание</h1>
        </div>
        <button
          onClick={() => setShowGoals(!showGoals)}
          className="p-2 rounded-full hover:bg-slate-100 transition"
        >
          <Settings size={20} className="text-slate-400" />
        </button>
      </div>

      <DateSelector date={date} onChange={setDate} />

      {/* Goals modal */}
      {showGoals && (
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 border-2 border-primary-200">
          <h3 className="font-semibold text-sm text-slate-700 mb-3">Дневные нормы</h3>
          <div className="grid grid-cols-2 gap-3 mb-3">
            {[
              { label: 'Калории (ккал)', key: 'dailyCalorieGoal' as const },
              { label: 'Белки (г)', key: 'dailyProteinGoal' as const },
              { label: 'Жиры (г)', key: 'dailyFatGoal' as const },
              { label: 'Углеводы (г)', key: 'dailyCarbsGoal' as const },
            ].map(({ label, key }) => (
              <div key={key}>
                <label className="text-xs text-slate-500">{label}</label>
                <input
                  type="number"
                  value={data[key] || ''}
                  onChange={(e) => setData({ ...data, [key]: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>
            ))}
          </div>
          <button
            onClick={saveGoals}
            className="w-full bg-primary-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-primary-700 transition"
          >
            Сохранить нормы
          </button>
        </div>
      )}

      {/* Summary */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
        <h3 className="font-semibold text-sm text-slate-700 mb-3">Итого за день</h3>
        <ProgressBar current={totals.calories} goal={data.dailyCalorieGoal} label="Калории" unit=" ккал" color="bg-orange-400" />
        <ProgressBar current={totals.protein} goal={data.dailyProteinGoal} label="Белки" unit=" г" color="bg-red-400" />
        <ProgressBar current={totals.fat} goal={data.dailyFatGoal} label="Жиры" unit=" г" color="bg-yellow-400" />
        <ProgressBar current={totals.carbs} goal={data.dailyCarbsGoal} label="Углеводы" unit=" г" color="bg-blue-400" />
      </div>

      {/* Meals */}
      {MEAL_SLOTS.map((slot) => {
        const slotTotals = getMealTotals(data.meals[slot]);
        return (
          <div key={slot} className="bg-white rounded-2xl shadow-sm p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-slate-700">{MEAL_SLOT_LABELS[slot]}</h3>
              <span className="text-xs text-slate-400">{Math.round(slotTotals.calories)} ккал</span>
            </div>

            {data.meals[slot].map((meal, idx) => (
              <div key={idx} className="border border-slate-100 rounded-xl p-3 mb-2">
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Название блюда"
                    value={meal.name}
                    onChange={(e) => updateMeal(slot, idx, 'name', e.target.value)}
                    className="flex-1 text-sm border-b border-slate-200 pb-1 focus:outline-none focus:border-primary-400"
                  />
                  <button onClick={() => removeMeal(slot, idx)} className="text-slate-300 hover:text-red-400 transition">
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: 'Б', key: 'protein' as const, color: 'text-red-500' },
                    { label: 'Ж', key: 'fat' as const, color: 'text-yellow-500' },
                    { label: 'У', key: 'carbs' as const, color: 'text-blue-500' },
                    { label: 'ккал', key: 'calories' as const, color: 'text-orange-500' },
                  ].map(({ label, key, color }) => (
                    <div key={key} className="text-center">
                      <label className={`text-xs font-medium ${color}`}>{label}</label>
                      <input
                        type="number"
                        value={meal[key] || ''}
                        onChange={(e) => updateMeal(slot, idx, key, Number(e.target.value))}
                        className="w-full text-center text-sm border border-slate-200 rounded-lg px-1 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-400"
                        readOnly={key === 'calories'}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={() => addMeal(slot)}
              className="w-full flex items-center justify-center gap-1 py-2 text-xs font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition"
            >
              <Plus size={14} />
              Добавить блюдо
            </button>
          </div>
        );
      })}
    </div>
  );
}
