import { useEffect, useState } from 'react';
import { Activity, CloudSun, Droplets, MapPin, Wind } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getWeather } from '../lib/api';
import { LocalizedText, useLocaleTranslator } from '../i18n/locale';

const locations = [
  { id: 'baramati', name: { en: 'Baramati, Pune', mr: 'बारामती, पुणे', hi: 'बारामती, पुणे' }, latitude: 18.1517, longitude: 74.5777 },
  { id: 'pune', name: { en: 'Pune', mr: 'पुणे', hi: 'पुणे' }, latitude: 18.5204, longitude: 73.8567 },
  { id: 'nashik', name: { en: 'Nashik', mr: 'नाशिक', hi: 'नाशिक' }, latitude: 19.9975, longitude: 73.7898 },
  { id: 'solapur', name: { en: 'Solapur', mr: 'सोलापूर', hi: 'सोलापुर' }, latitude: 17.6599, longitude: 75.9064 },
  { id: 'ahilyanagar', name: { en: 'Ahilyanagar', mr: 'अहिल्यानगर', hi: 'अहिल्यानगर' }, latitude: 19.0948, longitude: 74.748 },
  { id: 'mumbai', name: { en: 'Mumbai', mr: 'मुंबई', hi: 'मुंबई' }, latitude: 19.086115, longitude: 72.85291 },
] as const;

type Forecast = Awaited<ReturnType<typeof getWeather>>;
type ChartView = 'temperature' | 'rainfall';

function weatherDescription(code: number) {
  if (code === 0) return 'Clear sky';
  if ([1, 2].includes(code)) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Weather conditions';
}

