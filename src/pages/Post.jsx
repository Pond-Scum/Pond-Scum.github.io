import React from 'react';
import Heading from '../components/Heading.jsx';
import PostDate from '../components/PostDate.jsx';

export default function Post({ post }) {
  return <>
    <a href="/devlog/" className="text-radioactive underline underline-offset-4">Back to devlog</a>
    <article className="mt-8">
      <header className="mb-8"><Heading>{post.title}</Heading><PostDate day={post.day} /></header>
      <div className="post" dangerouslySetInnerHTML={{ __html: post.body }} />
    </article>
  </>;
}
