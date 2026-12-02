import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Devlog from './pages/Devlog.jsx';
import Post from './pages/Post.jsx';
import NotFound from './pages/NotFound.jsx';

export function renderPages(site, posts, notice) {
  const routes = [
    { url: '/', title: 'Pond Scum', content: <Home /> },
    { url: '/about/', title: 'About Us', content: <About /> },
    { url: '/contact/', title: 'Contact', description: 'Email Pond Scum at contact@pondscum.games.', content: <Contact /> },
    { url: '/devlog/', title: 'Devlog', description: 'Development updates from Pond Scum.', content: <Devlog posts={posts} /> },
    { url: '/404.html', title: 'Page not found', notFound: true, content: <NotFound /> },
    ...posts.map(post => ({ url: post.url, title: post.title, section: '/devlog/', description: post.title, content: <Post post={post} /> })),
  ];
  return new Map(routes.map(({ content, ...page }) => {
    const filename = page.url.slice(1) + (page.url.endsWith('/') ? 'index.html' : '');
    const html = renderToStaticMarkup(<Layout site={site} {...page}>{content}</Layout>);
    return [filename, `<!doctype html>\n${notice}\n${html}\n`];
  }));
}
