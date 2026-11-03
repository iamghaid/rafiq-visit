import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assistant from '../api/assistant.mjs';
const root=resolve('dist'),mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.glb':'model/gltf-binary','.apk':'application/vnd.android.package-archive'};
createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost:4180').pathname;if(path==='/api/assistant')return assistant(req,res);let file=resolve(root,'.'+decodeURIComponent(path==='/'?'/index.html':path));if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);return res.end();}try{if((await stat(file)).isDirectory())file=resolve(file,'index.html');res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(await readFile(file));}catch{res.writeHead(404);res.end('Not found');}}).listen(4180,'127.0.0.1',()=>console.log('Full local preview http://localhost:4180'));
