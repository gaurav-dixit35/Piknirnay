import { useState, type FormEvent } from 'react';
import { Activity, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createExpertCase } from '../lib/api';
import type { ExpertCaseRecord } from '../lib/schemas';
import type { t } from '../i18n/translations';
import { LocalizedText, useLocaleTranslator } from '../i18n/locale';

type CaseItem = { id: string; category: string; message: string; status: string; date: string; answer?: string };

function makeRequestId() {
  return globalThis.crypto?.randomUUID?.() ?? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, part => {
    const random = Math.floor(Math.random() * 16);
    return (part === 'x' ? random : (random & 0x3) | 0x8).toString(16);
  });
}

export default function ExpertPage({ tr, cases, setCases }: {
  tr: typeof t.en;
  cases: CaseItem[];
  setCases: (update: (previous: CaseItem[]) => CaseItem[]) => void;
}) {
  const translate = useLocaleTranslator();
  const [category, setCategory] = useState('Crop choice');
  const [message, setMessage] = useState('');
  const [requestKey, setRequestKey] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (message.trim().length < 4) return;
    const idempotencyKey = requestKey ?? makeRequestId();
    setRequestKey(idempotencyKey);
    setSaving(true); setSubmitError(false); setSent(false);
    try {
      const record: ExpertCaseRecord = await createExpertCase({ category, message, idempotencyKey });
      const item: CaseItem = {
        id: `PN-${record.idempotencyKey.slice(0, 8)}`,
        category: record.category,
        message: record.message,
        status: record.status === 'sent_by_you' ? 'Submitted' : 'Pending',
        answer: record.answer,
        date: new Date(record.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      };
      setCases(previous => [item, ...previous.filter(existing => existing.id !== item.id)]);
      setMessage(''); setRequestKey(null); setSent(true);
      setTimeout(() => setSent(false), 3000);
    } catch {
      setSubmitError(true);
    } finally { setSaving(false); }
  };

  const updateMessage = (value: string) => {
    if (value !== message) setRequestKey(null);
    setMessage(value); setSubmitError(false);
  };

  return <>
    <div className="page-head"><div><span className="eyebrow">LOCAL SUPPORT</span><h1>{tr.expert}</h1><p><LocalizedText source="Questions can stay on this device or be saved to your account when account sync is enabled." /></p></div></div>
    <div className="expert-banner"><div className="expert-illustration">👩🏽‍🌾</div><div><span className="eyebrow"><LocalizedText source="A REAL PERSON CAN HELP" /></span><h2><LocalizedText source="You're not alone in this decision." /></h2><p><LocalizedText source="Your question can be saved, but expert assignment and dispatch are not connected yet." /></p></div><div className="expert-live"><i/>{<LocalizedText source=" Expert dispatch" />}<br/><small>{<LocalizedText source="Not connected" />}</small></div></div>
    <div className="expert-grid">
      <form className="panel question-form" onSubmit={send}>
        <div className="panel-heading"><div><h2><LocalizedText source="Send your question" /></h2><p><LocalizedText source="Include a little context to help us understand." /></p></div><MessageCircle size={20} className="muted-icon"/></div>
        <label><LocalizedText source="What is your question about?" /><select value={category} onChange={event => { setCategory(event.target.value); setRequestKey(null); }}>
          {['Crop choice','Soil & water','Weather','Market prices','Pest or disease','Other'].map(value => <option key={value} value={value}><LocalizedText source={value}/></option>)}
        </select></label>
        <span id="expert-question-label" className="field-label"><LocalizedText source="Your question" /></span><textarea id="expert-question" aria-labelledby="expert-question-label" value={message} onChange={event => updateMessage(event.target.value)} rows={5} minLength={4} maxLength={500} placeholder={translate('For example: I have 2 acres of rainfed land. Which crops should I consider this Kharif?')} required/>
        <div className="question-bottom"><small>{message.length}/500 <LocalizedText source="characters · saved according to your account sync choice" /></small><button className="btn btn-primary" type="submit" disabled={saving || message.trim().length < 4}><MessageCircle size={15}/>{saving ? <LocalizedText source="Saving" /> : sent ? <LocalizedText source="Submitted" /> : tr.submit}</button></div>
        {submitError && <div className="empty-state" role="alert"><LocalizedText source="Account sync failed. Your question remains in this form; retry it or change the question." /></div>}
      </form>
      <div className="panel cases-panel"><div className="panel-heading"><div><h2>{tr.cases}</h2><p><LocalizedText source="Follow questions saved on this device or account." /></p></div><span className="tag neutral">{cases.length}<LocalizedText source=" total" /></span></div>
        {cases.length ? cases.map(item => <div className="case-item" key={item.id}><div className={`case-status ${item.status === 'Answered' ? 'answered' : ''}`}>{item.status === 'Answered' ? <Check size={14}/> : <Activity size={14}/>}</div><div className="case-info"><div><b>{item.category}</b><span className={`tag ${item.status === 'Answered' ? 'green' : item.status === 'Submitted' ? 'amber' : 'neutral'}`}>{item.status}</span></div><p>{item.message}</p><small>{item.id} · {item.date}</small>{item.answer && <div className="answer-box"><b><LocalizedText source="Expert reply" /></b><p>{item.answer}</p></div>}</div></div>) : <div className="empty-state"><LocalizedText source="Your saved questions will appear here." /></div>}
      </div>
    </div>
    <div className="info-callout"><ShieldCheck size={16}/><span><LocalizedText source="Questions are not dispatched to an actual expert yet." /> <Link to="/farmer/account" className="text-link"><LocalizedText source="Account and storage settings" /></Link></span></div>
  </>;
}
