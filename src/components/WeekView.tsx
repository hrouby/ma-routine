import { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useSeasonTheme } from '../context/ThemeContext';
import type {
  Category,
  CategoryFilter,
  DayOfWeek,
  DayThemesMap,
  Frequency,
  RoutineTask,
} from '../types';
import { addDays, getWeekDates, toDateKey } from '../utils/dates';
import { QuickAssignBar } from './QuickAssignBar';

interface WeekViewProps {
  tasks: RoutineTask[];
  dayThemes: DayThemesMap;
  isCompleted: (taskId: string, periodKey: string) => boolean;
  onToggleCompletion: (taskId: string, periodKey: string) => void;
  onToggleTaskDay: (taskId: string, day: DayOfWeek) => void;
  onEditTask: (task: RoutineTask) => void;
  onQuickAdd: (opts: {
    category?: Category;
    frequency?: Frequency;
    day?: DayOfWeek;
  }) => void;
}

type WeekSubMode = 'assign' | 'days' | 'daily-grid';

export function WeekView({
  tasks,
  dayThemes,
  isCompleted,
  onToggleCompletion,
  onToggleTaskDay,
  onEditTask,
  onQuickAdd,
}: WeekViewProps) {
  const [subMode, setSubMode] = useState<WeekSubMode>('assign');
  const { daysMeta } = useSeasonTheme();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');
  const [showUnassignedOnly, setShowUnassignedOnly] = useState(false);
  const [weekAnchor, setWeekAnchor] = useState(() => new Date());

  const weekDates = useMemo(() => getWeekDates(weekAnchor), [weekAnchor]);
  const weekLabel = useMemo(() => {
    const first = weekDates[0];
    const last = weekDates[6];
    const fmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
    return `${fmt.format(first)} – ${fmt.format(last)}`;
  }, [weekDates]);

  const matchesFilter = (t: RoutineTask) => {
    if (filter !== 'all' && t.category !== filter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${t.title} ${t.zone || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const dailyTasks = useMemo(
    () => tasks.filter((t) => t.frequency === 'daily' && matchesFilter(t)),
    [tasks, filter, search]
  );

  const weeklyTasks = useMemo(
    () =>
      tasks.filter((t) => {
        if (t.frequency !== 'weekly') return false;
        if (!matchesFilter(t)) return false;
        if (showUnassignedOnly && (t.daysOfWeek || []).length > 0) return false;
        return true;
      }),
    [tasks, filter, search, showUnassignedOnly]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Planning Semaine</h1>
          <p className="page-subtitle">Assignez vos tâches aux jours en 1 clic</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Semaine précédente"
            onClick={() => setWeekAnchor((d) => addDays(d, -7))}
          >
            <ChevronLeft size={18} />
          </button>
          <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-soft)' }}>
            {weekLabel}
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Semaine suivante"
            onClick={() => setWeekAnchor((d) => addDays(d, 7))}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Sub-mode switcher */}
      <div className="segment-row">
        <button
          type="button"
          className={`segment-btn ${subMode === 'assign' ? 'active' : ''}`}
          onClick={() => setSubMode('assign')}
        >
          Assigner L–D
        </button>
        <button
          type="button"
          className={`segment-btn ${subMode === 'days' ? 'active' : ''}`}
          onClick={() => setSubMode('days')}
        >
          Par jour
        </button>
        <button
          type="button"
          className={`segment-btn ${subMode === 'daily-grid' ? 'active' : ''}`}
          onClick={() => setSubMode('daily-grid')}
        >
          Suivi Quotidien
        </button>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {(['all', 'lifestyle', 'menage'] as CategoryFilter[]).map((cat) => (
          <button
            key={cat}
            type="button"
            className={`choice-chip ${filter === cat ? 'active' : ''}`}
            style={{ padding: '6px 11px', fontSize: 12.5 }}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'Tout' : cat === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
          </button>
        ))}

        {subMode === 'assign' && (
          <button
            type="button"
            className={`choice-chip ${showUnassignedOnly ? 'active' : ''}`}
            style={{ padding: '6px 11px', fontSize: 12.5, marginLeft: 'auto' }}
            onClick={() => setShowUnassignedOnly((v) => !v)}
          >
            <SlidersHorizontal size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
            Sans jour
          </button>
        )}
      </div>

      {/* Search bar in Assign mode */}
      {subMode === 'assign' && (
        <div style={{ position: 'relative', marginBottom: 14 }}>
          <Search
            size={16}
            color="var(--ink-muted)"
            style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="search"
            className="text-input"
            style={{ paddingLeft: 38, height: 40, fontSize: 14 }}
            placeholder="Rechercher une tâche ou une pièce..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      {/* MODE 1: SUPER-FAST 1-TAP DAY ASSIGNER */}
      {subMode === 'assign' && (
        <div>
          <div
            style={{
              fontSize: 12.5,
              color: 'var(--ink-soft)',
              marginBottom: 10,
              padding: '8px 12px',
              background: 'var(--surface-warm)',
              border: '1px solid var(--border)',
              borderRadius: 12,
            }}
          >
            💡 Touchez les pastilles <strong>L M M J V S D</strong> sous une tâche pour l'assigner ou la déplacer d'un jour à l'autre instantanément.
          </div>

          <div className="task-list">
            {weeklyTasks.map((task) => (
              <div
                key={task.id}
                className="card"
                style={{ padding: '12px 13px', marginBottom: 0 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 9,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14.5 }}>{task.title}</div>
                    <div className="task-meta">
                      <span
                        className={`tag ${
                          task.category === 'lifestyle' ? 'tag-lifestyle' : 'tag-menage'
                        }`}
                      >
                        {task.category === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
                      </span>
                      {task.zone && <span className="tag tag-zone">{task.zone}</span>}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Modifier ${task.title}`}
                    onClick={() => onEditTask(task)}
                  >
                    <Pencil size={15} />
                  </button>
                </div>

                <QuickAssignBar
                  selectedDays={task.daysOfWeek || []}
                  onToggleDay={(day) => onToggleTaskDay(task.id, day)}
                />
              </div>
            ))}

            {weeklyTasks.length === 0 && (
              <div className="empty-state">
                <p style={{ margin: 0 }}>Aucune tâche hebdomadaire trouvée.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: VISUAL 7-DAY CARDS (like the paper binder!) */}
      {subMode === 'days' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {daysMeta.map((day, idx) => {
            const dDate = weekDates[idx];
            const dKey = toDateKey(dDate);
            const dayTasks = tasks.filter(
              (t) =>
                t.frequency === 'weekly' &&
                (t.daysOfWeek || []).includes(day.id) &&
                matchesFilter(t)
            );
            const doneCount = dayTasks.filter((t) => isCompleted(t.id, dKey)).length;

            return (
              <div
                key={day.id}
                className="card"
                style={{ padding: 0, overflow: 'hidden', marginBottom: 0 }}
              >
                {/* Colored day banner */}
                <div
                  style={{
                    backgroundColor: day.color,
                    color: '#FFFFFF',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 16,
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span>{day.full.toUpperCase()}</span>
                      <span
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          background: 'rgba(255,255,255,0.24)',
                          padding: '1px 8px',
                          borderRadius: 99,
                        }}
                      >
                        {doneCount}/{dayTasks.length}
                      </span>
                    </div>
                    {dayThemes[day.id] && (
                      <div style={{ fontSize: 12, opacity: 0.94, fontWeight: 700 }}>
                        • {dayThemes[day.id]}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={`Ajouter une tâche au ${day.full}`}
                    onClick={() =>
                      onQuickAdd({
                        category: filter === 'all' ? 'lifestyle' : filter,
                        frequency: 'weekly',
                        day: day.id,
                      })
                    }
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.25)',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Plus size={17} />
                  </button>
                </div>

                {/* Day tasks list */}
                <div style={{ padding: '8px 12px 10px' }}>
                  {dayTasks.length === 0 ? (
                    <div
                      style={{
                        fontSize: 12.5,
                        color: 'var(--ink-muted)',
                        padding: '8px 2px',
                        fontStyle: 'italic',
                      }}
                    >
                      Aucune tâche assignée à ce jour
                    </div>
                  ) : (
                    dayTasks.map((task) => {
                      const done = isCompleted(task.id, dKey);
                      return (
                        <div
                          key={task.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '7px 0',
                            borderBottom: '1px dashed #EFE8DE',
                          }}
                        >
                          <div
                            style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
                            onClick={() => onEditTask(task)}
                          >
                            <div
                              style={{
                                fontSize: 14,
                                fontWeight: 700,
                                textDecoration: done ? 'line-through' : 'none',
                                color: done ? 'var(--ink-muted)' : 'var(--ink)',
                              }}
                            >
                              {task.title}
                            </div>
                            <div style={{ display: 'flex', gap: 5, marginTop: 2 }}>
                              <span
                                style={{
                                  fontSize: 10.5,
                                  fontWeight: 800,
                                  color:
                                    task.category === 'lifestyle'
                                      ? 'var(--lifestyle-text)'
                                      : 'var(--menage-text)',
                                }}
                              >
                                {task.category === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
                              </span>
                              {task.zone && (
                                <span style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}>
                                  • {task.zone}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Paper-style colored circle on the right */}
                          <button
                            type="button"
                            className={`task-check-btn ${done ? 'checked' : ''}`}
                            aria-label={`Cocher ${task.title}`}
                            onClick={() => onToggleCompletion(task.id, dKey)}
                            style={{
                              width: 26,
                              height: 26,
                              backgroundColor: done ? day.color : day.softBg,
                              borderColor: day.color,
                              color: '#FFFFFF',
                            }}
                          >
                            {done && <Check size={14} strokeWidth={3} />}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODE 3: CLASSIC PAPER DOT TRACKER FOR DAILY TASKS (L M M J V S D) */}
      {subMode === 'daily-grid' && (
        <div className="card" style={{ padding: '14px 10px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 4px 10px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Tâches quotidiennes
            </span>
            <button
              type="button"
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: 'var(--accent-dark)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
              onClick={() =>
                onQuickAdd({
                  category: filter === 'all' ? 'lifestyle' : filter,
                  frequency: 'daily',
                })
              }
            >
              <Plus size={14} />
              Ajouter
            </button>
          </div>

          {/* Header row: Task + L M M J V S D */}
          <div
            className="dot-matrix-head"
            style={{ gridTemplateColumns: 'minmax(110px, 1fr) repeat(7, 28px)' }}
          >
            <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-muted)' }}>
              ROUTINE
            </span>
            {daysMeta.map((day) => (
              <span
                key={day.id}
                style={{
                  textAlign: 'center',
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: day.textDark,
                  backgroundColor: day.softBg,
                  borderRadius: 99,
                  padding: '2px 0',
                }}
              >
                {day.letter}
              </span>
            ))}
          </div>

          {dailyTasks.map((task) => (
            <div
              key={task.id}
              className="dot-matrix-row"
              style={{ gridTemplateColumns: 'minmax(110px, 1fr) repeat(7, 28px)' }}
            >
              <button
                type="button"
                onClick={() => onEditTask(task)}
                style={{
                  textAlign: 'left',
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--ink)',
                  paddingRight: 4,
                }}
              >
                <div>{task.title}</div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color:
                      task.category === 'lifestyle'
                        ? 'var(--lifestyle-text)'
                        : 'var(--menage-text)',
                  }}
                >
                  {task.category === 'lifestyle' ? 'Lifestyle' : 'Ménage'}
                </span>
              </button>

              {daysMeta.map((day, idx) => {
                const dKey = toDateKey(weekDates[idx]);
                const done = isCompleted(task.id, dKey);
                return (
                  <button
                    key={day.id}
                    type="button"
                    className="paper-dot"
                    aria-label={`${task.title} — ${day.full}`}
                    onClick={() => onToggleCompletion(task.id, dKey)}
                    style={{
                      backgroundColor: done ? day.color : day.softBg,
                      border: `1.5px solid ${done ? day.color : day.border}`,
                      color: '#FFFFFF',
                    }}
                  >
                    {done && <Check size={13} strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          ))}

          {dailyTasks.length === 0 && (
            <div style={{ textAlign: 'center', padding: 18, color: 'var(--ink-muted)' }}>
              Aucune routine quotidienne dans ce filtre.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
