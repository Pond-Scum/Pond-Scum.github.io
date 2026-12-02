import React from 'react';
import Heading from '../components/Heading.jsx';

export default function Home() {
  return <>
    <Heading>We make games your mother hates.</Heading>
    <div className="space-y-6 text-lg leading-relaxed">
      <p>We're an up-and-coming indie game studio ready to rock your world with games you couldn't even fathom. Our team is made up of classically trained developers with a finely honed eye for what makes games rip.</p>
      <p>Announcements about our first project are coming soon. Stay tuned!</p>
    </div>
  </>;
}
