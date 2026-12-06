import { useState } from 'react';
import { CalendarPlus, Trash2, X } from 'lucide-react';
import { useSeasonTheme } from '../context/ThemeContext';
import type { RoutineTask } from '../types';
import {
  addDays,
  formatFrenchDateShort,
  getIsoWeekday,
  getWeekDates,
  toDateKey,
} from '../utils/dates';

interface ScheduleDateSheetProps {
  task: RoutineTask | null;
  scheduledDates: string[];
  onClose: () => void;
  onAssignDate: (taskId: string, dateKey: string) => void;
  onUnassignDate: (taskId: string, dateKey: string) => void;
}

/**
 * Bottom sheet to quickly assign a monthly/quarterly (or any) task
 * to a specific day in 1 tap (Aujourd'hui, Demain, days of the week, or any calendar date).
 */
export function ScheduleDateSheet({
  task,
  scheduledDates,
  onClose,
  onAssignDate,
  onUnassignDate,
}: ScheduleDateSheetProps) {
  const [customDate, setCustomDate] = useState(() => toDateKey(new Date()));
  const { getDayMeta } = useSeasonTheme();

  if (!task) return null;

  const today = new Date();
  const todayKey = toDateKey(today);
  const tomorrowKey = toDateKey(addDays(today, 1));
  const weekDates = getWeekDates(today);

  const handleToggle = (dateKey: string) => {
    if (scheduledDates.includes(dateKey)) {
      onUnassignDate(task.id, dateKey);
    } else {
      onAssignDate(task.id, dateKey);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-title">
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CalendarPlus size={20} color="var(--accent-dark)" />
            Planifier un jour
          </span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            padding: '10px 12px',
            borderRadius: 14,
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            marginBottom: 14,
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 15 }}>{task.title}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>
            Assignez cette tâche à un ou plusieurs jours précis pour qu'elle apparaisse dans « Aujourd'hui ».
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Accès rapide</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`choice-chip ${scheduledDates.includes(todayKey) ? 'active' : ''}`}
              style={{ flex: 1, textAlign: 'center' }}
              onClick={() => handleToggle(todayKey)}
            >
              Aujourd'hui
            </button>
            <button
              type="button"
              className={`choice-chip ${scheduledDates.includes(tomorrowKey) ? 'active' : ''}`}
              style={{ flex: 1, textAlign: 'center' }}
              onClick={() => handleToggle(tomorrowKey)}
            >
              Demain
            </button>
          </div>
        </div>

        <div className="field-group">
          <span className="field-label">Cette semaine</span>
          <div className="day-strip" style={{ marginBottom: 4 }}>
            {weekDates.map((d) => {
              const key = toDateKey(d);
              const dow = getIsoWeekday(d);
              const meta = getDayMeta(dow);
              const selected = scheduledDates.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  className={`day-strip-btn ${selected ? 'selected' : ''}`}
                  onClick={() => handleToggle(key)}
                  style={
                    selected
                      ? {
                          backgroundColor: meta.softBg,
                          borderColor: meta.color,
                        }
                      : undefined
                  }
                >
                  <span className="day-strip-letter" style={{ color: meta.textDark }}>
                    {meta.letter}
                  </span>
                  <span
                    className="day-strip-num"
                    style={
                      selected
                        ? { backgroundColor: meta.color, color: '#FFFFFF' }
                        : { color: 'var(--ink)' }
                    }
                  >
                    {d.getDate()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="schedule-custom-date">
            Ou choisir une autre date
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              id="schedule-custom-date"
              type="date"
              className="text-input"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
            />
            <button
              type="button"
              className="btn-secondary"
              style={{ whiteSpace: 'nowrap' }}
              onClick={() => {
                if (customDate) onAssignDate(task.id, customDate);
              }}
            >
              Ajouter
            </button>
          </div>
        </div>

        {scheduledDates.length > 0 && (
          <div className="field-group">
            <span className="field-label">Jours planifiés ({scheduledDates.length})</span>
            <div className="chip-grid">
              {scheduledDates.map((dateKey) => (
                <span
                  key={dateKey}
                  className="choice-chip active"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  {formatFrenchDateShort(dateKey)}
                  <button
                    type="button"
                    aria-label={`Retirer ${dateKey}`}
                    onClick={() => onUnassignDate(task.id, dateKey)}
                    style={{ display: 'inline-flex', color: 'var(--accent-dark)' }}
                  >
                    <Trash2 size={13} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <button type="button" className="btn-primary" onClick={onClose}>
          Terminer
        </button>
      </div>
    </div>
  );
}
