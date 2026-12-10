import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, CircleHelp } from 'lucide-react';
import { findReviewedSowingWindow } from '../../backend/calendar/catalog';
import { crops } from '../data/crops';
import { LocalizedText, useLocaleTranslator } from '../i18n/locale';

type Season = 'Kharif' | 'Rabi';
type FarmLocation = { district?: string; taluka?: string };

const isSeason = (value: string | null): value is Season => value === 'Kharif' || value === 'Rabi';

function formatDate(value: string) {
  return new Intl.DateTimeFormat(document.documentElement.lang || 'en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(`${value}T12:00:00`));
}

export default function SowingCalendarPage({
  tr,
  season,
  setSeason,
  profile,
}: {
  tr: Record<string, string>;
  season: Season;
  setSeason: (season: Season) => void;
  profile: FarmLocation;
}) {
  const [params, setParams] = useSearchParams();
  const translate = useLocaleTranslator();
  const selectedSeason = isSeason(params.get('season')) ? params.get('season') as Season : season;
  const cropOptions = crops.filter(crop => crop.season === selectedSeason);
  const selectedCrop = cropOptions.find(crop => crop.id === params.get('crop')) ?? cropOptions[0];
  const district = (params.get('district') ?? profile.district ?? '').trim();
  const taluka = (params.get('taluka') ?? profile.taluka ?? '').trim();
  const year = new Date().getFullYear();

  useEffect(() => {
    if (season !== selectedSeason) setSeason(selectedSeason);
  }, [season, selectedSeason, setSeason]);

  const window = useMemo(() => findReviewedSowingWindow({
    cropId: selectedCrop?.id ?? '',
    season: selectedSeason,
    district,
    taluka,
    year,
  }), [selectedCrop?.id, selectedSeason, district, taluka, year]);

  const update = (values: Partial<{ season: Season; crop: string; district: string; taluka: string }>) => {
    const nextSeason = values.season ?? selectedSeason;
    const nextCrop = values.crop ?? (nextSeason === selectedSeason ? selectedCrop?.id : crops.find(crop => crop.season === nextSeason)?.id);
    setSeason(nextSeason);
    setParams({
      season: nextSeason,
      crop: nextCrop ?? '',
      district: values.district ?? district,
      taluka: values.taluka ?? taluka,
    }, { replace: true });
  };

  return <>
    <div className="page-head">
      <div>
        <span className="eyebrow"><LocalizedText source="CROP AND LOCATION CALENDAR" /></span>
        <h1>{tr.calendar}</h1>
        <p><LocalizedText source="Choose the crop and farm location to check for reviewed sowing dates." /></p>
      </div>
    </div>

    <div className="filter-bar calendar-filters">
      <label><LocalizedText source="Season" /><select aria-label={translate('Season')} value={selectedSeason} onChange={event => {
        const next = event.target.value as Season;
        update({ season: next });
      }}>
        <option value="Kharif">Kharif</option>
        <option value="Rabi">Rabi</option>
      </select></label>
      <label><LocalizedText source="Crop" /><select aria-label={translate('Crop')} value={selectedCrop?.id ?? ''} onChange={event => update({ crop: event.target.value })}>
        {cropOptions.map(crop => <option key={crop.id} value={crop.id}>{crop.name} · {crop.local}</option>)}
      </select></label>
      <label><LocalizedText source="District" /><input aria-label={translate('District')} autoComplete="address-level2" value={district} onChange={event => update({ district: event.target.value })} /></label>
      <label><LocalizedText source="Taluka" /><input aria-label={translate('Taluka')} autoComplete="address-level3" value={taluka} onChange={event => update({ taluka: event.target.value })} /></label>
    </div>

    {!district && <div className="empty-state" role="status"><LocalizedText source="Add your district in Farm Profile to check local calendar coverage." /> <Link to="/farmer/farm-profile" className="text-link"><LocalizedText source="Open Farm Profile" /> <ArrowRight size={14}/></Link></div>}

    {district && !window && <section className="panel calendar-panel calendar-unavailable" data-testid="sowing-calendar-empty">
      <div className="calendar-unavailable-icon"><CalendarDays size={21}/></div>
      <div>
        <span className="eyebrow"><LocalizedText source="NO REVIEWED WINDOW" /> · {year}</span>
        <h2>{selectedCrop?.name} · {selectedSeason}</h2>
        <p>{district}{taluka ? ` · ${taluka}` : ''}</p>
        <div className="calendar-coverage-note"><CircleHelp size={16}/><span><LocalizedText source="There is no current source-backed and agronomist-reviewed sowing window for this crop and location. No dates are being suggested." /></span></div>
      </div>
    </section>}

    {window && <section className="panel calendar-panel" data-testid="sowing-calendar-result">
      <div className="calendar-head">
        <div>
          <span className="eyebrow"><LocalizedText source="REVIEWED SOWING WINDOW" /> · {year}</span>
          <h2>{selectedCrop?.name} · {window.district}{window.taluka ? ` · ${window.taluka}` : ''}</h2>
          <p><LocalizedText source="Use local rainfall and soil moisture to make the final timing decision." /></p>
        </div>
        <span className="tag green"><LocalizedText source="Reviewed" /></span>
      </div>
      <div className="sowing-window-dates">
        <div><small><LocalizedText source="Earliest" /></small><b>{formatDate(window.earliestStart)}</b></div>
        <div className="sowing-preferred"><small><LocalizedText source="Preferred window" /></small><b>{formatDate(window.preferredStart)} – {formatDate(window.preferredEnd)}</b></div>
        <div><small><LocalizedText source="Latest" /></small><b>{formatDate(window.latestEnd)}</b></div>
      </div>
      <div className="calendar-source">
        <span><LocalizedText source="Source" />: <a href={window.sourceUrl} target="_blank" rel="noreferrer">{window.sourceName}</a> · {window.sourceSeason}</span>
        <span><LocalizedText source="Reviewed by" /> {window.reviewer} · {formatDate(window.reviewedAt.slice(0, 10))}</span>
      </div>
    </section>}

    <section className="panel calendar-advice">
      <div className="advice-icon"><CalendarDays size={20}/></div>
      <div><b><LocalizedText source="Calendar coverage depends on crop and location" /></b><p><LocalizedText source="A general season date can be misleading. Ask a local agriculture expert when no reviewed record is available." /></p></div>
      <Link to="/farmer/expert" className="text-link"><LocalizedText source="Ask an expert" /> <ArrowRight size={14}/></Link>
    </section>
  </>;
}
