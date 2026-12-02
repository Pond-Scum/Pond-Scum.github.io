import React from 'react';
import Heading from '../components/Heading.jsx';
import { studioDescription } from '../studio.js';

export default function About() {
  return <>
    <Heading>About Us</Heading>
    <p className="text-lg leading-relaxed">{studioDescription}</p>
  </>;
}
