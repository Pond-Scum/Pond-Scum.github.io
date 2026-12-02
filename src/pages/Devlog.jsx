import React from 'react';
import Heading from '../components/Heading.jsx';
import PostDate from '../components/PostDate.jsx';

export default function Devlog({ posts }) {
  return <>
    <Heading>Devlog</Heading>
    {posts.length ? <ul className="divide-y divide-sediment border-y border-sediment">
      {posts.map(post => <li className="py-5" key={post.url}>
        <a className="font-display text-3xl hover:text-radioactive underline-offset-4 hover:underline" href={post.url}>{post.title}</a>
        <div className="mt-2"><PostDate day={post.day} /></div>
      </li>)}
    </ul> : <p className="text-residue">No posts yet.</p>}
  </>;
}
