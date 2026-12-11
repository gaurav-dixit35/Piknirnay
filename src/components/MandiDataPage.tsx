import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CircleHelp, RotateCcw, Volume2 } from 'lucide-react';
import { getPrices, saveFilterState } from '../lib/api';
import { crops } from '../data/crops';
import { LocalizedText } from '../i18n/locale';
import { useLocaleTranslator } from '../i18n/locale';
import type { t } from '../i18n/translations';

type Period = '6 months' | '12 months';
type GraphType = 'line' | 'bar' | 'area';
const defaults = { crop: 'soybean', market: 'Pune', period: '12 months' as Period };

export default function MandiDataPage({ tr }: { tr: typeof t.en }) {
  const tx = useLocaleTranslator();
  const [params, setParams] = useSearchParams();
  const crop = params.get('crop') ?? defaults.crop;
  const market = params.get('market') ?? defaults.market;
  const period = (params.get('period') === '6 months' ? '6 months' : '12 months') as Period;
  const [result, setResult] = useState<Awaited<ReturnType<typeof getPrices>> | null>(null);
  const [showTable, setShowTable] = useState(false);
  const [graphType, setGraphType] = useState<GraphType>('line');
  const [error, setError] = useState('');
  const cropName = crops.find(item => item.id === crop)?.name ?? crop;

  useEffect(() => {
    let active = true;
    setError('');
    getPrices({ cropId: crop, market, period }).then(value => { if (active) setResult(value); }).catch(() => { if (active) setError(tr.priceLoadError); });
    void saveFilterState('mandi', { crop, market, period });
    return () => { active = false; };
  }, [crop, market, period, tr]);

  const update = (values: Partial<typeof defaults>) => {
    const next = { crop, market, period, ...values };
    setParams({ crop: next.crop, market: next.market, period: next.period }, { replace: true });
  };
  const takeaway = useMemo(() => (result?.data.length ? tr.priceTakeaway : tr.priceEmptyTakeaway).replace('{crop}', cropName).replace('{market}', market), [result, cropName, market, tr]);
  const speak = () => {
    if (!('speechSynthesis' in window) || localStorage.getItem('pn-voice') === 'false') return;
    const utterance = new SpeechSynthesisUtterance(takeaway);
    utterance.lang = document.documentElement.lang === 'mr' ? 'mr-IN' : document.documentElement.lang === 'hi' ? 'hi-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return <>
    <div className="page-head"><div><span className="eyebrow">{tr.priceSampleEyebrow}</span><h1>{tr.mandi}</h1><p>{tr.priceSampleDescription}</p></div></div>
    <div className="demo-note" role="note"><CircleHelp size={15}/><span>{tr.priceDemoNotice}</span></div>
    <div className="filter-bar">
      <label>{tr.cropFilter}<select aria-label={tr.cropFilter} data-testid="price-crop-filter" value={crop} onChange={event => update({ crop: event.target.value })}>{crops.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>{tr.marketFilter}<select aria-label={tr.marketFilter} data-testid="price-market-filter" value={market} onChange={event => update({ market: event.target.value })}>{['Pune', 'Baramati', 'Nashik', 'Solapur', 'Ahmednagar'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>{tr.periodFilter}<select aria-label={tr.periodFilter} data-testid="price-period-filter" value={period} onChange={event => update({ period: event.target.value as Period })}><option value="6 months">{tr.sixMonths}</option><option value="12 months">{tr.twelveMonths}</option></select></label>
      <button type="button" className="btn btn-outline" data-testid="price-filter-reset" onClick={() => { setParams({ crop: defaults.crop, market: defaults.market, period: defaults.period }, { replace: true }); }}><RotateCcw size={14}/>{tr.resetFilters}</button>
    </div>
    {error && <div className="empty-state" role="alert">{error}</div>}
    {result?.demo && <div className="tag amber">{<LocalizedText source={"DEMO DATA · "} />}{result.source}{<LocalizedText source={" · Snapshot "} />}{new Date(result.retrieved_at).toLocaleDateString()}</div>}
    {result && !result.data.length && !error && <div className="empty-state" data-testid="price-empty">{tr.priceNoData}</div>}
    {result && result.data.length > 0 && <>
      <section className="panel chart-panel" aria-label={takeaway}>
        <div className="chart-heading"><div><span className="eyebrow">{tr.priceSampleLabel}</span><h2>{cropName} · {market}</h2></div>{localStorage.getItem("pn-voice") !== "false" && <button type="button" className="btn btn-outline" data-testid="price-speak" onClick={speak}><Volume2 size={16}/>{tr.listen}</button>}</div>
        <p>{takeaway}</p>
        {!showTable ? <><fieldset className="chart-view-controls"><legend className="sr-only">{tx('Market graph type')}</legend>
          {(['line', 'bar', 'area'] as const).map(type => <button type="button" key={type} className={`btn ${graphType === type ? 'btn-primary' : 'btn-outline'}`} aria-pressed={graphType === type} onClick={() => setGraphType(type)}><LocalizedText source={type === 'line' ? 'Line graph' : type === 'bar' ? 'Bar graph' : 'Area graph'} /></button>)}
        </fieldset><div className="chart-area" role="img" data-testid="price-chart" aria-label={`${graphType} graph: ${cropName} ${market}`}>
          <ResponsiveContainer width="100%" height="100%">{graphType === 'bar' ? <BarChart data={result.data} margin={{ top: 10, right: 15, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="month"/><YAxis domain={['dataMin - 300', 'dataMax + 300']}/><Tooltip formatter={(value: number) => [`₹${value}/quintal`, tr.demoTag]}/><Bar dataKey="price" fill="var(--chart-1)" radius={[5, 5, 0, 0]}/></BarChart> : graphType === 'area' ? <AreaChart data={result.data} margin={{ top: 10, right: 15, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="month"/><YAxis domain={['dataMin - 300', 'dataMax + 300']}/><Tooltip formatter={(value: number) => [`₹${value}/quintal`, tr.demoTag]}/><Area type="monotone" dataKey="price" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.18}/></AreaChart> : <LineChart data={result.data} margin={{ top: 10, right: 15, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="month"/><YAxis domain={['dataMin - 300', 'dataMax + 300']}/><Tooltip formatter={(value: number) => [`₹${value}/quintal`, tr.demoTag]}/><Line type="monotone" dataKey="price" stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 4 }}/></LineChart>}</ResponsiveContainer>
        </div></> : <div className="table-wrap"><table><thead><tr><th>{tr.month}</th><th>{tr.demoPrice}</th></tr></thead><tbody>{result.data.map(point => <tr key={point.month}><td>{point.month}</td><td>{point.price.toLocaleString('en-IN')}</td></tr>)}</tbody></table></div>}
        <button type="button" className="text-link" data-testid="price-table-toggle" onClick={() => setShowTable(value => !value)}>{showTable ? tr.showChart : tr.showTable}</button>
        <div className="chart-foot"><span>{result.source}</span><span>{tr.priceSnapshotDate}: {new Date(result.retrieved_at).toLocaleDateString()}</span><span>{tr.demoTag} · {tr.priceSampleDescription}</span></div>
      </section>
    </>}
  </>;
}
