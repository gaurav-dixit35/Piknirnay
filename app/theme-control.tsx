'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { db } from '../src/lib/database';
import { t } from '../src/i18n/translations';

type ThemeChoice = 'day' | 'night' | 'auto';
const choices: ThemeChoice[] = ['day', 'night', 'auto'];
const readChoice = (): ThemeChoice => {
  if (typeof document === 'undefined') return 'auto';
  const match = document.cookie.match(/(?:^|; )pn-theme=(day|night|auto)/);
  return match?.[1] as ThemeChoice ?? 'auto';
};

export default function ThemeControl() {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice);
  const [locale, setLocale] = useState<'mr' | 'hi' | 'en'>('mr');
  useEffect(() => {
    const rawLocale = localStorage.getItem('pn-lang');
    let storedLocale = rawLocale;
    try { if (rawLocale) storedLocale = JSON.parse(rawLocale) as string; } catch { /* support unquoted legacy values */ }
    if (storedLocale === 'mr' || storedLocale === 'hi' || storedLocale === 'en') setLocale(storedLocale);
    const applyLocale = (value: unknown) => {
      if (typeof value !== 'string') return;
      try { value = JSON.parse(value) as string; } catch { /* support unquoted legacy values */ }
      if (value === 'mr' || value === 'hi' || value === 'en') setLocale(value);
    };
    const apply = () => {
      const resolved = choice === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day') : choice;
      document.documentElement.dataset.theme = resolved;
      document.querySelectorAll('meta[name="theme-color"]').forEach(themeMeta => {
        themeMeta.setAttribute('content', resolved === 'night' ? '#1c2420' : '#245c3a');
      });
    };
    apply();
    document.cookie = `pn-theme=${choice}; Path=/; Max-Age=31536000; SameSite=Lax`;
    localStorage.setItem('pn-theme', choice);
    void db?.settings.put({ key: 'theme', value: choice });
    const media = matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    const syncTab = (event: StorageEvent) => {
      if (event.key === 'pn-theme' && event.newValue && choices.includes(event.newValue as ThemeChoice)) setChoice(event.newValue as ThemeChoice);
      if (event.key === 'pn-lang' && event.newValue) applyLocale(event.newValue);
    };
    const syncLocale = (event: Event) => applyLocale((event as CustomEvent).detail);
    window.addEventListener('storage', syncTab);
    window.addEventListener('pn-language-change', syncLocale);
    return () => { media.removeEventListener('change', apply); window.removeEventListener('storage', syncTab); window.removeEventListener('pn-language-change', syncLocale); };
  }, [choice]);
  const label = choice === 'day' ? t[locale].themeDay : choice === 'night' ? t[locale].themeNight : t[locale].themeAuto;
  const Icon = choice === 'day' ? Sun : choice === 'night' ? Moon : Monitor;
  return <button className="theme-control" type="button" aria-label={label} title={label} data-testid="theme-toggle" onClick={() => setChoice(current => choices[(choices.indexOf(current) + 1) % choices.length])}>
    <Icon size={18}/><span>{label}</span>
  </button>;
}
