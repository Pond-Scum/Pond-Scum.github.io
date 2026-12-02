import React from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Navigation from './Navigation.jsx';
import { studioDescription } from '../studio.js';

export default function Layout({ site, url, title, section = url, description = studioDescription, notFound, children }) {
  const pageTitle = url === '/' ? title : title + ' | Pond Scum';
  return <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {notFound ? <meta name="robots" content="noindex" /> : <>
        <link rel="canonical" href={site + url} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={site + url} />
      </>}
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="stylesheet" href="/style.css" />
      <script defer src="/assets/navigation.js"></script>
    </head>
    <body className="bg-void text-bone font-sans min-h-screen flex flex-col">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <Navigation url={url} section={section} />
      <main id="main" tabIndex={-1} className={'w-full mx-auto px-6 py-14 sm:py-20 flex-1 ' + (url === '/' ? 'max-w-7xl' : 'max-w-4xl')}>{children}</main>
      <Footer />
    </body>
  </html>;
}
