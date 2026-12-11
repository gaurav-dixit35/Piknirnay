import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Cloud, Eye, EyeOff, LockKeyhole, LogIn, LogOut, Upload } from 'lucide-react';
import { getBackendSession, isBackendConfigured } from '../lib/backend/api-client';
import { getSupabaseBrowserClient } from '../lib/backend/browser-client';
import { hasCloudSyncConsent, setCloudSyncConsent } from '../lib/backend/cloud-consent';
import { syncLocalFarmProfileToAccount } from '../lib/api';
import { LocalizedText, useLocaleTranslator } from '../i18n/locale';
import { safeWorkspaceReturnPath } from '../lib/backend/workspace-return';

export default function AccountPage() {
  const translate = useLocaleTranslator();
  const translateRef = useRef(translate);
  translateRef.current = translate;
  const location = useLocation();
  const navigate = useNavigate();
  const returnTo = safeWorkspaceReturnPath(new URLSearchParams(location.search).get('next'));
  const configured = isBackendConfigured();
  const [session, setSession] = useState<Session | null>(null);
  const [backendReady, setBackendReady] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [syncAllowed, setSyncAllowed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabaseBrowserClient();
    let mounted = true;
    void fetch('/api/v1/health', { cache: 'no-store' }).then(response => {
      if (mounted) setBackendReady(response.ok);
    }).catch(() => { if (mounted) setBackendReady(false); });
    void getBackendSession().then(value => {
      if (!mounted) return;
      setSession(value);
      setSyncAllowed(value ? hasCloudSyncConsent(value.user.id) : false);
    }).catch(() => { if (mounted) setError(translateRef.current('Could not read your sign-in session.')); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setSyncAllowed(nextSession ? hasCloudSyncConsent(nextSession.user.id) : false);
      setPassword('');
      setShowPassword(false);
      setMessage('');
      setError('');
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, [configured]);

  useEffect(() => {
    if (session && returnTo) navigate(returnTo, { replace: true });
  }, [session, returnTo, navigate]);

  const setConsent = (allowed: boolean) => {
    if (!session) return;
    setCloudSyncConsent(session.user.id, allowed);
    setSyncAllowed(allowed);
    setMessage(translate(allowed ? 'Account sync is enabled for this account on this device.' : 'Account sync is disabled. Existing account data is unchanged.'));
    setError('');
    window.dispatchEvent(new Event('pn-account-session-change'));
  };

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!configured) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: signInError } = await getSupabaseBrowserClient().auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) throw signInError;
      setMessage(translate('Signed in. Cloud sync remains off until you enable it below.'));
      window.dispatchEvent(new Event('pn-account-session-change'));
    } catch {
      setError(translate('Sign-in failed. Check your details and try again.'));
    } finally { setBusy(false); }
  };

  const signOut = async () => {
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: signOutError } = await getSupabaseBrowserClient().auth.signOut();
      if (signOutError) throw signOutError;
      setMessage(translate('You are signed out. Device data remains on this device.'));
      window.dispatchEvent(new Event('pn-account-session-change'));
    } catch {
      setError(translate('Sign-out could not be completed. Please try again.'));
    } finally { setBusy(false); }
  };

  const uploadProfile = async () => {
    setBusy(true); setError(''); setMessage('');
    try {
      const result = await syncLocalFarmProfileToAccount();
      setMessage(translate(result ? 'Your farm profile was uploaded to your account.' : 'There is no saved farm profile to upload.'));
    } catch {
      setError(translate('The profile could not be uploaded. Your device copy is unchanged.'));
    } finally { setBusy(false); }
  };

  return <>
    <div className="page-head"><div><span className="eyebrow"><LocalizedText source="ACCOUNT AND STORAGE" /></span><h1><LocalizedText source="Account" /></h1><p><LocalizedText source="Guest mode keeps information on this device. Account sync is optional." /></p></div></div>
    {!configured ? <section className="panel account-panel" data-testid="account-not-configured">
      <div className="account-icon"><Cloud size={20}/></div><div><h2><LocalizedText source="Cloud account is not configured" /></h2><p><LocalizedText source="Supabase setup is pending. You can continue using the guest experience; your information stays in this browser." /></p><Link to="/farmer/settings" className="text-link"><LocalizedText source="Open settings" /></Link></div>
    </section> : session ? <>
      <section className="panel account-panel">
        <div className="account-icon"><Check size={20}/></div><div className="account-main"><span className="eyebrow"><LocalizedText source="SIGNED IN" /></span><h2>{session.user.email ?? session.user.id}</h2><p><LocalizedText source="Your account is ready. Device data is not uploaded automatically." /></p></div><button type="button" className="btn btn-outline" disabled={busy} onClick={signOut}><LogOut size={15}/><LocalizedText source="Sign out" /></button>
      </section>
      <section className="panel account-sync-panel">
        <div className="panel-heading"><div><h2><LocalizedText source="Optional account sync" /></h2><p><LocalizedText source="Enable this on this device to save future profile edits and new questions to your account." /></p></div><LockKeyhole size={19}/></div>
        {!backendReady && <div className="empty-state" role="status"><LocalizedText source="The backend database is not ready. Use device-only storage until setup is complete." /></div>}
        <div className="account-consent"><input id="account-sync-consent" type="checkbox" aria-labelledby="account-sync-consent-label" checked={syncAllowed} disabled={!backendReady} onChange={event => setConsent(event.target.checked)}/><span id="account-sync-consent-label"><LocalizedText source="I agree to store farm profile updates and new questions in my account. Existing local questions will not be uploaded." /></span></div>
        <div className="account-upload"><button type="button" className="btn btn-primary" disabled={busy || !syncAllowed || !backendReady} onClick={uploadProfile}><Upload size={15}/><LocalizedText source="Upload saved farm profile" /></button><small><LocalizedText source="This uploads only the current farm profile. Local question drafts remain on this device." /></small></div>
      </section>
    </> : <section className="panel account-signin-panel">
      <div className="panel-heading"><div><h2><LocalizedText source="Sign in to an existing account" /></h2><p><LocalizedText source="Ask the project owner for your account credentials and workspace role. There are no shared demo passwords." /></p></div><LogIn size={19}/></div>
      <form onSubmit={signIn} className="account-signin-form">
        <div className="account-field"><span id="account-email-label"><LocalizedText source="Email" /></span><input id="account-email" aria-labelledby="account-email-label" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)}/></div>
        <div className="account-field"><span id="account-password-label"><LocalizedText source="Password" /></span><div className="account-password-input"><input id="account-password" aria-labelledby="account-password-label" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)}/><button type="button" className="account-password-toggle" aria-label={translate(showPassword ? 'Hide password' : 'Show password')} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></div>
        <button type="submit" className="btn btn-primary" disabled={busy}><LogIn size={15}/><LocalizedText source="Sign in" /></button>
      </form>
    </section>}
    {message && <div className="account-message" role="status">{message}</div>}
    {error && <div className="empty-state" role="alert">{error}</div>}
    <div className="info-callout account-note"><LockKeyhole size={16}/><span><LocalizedText source="Sign-in enables account identity. Expert questions are stored for the account but are not dispatched to a real expert yet." /></span></div>
  </>;
}
