import { useState } from 'react';

const paths = {
  Jobs: 'm3 10 9-7 9 7v10H15v-7H9v7H3z',
  Search: 'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  Guide: 'M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 1v15',
  About: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 11v6 M12 7v.1',
  Location: 'M12 21s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z M14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  Work: 'M3 7h18v13H3z M8 7V4h8v3 M3 12q9 5 18 0',
  Calendar: 'M3 5h18v16H3z M7 3v5 M17 3v5 M3 10h18',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]}/>
  </svg>;
}

export function DashboardNav({ onGuide, onSearch }: { onGuide: () => void; onSearch: () => void }) {
  const [active, setActive] = useState('Jobs');
  const actions = {
    Jobs: () => window.scrollTo({ top: 0 }),
    Search: onSearch,
    Guide: onGuide,
    About: () => document.getElementById('about')?.focus(),
  };
  return <nav className="bottom-nav" aria-label="Dashboard navigation">
    {(['Jobs', 'Search', 'Guide', 'About'] as const).map(name =>
      <button key={name} aria-current={active === name ? 'location' : undefined}
        onClick={() => { setActive(name); actions[name](); }}>
        <Icon name={name}/>{name}
      </button>
    )}
  </nav>;
}
