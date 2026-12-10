import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Volume2, ShieldCheck } from 'lucide-react';
import type { FertilizerTopic } from '../data/fertilizer/topics';
import { listFertilizerTopics } from '../lib/api';
import type { t } from '../i18n/translations';
import { LocalizedText } from '../i18n/locale';

type Locale = 'mr' | 'hi' | 'en';
const categoryNames: Record<Locale, Record<string, string>> = {
  en: { Basics: 'Basics', 'Soil health': 'Soil health', Organic: 'Organic inputs', 'Bio-fertilizers': 'Bio-fertilizers', Micronutrients: 'Micronutrients', 'Nutrient management': 'Nutrient management', 'Product quality': 'Product quality' },
  mr: { Basics: 'मूलभूत माहिती', 'Soil health': 'मातीचे आरोग्य', Organic: 'सेंद्रिय निविष्ठा', 'Bio-fertilizers': 'जैवखते', Micronutrients: 'सूक्ष्म पोषकद्रव्ये', 'Nutrient management': 'पोषण व्यवस्थापन', 'Product quality': 'उत्पादन गुणवत्ता' },
  hi: { Basics: 'मूल बातें', 'Soil health': 'मिट्टी का स्वास्थ्य', Organic: 'जैविक सामग्री', 'Bio-fertilizers': 'जैव उर्वरक', Micronutrients: 'सूक्ष्म पोषक तत्व', 'Nutrient management': 'पोषण प्रबंधन', 'Product quality': 'उत्पाद की गुणवत्ता' },
};

