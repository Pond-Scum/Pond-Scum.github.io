import React from 'react';

export default function Heading({ children }) {
  return <h1 className="font-display text-5xl sm:text-7xl leading-none mb-6">{children}</h1>;
}
