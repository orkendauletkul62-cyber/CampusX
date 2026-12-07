// Theme management: five themes + system detection, persisted.
import { useEffect, useState, useCallback } from 'react';
import type { Settings } from '@/types';

export type ThemeName =
  | 'dark' | 'light' | 'forest' | 'lavender' | 'midnight'
  | 'sea-bio' | 'volcanic-amber' | 'cyber-grunge' | 'alpine-mist' | 'forest-lungs' | 'mountain-jade';

export const THEMES: { name: Settings['theme']; label: string; icon: string }[] = [
  { name: 'dark', label: 'Тёмная', icon: 'moon' },
  { name: 'light', label: 'Светлая', icon: 'sun' },
  { name: 'forest', label: 'Лес', icon: 'tree' },
  { name: 'lavender', label: 'Лаванда', icon: 'flower' },
  { name: 'midnight', label: 'Полночь', icon: 'star' },
  { name: 'sea-bio', label: 'Океан (Sea-Bio)', icon: 'globe' },
  { name: 'volcanic-amber', label: 'Янтарь (Volcanic)', icon: 'zap' },
  { name: 'cyber-grunge', label: 'Гранж (Cyber)', icon: 'layers' },
  { name: 'alpine-mist', label: 'Альпы (Mist)', icon: 'cloud' },
  { name: 'forest-lungs', label: 'Лес (Lungs)', icon: 'brain' },
  { name: 'mountain-jade', label: 'Нефрит (Jade)', icon: 'landscape' },
  { name: 'system', label: 'Система', icon: 'monitor' },
];

function systemPrefersDark(): boolean {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
}

export function resolveTheme(pref: Settings['theme']): ThemeName {
  if (pref === 'system') return systemPrefersDark() ? 'dark' : 'light';
  return pref;
}

export function useTheme(
  pref: Settings['theme'],
  onChange: (t: Settings['theme']) => void
) {
  const [active, setActive] = useState<ThemeName>(() => resolveTheme(pref));

  useEffect(() => {
    // Apply to html element for runtime theme variables access.
    document.documentElement.setAttribute('data-theme', active);
  }, [active]);

  useEffect(() => {
    setActive(resolveTheme(pref));
    if (pref === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const handler = () => setActive(resolveTheme('system'));
      mq.addEventListener?.('change', handler);
      return () => mq.removeEventListener?.('change', handler);
    }
  }, [pref]);

  const setTheme = useCallback(
    (t: Settings['theme']) => {
      onChange(t);
      setActive(resolveTheme(t));
    },
    [onChange]
  );

  return {
    active,
    setTheme,
    isDark:
      active === 'dark' ||
      active === 'midnight' ||
      active === 'cyber-grunge' ||
      active === 'sea-bio' ||
      active === 'volcanic-amber' ||
      active === 'forest-lungs' ||
      active === 'mountain-jade'
  };
}
