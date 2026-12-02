import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { watch } from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist');
function build(){return spawnSync(process.execPath,['build.mjs'],{stdio:'inherit'}).status===0;}
if(!build()) process.exit(1);
let timer;
function rebuild() {
  clearTimeout(timer);
  timer = setTimeout(build, 200);
}
for (const dir of ['src', 'posts', 'assets']) watch(dir, { recursive: true }, rebuild);
for (const file of ['build.mjs', 'favicon.svg', 'CNAME', '.nojekyll']) watch(file, rebuild);
const types={'.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.ttf':'font/ttf','.xml':'application/xml','.txt':'text/plain'};
createServer(async(req,res)=>{try{let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(file!==root&&!file.startsWith(root+path.sep)) throw Error(); if((await stat(file)).isDirectory()) file=path.join(file,'index.html');const data=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(path.join(root,'404.html')).catch(()=> 'Not found'));}}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000 — refresh browser after changes'));
