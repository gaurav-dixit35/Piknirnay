'use client';

import { useEffect, useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';

type Locale = 'mr' | 'hi' | 'en';
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

const copy = {
  mr: { offline: 'ऑफलाइन आहात. नवीन माहिती मिळणार नाही.', install: 'PikNirnay स्थापित करा', dismiss: 'स्थापनेची सूचना बंद करा' },
  hi: { offline: 'आप ऑफलाइन हैं। नई जानकारी नहीं मिलेगी।', install: 'PikNirnay इंस्टॉल करें', dismiss: 'इंस्टॉल सूचना बंद करें' },
  en: { offline: 'You are offline. New information cannot be refreshed.', install: 'Install PikNirnay', dismiss: 'Dismiss install prompt' },
} satisfies Record<Locale, { offline: string; install: string; dismiss: string }>;

function parseLocale(value: string | null): Locale {
  if (!value) return 'mr';
  try { value = JSON.parse(value) as string; } catch { /* support unquoted legacy values */ }
  return value === 'hi' || value === 'en' ? value : 'mr';
}

export default function PwaStatus() {
  const [online, setOnline] = useState(true);
  const [locale, setLocale] = useState<Locale>('mr');
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installDismissed, setInstallDismissed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOnline(navigator.onLine);
    setLocale(parseLocale(localStorage.getItem('pn-lang')));
    setInstallDismissed(localStorage.getItem('pn-install-dismissed') === 'true');
    const onlineHandler = () => setOnline(true);
    const offlineHandler = () => setOnline(false);
    const languageHandler = (event: Event) => setLocale(parseLocale((event as CustomEvent<string>).detail));
    const storageHandler = (event: StorageEvent) => {
      if (event.key === 'pn-lang') setLocale(parseLocale(event.newValue));
    };
    const installHandler = (event: Event) => {
      event.preventDefault();
      if (localStorage.getItem('pn-install-dismissed') === 'true') return;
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

  const dismissInstall = () => {
    localStorage.setItem('pn-install-dismissed', 'true');
    setInstallDismissed(true);
    setInstallPrompt(null);
  };

  return <>
    <span hidden aria-hidden="true" data-testid="pwa-status-ready" data-ready={ready}/>
    {(!online || (installPrompt && !installDismissed)) && <div className="pwa-status" role="status" aria-live="polite">
      {!online && <span><WifiOff size={16}/>{copy[locale].offline}</span>}
      {online && installPrompt && !installDismissed && <div className="pwa-install-actions"><button type="button" onClick={() => void install()}><Download size={16}/>{copy[locale].install}</button><button type="button" className="pwa-dismiss" aria-label={copy[locale].dismiss} onClick={dismissInstall}><X size={18}/></button></div>}
    </div>}
  </>;
}
