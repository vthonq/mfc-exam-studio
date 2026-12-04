import type { AppSettings, StudioPalette, ThemeMode } from '../types';

export interface StudioPaletteMeta {
  id: StudioPalette;
  name: string;
  nameVi: string;
  tagline: string;
  theme: ThemeMode;
  metaThemeColor: string;
  swatches: [string, string, string];
}

export const DEFAULT_PALETTE: StudioPalette = 'obsidian';

export const STUDIO_PALETTES: StudioPaletteMeta[] = [
  {
    id: 'obsidian',
    name: 'Dark',
    nameVi: 'Tối',
    tagline: 'Calm dark desk',
    theme: 'dark',
    metaThemeColor: '#111113',
    swatches: ['#111113', '#18181b', '#86a3f6'],
  },
  {
    id: 'paper',
    name: 'Light',
    nameVi: 'Sáng',
    tagline: 'Calm light desk',
    theme: 'light',
    metaThemeColor: '#f7f7f5',
    swatches: ['#f7f7f5', '#ffffff', '#2f5bd3'],
  },
];

export function isStudioPalette(value: unknown): value is StudioPalette {
  // Old saved 'forest' / 'indigo' values fail here and fall back via theme.
  return value === 'obsidian' || value === 'paper';
}

export function resolvePalette(
  saved?: Partial<Pick<AppSettings, 'palette' | 'theme'>> | null,
): StudioPalette {
  if (isStudioPalette(saved?.palette)) {
    return saved.palette;
  }
  if (saved?.theme === 'light') {
    return 'paper';
  }
  if (saved?.theme === 'dark') {
    return 'obsidian';
  }
  return DEFAULT_PALETTE;
}

export function getPaletteMeta(id: StudioPalette): StudioPaletteMeta {
  return STUDIO_PALETTES.find((p) => p.id === id) ?? STUDIO_PALETTES[0];
}

export function getNextPalette(id: StudioPalette): StudioPalette {
  const idx = STUDIO_PALETTES.findIndex((p) => p.id === id);
  if (idx === -1) return DEFAULT_PALETTE;
  return STUDIO_PALETTES[(idx + 1) % STUDIO_PALETTES.length].id;
}
