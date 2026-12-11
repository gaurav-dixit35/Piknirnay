import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isBackendConfigured, requestBackend } from '../lib/backend/api-client';
import { LocalizedText } from '../i18n/locale';
import ProtectedCasesWorkspace from './ProtectedCasesWorkspace';
import { safeWorkspaceReturnPath } from '../lib/backend/workspace-return';

type WorkspaceRole = 'expert' | 'admin';
type GateState = 'demo' | 'loading' | 'allowed' | 'signed_out' | 'forbidden' | 'unavailable';

/** Keep the prototype workspace available locally, but require a server-verified role once a backend is configured. */
export default function WorkspaceGate({ requiredRole, children }: { requiredRole: WorkspaceRole; children: ReactNode }) {
  const configured = isBackendConfigured();
  const location = useLocation();
  const [state, setState] = useState<GateState>(configured ? 'loading' : 'demo');

  useEffect(() => {
    if (!configured) {
      setState('demo');
      return;
    }
    let active = true;
    void requestBackend<{ data: { roles: string[] } }>('/api/v1/me')
      .then(result => {
        if (active) setState(result.data.roles.includes(requiredRole) || result.data.roles.includes('admin') ? 'allowed' : 'forbidden');
      })
      .catch(error => {
        if (!active) return;
        const status = typeof error === 'object' && error !== null && 'status' in error ? error.status : undefined;
        setState(status === 401 ? 'signed_out' : 'unavailable');
      });
    return () => { active = false; };
  }, [configured, requiredRole]);

  if (state === 'demo') return <>{children}</>;
  if (state === 'allowed') return <ProtectedCasesWorkspace role={requiredRole} />;
  if (state === 'loading') return <div className="panel empty-state" role="status"><LocalizedText source="Checking your workspace access…" /></div>;
  if (state === 'signed_out') {
    const requestedWorkspace = safeWorkspaceReturnPath(`${location.pathname}${location.search}${location.hash}`);
    const accountPath = requestedWorkspace ? `/farmer/account?next=${encodeURIComponent(requestedWorkspace)}` : '/farmer/account';
    return <section className="panel empty-state" role="alert"><p><LocalizedText source="Sign in with an authorized workspace account to continue." /></p><Link className="btn btn-primary" to={accountPath}><LocalizedText source="Open account" /></Link></section>;
  }
  if (state === 'forbidden') return <div className="panel empty-state" role="alert"><LocalizedText source="Your account does not have permission to open this workspace." /></div>;
  return <div className="panel empty-state" role="alert"><LocalizedText source="Workspace access could not be verified. Check the backend connection and try again." /></div>;
}
