import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDate } from '../utils/storage';

interface Props {
  date: string;
  onChange: (date: string) => void;
}

export default function DateSelector({ date, onChange }: Props) {
  function shift(days: number) {
    const d = new Date(date + 'T00:00:00');
    d.setDate(d.getDate() + days);
    onChange(d.toISOString().slice(0, 10));
  }

  return (
    <div className="flex items-center justify-between bg-white rounded-2xl shadow-sm px-4 py-3 mb-4">
      <button onClick={() => shift(-1)} className="p-2 rounded-full hover:bg-primary-50 active:bg-primary-100 transition">
        <ChevronLeft size={20} className="text-primary-600" />
      </button>
      <button
        onClick={() => {
          const input = document.createElement('input');
          input.type = 'date';
          input.value = date;
          input.onchange = (e) => onChange((e.target as HTMLInputElement).value);
          input.showPicker();
        }}
        className="text-sm font-semibold text-slate-700 capitalize"
      >
        {formatDate(date)}
      </button>
      <button onClick={() => shift(1)} className="p-2 rounded-full hover:bg-primary-50 active:bg-primary-100 transition">
        <ChevronRight size={20} className="text-primary-600" />
      </button>
    </div>
  );
}
