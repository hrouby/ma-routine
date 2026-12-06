import type { DayOfWeek } from '../types';

/** Format a local Date object as 'YYYY-MM-DD' */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse 'YYYY-MM-DD' safely in local timezone */
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

/** ISO weekday: 1 = Lundi .. 7 = Dimanche */
export function getIsoWeekday(date: Date): DayOfWeek {
  const jsDay = date.getDay(); // 0 = Sun, 1 = Mon .. 6 = Sat
  return (jsDay === 0 ? 7 : jsDay) as DayOfWeek;
}

export function addDays(date: Date, delta: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta, 12, 0, 0);
  return next;
}

/** Get the Monday of the week containing `date` */
export function getWeekStart(date: Date): Date {
  const dow = getIsoWeekday(date);
  return addDays(date, -(dow - 1));
}

/** Get all 7 Date objects (Lundi..Dimanche) for the week containing `date` */
export function getWeekDates(date: Date): Date[] {
  const start = getWeekStart(date);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

/** Format month completion key: 'YYYY-MM' */
export function toMonthKey(year: number, month1Based: number): string {
  return `${year}-${String(month1Based).padStart(2, '0')}`;
}

export function getMonthKeyFromDate(date: Date): string {
  return toMonthKey(date.getFullYear(), date.getMonth() + 1);
}

/** Format quarter completion key: 'YYYY-Q1' .. 'YYYY-Q4' */
export function toQuarterKey(year: number, quarter1Based: number): string {
  return `${year}-Q${quarter1Based}`;
}

export function getQuarterFromDate(date: Date): number {
  return Math.floor(date.getMonth() / 3) + 1;
}

export function getQuarterKeyFromDate(date: Date): string {
  return toQuarterKey(date.getFullYear(), getQuarterFromDate(date));
}

export function formatFrenchDateFull(date: Date): string {
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatFrenchDateShort(dateKey: string): string {
  const date = parseDateKey(dateKey);
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
