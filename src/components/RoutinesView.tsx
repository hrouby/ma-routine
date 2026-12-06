import { useMemo, useState } from 'react';
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Search,
} from 'lucide-react';
import { MONTHS_META, QUARTERS_META } from '../constants';
import type {
  Category,
  CategoryFilter,
  DayOfWeek,
  Frequency,
  RoutineTask,
  ScheduledDatesMap,
} from '../types';
import {
  formatFrenchDateShort,
  getQuarterFromDate,
  toMonthKey,
  toQuarterKey,
} from '../utils/dates';
import { QuickAssignBar } from './QuickAssignBar';

interface RoutinesViewProps {
  tasks: RoutineTask[];
  scheduledDates: ScheduledDatesMap;
  isCompleted: (taskId: string, periodKey: string) => boolean;
  onToggleCompletion: (taskId: string, periodKey: string) => void;
  onToggleTaskDay: (taskId: string, day: DayOfWeek) => void;
  onEditTask: (task: RoutineTask) => void;
  onOpenSchedulePicker: (task: RoutineTask) => void;
  onQuickAdd: (opts: {
    category?: Category;
    frequency?: Frequency;
  }) => void;
}

type RoutineTab = 'monthly' | 'quarterly' | 'daily' | 'weekly';

export function RoutinesView({
  tasks,
  scheduledDates,
  isCompleted,
  onToggleCompletion,
  onToggleTaskDay,
  onEditTask,
  onOpenSchedulePicker,
  onQuickAdd,
}: RoutinesViewProps) {
  const [freqTab, setFreqTab] = useState<RoutineTab>('monthly');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [search, setSearch] = useState('');
  const [year, setYear] = useState(() => new Date().getFullYear());

  const now = useMemo(() => new Date(), []);
  const currentMonth = now.getMonth() + 1;
  const currentQuarter = getQuarterFromDate(now);
  const currentYear = now.getFullYear();

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (t.frequency !== freqTab) return false;
      if (filter !== 'all' && t.category !== filter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${t.title} ${t.zone || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tasks, freqTab, filter, search]);

  // Group monthly tasks by zone (like the paper sheet: Cuisine, Salle de bain, Salon, Buanderie, Voiture)
  const groupedByZone = useMemo(() => {
    const groups = new Map<string, RoutineTask[]>();
    for (const task of filteredTasks) {
      const key = task.zone || 'Général';
      const arr = groups.get(key) || [];
      arr.push(task);
      groups.set(key, arr);
    }
    return Array.from(groups.entries());
  }, [filteredTasks]);

  const counts = useMemo(
    () => ({
      daily: tasks.filter((t) => t.frequency === 'daily').length,
      weekly: tasks.filter((t) => t.frequency === 'weekly').length,
      monthly: tasks.filter((t) => t.frequency === 'monthly').length,
      quarterly: tasks.filter((t) => t.frequency === 'quarterly').length,
    }),
    [tasks]
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Mes Routines</h1>
          <p className="page-subtitle">Catalogue complet & suivi annuel</p>
        </div>

        {(freqTab === 'monthly' || freqTab === 'quarterly') && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Année précédente"
              onClick={() => setYear((y) => y - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {year}
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Année suivante"
              onClick={() => setYear((y) => y + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Frequency Tabs */}
      <div className="segment-row" style={{ gap: 4 }}>
        {(
          [
            { id: 'monthly', label: `Mensuel (${counts.monthly})` },
            { id: 'quarterly', label: `Trim. (${counts.quarterly})` },
            { id: 'daily', label: `Jour (${counts.daily})` },
            { id: 'weekly', label: `Hebdo (${counts.weekly})` },
          ] as { id: RoutineTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`segment-btn ${freqTab === tab.id ? 'active' : ''}`}
            style={{ fontSize: 12, padding: '0 4px' }}
            onClick={() => setFreqTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Category Filter + Add */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6,
          marginBottom: 10,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'lifestyle', 'menage'] as CategoryFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`choice-chip ${filter === cat ? 'active' : ''}`}
              style={{ padding: '5px 10px', fontSize: 12 }}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'Tout' : cat === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-secondary"
          style={{ height: 32, padding: '0 10px', fontSize: 12 }}
          onClick={() =>
            onQuickAdd({
              category: filter === 'all' ? 'menage' : filter,
              frequency: freqTab,
            })
          }
        >
          <Plus size={14} />
          Nouvelle
        </button>
      </div>

      {/* Search */}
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
          placeholder="Filtrer par nom ou pièce..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* MONTHLY VIEW (12 pastel J-D dots like the paper binder!) */}
      {freqTab === 'monthly' && (
        <div>
          {groupedByZone.map(([zone, zoneTasks]) => (
            <div key={zone} style={{ marginBottom: 16 }}>
              <div className="section-header" style={{ marginTop: 6 }}>
                <div className="section-title-group">
                  <h2 className="section-title">• {zone}</h2>
                  <span className="section-badge">{zoneTasks.length}</span>
                </div>
              </div>

              <div className="task-list">
                {zoneTasks.map((task) => {
                  const planned = scheduledDates[task.id] || [];
                  const thisMonthDone = isCompleted(
                    task.id,
                    toMonthKey(year, year === currentYear ? currentMonth : 1)
                  );
                  return (
                    <div
                      key={task.id}
                      className="card"
                      style={{ padding: '11px 12px', marginBottom: 0 }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontWeight: 800,
                              fontSize: 14.5,
                              color: thisMonthDone ? 'var(--ink-soft)' : 'var(--ink)',
                            }}
                          >
                            {task.title}
                          </div>
                          {planned.length > 0 && (
                            <div className="task-meta" style={{ marginTop: 4 }}>
                              {planned.map((d) => (
                                <span key={d} className="tag tag-scheduled">
                                  📅 {formatFrenchDateShort(d)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{
                              height: 30,
                              padding: '0 9px',
                              fontSize: 11.5,
                              backgroundColor: planned.length > 0 ? '#FFF3E0' : undefined,
                              color: planned.length > 0 ? '#A65E14' : undefined,
                            }}
                            onClick={() => onOpenSchedulePicker(task)}
                          >
                            <CalendarPlus size={13} />
                            Jour
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            aria-label={`Modifier ${task.title}`}
                            onClick={() => onEditTask(task)}
                          >
                            <Pencil size={14} />
                          </button>
                        </div>
                      </div>

                      {/* 12 Months J F M A M J J A S O N D pastel dot row */}
                      <div className="month-dots-grid">
                        {MONTHS_META.map((m) => {
                          const mKey = toMonthKey(year, m.index);
                          const done = isCompleted(task.id, mKey);
                          const isCurrent = year === currentYear && m.index === currentMonth;
                          return (
                            <button
                              key={m.index}
                              type="button"
                              className="month-dot-btn"
                              title={`${task.title} — ${m.full} ${year}`}
                              aria-label={`${task.title} ${m.full} ${year}`}
                              onClick={() => onToggleCompletion(task.id, mKey)}
                              style={
                                isCurrent
                                  ? { backgroundColor: '#F5EFE7' }
                                  : undefined
                              }
                            >
                              <span
                                style={{
                                  fontSize: 9.5,
                                  fontWeight: isCurrent ? 900 : 700,
                                  color: isCurrent ? 'var(--ink)' : 'var(--ink-muted)',
                                }}
                              >
                                {m.letter}
                              </span>
                              <span
                                className="month-dot-circle"
                                style={{
                                  backgroundColor: done ? m.color : `${m.color}28`,
                                  border: isCurrent
                                    ? `2px solid ${m.color}`
                                    : `1px solid ${m.color}66`,
                                  color: '#FFFFFF',
                                }}
                              >
                                {done && <Check size={11} strokeWidth={3.2} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QUARTERLY VIEW (4 colorful pills Jan/Mars, Avr/Juin, Juil/Sep, Oct/Déc!) */}
      {freqTab === 'quarterly' && (
        <div className="task-list">
          {filteredTasks.map((task) => {
            const planned = scheduledDates[task.id] || [];
            return (
              <div
                key={task.id}
                className="card"
                style={{ padding: '12px 13px', marginBottom: 0 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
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
                      {planned.map((d) => (
                        <span key={d} className="tag tag-scheduled">
                          📅 {formatFrenchDateShort(d)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{
                        height: 30,
                        padding: '0 9px',
                        fontSize: 11.5,
                        backgroundColor: planned.length > 0 ? '#FFF3E0' : undefined,
                        color: planned.length > 0 ? '#A65E14' : undefined,
                      }}
                      onClick={() => onOpenSchedulePicker(task)}
                    >
                      <CalendarPlus size={13} />
                      Jour
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Modifier ${task.title}`}
                      onClick={() => onEditTask(task)}
                    >
                      <Pencil size={14} />
                    </button>
                  </div>
                </div>

                {/* 4 Quarterly pills */}
                <div className="quarter-pills-grid">
                  {QUARTERS_META.map((q) => {
                    const qKey = toQuarterKey(year, q.quarter);
                    const done = isCompleted(task.id, qKey);
                    const isCurrent = year === currentYear && q.quarter === currentQuarter;
                    return (
                      <button
                        key={q.quarter}
                        type="button"
                        className="quarter-pill-btn"
                        onClick={() => onToggleCompletion(task.id, qKey)}
                        style={{
                          backgroundColor: done ? q.color : q.softBg,
                          borderColor: isCurrent ? q.color : `${q.color}66`,
                          color: done ? '#FFFFFF' : q.textDark,
                        }}
                      >
                        {done && <Check size={12} strokeWidth={3} />}
                        <span>{q.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DAILY LIST */}
      {freqTab === 'daily' && (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-row" onClick={() => onEditTask(task)}>
              <div className="task-content">
                <div className="task-title">{task.title}</div>
                <div className="task-meta">
                  <span
                    className={`tag ${
                      task.category === 'lifestyle' ? 'tag-lifestyle' : 'tag-menage'
                    }`}
                  >
                    {task.category === 'lifestyle' ? '✨ Lifestyle' : '🫧 Ménage'}
                  </span>
                  <span className="tag tag-zone">Répétition tous les jours</span>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label={`Modifier ${task.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onEditTask(task);
                }}
              >
                <Pencil size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* WEEKLY LIST WITH 1-TAP DAY ASSIGN */}
      {freqTab === 'weekly' && (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <div key={task.id} className="card" style={{ padding: '12px 13px', marginBottom: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 8,
                  marginBottom: 8,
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
        </div>
      )}

      {filteredTasks.length === 0 && (
        <div className="empty-state" style={{ marginTop: 12 }}>
          <p style={{ margin: 0 }}>Aucune routine dans cette vue.</p>
        </div>
      )}
    </div>
  );
}
