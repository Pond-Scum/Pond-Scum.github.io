import { mkdir, readFile, writeFile, readdir, cp, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { marked } from 'marked';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const site = 'https://pondscum.games';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date = s => new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
const nav = [['Home','/'],['Devlog','/devlog/'],['Contact','/contact/']];
function layout(title, url, content, section=url, description='Pond Scum is an independent game studio.') {
 const links = nav.map(([label,href])=>`<a class="nav-link" href="${href}"${section===href?' aria-current="page"':''}>${label}</a>`).join('');
 return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title==='Home'?'Pond Scum':title+' | Pond Scum')}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${site+url}"><meta property="og:title" content="${escape(title==='Home'?'Pond Scum':title+' | Pond Scum')}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${site+url}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"></head>
<body class="bg-void text-bone font-sans min-h-screen flex flex-col">
<a href="#main" class="sr-only focus:not-sr-only">Skip to content</a>
<header class="flex justify-center px-6 py-12 sm:py-16"><a href="/" aria-label="Pond Scum home"><img src="/assets/brand/wordmark-green.svg" alt="POND SCUM" class="w-80 sm:w-100 max-w-full h-auto"></a></header>
<nav aria-label="Main navigation" class="sticky top-0 z-50 border-y border-sediment bg-void">
<div class="hidden sm:flex justify-center">${links}</div>
<details class="sm:hidden"><summary class="cursor-pointer px-6 py-3 text-center">Menu</summary><div class="border-t border-sediment text-center">${links}</div></details></nav>
<main id="main" class="w-full max-w-4xl mx-auto px-6 py-14 sm:py-20 flex-1">${content}</main>
<footer class="border-t border-sediment"><div class="max-w-4xl mx-auto px-6 py-6 flex flex-wrap justify-between gap-4 text-sm text-residue"><span>© ${new Date().getUTCFullYear()} Pond Scum</span><a class="hover:text-radioactive" href="/contact/">Contact</a></div></footer>
</body></html>`;
}
const heading = t => `<h1 class="font-display text-5xl sm:text-7xl leading-none mb-8">${escape(t)}</h1>`;
async function page(url, html) { const dir=path.join('dist',url); await mkdir(dir,{recursive:true}); await writeFile(path.join(dir,'index.html'),html); }
await rm('dist',{recursive:true,force:true}); await cp('public','dist',{recursive:true});
await page('/',layout('Home','/',`<section class="max-w-2xl">${heading('Independent game development.')}<p class="text-lg leading-relaxed">Pond Scum is an independent game studio based in Washington, USA.</p></section>`));
await page('/contact/',layout('Contact','/contact/',`${heading('Contact')}<a class="text-radioactive underline underline-offset-4 break-all" href="mailto:contact@pondscum.games">contact@pondscum.games</a>`));
const posts=[];
for(const file of await readdir('posts')) {
 if(!/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(file)) continue;
 const raw=await readFile('posts/'+file,'utf8');
 const match=raw.match(/^# (.+)\r?\n(?:\r?\n)?([\s\S]*)$/);
 if(!match) throw Error(`${file}: start with a Markdown H1 title`);
 const slug=file.slice(0,-3), day=slug.slice(0,10), url='/devlog/'+slug+'/';
 if(Number.isNaN(Date.parse(day))) throw Error(`${file}: invalid date`);
 posts.push({title:match[1].trim(),day,url,body:marked.parse(match[2])});
}
posts.sort((a,b)=>b.day.localeCompare(a.day)||a.title.localeCompare(b.title));
await page('/devlog/',layout('Devlog','/devlog/',heading('Devlog')+(posts.length?`<ul class="border-t border-sediment">${posts.map(p=>`<li class="border-b border-sediment py-6"><a class="font-display text-3xl hover:text-radioactive" href="${p.url}">${escape(p.title)}</a><time class="block mt-2 text-sm text-residue" datetime="${p.day}">${date(p.day)}</time></li>`).join('')}</ul>`:'<p class="text-residue">No posts yet.</p>')));
for(const p of posts) await page(p.url,layout(p.title,p.url,`<a href="/devlog/" class="text-radioactive text-sm">← Devlog</a><div class="mt-8">${heading(p.title)}<time class="block text-residue mb-10" datetime="${p.day}">${date(p.day)}</time><article class="post">${p.body}</article></div>`,'/devlog/'));
await writeFile('dist/404.html',layout('Page not found','/404.html',heading('Page not found')+'<a href="/" class="text-radioactive">Return home</a>',''));
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...nav.map(n=>n[1]),...posts.map(p=>p.url)].map(u=>`<url><loc>${site+u}</loc></url>`).join('')}</urlset>`);
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
execFileSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','src/style.css','-o','dist/style.css','--minify'],{stdio:'inherit'});
