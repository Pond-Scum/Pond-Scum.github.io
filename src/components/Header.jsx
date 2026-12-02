import React from 'react';

export default function Header() {
  return <header className="flex justify-center px-6 py-12 sm:py-16">
    <a href="/" aria-label="Pond Scum home">
      <img src="/assets/brand/wordmark-green.svg" alt="Pond Scum" className="w-80 sm:w-100 max-w-full h-auto" />
    </a>
  </header>;
}
