import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Moon, CheckSquare, Utensils } from 'lucide-react';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Главная' },
  { to: '/sleep', icon: Moon, label: 'Сон' },
  { to: '/habits', icon: CheckSquare, label: 'Привычки' },
  { to: '/nutrition', icon: Utensils, label: 'Питание' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-50 safe-area-bottom">
      <div className="max-w-lg mx-auto flex">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 pt-3 text-xs transition ${
                isActive ? 'text-primary-600' : 'text-slate-400'
              }`
            }
          >
            <Icon size={20} strokeWidth={1.8} />
            <span className="mt-1">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