export default function WeatherPage({ tr, lang }: { tr: Record<string, string>; lang: 'en' | 'mr' | 'hi' }) {
  const tx = useLocaleTranslator();
  const [locationId, setLocationId] = useState<(typeof locations)[number]['id']>('baramati');
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ChartView>('temperature');
  const [attempt, setAttempt] = useState(0);
  const location = locations.find(item => item.id === locationId) ?? locations[0];
  const locale = lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  const locationName = location.name[lang];

  useEffect(() => {
    let active = true;
    setForecast(null);
    setLoading(true);
    void getWeather({ latitude: location.latitude, longitude: location.longitude, retry: attempt })
      .then(value => { if (active) setForecast(value); })
      .catch(() => { if (active) setForecast(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [location.latitude, location.longitude, attempt]);

  const points = forecast?.daily.map((day, index) => ({
    ...day,
    // Parse the provider's date-only value as UTC so the visitor's device timezone cannot shift its calendar day.
    label: new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: forecast.timezone }).format(new Date(`${day.date}T00:00:00Z`)),
    dayIndex: index,
  })) ?? [];
  const currentDescription = forecast ? weatherDescription(forecast.current.weatherCode) : '';

  return <>
    <div className="page-head"><div><span className="eyebrow">{<LocalizedText source={'LOCAL CONDITIONS'} />}</span><h1>{tr.weather}</h1><p>{<LocalizedText source={'Seven-day forecast and current conditions for your selected area.'} />}</p></div>
      <label className="weather-location"><MapPin size={16}/><span className="sr-only">{<LocalizedText source={'Choose location'} />}</span><select aria-label={tx('Choose location')} value={locationId} onChange={event => setLocationId(event.target.value as typeof locationId)}>{locations.map(item => <option key={item.id} value={item.id}>{item.name[lang]}</option>)}</select></label>
    </div>
    {forecast ? <>
      <div className="weather-hero">
        <div className="weather-now"><div><span className="eyebrow">{<LocalizedText source={'CURRENT CONDITIONS'} />}</span><h2><LocalizedText source={currentDescription}/></h2><p>{locationName} · {new Intl.DateTimeFormat(locale, { timeZone: forecast.timezone, dateStyle: 'medium', timeStyle: 'short' }).format(new Date(forecast.current.observedAt))}</p></div><div className="weather-temp"><CloudSun size={36}/><b>{Math.round(forecast.current.temperatureC)}°</b><small><LocalizedText source={'Feels like'} /> {Math.round(forecast.current.feelsLikeC)}°C</small></div></div>
        <div className="weather-stats"><div><Droplets size={16}/><span><LocalizedText source={'Humidity'} /></span><b>{Math.round(forecast.current.humidityPct)}%</b></div><div><CloudSun size={16}/><span><LocalizedText source={'Rainfall'} /></span><b>{forecast.current.precipitationMm.toLocaleString(undefined, { maximumFractionDigits: 1 })} mm</b></div><div><Wind size={16}/><span><LocalizedText source={'Wind'} /></span><b>{Math.round(forecast.current.windKmh)} km/h</b></div></div>
      </div>
      <section className="panel forecast-panel">
        <div className="chart-heading"><div><span className="eyebrow"><LocalizedText source={'NEXT 7 DAYS'} /></span><h2><LocalizedText source={'Weather forecast'} /></h2></div><fieldset className="chart-view-controls"><legend className="sr-only">{tx('Chart view')}</legend>
          <button type="button" className={`btn ${view === 'temperature' ? 'btn-primary' : 'btn-outline'}`} aria-pressed={view === 'temperature'} onClick={() => setView('temperature')}><Activity size={14}/><LocalizedText source={'Temperature'} /></button>
          <button type="button" className={`btn ${view === 'rainfall' ? 'btn-primary' : 'btn-outline'}`} aria-pressed={view === 'rainfall'} onClick={() => setView('rainfall')}><Droplets size={14}/><LocalizedText source={'Rain chance'} /></button>
        </fieldset></div>
        <div className="chart-area weather-chart" role="img" aria-label={view === 'temperature' ? tx('Seven-day minimum and maximum temperature chart') : tx('Seven-day rain probability chart')}>
          <ResponsiveContainer width="100%" height="100%">{view === 'temperature' ? <ComposedChart data={points} margin={{ top: 12, right: 16, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="label"/><YAxis unit="°C"/><Tooltip formatter={(value: number, name: string) => [`${value} °C`, name === 'minC' ? tx('Minimum') : tx('Maximum')]}/><Line type="monotone" dataKey="maxC" name={tx('Maximum')} stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 3 }}/><Line type="monotone" dataKey="minC" name={tx('Minimum')} stroke="var(--chart-2)" strokeWidth={2} dot={{ r: 3 }}/></ComposedChart> : <BarChart data={points} margin={{ top: 12, right: 16, bottom: 0, left: 0 }}><CartesianGrid strokeDasharray="3 6" vertical={false}/><XAxis dataKey="label"/><YAxis unit="%" domain={[0, 100]}/><Tooltip formatter={(value: number) => [`${value}%`, tx('Rain chance')]}/><Bar dataKey="precipitationProbabilityPct" name={tx('Rain chance')} fill="var(--chart-3)" radius={[5, 5, 0, 0]}/></BarChart>}</ResponsiveContainer>
          </div>
        <div className="forecast-row">{points.map((day, index) => <div className={`forecast-day ${index === 0 ? 'today' : ''}`} key={day.date}><small>{day.label}</small><span aria-hidden="true">{day.weatherCode >= 61 ? '🌧️' : day.weatherCode >= 51 ? '🌦️' : day.weatherCode >= 3 ? '☁️' : '☀️'}</span><b>{Math.round(day.maxC)}° / {Math.round(day.minC)}°</b><small className="rain-amount"><Droplets size={12}/>{day.precipitationProbabilityPct}%</small></div>)}</div>
        <div className="chart-foot"><span><a href={forecast.sourceUrl} target="_blank" rel="noreferrer">{forecast.source}</a> · <a href="https://www.copernicus.eu/" target="_blank" rel="noreferrer"><LocalizedText source={'Copernicus data'} /></a></span><span><LocalizedText source={'Updated'} />: {new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(forecast.retrievedAt))}</span><span><LocalizedText source={'Forecast values are estimates and can change.'} /></span></div>
      </section>
    </> : loading ? <section className="panel weather-unavailable" role="status" aria-busy="true"><CloudSun size={24}/><h2><LocalizedText source={'Loading weather forecast'} /></h2></section> : <section className="panel weather-unavailable" role="alert">
      <CloudSun size={24}/><h2><LocalizedText source={'Weather data could not be loaded'} /></h2>
      <p><LocalizedText source={'Check your connection and try again later. No sample forecast is shown as live weather.'} /></p>
      <button type="button" className="btn btn-outline" onClick={() => setAttempt(value => value + 1)}><LocalizedText source={'Retry'} /></button>
      <small><a href="https://open-meteo.com/en/terms" target="_blank" rel="noreferrer"><LocalizedText source={'Weather provider terms and attribution'} /></a></small>
    </section>}
  </>;
}
