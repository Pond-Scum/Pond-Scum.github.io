import React from 'react';

export default function Footer() {
  return <footer className="border-t border-sediment">
    <div className="footer-inner max-w-4xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-residue">
      <span>&copy; {new Date().getUTCFullYear()} Pond Scum</span>
      <div className="flex items-center gap-4">
        <a className="hover:text-radioactive" href="/contact/">Contact</a>
        <a className="footer-icon" href="https://pond-scum-games.itch.io/" aria-label="Pond Scum on itch.io">
          <img src="/assets/brand/itch-io.svg" alt="" width="23" height="21" />
        </a>
      </div>
    </div>
  </footer>;
}
