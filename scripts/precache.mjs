import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
async function walk(dir){const items=await readdir(dir,{withFileTypes:true});const out=[];for(const i of items){if(i.name.startsWith('.')||i.name==='downloads'||i.name==='vercel.json')continue;const p=dir+'/'+i.name;if(i.isDirectory())out.push(...await walk(p));else if(i.name!=='sw.js')out.push(p);}return out;}
const files=await walk('dist');
const hash=createHash('sha256').update(await readFile('dist/index.html')).digest('hex').slice(0,12);
const paths=files.map(p=>'/'+p.slice(5));paths.push('/');
const source=await readFile('public/sw.js','utf8');
const worker=source.replace("const CACHE='rafiq-v2-20261103';",`const CACHE='rafiq-${hash}';`).replace(/cache\.addAll\(\[[\s\S]*?\]\)/,`cache.addAll(${JSON.stringify(paths)})`);
await writeFile('dist/sw.js',worker);
console.log(`Offline precache: ${paths.length} bundled files`);

