import { useMemo, useState } from 'react';
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { useSeasonTheme } from '../context/ThemeContext';
import type {
  Category,
  CategoryFilter,
  DayOfWeek,
  DayThemesMap,
  Frequency,
  RoutineTask,
  ScheduledDatesMap,
} from '../types';
import {
  addDays,
  formatFrenchDateFull,
  getIsoWeekday,
  getMonthKeyFromDate,
  getQuarterKeyFromDate,
  getWeekDates,
  isSameDay,
  toDateKey,
} from '../utils/dates';

interface TodayViewProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  tasks: RoutineTask[];
  dayThemes: DayThemesMap;
  scheduledDates: ScheduledDatesMap;
  isCompleted: (taskId: string, periodKey: string) => boolean;
  onToggleCompletion: (taskId: string, periodKey: string) => void;
  onEditTask: (task: RoutineTask) => void;
  onQuickAdd: (opts: {
    category?: Category;
    frequency?: Frequency;
    day?: DayOfWeek;
    dateKey?: string;
  }) => void;
  onUnassignDate: (taskId: string, dateKey: string) => void;
  onOpenSchedulePicker: (task: RoutineTask) => void;
  onGoToRoutines: () => void;
  onGoToSettings: () => void;
}

export function TodayView({
  selectedDate,
  onSelectDate,
  tasks,
  dayThemes,
  scheduledDates,
  isCompleted,
  onToggleCompletion,
  onEditTask,
  onQuickAdd,
  onUnassignDate,
  onOpenSchedulePicker,
  onGoToRoutines,
  onGoToSettings,
}: TodayViewProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const { theme, daysMeta, getDayMeta } = useSeasonTheme();

  const today = useMemo(() => new Date(), []);
  const dateKey = toDateKey(selectedDate);
  const weekday = getIsoWeekday(selectedDate);
  const dayMeta = getDayMeta(weekday);
  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);
  const monthKey = getMonthKeyFromDate(selectedDate);
  const quarterKey = getQuarterKeyFromDate(selectedDate);
  const isTodaySelected = isSameDay(selectedDate, today);

  const matchesFilter = (t: RoutineTask) => filter === 'all' || t.category === filter;

  const dailyTasks = useMemo(
    () => tasks.filter((t) => t.frequency === 'daily' && matchesFilter(t)),
    [tasks, filter]
  );

  const weeklyTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.frequency === 'weekly' &&
          (t.daysOfWeek || []).includes(weekday) &&
          matchesFilter(t)
      ),
    [tasks, weekday, filter]
  );

  const scheduledExtraTasks = useMemo(
    () =>
      tasks.filter((t) => {
        if (!matchesFilter(t)) return false;
        if (t.frequency === 'once' && t.dueDate === dateKey) return true;
        if (
          (t.frequency === 'monthly' || t.frequency === 'quarterly') &&
          (scheduledDates[t.id] || []).includes(dateKey)
        ) {
          return true;
        }
        return false;
      }),
    [tasks, scheduledDates, dateKey, filter]
  );

  const getPeriodKeyForTask = (task: RoutineTask): string => {
    if (task.frequency === 'monthly') return monthKey;
    if (task.frequency === 'quarterly') return quarterKey;
    return dateKey;
  };

  const allShownTasks = [...dailyTasks, ...weeklyTasks, ...scheduledExtraTasks];
  const completedCount = allShownTasks.filter((t) =>
    isCompleted(t.id, getPeriodKeyForTask(t))
  ).length;
  const totalCount = allShownTasks.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Progress ring math
  const radius = 23;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  const getDayCompletionRatio = (d: Date) => {
    const k = toDateKey(d);
    const dow = getIsoWeekday(d);
    const mKey = getMonthKeyFromDate(d);
    const qKey = getQuarterKeyFromDate(d);

    const dayItems = tasks.filter((t) => {
      if (t.frequency === 'daily') return true;
      if (t.frequency === 'weekly') return (t.daysOfWeek || []).includes(dow);
      if (t.frequency === 'once') return t.dueDate === k;
      return (scheduledDates[t.id] || []).includes(k);
    });
    if (dayItems.length === 0) return 0;
    const done = dayItems.filter((t) => {
      const pk =
        t.frequency === 'monthly' ? mKey : t.frequency === 'quarterly' ? qKey : k;
      return isCompleted(t.id, pk);
    }).length;
    return done / dayItems.length;
  };

  const renderTaskRow = (task: RoutineTask, isScheduledFromPeriod = false) => {
    const periodKey = getPeriodKeyForTask(task);
    const done = isCompleted(task.id, periodKey);

    return (
      <div key={task.id} className={`task-row ${done ? 'done' : ''}`}>
        <button
          type="button"
          className={`task-check-btn ${done ? 'checked' : ''}`}
          aria-label={`Marquer "${task.title}" comme ${done ? 'non fait' : 'fait'}`}
          onClick={() => onToggleCompletion(task.id, periodKey)}
          style={
            done
              ? {
                  backgroundColor: dayMeta.color,
                  borderColor: dayMeta.color,
                  color: '#FFFFFF',
                }
              : { borderColor: dayMeta.border }
          }
        >
          {done && <Check size={16} strokeWidth={3} />}
        </button>

        <div className="task-content" onClick={() => onToggleCompletion(task.id, periodKey)}>
          <div className="task-title">{task.title}</div>
          <div className="task-meta">
            <span className={`tag ${task.category === 'lifestyle' ? 'tag-lifestyle' : 'tag-menage'}`}>
              {task.category === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
            </span>
            {task.zone && <span className="tag tag-zone">{task.zone}</span>}
            {task.frequency === 'monthly' && (
              <span className="tag tag-scheduled">Mensuel</span>
            )}
            {task.frequency === 'quarterly' && (
              <span className="tag tag-scheduled">Trimestriel</span>
            )}
            {task.frequency === 'once' && (
              <span className="tag tag-scheduled">Ponctuel</span>
            )}
          </div>
        </div>

        {isScheduledFromPeriod ? (
          <button
            type="button"
            className="icon-btn"
            title="Retirer de ce jour"
            aria-label="Retirer de ce jour"
            onClick={() => onUnassignDate(task.id, dateKey)}
          >
            <X size={16} />
          </button>
        ) : (
          <button
            type="button"
            className="icon-btn"
            title="Modifier ou changer les jours"
            aria-label={`Modifier ${task.title}`}
            onClick={() => onEditTask(task)}
          >
            <Pencil size={15} />
          </button>
        )}
      </div>
    );
  };

  return (
    <div>
      {/* Header with week navigation */}
      <div className="page-header">
        <div>
          <button
            type="button"
            className="season-pill-badge"
            onClick={onGoToSettings}
            title="Changer de thème de saison"
          >
            <span>{theme.emoji}</span>
            <span>Ambiance {theme.name}</span>
          </button>
          <h1 className="page-title">{isTodaySelected ? "Aujourd'hui" : dayMeta.full}</h1>
          <p className="page-subtitle">{formatFrenchDateFull(selectedDate)}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {!isTodaySelected && (
            <button
              type="button"
              className="btn-secondary"
              style={{ height: 34, padding: '0 10px', fontSize: 12 }}
              onClick={() => onSelectDate(new Date())}
            >
              <RotateCcw size={13} />
              Auj.
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label="Semaine précédente"
            onClick={() => onSelectDate(addDays(selectedDate, -7))}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Semaine suivante"
            onClick={() => onSelectDate(addDays(selectedDate, 7))}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>

      {/* 7-day interactive pastel strip */}
      <div className="day-strip">
        {weekDates.map((d, idx) => {
          const meta = daysMeta[idx];
          const selected = isSameDay(d, selectedDate);
          const isToday = isSameDay(d, today);
          const ratio = getDayCompletionRatio(d);

          return (
            <button
              key={toDateKey(d)}
              type="button"
              className={`day-strip-btn ${selected ? 'selected' : ''}`}
              onClick={() => onSelectDate(d)}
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
                    : isToday
                    ? { backgroundColor: 'var(--surface-soft)', color: 'var(--ink)' }
                    : { color: 'var(--ink)' }
                }
              >
                {d.getDate()}
              </span>
              <span
                className="day-strip-dot"
                style={{
                  backgroundColor: ratio > 0 ? meta.color : 'transparent',
                  opacity: ratio === 1 ? 1 : ratio > 0 ? 0.55 : 0,
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Daily Progress & Room Theme Banner */}
      <div
        className="progress-banner"
        style={{
          backgroundColor: dayMeta.softBg,
          borderColor: dayMeta.border,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 800,
              color: dayMeta.textDark,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            <span>{dayMeta.full}</span>
            {dayThemes[weekday] && (
              <>
                <span>•</span>
                <span>🫧 {dayThemes[weekday]}</span>
              </>
            )}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 18,
              fontWeight: 600,
              color: 'var(--ink)',
              marginTop: 3,
            }}
          >
            {completedCount === totalCount && totalCount > 0
              ? 'Bravo, journée complète ! 🎉'
              : `${completedCount} sur ${totalCount} tâches faites`}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', marginTop: 2 }}>
            {totalCount - completedCount > 0
              ? `Il reste ${totalCount - completedCount} tâche${totalCount - completedCount > 1 ? 's' : ''} pour aujourd'hui`
              : 'Tout est à jour pour ce jour'}
          </div>
        </div>

        <div className="progress-ring-wrap">
          <svg width="58" height="58" viewBox="0 0 58 58" style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx="29"
              cy="29"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="6"
            />
            <circle
              cx="29"
              cy="29"
              r={radius}
              fill="none"
              stroke={dayMeta.color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.35s ease' }}
            />
          </svg>
          <span className="progress-ring-text" style={{ color: dayMeta.textDark }}>
            {pct}%
          </span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="segment-row">
        <button
          type="button"
          className={`segment-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Tout ({allShownTasks.length})
        </button>
        <button
          type="button"
          className={`segment-btn ${filter === 'lifestyle' ? 'active lifestyle' : ''}`}
          onClick={() => setFilter('lifestyle')}
        >
          ✨ Lifestyle
        </button>
        <button
          type="button"
          className={`segment-btn ${filter === 'menage' ? 'active menage' : ''}`}
          onClick={() => setFilter('menage')}
        >
          🫧 Ménage
        </button>
      </div>

      {/* Section 1: Weekly tasks assigned to this weekday */}
      <div className="section-header" style={{ marginTop: 8 }}>
        <div className="section-title-group">
          <h2 className="section-title">Au programme du {dayMeta.full.toLowerCase()}</h2>
          <span
            className="section-badge"
            style={{ backgroundColor: dayMeta.softBg, color: dayMeta.textDark }}
          >
            {weeklyTasks.filter((t) => isCompleted(t.id, dateKey)).length}/{weeklyTasks.length}
          </span>
        </div>
        <button
          type="button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12.5,
            fontWeight: 800,
            color: dayMeta.textDark,
          }}
          onClick={() =>
            onQuickAdd({
              category: filter === 'all' ? 'lifestyle' : filter,
              frequency: 'weekly',
              day: weekday,
            })
          }
        >
          <Plus size={15} />
          Ajouter
        </button>
      </div>

      {weeklyTasks.length > 0 ? (
        <div className="task-list">{weeklyTasks.map((t) => renderTaskRow(t, false))}</div>
      ) : (
        <div className="empty-state" style={{ padding: '18px 14px' }}>
          <p style={{ margin: 0 }}>Aucune tâche hebdomadaire assignée au {dayMeta.full.toLowerCase()}.</p>
        </div>
      )}

      {/* Section 2: Scheduled Monthly / Quarterly / One-off tasks for this date */}
      <div className="section-header">
        <div className="section-title-group">
          <h2 className="section-title">Planifiées ce jour</h2>
          <span className="section-badge">{scheduledExtraTasks.length}</span>
        </div>
        <button
          type="button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12.5,
            fontWeight: 800,
            color: 'var(--accent-dark)',
          }}
          onClick={onGoToRoutines}
        >
          <CalendarPlus size={14} />
          Piocher mensuel / trim.
        </button>
      </div>

      {scheduledExtraTasks.length > 0 ? (
        <div className="task-list">
          {scheduledExtraTasks.map((t) =>
            renderTaskRow(t, t.frequency === 'monthly' || t.frequency === 'quarterly')
          )}
        </div>
      ) : (
        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '11px 14px',
            background: 'var(--surface-warm)',
          }}
        >
          <span style={{ fontSize: 12.5, color: 'var(--ink-soft)', fontWeight: 600 }}>
            Ajoutez une tâche ponctuelle ou assignez une tâche mensuelle/trimestrielle à ce jour.
          </span>
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 32, padding: '0 10px', fontSize: 12, whiteSpace: 'nowrap' }}
            onClick={() =>
              onQuickAdd({
                category: filter === 'all' ? 'lifestyle' : filter,
                frequency: 'once',
                dateKey,
              })
            }
          >
            + Ponctuelle
          </button>
        </div>
      )}

      {/* Section 3: Daily Routine */}
      <div className="section-header">
        <div className="section-title-group">
          <Sparkles size={16} color="var(--accent)" />
          <h2 className="section-title">Routine quotidienne</h2>
          <span className="section-badge">
            {dailyTasks.filter((t) => isCompleted(t.id, dateKey)).length}/{dailyTasks.length}
          </span>
        </div>
        <button
          type="button"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12.5,
            fontWeight: 800,
            color: 'var(--accent-dark)',
          }}
          onClick={() =>
            onQuickAdd({
              category: filter === 'all' ? 'lifestyle' : filter,
              frequency: 'daily',
            })
          }
        >
          <Plus size={15} />
          Ajouter
        </button>
      </div>

      {dailyTasks.length > 0 ? (
        <div className="task-list">{dailyTasks.map((t) => renderTaskRow(t, false))}</div>
      ) : (
        <div className="empty-state" style={{ padding: '18px 14px' }}>
          <p style={{ margin: 0 }}>Aucune routine quotidienne dans ce filtre.</p>
        </div>
      )}

      {/* Keep reference to onOpenSchedulePicker for future expansion */}
      <span style={{ display: 'none' }}>{String(Boolean(onOpenSchedulePicker))}</span>
    </div>
  );
}
