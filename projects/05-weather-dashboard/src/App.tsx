import { useEffect, useState } from 'react';
import { Search, MapPin, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Thermometer, Sunrise, Sunset, RefreshCw, LocateFixed } from 'lucide-react';

type Place = { name: string; country?: string; latitude: number; longitude: number; admin1?: string };
type Weather = { current: { temperature_2m: number; relative_humidity_2m: number; apparent_temperature: number; is_day: number; precipitation: number; weather_code: number; wind_speed_10m: number }; daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; sunrise: string[]; sunset: string[] } };
const iconFor = (code: number, size = 28) => {
  if (code === 0) return <Sun size={size} />;
  if (code <= 3 || code === 45 || code === 48) return <Cloud size={size} />;
  if (code >= 71 && code <= 77) return <CloudSnow size={size} />;
  if (code >= 95) return <CloudLightning size={size} />;
  return <CloudRain size={size} />;
};
const description = (c: number) => c === 0 ? 'Clear sky' : c <= 3 ? 'Partly cloudy' : c <= 48 ? 'Foggy' : c <= 67 ? 'Rain showers' : c <= 77 ? 'Snowfall' : c >= 95 ? 'Thunderstorm' : 'Showers';
const dayName = (date: string, i: number) => i === 0 ? 'Today' : new Date(date + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' });
export default function App() {
  const [query, setQuery] = useState('Dhaka');
  const [place, setPlace] = useState<Place>({ name: 'Dhaka', country: 'Bangladesh', latitude: 23.8103, longitude: 90.4125 });
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [unit, setUnit] = useState<'celsius' | 'fahrenheit'>('celsius');
  const [searched, setSearched] = useState(false);
  const temp = (n: number) => Math.round(unit === 'celsius' ? n : n * 9 / 5 + 32);
  async function load(p: Place) {
    setLoading(true); setError('');
    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.search = new URLSearchParams({ latitude: String(p.latitude), longitude: String(p.longitude), current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m', daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset', timezone: 'auto', forecast_days: '7' }).toString();
      const response = await fetch(url);
      if (!response.ok) throw new Error('Weather service is temporarily unavailable.');
      setWeather(await response.json() as Weather); setPlace(p);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load weather.'); }
    finally { setLoading(false); }
  }
  async function search() {
    const term = query.trim(); if (!term) return;
    setSearched(true); setError('');
    try {
      const response = await fetch('https://geocoding-api.open-meteo.com/v1/search?' + new URLSearchParams({ name: term, count: '6', language: 'en', format: 'json' }));
      if (!response.ok) throw new Error('Location search failed.');
      const data = await response.json();
      const found: Place[] = (data.results ?? []).map((x: Place) => x);
      setResults(found);
      if (!found.length) setError('No matching locations found. Try another city.');
      else await load(found[0]);
    } catch (e) { setError(e instanceof Error ? e.message : 'Search failed.'); }
    finally { setSearched(false); }
  }
  useEffect(() => { void load(place); }, []);
  const c = weather?.current; const d = weather?.daily;
  return <main className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Sun size={21}/></span> atmos<span className="brand-dot">.</span></a><div className="top-actions"><span className="live"><i/> Live weather</span><button className="unit" onClick={() => setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')}>°{unit === 'celsius' ? 'C' : 'F'} <span>/ °{unit === 'celsius' ? 'F' : 'C'}</span></button></div></header>
    <section className="intro"><p className="eyebrow">YOUR WEATHER, REIMAGINED</p><h1>Forecast at a glance.</h1><p className="sub">Real-time conditions and a 7-day outlook, wherever you are.</p></section>
    <form className="search" onSubmit={e => { e.preventDefault(); void search(); }}><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a city or location..."/><button disabled={loading || searched}>{searched ? 'Searching…' : 'Search'}</button></form>
    {error && <div className="error" role="alert">{error}</div>}
    {loading && <div className="loading"><RefreshCw className="spin"/> Loading forecast…</div>}
    {c && d && !loading && <><section className="hero-card"><div className="hero-top"><div><div className="location"><MapPin size={16}/>{place.name}{place.admin1 ? ', ' + place.admin1 : ''}{place.country ? ', ' + place.country : ''}</div><p className="date">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p></div><button className="refresh" aria-label="Refresh weather" onClick={() => void load(place)}><RefreshCw size={17}/></button></div><div className="current"><div><div className="temperature">{temp(c.temperature_2m)}<span>°{unit === 'celsius' ? 'C' : 'F'}</span></div><p className="condition">{description(c.weather_code)}</p><p className="feels">Feels like {temp(c.apparent_temperature)}°</p></div><div className="weather-art">{iconFor(c.weather_code, 88)}</div></div><div className="metrics"><div><Thermometer/><span>Feels like</span><strong>{temp(c.apparent_temperature)}°</strong></div><div><Droplets/><span>Humidity</span><strong>{c.relative_humidity_2m}%</strong></div><div><Wind/><span>Wind speed</span><strong>{Math.round(c.wind_speed_10m)} <small>km/h</small></strong></div><div><CloudRain/><span>Precipitation</span><strong>{c.precipitation} <small>mm</small></strong></div></div></section>
    <section className="forecast"><div className="section-heading"><div><p className="eyebrow">THE WEEK AHEAD</p><h2>7-day forecast</h2></div><span className="timezone">Local time · {place.country ?? 'Selected location'}</span></div><div className="days">{d.time.map((date, i) => <article className={'day ' + (i === 0 ? 'today' : '')} key={date}><span className="day-name">{dayName(date, i)}</span><span className="day-icon">{iconFor(d.weather_code[i], 25)}</span><span className="day-condition">{description(d.weather_code[i])}</span><div className="range"><strong>{temp(d.temperature_2m_max[i])}°</strong><span>{temp(d.temperature_2m_min[i])}°</span></div></article>)}</div></section>
    <section className="sun-times"><div><Sunrise/><span>Sunrise</span><strong>{new Date(d.sunrise[0]).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</strong></div><div><Sunset/><span>Sunset</span><strong>{new Date(d.sunset[0]).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</strong></div><div><LocateFixed/><span>Coordinates</span><strong>{place.latitude.toFixed(2)}°, {place.longitude.toFixed(2)}°</strong></div></section></>}
    <footer>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> · Built with React & TypeScript</footer>
  </main>;
}