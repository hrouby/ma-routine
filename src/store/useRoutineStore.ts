import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_DAY_THEMES } from '../constants';
import { DEFAULT_TASKS } from '../data/defaultTasks';
import { DEFAULT_SEASON_THEME, getSeasonTheme, type SeasonThemeId } from '../themes';
import type {
  Category,
  DayOfWeek,
  Frequency,
  RoutineAppState,
  RoutineTask,
} from '../types';

const STORAGE_KEY = 'ma-routine-pwa-state-v1';

function createInitialState(): RoutineAppState {
  return {
    version: 2,
    tasks: DEFAULT_TASKS.map((t) => ({
      ...t,
      daysOfWeek: t.daysOfWeek ? [...t.daysOfWeek] : undefined,
    })),
    completions: {},
    scheduledDates: {},
    dayThemes: { ...DEFAULT_DAY_THEMES },
    seasonTheme: DEFAULT_SEASON_THEME,
    seasonalAnimations: true,
  };
}

function loadState(): RoutineAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<RoutineAppState>;
    if (!parsed || !Array.isArray(parsed.tasks)) {
      return createInitialState();
    }
    return {
      version: parsed.version ?? 2,
      tasks: parsed.tasks,
      completions: parsed.completions && typeof parsed.completions === 'object' ? parsed.completions : {},
      scheduledDates:
        parsed.scheduledDates && typeof parsed.scheduledDates === 'object' ? parsed.scheduledDates : {},
      dayThemes: {
        ...DEFAULT_DAY_THEMES,
        ...(parsed.dayThemes || {}),
      },
      seasonTheme: getSeasonTheme(parsed.seasonTheme).id,
      seasonalAnimations: parsed.seasonalAnimations !== undefined ? Boolean(parsed.seasonalAnimations) : true,
    };
  } catch {
    return createInitialState();
  }
}

export interface NewTaskInput {
  title: string;
  category: Category;
  frequency: Frequency;
  zone?: string;
  daysOfWeek?: DayOfWeek[];
  dueDate?: string;
}

export function useRoutineStore() {
  const [state, setState] = useState<RoutineAppState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  const isCompleted = useCallback(
    (taskId: string, periodKey: string): boolean => {
      return Boolean(state.completions[`${taskId}::${periodKey}`]);
    },
    [state.completions]
  );

  const toggleCompletion = useCallback((taskId: string, periodKey: string) => {
    const key = `${taskId}::${periodKey}`;
    setState((prev) => {
      const next = { ...prev.completions };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      return { ...prev, completions: next };
    });
  }, []);

  const addTask = useCallback((input: NewTaskInput) => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setState((prev) => {
      const maxOrder = prev.tasks.reduce((max, t) => Math.max(max, t.order), 0);
      const task: RoutineTask = {
        id,
        title: input.title.trim(),
        category: input.category,
        frequency: input.frequency,
        zone: input.zone?.trim() || undefined,
        daysOfWeek:
          input.frequency === 'weekly'
            ? [...(input.daysOfWeek || [])].sort((a, b) => a - b)
            : undefined,
        dueDate: input.frequency === 'once' ? input.dueDate : undefined,
        order: maxOrder + 1,
      };
      return {
        ...prev,
        tasks: [...prev.tasks, task],
      };
    });
    return id;
  }, []);

  const updateTask = useCallback((id: string, patch: Partial<NewTaskInput>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id !== id) return task;
        const nextFreq = patch.frequency ?? task.frequency;
        return {
          ...task,
          title: patch.title !== undefined ? patch.title.trim() : task.title,
          category: patch.category ?? task.category,
          frequency: nextFreq,
          zone: patch.zone !== undefined ? patch.zone.trim() || undefined : task.zone,
          daysOfWeek:
            nextFreq === 'weekly'
              ? [...(patch.daysOfWeek ?? task.daysOfWeek ?? [])].sort((a, b) => a - b)
              : undefined,
          dueDate: nextFreq === 'once' ? (patch.dueDate ?? task.dueDate) : undefined,
        };
      }),
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((prev) => {
      const nextScheduled = { ...prev.scheduledDates };
      delete nextScheduled[id];
      return {
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== id),
        scheduledDates: nextScheduled,
      };
    });
  }, []);

  const toggleTaskDay = useCallback((taskId: string, day: DayOfWeek) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const current = task.daysOfWeek ?? [];
        const exists = current.includes(day);
        const nextDays = exists
          ? current.filter((d) => d !== day)
          : [...current, day].sort((a, b) => a - b);
        return {
          ...task,
          frequency: 'weekly',
          daysOfWeek: nextDays,
        };
      }),
    }));
  }, []);

  const assignTaskToDate = useCallback((taskId: string, dateKey: string) => {
    setState((prev) => {
      const existing = prev.scheduledDates[taskId] ?? [];
      if (existing.includes(dateKey)) return prev;
      return {
        ...prev,
        scheduledDates: {
          ...prev.scheduledDates,
          [taskId]: [...existing, dateKey].sort(),
        },
      };
    });
  }, []);

  const unassignTaskFromDate = useCallback((taskId: string, dateKey: string) => {
    setState((prev) => {
      const existing = prev.scheduledDates[taskId] ?? [];
      const filtered = existing.filter((d) => d !== dateKey);
      const nextScheduled = { ...prev.scheduledDates };
      if (filtered.length === 0) {
        delete nextScheduled[taskId];
      } else {
        nextScheduled[taskId] = filtered;
      }
      return {
        ...prev,
        scheduledDates: nextScheduled,
      };
    });
  }, []);

  const updateDayTheme = useCallback((day: DayOfWeek, theme: string) => {
    setState((prev) => ({
      ...prev,
      dayThemes: {
        ...prev.dayThemes,
        [day]: theme.trim(),
      },
    }));
  }, []);

  const setSeasonTheme = useCallback((seasonTheme: SeasonThemeId) => {
    setState((prev) => ({
      ...prev,
      seasonTheme,
    }));
  }, []);

  const setSeasonalAnimations = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      seasonalAnimations: enabled,
    }));
  }, []);

  const exportData = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importData = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<RoutineAppState>;
      if (!parsed || !Array.isArray(parsed.tasks)) {
        return { ok: false, error: 'Fichier de sauvegarde invalide.' };
      }
      setState({
        version: parsed.version ?? 2,
        tasks: parsed.tasks,
        completions: parsed.completions || {},
        scheduledDates: parsed.scheduledDates || {},
        dayThemes: {
          ...DEFAULT_DAY_THEMES,
          ...(parsed.dayThemes || {}),
        },
        seasonTheme: getSeasonTheme(parsed.seasonTheme).id,
        seasonalAnimations:
          parsed.seasonalAnimations !== undefined ? Boolean(parsed.seasonalAnimations) : true,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Impossible de lire le fichier JSON.' };
    }
  }, []);

  const resetToDefaults = useCallback(() => {
    setState((prev) => ({
      ...createInitialState(),
      seasonTheme: prev.seasonTheme,
      seasonalAnimations: prev.seasonalAnimations,
    }));
  }, []);

  return {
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
  };
}
