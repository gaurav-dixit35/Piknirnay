import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Check, RefreshCw, Send, UserRoundCheck } from 'lucide-react';
import { LocalizedText, useLocaleTranslator } from '../i18n/locale';
import { requestBackend } from '../lib/backend/api-client';

type WorkspaceRole = 'expert' | 'admin';
type RemoteCase = {
  id: string;
  farmer_id: string;
  assigned_expert_id: string | null;
  idempotency_key: string;
  category: string;
  message: string;
  status: 'submitted' | 'assigned' | 'answered' | 'closed';
  expert_reply: string | null;
  created_at: string;
};

export default function ProtectedCasesWorkspace({ role }: { role: WorkspaceRole }) {
  const translate = useLocaleTranslator();
  const [cases, setCases] = useState<RemoteCase[]>([]);
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [expertIds, setExpertIds] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadCases = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await requestBackend<{ data: RemoteCase[] }>('/api/v1/expert-cases');
      setCases(response.data);
    } catch {
      setError(translate('Could not load cases. Check your access and connection, then retry.'));
    } finally {
      setLoading(false);
    }
  }, [translate]);

  useEffect(() => { void loadCases(); }, [loadCases]);

  const assign = async (event: FormEvent<HTMLFormElement>, item: RemoteCase) => {
    event.preventDefault();
    const assignedExpertId = expertIds[item.id]?.trim();
    if (!assignedExpertId) return;
    setBusyId(item.id); setError(''); setMessage('');
    try {
      const response = await requestBackend<{ data: RemoteCase }>(`/api/v1/expert-cases/${item.id}`, {
        method: 'PUT', body: JSON.stringify({ assignedExpertId }),
      });
      setCases(previous => previous.map(current => current.id === item.id ? response.data : current));
      setMessage(translate('Case assigned to the expert account.'));
    } catch {
      setError(translate('Assignment failed. Check the expert account UUID and your admin access.'));
    } finally { setBusyId(''); }
  };

  const respond = async (event: Pick<FormEvent<HTMLFormElement>, 'preventDefault'>, item: RemoteCase, close = false) => {
    event.preventDefault();
    const expertReply = replies[item.id]?.trim();
    if (!close && !expertReply) return;
    setBusyId(item.id); setError(''); setMessage('');
    try {
      const response = await requestBackend<{ data: RemoteCase }>(`/api/v1/expert-cases/${item.id}`, {
        method: 'PATCH', body: JSON.stringify({ status: close ? 'closed' : 'answered', ...(close ? {} : { expertReply }) }),
      });
      setCases(previous => previous.map(current => current.id === item.id ? response.data : current));
      setReplies(previous => ({ ...previous, [item.id]: '' }));
      setMessage(translate(close ? 'Case closed.' : 'Reply saved to the farmer case.'));
    } catch {
      setError(translate('Your response could not be saved. The case was not changed.'));
    } finally { setBusyId(''); }
  };

  return <>
    <div className="page-head"><div><span className="eyebrow"><LocalizedText source={role === 'admin' ? 'ADMIN WORKSPACE · LIVE CASES' : 'EXPERT WORKSPACE · ASSIGNED CASES'} /></span><h1><LocalizedText source={role === 'admin' ? 'Expert case assignment' : 'Assigned farmer cases'} /></h1><p><LocalizedText source={role === 'admin' ? 'Assign open cases to an account that already has the expert role.' : 'Review cases assigned to your account and send a response.'} /></p></div><button className="btn btn-outline" type="button" onClick={() => void loadCases()} disabled={loading}><RefreshCw size={15}/><LocalizedText source="Refresh" /></button></div>
    {error && <div className="empty-state" role="alert">{error}</div>}
    {message && <div className="account-message" role="status">{message}</div>}
    {loading ? <div className="panel empty-state" role="status"><LocalizedText source="Loading cases" /></div> : cases.length === 0 ? <div className="panel empty-state"><LocalizedText source="No cases are available to this account." /></div> : <div className="protected-case-list">
      {cases.map(item => <article className="panel protected-case" key={item.id}>
        <div className="protected-case-heading"><div><span className="eyebrow"><LocalizedText source={item.category} /></span><h2><LocalizedText source={item.status} /></h2></div><small>{new Date(item.created_at).toLocaleDateString()}</small></div>
        <p className="protected-case-question">{item.message}</p>
        {role === 'admin' && item.status !== 'answered' && item.status !== 'closed' && <form className="protected-case-action" onSubmit={event => void assign(event, item)}>
          <span id={`expert-id-label-${item.id}`} className="field-label"><LocalizedText source="Expert account UUID" /></span>
          <div><input id={`expert-id-${item.id}`} aria-labelledby={`expert-id-label-${item.id}`} value={expertIds[item.id] ?? item.assigned_expert_id ?? ''} onChange={event => setExpertIds(previous => ({ ...previous, [item.id]: event.target.value }))} placeholder="00000000-0000-0000-0000-000000000000" required/><button type="submit" className="btn btn-primary" disabled={busyId === item.id}><UserRoundCheck size={15}/><LocalizedText source="Assign" /></button></div>
        </form>}
        {role === 'expert' && item.status !== 'answered' && item.status !== 'closed' && <form className="protected-case-action" onSubmit={event => void respond(event, item)}>
          <span id={`reply-label-${item.id}`} className="field-label"><LocalizedText source="Response to farmer" /></span>
          <textarea id={`reply-${item.id}`} aria-labelledby={`reply-label-${item.id}`} value={replies[item.id] ?? ''} onChange={event => setReplies(previous => ({ ...previous, [item.id]: event.target.value }))} maxLength={2000} required/>
          <div><button type="submit" className="btn btn-primary" disabled={busyId === item.id}><Send size={15}/><LocalizedText source="Save reply" /></button><button type="button" className="btn btn-outline" disabled={busyId === item.id} onClick={() => void respond({ preventDefault() {} }, item, true)}><Check size={15}/><LocalizedText source="Close case" /></button></div>
        </form>}
        {item.expert_reply && <div className="answer-box"><b><LocalizedText source="Expert reply" /></b><p>{item.expert_reply}</p></div>}
      </article>)}
    </div>}
  </>;
}
