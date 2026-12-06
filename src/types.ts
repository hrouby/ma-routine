import type { SeasonThemeId } from './themes';

export type Category = 'lifestyle' | 'menage';

export type Frequency = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'once';

/** ISO weekday: 1 = Lundi, 2 = Mardi, ..., 7 = Dimanche */
export type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface RoutineTask {
  id: string;
  title: string;
  category: Category;
  frequency: Frequency;
  /** Optional room or sub-group (e.g. "Cuisine", "Salle de bain", "Voiture") */
  zone?: string;
  /** For 'weekly' tasks: days of the week it repeats (1 = Lundi .. 7 = Dimanche) */
  daysOfWeek?: DayOfWeek[];
  /** For 'once' tasks: specific date 'YYYY-MM-DD' */
  dueDate?: string;
  /** Display sort order */
  order: number;
}

/**
 * Completions map:
 * - daily / weekly / once -> `${taskId}::${YYYY-MM-DD}`
 * - monthly -> `${taskId}::${YYYY-MM}`
 * - quarterly -> `${taskId}::${YYYY}-Q${1..4}`
 */
export type CompletionsMap = Record<string, boolean>;

/**
 * Assign monthly/quarterly tasks onto specific calendar dates ('YYYY-MM-DD')
 * so they appear right in the daily/weekly agenda!
 */
export type ScheduledDatesMap = Record<string, string[]>;

/** Editable room/zone subtitle per day for Ménage */
export type DayThemesMap = Record<DayOfWeek, string>;

export interface RoutineAppState {
  version: number;
  tasks: RoutineTask[];
  completions: CompletionsMap;
  scheduledDates: ScheduledDatesMap;
  dayThemes: DayThemesMap;
  seasonTheme: SeasonThemeId;
  seasonalAnimations: boolean;
}

export type ActiveTab = 'today' | 'week' | 'routines' | 'settings';
export type CategoryFilter = 'all' | Category;
