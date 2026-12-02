import React from 'react';

const format = new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'});

export default function PostDate({ day }) {
  return <time className="block text-sm text-residue" dateTime={day}>{format.format(new Date(day + 'T00:00:00Z'))}</time>;
}
