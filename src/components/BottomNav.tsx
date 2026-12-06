import { CalendarDays, CheckCircle2, ListTodo, Settings } from 'lucide-react';
import type { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChange: (tab: ActiveTab) => void;
}

const ITEMS: { id: ActiveTab; label: string; icon: typeof CheckCircle2 }[] = [
  { id: 'today', label: "Aujourd'hui", icon: CheckCircle2 },
  { id: 'week', label: 'Semaine', icon: CalendarDays },
  { id: 'routines', label: 'Routines', icon: ListTodo },
  { id: 'settings', label: 'Réglages', icon: Settings },
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${active ? 'active' : ''}`}
            onClick={() => onChange(item.id)}
            aria-current={active ? 'page' : undefined}
          >
            <span className="nav-icon-wrap">
              <Icon size={21} strokeWidth={active ? 2.4 : 2} />
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
