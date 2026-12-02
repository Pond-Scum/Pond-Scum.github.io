import React from 'react';
import Heading from '../components/Heading.jsx';

export default function NotFound() {
  return <>
    <Heading>Page not found</Heading>
    <a className="text-radioactive underline underline-offset-4" href="/">Back to home</a>
  </>;
}
