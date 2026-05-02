import { useState, useEffect } from 'react';
import { Moon } from 'lucide-react';
import DateSelector from '../components/DateSelector';
import { getToday, loadSleep, saveSleep } from '../utils/storage';

export default function SleepPage() {
  const [date, setDate] = useState(getToday());
  const [bedtime, setBedtime] = useState('');

  useEffect(() => {
    const entry = loadSleep(date);
    setBedtime(entry.bedtime);
  }, [date]);

  function handleSave(value: string) {
    setBedtime(value);
    saveSleep({ date, bedtime: value });
  }

  return (
    <div className="px-4 pt-4 pb-24 max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <Moon size={22} className="text-indigo-500" />
        <h1 className="text-xl font-bold text-slate-800">Сон</h1>
      </div>
      <DateSelector date={date} onChange={setDate} />

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <label className="block text-sm font-medium text-slate-600 mb-2">Во сколько легла спать?</label>
        <input
          type="time"
          value={bedtime}
          onChange={(e) => handleSave(e.target.value)}
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-lg text-center focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent"
        />
        {bedtime && (
          <p className="text-center text-slate-500 text-sm mt-3">
            Время отхода ко сну: <span className="font-semibold text-primary-600">{bedtime}</span>
          </p>
        )}
      </div>
    </div>
  );
}
