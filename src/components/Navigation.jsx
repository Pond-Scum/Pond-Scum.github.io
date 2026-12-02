import React from 'react';

const games = [];
const info = [['About Us', '/about/'], ['Contact', '/contact/']];

export default function Navigation({ url, section }) {
  function link(label, href) {
    return <a key={href} className={'nav-link' + (section === href ? ' is-active' : '')}
      href={href} aria-current={url === href ? 'page' : undefined}>{label}</a>;
  }

  function dropdown(label, links) {
    const selected = links.some(([, href]) => href === section);
    return <div className="nav-dropdown">
      <button type="button" className={'nav-link' + (selected ? ' is-active' : '')}
        aria-expanded="false" aria-controls={'menu-' + label}>
        {label}
        <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div className="nav-panel" id={'menu-' + label} hidden>
        {links.length ? links.map(([name, href]) => link(name, href)) : <p className="nav-empty">No games listed yet.</p>}
      </div>
    </div>;
  }

  return <nav aria-label="Main navigation" className="sticky top-0 z-10 border-y border-sediment bg-void font-display">
    <div className="flex justify-center">
      {link('Home', '/')}{link('Devlog', '/devlog/')}{dropdown('Games', games)}{dropdown('Info', info)}
    </div>
  </nav>;
}
