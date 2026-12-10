import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { Check, Cloud, MapPin } from 'lucide-react';
import { saveFarm } from '../lib/api';
import type { FarmProfileRecord } from '../lib/schemas';
import type { t } from '../i18n/translations';
import { LocalizedText } from '../i18n/locale';

type Profile = FarmProfileRecord & { village?: string; state?: string };

export default function FarmProfilePage({ profile, setProfile, tr, onStorageChange }: {
  profile: Profile;
  setProfile: Dispatch<SetStateAction<Profile>>;
  tr: typeof t.en;
  onStorageChange?: (storage: 'account' | 'device') => void;
}) {
  const [form, setForm] = useState<Profile>(profile);
  const [saving, setSaving] = useState(false);
  const [storage, setStorage] = useState<'account' | 'device' | null>(null);
  const [error, setError] = useState(false);
  const areaAcres = form.unit === 'guntha' ? Number(form.area || 0) / 40 : Number(form.area || 0);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true); setError(false); setStorage(null);
    try {
      const result = await saveFarm({ ...form, ph: form.ph === undefined ? undefined : Number(form.ph) });
      setProfile(form);
      setStorage(result.storage);
      onStorageChange?.(result.storage);
    } catch {
      setError(true);
    } finally { setSaving(false); }
  };

  return <>
    <div className="page-head"><div><span className="eyebrow"><LocalizedText source="YOUR DETAILS" /></span><h1>{tr.profile}</h1><p><LocalizedText source="Farm details can stay on this device or sync to your account after you opt in." /></p></div></div>
    <form className="panel profile-form" onSubmit={submit}>
      <div className="panel-heading"><div><h2><LocalizedText source="About your farm" /></h2><p><LocalizedText source="Only the fields you save are stored. Account sync is optional." /></p></div><span className="step-count">01 <span>/ 01</span></span></div>
      <div className="form-grid">
        <div className="profile-field"><span id="farm-state-label" className="field-label"><LocalizedText source="State" /></span><select id="farm-state" aria-labelledby="farm-state-label" value={form.state || 'Maharashtra'} onChange={event => setForm({ ...form, state: event.target.value })}><option>Maharashtra</option></select></div>
        <label>{tr.district}<select value={form.district ?? 'Pune'} onChange={event => setForm({ ...form, district: event.target.value })}>{['Pune','Nashik','Ahmednagar','Solapur','Nagpur','Amravati','Latur','Kolhapur','Jalgaon','Other'].map(value => <option key={value}>{value}</option>)}</select></label>
        <div className="profile-field"><span id="farm-taluka-label" className="field-label"><LocalizedText source="Taluka" /></span><input id="farm-taluka" aria-labelledby="farm-taluka-label" value={form.taluka ?? ''} onChange={event => setForm({ ...form, taluka: event.target.value })}/></div>
        <div className="profile-field"><span id="farm-village-label" className="field-label"><LocalizedText source="Village" /></span><input id="farm-village" aria-labelledby="farm-village-label" value={form.village ?? ''} onChange={event => setForm({ ...form, village: event.target.value })}/></div>
        <label>{tr.area}<div className="input-unit"><input type="number" min="0.1" step="0.1" value={form.area} onChange={event => setForm({ ...form, area: Number(event.target.value) })} required/><select value={form.unit} onChange={event => { const unit = event.target.value as 'acres' | 'guntha'; const area = unit === 'guntha' ? Number(form.area) * 40 : Number(form.area) / 40; setForm({ ...form, unit, area: Math.round(area * 100) / 100 }); }}><option value="acres"><LocalizedText source="acres" /></option><option value="guntha"><LocalizedText source="guntha" /></option></select></div><small className="field-help"><LocalizedText source="40 guntha = 1 acre " />{form.unit === 'guntha' && `· ${areaAcres.toFixed(2)} acres`}</small></label>
        <label>{tr.soil}<select value={form.soil ?? 'Medium black'} onChange={event => setForm({ ...form, soil: event.target.value })}>{['Medium black','Deep black','Shallow black','Red','Laterite','Sandy loam','Other'].map(value => <option key={value}>{value}</option>)}</select></label>
        <label>{tr.water}<select value={form.water ?? 'Rainfed'} onChange={event => setForm({ ...form, water: event.target.value })}>{['Rainfed','Limited irrigation','Reliable irrigation','Well','Canal','Other'].map(value => <option key={value}>{value}</option>)}</select></label>
        <label><LocalizedText source="Previous crop" /><select value={form.previous ?? 'Soybean'} onChange={event => setForm({ ...form, previous: event.target.value })}>{['Soybean','Cotton','Tur','Chana','Wheat','Jowar','Other'].map(value => <option key={value}>{value}</option>)}</select></label>
        <div className="profile-field"><span id="farm-ph-label" className="field-label"><LocalizedText source="Soil pH " /> <span className="optional"><LocalizedText source="OPTIONAL" /></span></span><input id="farm-ph" aria-labelledby="farm-ph-label" type="number" min="3.5" max="10" step="0.1" value={form.ph ?? ''} onChange={event => setForm({ ...form, ph: event.target.value ? Number(event.target.value) : undefined })} placeholder="e.g. 7.0"/></div>
      </div>
      <div className="form-bottom"><span><MapPin size={14}/><LocalizedText source="Account upload requires opt-in on the Account page." /></span><button className="btn btn-primary" type="submit" disabled={saving}>{saving ? <Cloud size={16}/> : <Check size={16}/>}<LocalizedText source={saving ? 'Saving' : tr.save} /></button></div>
      {storage && <p className="account-message" role="status">{storage === 'account' ? <LocalizedText source="Saved to your account." /> : <LocalizedText source="Saved on this device." />}</p>}
      {error && <p className="empty-state" role="alert"><LocalizedText source="Profile could not be saved to your account. Your previous saved copy is unchanged." /></p>}
    </form>
  </>;
}
