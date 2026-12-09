import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CircleHelp, RotateCcw, Volume2 } from 'lucide-react';
import { getPrices, saveFilterState } from '../lib/api';
import { crops } from '../data/crops';

type Period = '6 months' | '12 months';
const defaults = { crop: 'soybean', market: 'Pune', period: '12 months' as Period };

export default function MandiDataPage({ tr, season }: any) {
  const [params, setParams] = useSearchParams();
  const crop = params.get('crop') ?? defaults.crop;
  const market = params.get('market') ?? defaults.market;
  const period = (params.get('period') === '6 months' ? '6 months' : '12 months') as Period;
  const [result, setResult] = useState<Awaited<ReturnType<typeof getPrices>> | null>(null);
  const [showTable, setShowTable] = useState(false);
  const [error, setError] = useState('');
  const cropName = crops.find(item => item.id === crop)?.name ?? crop;

  useEffect(() => {
    let active = true;
    setError('');
    getPrices({ cropId: crop, market, period }).then(value => { if (active) setResult(value); }).catch(() => { if (active) setError('Price data could not be loaded.'); });
    void saveFilterState('mandi', { crop, market, period });
    return () => { active = false; };
  }, [crop, market, period]);

  const update = (values: Partial<typeof defaults>) => {
    const next = { crop, market, period, ...values };
    setParams({ crop: next.crop, market: next.market, period: next.period }, { replace: true });
  };
  const takeaway = useMemo(() => result?.data.length ? `${cropName} sample monthly price history in ${market}. These values are demonstration data.` : `No price data for ${cropName} in ${market}.`, [result, cropName, market]);
  const speak = () => {
    if (!('speechSynthesis' in window) || localStorage.getItem('pn-voice') === 'false') return;
    const utterance = new SpeechSynthesisUtterance(takeaway);
    utterance.lang = document.documentElement.lang === 'mr' ? 'mr-IN' : document.documentElement.lang === 'hi' ? 'hi-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return <>
    <div className="page-head"><div><span className="eyebrow">DEMONSTRATION SNAPSHOT</span><h1>{tr.mandi}</h1><p>Historical example only. This is not today’s mandi quote.</p></div></div>
    <div className="demo-note"><CircleHelp size={15}/><span>DEMO DATA — placeholder values, not observed market prices.</span></div>
    <div className="filter-bar">
      <label>Crop<select aria-label="Crop" data-testid="price-crop-filter" value={crop} onChange={event => update({ crop: event.target.value })}>{crops.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Market<select aria-label="Market" data-testid="price-market-filter" value={market} onChange={event => update({ market: event.target.value })}>{['Pune', 'Baramati', 'Nashik', 'Solapur', 'Ahmednagar'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Period<select aria-label="Period" data-testid="price-period-filter" value={period} onChange={event => update({ period: event.target.value as Period })}><option>6 months</option><option>12 months</option></select></label>
      <button type="button" className="btn btn-outline" data-testid="price-filter-reset" onClick={() => { setParams({ crop: defaults.crop, market: defaults.market, period: defaults.period }, { replace: true }); }}><RotateCcw size={14}/>Reset</button>
    </div>
    {error && <div className="empty-state" role="alert">{error}</div>}
    {result?.demo && <div className="tag amber">DEMO DATA · {result.source} · Snapshot {new Date(result.retrieved_at).toLocaleDateString()}</div>}
    {result && !result.data.length && !error && <div className="empty-state" data-testid="price-empty">No data for this filter. Try soybean in Pune.</div>}
    {result && result.data.length > 0 && <>
      <section className="panel chart-panel" aria-label={takeaway}>
        <div className="chart-heading"><div><span className="eyebrow">₹ / QUINTAL · SAMPLE</span><h2>{cropName} in {market}</h2></div>{localStorage.getItem("pn-voice") !== "false" && <button type="button" className="btn btn-outline" data-testid="price-speak" onClick={speak}><Volume2 size={16}/>Listen</button>}</div>
        <p>{takeaway}</p>
        {!showTable ? <div className="chart-area" data-testid="price-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={result.data} margin={{ top: 10, right: 15, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="month"/><YAxis domain={['dataMin - 300', 'dataMax + 300']}/><Tooltip formatter={(value: number) => [`₹${value}/quintal`, 'DEMO DATA']}/><Line type="monotone" dataKey="price" stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 4 }}/></LineChart></ResponsiveContainer></div> : <div className="table-wrap"><table><thead><tr><th>Month</th><th>Demo price (₹/quintal)</th></tr></thead><tbody>{result.data.map(point => <tr key={point.month}><td>{point.month}</td><td>{point.price.toLocaleString('en-IN')}</td></tr>)}</tbody></table></div>}
        <button type="button" className="text-link" data-testid="price-table-toggle" onClick={() => setShowTable(value => !value)}>{showTable ? 'Show chart' : 'Show as table'}</button>
        <div className="chart-foot"><span>{result.source}</span><span>Snapshot date: {new Date(result.retrieved_at).toLocaleDateString()}</span><span>DEMO DATA · not live</span></div>
      </section>
    </>}
  </>;
}
