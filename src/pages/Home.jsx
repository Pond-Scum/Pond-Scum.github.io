import React from 'react';
import { studioDescription } from '../studio.js';

export default function Home() {
  return <div className="home-intro">
    <h1 className="home-slogan font-display leading-none mb-6">We make games your mother hates.</h1>
    <p className="text-lg leading-relaxed">{studioDescription}</p>
  </div>;
}