export default function FertilizerPage({ tr }: { tr: typeof t.en }) {
  const [locale, setLocale] = useState<Locale>('mr');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<string | null>(null);
  const [topics, setTopics] = useState<FertilizerTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    const syncLocale = (value: string | null) => {
      if (!value) return;
      try { value = JSON.parse(value) as string; } catch { /* support unquoted legacy values */ }
      if (value === 'mr' || value === 'hi' || value === 'en') setLocale(value);
    };
    syncLocale(localStorage.getItem('pn-lang'));
    const languageHandler = (event: Event) => syncLocale((event as CustomEvent<string>).detail);
    const storageHandler = (event: StorageEvent) => { if (event.key === 'pn-lang') syncLocale(event.newValue); };
    window.addEventListener('pn-language-change', languageHandler);
    window.addEventListener('storage', storageHandler);
    return () => {
      window.removeEventListener('pn-language-change', languageHandler);
      window.removeEventListener('storage', storageHandler);
    };
  }, []);
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setLoadError(false);
    void listFertilizerTopics(locale, category === 'All' ? undefined : category).then(result => {
      if (mounted) setTopics(result.data);
    }).catch(() => { if (mounted) setLoadError(true); }).finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [locale, category]);
  const labels = locale === 'en' ? {
    eyebrow: 'KNOWLEDGE ONLY', category: 'Category', title: 'Fertilizer basics', description: 'Learn general ideas. This page never calculates amounts.', unreviewed: 'Draft · expert review pending', reviewed: 'Reviewed', reviewer: 'Reviewer', reviewDate: 'Review date', reviewerNone: 'Reviewer: none', draftStatus: 'Status: draft', listen: 'Listen to fertilizer information', search: 'Search topics', all: 'All topics', safety: 'Safety note', ask: 'Ask a local expert', dose: 'Fertilizer needs depend on soil tests and crop stage. This demo cannot calculate doses.',
  } : locale === 'mr' ? {
    eyebrow: 'फक्त माहिती', category: 'वर्ग', title: 'खतांची मूलभूत माहिती', description: 'सामान्य माहिती वाचा. येथे मात्रा मोजली जात नाही.', unreviewed: 'मसुदा · तज्ज्ञांची तपासणी बाकी', reviewed: 'पुनरावलोकित', reviewer: 'पुनरावलोकनकर्ता', reviewDate: 'तपासणीची तारीख', reviewerNone: 'पुनरावलोकनकर्ता: नाही', draftStatus: 'स्थिती: मसुदा', listen: 'खतांची माहिती ऐका', search: 'विषय शोधा', all: 'सर्व विषय', safety: 'सुरक्षा सूचना', ask: 'स्थानिक तज्ज्ञांना विचारा', dose: 'खताची गरज मातीच्या तपासणीवर आणि पिकाच्या अवस्थेवर ठरते. हे डेमो मात्रा मोजत नाही.',
  } : {
    eyebrow: 'केवल जानकारी', category: 'श्रेणी', title: 'उर्वरक की मूल बातें', description: 'सामान्य जानकारी पढ़ें। यहाँ मात्रा नहीं निकाली जाती।', unreviewed: 'मसौदा · विशेषज्ञ समीक्षा बाकी', reviewed: 'समीक्षित', reviewer: 'समीक्षक', reviewDate: 'समीक्षा की तारीख', reviewerNone: 'समीक्षक: कोई नहीं', draftStatus: 'स्थिति: मसौदा', listen: 'उर्वरक की जानकारी सुनें', search: 'विषय खोजें', all: 'सभी विषय', safety: 'सुरक्षा सूचना', ask: 'स्थानीय विशेषज्ञ से पूछें', dose: 'उर्वरक की जरूरत मिट्टी की जाँच और फसल अवस्था पर निर्भर है। यह डेमो मात्रा नहीं बताता।',
  };
  const list = useMemo(() => topics.filter(topic => [topic.title[locale], topic.summary[locale], categoryNames[locale][topic.category] ?? topic.category, topic.safety[locale], ...topic.points.map(point => point[locale]), topic.source.title].join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase())), [topics, locale, query]);
  const topic = topics.find(item => item.id === selected);
  const speak = (text: string) => {
    if (!('speechSynthesis' in window) || localStorage.getItem('pn-voice') === 'false') return;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = locale === 'mr' ? 'mr-IN' : locale === 'hi' ? 'hi-IN' : 'en-IN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };
  return <>
    <header className="page-head"><div><span className="eyebrow">{labels.eyebrow}</span><h1>{labels.title}</h1><p>{labels.description}</p></div>{localStorage.getItem("pn-voice") !== "false" && <button type="button" className="btn btn-outline" aria-label={labels.listen} onClick={() => speak(labels.description)}><Volume2 size={16}/></button>}</header>
    <div className="demo-note" role="note"><ShieldCheck size={16}/><span>{labels.unreviewed}. {labels.dose}</span></div>
    <div className="filter-bar fertilizer-filters"><label>{labels.search}<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={labels.search} aria-label={labels.search}/></label><label>{<LocalizedText source={"Category"} />}<select value={category} onChange={event => setCategory(event.target.value)} aria-label={labels.category}><option value="All">{labels.all}</option>{Object.keys(categoryNames[locale]).map(key => <option value={key} key={key}>{categoryNames[locale][key]}</option>)}</select></label><Search size={16}/></div>
    {loadError && <div className="empty-state" role="alert">{locale === 'en' ? 'Topics could not be loaded. Please try again.' : locale === 'mr' ? 'विषय लोड झाले नाहीत. पुन्हा प्रयत्न करा.' : 'विषय लोड नहीं हो सके। फिर से कोशिश करें।'}</div>}
    {!loadError && (loading ? <div className="empty-state" aria-busy="true">…</div> : topic ? <article className="panel fertilizer-detail"><button type="button" className="text-link" onClick={() => setSelected(null)}>← {tr.back}</button><span className={`tag ${topic.status === 'reviewed' ? 'green' : 'amber'}`}>{topic.status === 'reviewed' ? labels.reviewed : labels.unreviewed}</span><h2>{topic.title[locale]}</h2><p>{topic.summary[locale]}</p>{localStorage.getItem("pn-voice") !== "false" && <button type="button" className="btn btn-outline" onClick={() => speak(`${topic.title[locale]}. ${topic.summary[locale]}. ${topic.points.map(point => point[locale]).join(' ')}`)}><Volume2 size={16}/>{<LocalizedText source={"Listen"} />}</button>}<ul>{topic.points.map(point => <li key={point.en}>{point[locale]}</li>)}</ul><section className="info-callout"><b>{labels.safety}</b><p>{topic.safety[locale]}</p></section><p className="fertilizer-source">{<LocalizedText source={"Source: "} />}<a href={topic.source.url} target="_blank" rel="noreferrer">{topic.source.title}</a>{topic.status === 'reviewed' && topic.reviewed_by && topic.reviewed_at ? ` · ${labels.reviewer}: ${topic.reviewed_by} · ${labels.reviewDate}: ${new Date(topic.reviewed_at).toLocaleDateString(locale)}` : ` · ${labels.reviewerNone}. ${labels.draftStatus}.`}</p><div className="fertilizer-actions"><Link to="/farmer/expert" className="btn btn-primary">{labels.ask}</Link>{topic.cropId && <Link to={`/farmer/advisory/why/${topic.cropId}`} className="btn btn-outline">{topic.cropId}</Link>}</div></article> : list.length ? <div className="fertilizer-grid">{list.map(item => <button type="button" className="panel fertilizer-topic" key={item.id} onClick={() => setSelected(item.id)}><span className="fertilizer-placeholder" aria-hidden="true">{item.category === 'Soil health' ? '◉' : item.category === 'Organic' ? '♧' : item.category === 'Bio-fertilizers' ? '⌁' : item.category === 'Micronutrients' ? 'Zn' : item.category === 'Product quality' ? '✓' : 'NPK'}</span><span className={`tag ${item.status === 'reviewed' ? 'green' : 'amber'}`}>{item.status === 'reviewed' ? labels.reviewed : labels.unreviewed}</span><b>{item.title[locale]}</b><span>{item.summary[locale]}</span></button>)}</div> : <div className="empty-state" role="status">{locale === 'en' ? 'No topics match this search.' : locale === 'mr' ? 'या शोधाशी जुळणारे विषय नाहीत.' : 'इस खोज से मेल खाते विषय नहीं मिले।'}</div>)}
    <p className="fertilizer-footer">{labels.dose}</p>
  </>;
}
