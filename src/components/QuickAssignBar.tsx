import { useSeasonTheme } from '../context/ThemeContext';
import type { DayOfWeek } from '../types';

interface QuickAssignBarProps {
  selectedDays: DayOfWeek[];
  onToggleDay: (day: DayOfWeek) => void;
  size?: 'sm' | 'lg';
}

/**
 * 1-tap seasonal day-of-week selector (L M M J V S D)
 */
export function QuickAssignBar({
  selectedDays,
  onToggleDay,
  size = 'sm',
}: QuickAssignBarProps) {
  const { daysMeta } = useSeasonTheme();
  return (
    <div className="day-pills-row" role="group" aria-label="Jours assignés">
      {daysMeta.map((day) => {
        const isSelected = selectedDays.includes(day.id);
        return (
          <button
            key={day.id}
            type="button"
            className={`day-pill ${size === 'lg' ? 'lg' : ''}`}
            title={day.full}
            aria-label={`${day.full} ${isSelected ? '(assigné)' : '(non assigné)'}`}
            aria-pressed={isSelected}
            onClick={(e) => {
              e.stopPropagation();
              onToggleDay(day.id);
            }}
            style={
              isSelected
                ? {
                    backgroundColor: day.color,
                    borderColor: day.color,
                    color: '#FFFFFF',
                    boxShadow: `0 2px 6px ${day.color}55`,
                  }
                : undefined
            }
          >
            {day.letter}
          </button>
        );
      })}
    </div>
  );
}
