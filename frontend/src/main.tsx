import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './onboarding.css';
import './dashboard.css';
import { DashboardNav, Icon } from './DashboardNav';

type Job = { id: string; title: string; company: string; city: string; experience: string; posted_on: string; url?: string };

const slides = [
  { image: import.meta.env.BASE_URL + 'onboard_slider_1.webp', alt: 'Your future starts here. Discover opportunities that turn your potential into possibilities.' },
  { image: import.meta.env.BASE_URL + 'onboard_slider_2.webp', alt: 'Find what fits you. Explore roles, cities and opportunities that match your ambitions.' },
  { image: import.meta.env.BASE_URL + 'onboard_slider_3.webp', alt: 'Big dreams. First steps. Every great career begins somewhere.' },
];

function Onboarding({ onDone }: { onDone: () => void }) {
  const [slide, setSlide] = useState(0);
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => { dialogRef.current?.querySelector('button')?.focus(); }, []);
  const next = () => slide === slides.length - 1 ? onDone() : setSlide(slide + 1);
  return <div className="onboarding-backdrop"><section ref={dialogRef} className="onboarding" aria-label="Welcome to Pehla Kadam" onKeyDown={event => { if (event.key === 'ArrowRight') next(); if (event.key === 'ArrowLeft') setSlide(Math.max(0, slide - 1)); if (event.key === 'Tab') { const buttons = Array.from(event.currentTarget.querySelectorAll('button')); const first = buttons[0]; const last = buttons[buttons.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } }}><div className="onboarding-head"><span>Pehla Kadam · Fictional assessment data</span><button type="button" onClick={onDone}>Skip</button></div><img className="onboarding-image" src={slides[slide].image} alt={slides[slide].alt} width="942" height="1671"/><div className="onboarding-controls"><div className="onboarding-dots" aria-label="Onboarding slides">{slides.map((item, index) => <button key={item.image} type="button" className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Go to slide ${index + 1} of ${slides.length}`} aria-current={index === slide ? 'step' : undefined}/>)}</div><button className="onboarding-next" type="button" onClick={next}>{slide === slides.length - 1 ? 'Explore jobs' : 'Next'} <span aria-hidden="true">→</span></button></div></section></div>;
}

function JobCard({ job, fresher }: { job: Job; fresher: boolean }) {
  const initials = job.company.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();
  const hue = [...job.company].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 5;
  const source = job.url && /^https?:\/\//i.test(job.url) && new URL(job.url).hostname !== 'jobs.example.com' ? job.url : null;
  return <article className="job-card"><div className="card-top"><span className="company-icon" data-hue={hue}>{initials}</span><div className="card-heading"><h3>{job.title}</h3><p>{job.company}</p></div></div>{fresher && <span className="fresher-tag">Fresher</span>}<div className="card-meta"><span><Icon name="Location"/> {job.city}</span><span><Icon name="Work"/> {job.experience}</span></div><p className="posted"><Icon name="Calendar"/> Posted {new Date(job.posted_on + 'T00:00:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>{source && <a className="job-link" href={source} target="_blank" rel="noopener noreferrer" aria-label={`View ${job.title} at ${job.company} (opens in a new tab)`}>View opportunity ↗</a>}</article>;
}

function App() {
  const [showOnboarding, setShowOnboarding] = useState(() => localStorage.getItem('pehla-kadam-onboarded') !== 'yes');
  const finishOnboarding = () => { localStorage.setItem('pehla-kadam-onboarded', 'yes'); setShowOnboarding(false); };
  const [role, setRole] = useState('');
  const query = role.trim();
  const previousQuery = useRef(query);
  const [city, setCity] = useState('');
  const [fresher, setFresher] = useState(true);
  const [cities, setCities] = useState<string[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const roleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/jobs?fresher_only=false', { signal: controller.signal }).then(response => { if (!response.ok) throw new Error(); return response.json() as Promise<Job[]>; }).then(all => setCities([...new Set(all.map(job => job.city))].sort((a, b) => a.localeCompare(b)))).catch(() => {});
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ fresher_only: String(fresher) });
    if (query) params.set('q', query);
    if (city) params.set('city', city);
    const delay = previousQuery.current === query ? 0 : 300;
    previousQuery.current = query;
    setStatus('loading');

    async function fetchResults() {
      try {
        const response = await fetch('/jobs?' + params, { signal: controller.signal });
        if (!response.ok) throw new Error('Job search failed');
        const result: Job[] = await response.json();
        if (!controller.signal.aborted) {
          setJobs(result);
          setStatus('ready');
        }
      } catch {
        if (!controller.signal.aborted) setStatus('error');
      }
    }

    const timer = window.setTimeout(fetchResults, delay);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, city, fresher]);
  const clear = () => { setRole(''); setCity(''); setFresher(true); roleRef.current?.focus(); };

  if (showOnboarding) return <Onboarding onDone={finishOnboarding}/>;
  return <><header className="site-header wrap"><a className="brand" href="/" aria-label="Pehla Kadam home"><img className="brand-logo" src={import.meta.env.BASE_URL + "main_logo.webp"} alt="Pehla Kadam — Jobs, Internships, Opportunities" width="2048" height="768"/></a><button className="guide-button" type="button" aria-label="Open welcome guide" onClick={() => setShowOnboarding(true)}><Icon name="Guide"/></button></header>
    <main><section className="hero wrap" aria-labelledby="hero-title"><div className="hero-copy"><h1 id="hero-title">Hello!</h1><p>Find fresher jobs that<br/>fit your goals.</p></div><div className="hero-art"><img src={import.meta.env.BASE_URL + "main_dash_banner.webp"} alt="Graduate carrying a laptop toward a bright city skyline" width="1774" height="887" fetchPriority="high"/></div></section>
    <section className="discovery wrap" id="discover" aria-label="Find jobs"><form className="filters" role="search" onSubmit={event => event.preventDefault()}><div className="field search-field"><label htmlFor="role">Search roles</label><div className="control"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><input id="role" ref={roleRef} type="search" value={role} onChange={event => setRole(event.target.value)} placeholder="Search role (e.g. analyst, developer)" autoComplete="off"/></div></div><div className="field city-field"><label htmlFor="city">City</label><div className="control"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg><select id="city" value={city} onChange={event => setCity(event.target.value)}><option value="">All cities</option>{cities.map(name => <option key={name}>{name}</option>)}</select></div></div><label className="toggle-field" htmlFor="fresher"><span>Fresher only</span><input id="fresher" type="checkbox" checked={fresher} onChange={event => setFresher(event.target.checked)}/><span className="switch" aria-hidden="true"/></label></form><div className="results-toolbar"><p role="status" aria-live="polite">{status === 'loading' ? 'Finding jobs…' : status === 'error' ? 'Could not load jobs' : <><strong>{jobs.length}</strong> {jobs.length === 1 ? 'job' : 'jobs'} found</>}</p><div className="toolbar-actions"><span>Newest first ↓</span>{(role || city || !fresher) && <button type="button" onClick={clear}>Clear filters</button>}</div></div>{status === 'error' && <div className="state" role="alert">Something went wrong. Please try again.</div>}{status === 'ready' && jobs.length === 0 && <div className="state">No matches yet. Try another role or city, or turn off the fresher filter.</div>}<div className="job-grid" aria-label="Job listings" aria-busy={status === 'loading'}>{status === 'ready' && jobs.map(job => <JobCard key={job.id} job={job} fresher={fresher}/>)}</div></section></main><DashboardNav onGuide={() => setShowOnboarding(true)} onSearch={() => roleRef.current?.focus()}/><footer className="footer wrap" id="about" tabIndex={-1}><div><strong>Pehla Kadam</strong></div><div><p>All listings and companies here are fictional demonstration data.</p><a href="/docs">Explore the API docs ↗</a></div></footer></>;
}

createRoot(document.getElementById('root')!).render(<App/>);


