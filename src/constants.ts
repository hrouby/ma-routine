import type { DayOfWeek, DayThemesMap, Frequency } from './types';

export interface DayMeta {
  id: DayOfWeek;
  letter: string;
  short: string;
  full: string;
  color: string;
  softBg: string;
  border: string;
  textDark: string;
}

/** Colors faithfully inspired by the user's paper routine binder */
export const DAYS_META: DayMeta[] = [
  {
    id: 1,
    letter: 'L',
    short: 'Lun',
    full: 'Lundi',
    color: '#F2A365',
    softBg: '#FFF3E8',
    border: '#F7CCA6',
    textDark: '#A05218',
  },
  {
    id: 2,
    letter: 'M',
    short: 'Mar',
    full: 'Mardi',
    color: '#E8C547',
    softBg: '#FEF9E3',
    border: '#F3DF93',
    textDark: '#8E6F0C',
  },
  {
    id: 3,
    letter: 'M',
    short: 'Mer',
    full: 'Mercredi',
    color: '#6BBF8A',
    softBg: '#EAF7EF',
    border: '#A7DFBC',
    textDark: '#236C41',
  },
  {
    id: 4,
    letter: 'J',
    short: 'Jeu',
    full: 'Jeudi',
    color: '#5DA9D9',
    softBg: '#EBF5FC',
    border: '#A4D2EE',
    textDark: '#1E648F',
  },
  {
    id: 5,
    letter: 'V',
    short: 'Ven',
    full: 'Vendredi',
    color: '#CBA2D6',
    softBg: '#F6EEF9',
    border: '#DFC4E8',
    textDark: '#6D3D7B',
  },
  {
    id: 6,
    letter: 'S',
    short: 'Sam',
    full: 'Samedi',
    color: '#DC789B',
    softBg: '#FCEEF3',
    border: '#EEB2C7',
    textDark: '#8F2D51',
  },
  {
    id: 7,
    letter: 'D',
    short: 'Dim',
    full: 'Dimanche',
    color: '#DE8575',
    softBg: '#FDF0ED',
    border: '#F0B9AE',
    textDark: '#923D2F',
  },
];

export function getDayMeta(day: DayOfWeek): DayMeta {
  return DAYS_META[day - 1] ?? DAYS_META[0];
}

export const MONTHS_META = [
  { index: 1, letter: 'J', short: 'Jan', full: 'Janvier', color: '#F2A365' },
  { index: 2, letter: 'F', short: 'Fév', full: 'Février', color: '#E8C547' },
  { index: 3, letter: 'M', short: 'Mar', full: 'Mars', color: '#6BBF8A' },
  { index: 4, letter: 'A', short: 'Avr', full: 'Avril', color: '#5DA9D9' },
  { index: 5, letter: 'M', short: 'Mai', full: 'Mai', color: '#CBA2D6' },
  { index: 6, letter: 'J', short: 'Juin', full: 'Juin', color: '#DC789B' },
  { index: 7, letter: 'J', short: 'Juil', full: 'Juillet', color: '#DE8575' },
  { index: 8, letter: 'A', short: 'Août', full: 'Août', color: '#F2A365' },
  { index: 9, letter: 'S', short: 'Sep', full: 'Septembre', color: '#E8C547' },
  { index: 10, letter: 'O', short: 'Oct', full: 'Octobre', color: '#6BBF8A' },
  { index: 11, letter: 'N', short: 'Nov', full: 'Novembre', color: '#5DA9D9' },
  { index: 12, letter: 'D', short: 'Déc', full: 'Décembre', color: '#CBA2D6' },
] as const;

export const QUARTERS_META = [
  { quarter: 1, label: 'Jan / Mars', short: 'T1', color: '#F2A365', softBg: '#FFF3E8', textDark: '#A05218' },
  { quarter: 2, label: 'Avr / Juin', short: 'T2', color: '#E8C547', softBg: '#FEF9E3', textDark: '#8E6F0C' },
  { quarter: 3, label: 'Juil / Sep', short: 'T3', color: '#6BBF8A', softBg: '#EAF7EF', textDark: '#236C41' },
  { quarter: 4, label: 'Oct / Déc', short: 'T4', color: '#5DA9D9', softBg: '#EBF5FC', textDark: '#1E648F' },
] as const;

export const DEFAULT_DAY_THEMES: DayThemesMap = {
  1: 'Cuisine',
  2: 'Salon',
  3: 'Chambre parents',
  4: 'Les Salles de bains',
  5: 'Chambres enfants',
  6: 'Buanderie',
  7: 'Bureau',
};

export const FREQUENCY_LABELS: Record<Frequency, { label: string; short: string }> = {
  daily: { label: 'Quotidienne', short: 'Chaque jour' },
  weekly: { label: 'Hebdomadaire', short: 'Hebdo' },
  monthly: { label: 'Mensuelle', short: 'Mensuel' },
  quarterly: { label: 'Trimestrielle', short: 'Trimestriel' },
  once: { label: 'Ponctuelle', short: '1 fois' },
};

export const SUGGESTED_ZONES = [
  'Cuisine',
  'Salon',
  'Chambre parents',
  'Les Salles de bains',
  'Salle de bain',
  'Chambres enfants',
  'Buanderie',
  'Bureau',
  'Voiture',
  'Extérieur',
  'Administratif',
  'Bien-être',
  'Famille',
  'Courses & Repas',
];
