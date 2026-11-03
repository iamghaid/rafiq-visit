import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {readFileSync,existsSync,unlinkSync} from 'node:fs';
import {resolve} from 'node:path';
// Fonts are embedded in the compiled CSS, never distributed as standalone files.
const fonts=['regular','medium','bold'];
export default defineConfig({plugins:[react(),{
 name:'embedded-local-fonts',enforce:'pre',
 transform(code,id){if(!id.endsWith('style.css'))return;let next=code;for(const name of fonts){const file=resolve('public/fonts/'+name+'.woff2');if(existsSync(file)){const url='data:font/woff2;base64,'+readFileSync(file).toString('base64');next=next.replaceAll("url('/fonts/"+name+".woff2')",`url('${url}')`);}}return next;},
 closeBundle(){for(const name of fonts){const file=resolve('dist/fonts/'+name+'.woff2');if(existsSync(file))unlinkSync(file);}}
}]});

