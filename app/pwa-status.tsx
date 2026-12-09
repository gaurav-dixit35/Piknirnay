'use client';

import { useEffect, useState } from 'react';
import { Download, WifiOff } from 'lucide-react';

type Locale = 'mr' | 'hi' | 'en';
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

const copy = {
  mr: { offline: 'ऑफलाइन आहात. नवीन माहिती मिळणार नाही.', install: 'PikNirnay स्थापित करा' },
  hi: { offline: 'आप ऑफलाइन हैं। नई जानकारी नहीं मिलेगी।', install: 'PikNirnay इंस्टॉल करें' },
  en: { offline: 'You are offline. New information cannot be refreshed.', install: 'Install PikNirnay' },
} satisfies Record<Locale, { offline: string; install: string }>;

function parseLocale(value: string | null): Locale {
  if (!value) return 'mr';
  try { value = JSON.parse(value) as string; } catch { /* support unquoted legacy values */ }
  return value === 'hi' || value === 'en' ? value : 'mr';
}

export default function PwaStatus() {
  const [online, setOnline] = useState(true);
  const [locale, setLocale] = useState<Locale>('mr');
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);
    setLocale(parseLocale(localStorage.getItem('pn-lang')));
    const onlineHandler = () => setOnline(true);
    const offlineHandler = () => setOnline(false);
    const languageHandler = (event: Event) => setLocale(parseLocale((event as CustomEvent<string>).detail));
    const storageHandler = (event: StorageEvent) => {
      if (event.key === 'pn-lang') setLocale(parseLocale(event.newValue));
    };
    const installHandler = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    window.addEventListener('online', onlineHandler);
    window.addEventListener('offline', offlineHandler);
    window.addEventListener('pn-language-change', languageHandler);
    window.addEventListener('storage', storageHandler);
    window.addEventListener('beforeinstallprompt', installHandler);
    setReady(true);
    return () => {
      window.removeEventListener('online', onlineHandler);
      window.removeEventListener('offline', offlineHandler);
      window.removeEventListener('pn-language-change', languageHandler);
      window.removeEventListener('storage', storageHandler);
      window.removeEventListener('beforeinstallprompt', installHandler);
    };
  }, []);

  const install = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return <>
    <span hidden aria-hidden="true" data-testid="pwa-status-ready" data-ready={ready}/>
    {(!online || installPrompt) && <div className="pwa-status" role="status" aria-live="polite">
      {!online && <span><WifiOff size={16}/>{copy[locale].offline}</span>}
      {online && installPrompt && <button type="button" onClick={() => void install()}><Download size={16}/>{copy[locale].install}</button>}
    </div>}
  </>;
}
