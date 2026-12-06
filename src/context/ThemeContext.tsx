import { createContext, useContext } from 'react';
import type { DayMeta } from '../constants';
import { DEFAULT_SEASON_THEME, getSeasonTheme, type SeasonTheme } from '../themes';
import type { DayOfWeek } from '../types';

interface ThemeContextValue {
  theme: SeasonTheme;
  daysMeta: DayMeta[];
  getDayMeta: (day: DayOfWeek) => DayMeta;
}

const defaultTheme = getSeasonTheme(DEFAULT_SEASON_THEME);

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  daysMeta: defaultTheme.days,
  getDayMeta: (day) => defaultTheme.days[day - 1] ?? defaultTheme.days[0],
});

export function SeasonThemeProvider({
  theme,
  children,
}: {
  theme: SeasonTheme;
  children: React.ReactNode;
}) {
  const value: ThemeContextValue = {
    theme,
    daysMeta: theme.days,
    getDayMeta: (day) => theme.days[day - 1] ?? theme.days[0],
  };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useSeasonTheme() {
  return useContext(ThemeContext);
}
