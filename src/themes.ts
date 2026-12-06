import type { DayMeta } from './constants';

export type SeasonThemeId = 'noel' | 'spring' | 'summer' | 'autumn' | 'classic';

export interface SeasonTheme {
  id: SeasonThemeId;
  name: string;
  emoji: string;
  tagline: string;
  ambient: 'snow' | 'petals' | 'sun' | 'leaves' | 'none';
  previewColors: [string, string, string, string];
  vars: {
    bg: string;
    outerBg: string;
    surface: string;
    surfaceSoft: string;
    surfaceWarm: string;
    border: string;
    borderStrong: string;
    ink: string;
    inkSoft: string;
    inkMuted: string;
    accent: string;
    accentDark: string;
    accentSoft: string;
    fabGradient: string;
    fabShadow: string;
    lifestyle: string;
    lifestyleBg: string;
    lifestyleText: string;
    menage: string;
    menageBg: string;
    menageText: string;
    navBg: string;
  };
  days: DayMeta[];
}

export const SEASON_THEMES: Record<SeasonThemeId, SeasonTheme> = {
  noel: {
    id: 'noel',
    name: 'Noël',
    emoji: '🎄',
    tagline: 'Ambiance sapin, houx, or & flocons',
    ambient: 'snow',
    previewColors: ['#C8464B', '#3D8361', '#D49B35', '#FBF7F2'],
    vars: {
      bg: '#FBF7F2',
      outerBg: '#EFE5DC',
      surface: '#FFFFFF',
      surfaceSoft: '#F3EAE2',
      surfaceWarm: '#FDF8F3',
      border: '#EADDD2',
      borderStrong: '#DBC8B8',
      ink: '#29201E',
      inkSoft: '#685751',
      inkMuted: '#998780',
      accent: '#C8464B',
      accentDark: '#A12F35',
      accentSoft: '#FDECEF',
      fabGradient: 'linear-gradient(135deg, #D55357 0%, #A93238 100%)',
      fabShadow: '0 8px 22px rgba(185, 55, 62, 0.36)',
      lifestyle: '#C8464B',
      lifestyleBg: '#FDEEEF',
      lifestyleText: '#962A30',
      menage: '#2F7A5B',
      menageBg: '#E9F5EF',
      menageText: '#1E5A41',
      navBg: 'rgba(255, 252, 249, 0.94)',
    },
    days: [
      { id: 1, letter: 'L', short: 'Lun', full: 'Lundi', color: '#C8464B', softBg: '#FDEEEF', border: '#EEB7BA', textDark: '#8F262B' },
      { id: 2, letter: 'M', short: 'Mar', full: 'Mardi', color: '#D49B35', softBg: '#FDF6E3', border: '#EED394', textDark: '#875F12' },
      { id: 3, letter: 'M', short: 'Mer', full: 'Mercredi', color: '#3D8361', softBg: '#EAF5EF', border: '#A5D4BC', textDark: '#1E583C' },
      { id: 4, letter: 'J', short: 'Jeu', full: 'Jeudi', color: '#4F8BB8', softBg: '#EBF3FA', border: '#A7CBE5', textDark: '#23587E' },
      { id: 5, letter: 'V', short: 'Ven', full: 'Vendredi', color: '#9D6D9F', softBg: '#F5EEF6', border: '#D4B6D6', textDark: '#633A65' },
      { id: 6, letter: 'S', short: 'Sam', full: 'Samedi', color: '#D16984', softBg: '#FCEEF2', border: '#ECB3C2', textDark: '#8B2C46' },
      { id: 7, letter: 'D', short: 'Dim', full: 'Dimanche', color: '#C57046', softBg: '#FBF0E9', border: '#E9BA9F', textDark: '#86421F' },
    ],
  },

  spring: {
    id: 'spring',
    name: 'Printemps',
    emoji: '🌸',
    tagline: 'Fleurs de cerisier & feuilles fraîches',
    ambient: 'petals',
    previewColors: ['#E27EA2', '#64B483', '#EBC454', '#FCF8FA'],
    vars: {
      bg: '#FCF8FA',
      outerBg: '#F2E8EE',
      surface: '#FFFFFF',
      surfaceSoft: '#F5ECF1',
      surfaceWarm: '#FEF9FB',
      border: '#EFE0E8',
      borderStrong: '#E2CAD7',
      ink: '#2E2329',
      inkSoft: '#6E5B65',
      inkMuted: '#9E8C95',
      accent: '#DF7A9D',
      accentDark: '#B85176',
      accentSoft: '#FCEEF3',
      fabGradient: 'linear-gradient(135deg, #EB92B1 0%, #D4678D 100%)',
      fabShadow: '0 8px 22px rgba(212, 103, 141, 0.34)',
      lifestyle: '#DF7A9D',
      lifestyleBg: '#FCEEF3',
      lifestyleText: '#9E3C60',
      menage: '#58A879',
      menageBg: '#EAF7EF',
      menageText: '#236840',
      navBg: 'rgba(255, 253, 254, 0.94)',
    },
    days: [
      { id: 1, letter: 'L', short: 'Lun', full: 'Lundi', color: '#E88DA8', softBg: '#FDF0F4', border: '#F4C2D2', textDark: '#9A3857' },
      { id: 2, letter: 'M', short: 'Mar', full: 'Mardi', color: '#EBC454', softBg: '#FEF9E5', border: '#F4DE9B', textDark: '#8C6C0F' },
      { id: 3, letter: 'M', short: 'Mer', full: 'Mercredi', color: '#64B483', softBg: '#EAF7EF', border: '#A7DCBC', textDark: '#236A40' },
      { id: 4, letter: 'J', short: 'Jeu', full: 'Jeudi', color: '#6BB0DF', softBg: '#ECF6FC', border: '#AFD7F2', textDark: '#23648F' },
      { id: 5, letter: 'V', short: 'Ven', full: 'Vendredi', color: '#B794DC', softBg: '#F4EFFB', border: '#D5C0EE', textDark: '#5F3C85' },
      { id: 6, letter: 'S', short: 'Sam', full: 'Samedi', color: '#E69A6B', softBg: '#FEF3EB', border: '#F5CBB0', textDark: '#964E22' },
      { id: 7, letter: 'D', short: 'Dim', full: 'Dimanche', color: '#61B7AE', softBg: '#EAF7F6', border: '#A7DFD9', textDark: '#1F6A62' },
    ],
  },

  summer: {
    id: 'summer',
    name: 'Été',
    emoji: '☀️',
    tagline: 'Soleil, corail & bleu lagon',
    ambient: 'sun',
    previewColors: ['#EC7D54', '#39A7A8', '#F2BE42', '#FDF9F1'],
    vars: {
      bg: '#FDF9F1',
      outerBg: '#F4EBD9',
      surface: '#FFFFFF',
      surfaceSoft: '#F7EFE1',
      surfaceWarm: '#FFFBF4',
      border: '#EFE3CE',
      borderStrong: '#E2D0B1',
      ink: '#2C251C',
      inkSoft: '#6E614E',
      inkMuted: '#9E907C',
      accent: '#EC7D54',
      accentDark: '#C85B33',
      accentSoft: '#FEF0E9',
      fabGradient: 'linear-gradient(135deg, #F5A352 0%, #EA734A 100%)',
      fabShadow: '0 8px 22px rgba(234, 115, 74, 0.36)',
      lifestyle: '#EA734A',
      lifestyleBg: '#FEF0EA',
      lifestyleText: '#A1401E',
      menage: '#349D9F',
      menageBg: '#E9F7F7',
      menageText: '#1A6365',
      navBg: 'rgba(255, 253, 249, 0.94)',
    },
    days: [
      { id: 1, letter: 'L', short: 'Lun', full: 'Lundi', color: '#F08C4B', softBg: '#FFF3E8', border: '#F8C6A2', textDark: '#9E4B15' },
      { id: 2, letter: 'M', short: 'Mar', full: 'Mardi', color: '#F0BD3C', softBg: '#FEF9E3', border: '#F6DC93', textDark: '#8F6B0B' },
      { id: 3, letter: 'M', short: 'Mer', full: 'Mercredi', color: '#4FB88A', softBg: '#E9F8F1', border: '#A2DEC3', textDark: '#1C6C49' },
      { id: 4, letter: 'J', short: 'Jeu', full: 'Jeudi', color: '#39A7C8', softBg: '#E9F6FA', border: '#9CD5E7', textDark: '#18637B' },
      { id: 5, letter: 'V', short: 'Ven', full: 'Vendredi', color: '#EC767B', softBg: '#FEEFEF', border: '#F6B8BB', textDark: '#9A2E33' },
      { id: 6, letter: 'S', short: 'Sam', full: 'Samedi', color: '#45A9A5', softBg: '#E9F7F6', border: '#9FD9D7', textDark: '#1B6865' },
      { id: 7, letter: 'D', short: 'Dim', full: 'Dimanche', color: '#E38457', softBg: '#FDF1EB', border: '#F3C1A9', textDark: '#96441E' },
    ],
  },

  autumn: {
    id: 'autumn',
    name: 'Automne',
    emoji: '🍂',
    tagline: 'Feuilles d’érable, cannelle & miel',
    ambient: 'leaves',
    previewColors: ['#C96839', '#D19438', '#6B8554', '#FAF5EE'],
    vars: {
      bg: '#FAF5EE',
      outerBg: '#EDE3D5',
      surface: '#FFFFFF',
      surfaceSoft: '#F2E9DD',
      surfaceWarm: '#FCF8F2',
      border: '#E8DAC9',
      borderStrong: '#D9C5AE',
      ink: '#2C221B',
      inkSoft: '#6C594B',
      inkMuted: '#9B897A',
      accent: '#C96839',
      accentDark: '#A34D24',
      accentSoft: '#FBEee6',
      fabGradient: 'linear-gradient(135deg, #D98143 0%, #BC582C 100%)',
      fabShadow: '0 8px 22px rgba(188, 88, 44, 0.35)',
      lifestyle: '#C96839',
      lifestyleBg: '#FBEFE8',
      lifestyleText: '#8E3E18',
      menage: '#62804F',
      menageBg: '#EEF4EA',
      menageText: '#385228',
      navBg: 'rgba(255, 252, 247, 0.94)',
    },
    days: [
      { id: 1, letter: 'L', short: 'Lun', full: 'Lundi', color: '#C96839', softBg: '#FBEFE8', border: '#EBBAA1', textDark: '#8A3C17' },
      { id: 2, letter: 'M', short: 'Mar', full: 'Mardi', color: '#D19438', softBg: '#FCF5E5', border: '#EBD09B', textDark: '#855A14' },
      { id: 3, letter: 'M', short: 'Mer', full: 'Mercredi', color: '#6B8554', softBg: '#EEF4EA', border: '#B6C9A5', textDark: '#394F26' },
      { id: 4, letter: 'J', short: 'Jeu', full: 'Jeudi', color: '#588296', softBg: '#ECF3F6', border: '#AAC6D3', textDark: '#2A4E5F' },
      { id: 5, letter: 'V', short: 'Ven', full: 'Vendredi', color: '#A35A6A', softBg: '#F8ECEF', border: '#D9AEb7', textDark: '#6C2A39' },
      { id: 6, letter: 'S', short: 'Sam', full: 'Samedi', color: '#B87654', softBg: '#F9EFEA', border: '#E1BBA8', textDark: '#7C4529' },
      { id: 7, letter: 'D', short: 'Dim', full: 'Dimanche', color: '#BC5C4B', softBg: '#FBEEEB', border: '#E6B2A8', textDark: '#823123' },
    ],
  },

  classic: {
    id: 'classic',
    name: 'Papier pastel',
    emoji: '🎨',
    tagline: 'Palette originale de votre carnet',
    ambient: 'none',
    previewColors: ['#F2A365', '#E8C547', '#6BBF8A', '#5DA9D9'],
    vars: {
      bg: '#FAF7F2',
      outerBg: '#EFEAE2',
      surface: '#FFFFFF',
      surfaceSoft: '#F4EFE7',
      surfaceWarm: '#FDF9F4',
      border: '#ECE3D8',
      borderStrong: '#DFD3C3',
      ink: '#2B2420',
      inkSoft: '#6B5F56',
      inkMuted: '#9E9187',
      accent: '#E2805B',
      accentDark: '#C86744',
      accentSoft: '#FDEFE8',
      fabGradient: 'linear-gradient(135deg, #F2A365 0%, #DF7A65 100%)',
      fabShadow: '0 8px 22px rgba(226, 128, 91, 0.38)',
      lifestyle: '#DE7A65',
      lifestyleBg: '#FDF0EC',
      lifestyleText: '#9C4230',
      menage: '#4B9D96',
      menageBg: '#EBF7F6',
      menageText: '#226660',
      navBg: 'rgba(255, 255, 255, 0.94)',
    },
    days: [
      { id: 1, letter: 'L', short: 'Lun', full: 'Lundi', color: '#F2A365', softBg: '#FFF3E8', border: '#F7CCA6', textDark: '#A05218' },
      { id: 2, letter: 'M', short: 'Mar', full: 'Mardi', color: '#E8C547', softBg: '#FEF9E3', border: '#F3DF93', textDark: '#8E6F0C' },
      { id: 3, letter: 'M', short: 'Mer', full: 'Mercredi', color: '#6BBF8A', softBg: '#EAF7EF', border: '#A7DFBC', textDark: '#236C41' },
      { id: 4, letter: 'J', short: 'Jeu', full: 'Jeudi', color: '#5DA9D9', softBg: '#EBF5FC', border: '#A4D2EE', textDark: '#1E648F' },
      { id: 5, letter: 'V', short: 'Ven', full: 'Vendredi', color: '#CBA2D6', softBg: '#F6EEF9', border: '#DFC4E8', textDark: '#6D3D7B' },
      { id: 6, letter: 'S', short: 'Sam', full: 'Samedi', color: '#DC789B', softBg: '#FCEEF3', border: '#EEB2C7', textDark: '#8F2D51' },
      { id: 7, letter: 'D', short: 'Dim', full: 'Dimanche', color: '#DE8575', softBg: '#FDF0ED', border: '#F0B9AE', textDark: '#923D2F' },
    ],
  },
};

export const SEASON_THEME_LIST: SeasonTheme[] = [
  SEASON_THEMES.noel,
  SEASON_THEMES.spring,
  SEASON_THEMES.summer,
  SEASON_THEMES.autumn,
  SEASON_THEMES.classic,
];

export const DEFAULT_SEASON_THEME: SeasonThemeId = 'noel';

export function getSeasonTheme(id?: string): SeasonTheme {
  if (id && id in SEASON_THEMES) {
    return SEASON_THEMES[id as SeasonThemeId];
  }
  return SEASON_THEMES[DEFAULT_SEASON_THEME];
}
