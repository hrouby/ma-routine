import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import type { ActiveTab, Category, DayOfWeek, Frequency, RoutineTask } from './types';
import { useRoutineStore, type NewTaskInput } from './store/useRoutineStore';
import { getSeasonTheme } from './themes';
import { SeasonThemeProvider } from './context/ThemeContext';
import { getIsoWeekday, toDateKey } from './utils/dates';
import { SeasonalDecor } from './components/SeasonalDecor';
import { BottomNav } from './components/BottomNav';
import { TodayView } from './components/TodayView';
import { WeekView } from './components/WeekView';
import { RoutinesView } from './components/RoutinesView';
import { SettingsView } from './components/SettingsView';
import { TaskModal } from './components/TaskModal';
import { ScheduleDateSheet } from './components/ScheduleDateSheet';

export function App() {
  const {
    state,
    isCompleted,
    toggleCompletion,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskDay,
    assignTaskToDate,
    unassignTaskFromDate,
    updateDayTheme,
    setSeasonTheme,
    setSeasonalAnimations,
    exportData,
    importData,
    resetToDefaults,
  } = useRoutineStore();

  const activeSeasonTheme = getSeasonTheme(state.seasonTheme);

  // Sync seasonal CSS variables & browser status-bar theme-color
  useEffect(() => {
    const root = document.documentElement;
    const v = activeSeasonTheme.vars;
    root.style.setProperty('--bg', v.bg);
    root.style.setProperty('--outer-bg', v.outerBg);
    root.style.setProperty('--surface', v.surface);
    root.style.setProperty('--surface-soft', v.surfaceSoft);
    root.style.setProperty('--surface-warm', v.surfaceWarm);
    root.style.setProperty('--border', v.border);
    root.style.setProperty('--border-strong', v.borderStrong);
    root.style.setProperty('--ink', v.ink);
    root.style.setProperty('--ink-soft', v.inkSoft);
    root.style.setProperty('--ink-muted', v.inkMuted);
    root.style.setProperty('--accent', v.accent);
    root.style.setProperty('--accent-dark', v.accentDark);
    root.style.setProperty('--accent-soft', v.accentSoft);
    root.style.setProperty('--fab-gradient', v.fabGradient);
    root.style.setProperty('--shadow-fab', v.fabShadow);
    root.style.setProperty('--lifestyle', v.lifestyle);
    root.style.setProperty('--lifestyle-bg', v.lifestyleBg);
    root.style.setProperty('--lifestyle-text', v.lifestyleText);
    root.style.setProperty('--menage', v.menage);
    root.style.setProperty('--menage-bg', v.menageBg);
    root.style.setProperty('--menage-text', v.menageText);
    root.style.setProperty('--nav-bg', v.navBg);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', v.bg);
    }
  }, [activeSeasonTheme]);

  const [activeTab, setActiveTab] = useState<ActiveTab>('today');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());

  const handleChangeTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Task add/edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<RoutineTask | null>(null);
  const [modalDefaults, setModalDefaults] = useState<{
    category?: Category;
    frequency?: Frequency;
    day?: DayOfWeek;
    dateKey?: string;
  }>({});

  // Schedule date picker sheet for monthly/quarterly tasks
  const [schedulingTask, setSchedulingTask] = useState<RoutineTask | null>(null);

  // Brief toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  const openQuickAdd = (opts?: {
    category?: Category;
    frequency?: Frequency;
    day?: DayOfWeek;
    dateKey?: string;
  }) => {
    setEditingTask(null);
    setModalDefaults({
      category: opts?.category ?? 'lifestyle',
      frequency: opts?.frequency ?? 'weekly',
      day: opts?.day ?? getIsoWeekday(selectedDate),
      dateKey: opts?.dateKey ?? toDateKey(selectedDate),
    });
    setModalOpen(true);
  };

  const openEditTask = (task: RoutineTask) => {
    setEditingTask(task);
    setModalDefaults({});
    setModalOpen(true);
  };

  const handleSaveTask = (input: NewTaskInput, existingId?: string) => {
    if (existingId) {
      updateTask(existingId, input);
      showToast('Tâche modifiée');
    } else {
      addTask(input);
      showToast('Tâche ajoutée !');
    }
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    showToast('Tâche supprimée');
  };

  const handleAssignDate = (taskId: string, dateKey: string) => {
    assignTaskToDate(taskId, dateKey);
    showToast('Assignée au planning !');
  };

  return (
    <SeasonThemeProvider theme={activeSeasonTheme}>
      <div className="app-shell" data-theme={activeSeasonTheme.id}>
        <SeasonalDecor
          theme={activeSeasonTheme}
          animationsEnabled={state.seasonalAnimations}
        />

        {toast && (
          <div className="toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}

      <main className="app-main">
        {activeTab === 'today' && (
          <TodayView
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            tasks={state.tasks}
            dayThemes={state.dayThemes}
            scheduledDates={state.scheduledDates}
            isCompleted={isCompleted}
            onToggleCompletion={toggleCompletion}
            onEditTask={openEditTask}
            onQuickAdd={openQuickAdd}
            onUnassignDate={unassignTaskFromDate}
            onOpenSchedulePicker={(task) => setSchedulingTask(task)}
            onGoToRoutines={() => handleChangeTab('routines')}
            onGoToSettings={() => handleChangeTab('settings')}
          />
        )}

        {activeTab === 'week' && (
          <WeekView
            tasks={state.tasks}
            dayThemes={state.dayThemes}
            isCompleted={isCompleted}
            onToggleCompletion={toggleCompletion}
            onToggleTaskDay={toggleTaskDay}
            onEditTask={openEditTask}
            onQuickAdd={openQuickAdd}
          />
        )}

        {activeTab === 'routines' && (
          <RoutinesView
            tasks={state.tasks}
            scheduledDates={state.scheduledDates}
            isCompleted={isCompleted}
            onToggleCompletion={toggleCompletion}
            onToggleTaskDay={toggleTaskDay}
            onEditTask={openEditTask}
            onOpenSchedulePicker={(task) => setSchedulingTask(task)}
            onQuickAdd={openQuickAdd}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            tasks={state.tasks}
            dayThemes={state.dayThemes}
            seasonTheme={state.seasonTheme}
            seasonalAnimations={state.seasonalAnimations}
            onChangeSeasonTheme={setSeasonTheme}
            onToggleSeasonalAnimations={setSeasonalAnimations}
            onUpdateDayTheme={updateDayTheme}
            onExportData={exportData}
            onImportData={importData}
            onResetDefaults={resetToDefaults}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Floating Quick Add Button */}
      {activeTab !== 'settings' && (
        <button
          type="button"
          className="fab"
          aria-label="Ajouter une tâche"
          onClick={() => openQuickAdd()}
        >
          <Plus size={26} strokeWidth={2.6} />
        </button>
      )}

      <BottomNav activeTab={activeTab} onChange={handleChangeTab} />

      <TaskModal
        isOpen={modalOpen}
        editingTask={editingTask}
        defaultCategory={modalDefaults.category}
        defaultFrequency={modalDefaults.frequency}
        defaultDay={modalDefaults.day}
        defaultDateKey={modalDefaults.dateKey}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />

      <ScheduleDateSheet
        task={schedulingTask}
        scheduledDates={schedulingTask ? state.scheduledDates[schedulingTask.id] || [] : []}
        onClose={() => setSchedulingTask(null)}
        onAssignDate={handleAssignDate}
        onUnassignDate={unassignTaskFromDate}
      />
      </div>
    </SeasonThemeProvider>
  );
}

export default App;
