interface Props {
  current: number;
  goal: number;
  label: string;
  unit?: string;
  color?: string;
}

export default function ProgressBar({ current, goal, label, unit = '', color = 'bg-primary-500' }: Props) {
  const pct = goal > 0 ? Math.min((current / goal) * 100, 100) : 0;
  const isOver = current > goal;

  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-500">{label}</span>
        <span className={`font-medium ${isOver ? 'text-red-500' : 'text-slate-700'}`}>
          {Math.round(current)}{unit} / {goal}{unit}
        </span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${isOver ? 'bg-red-400' : color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
