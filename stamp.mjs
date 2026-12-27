/* Run before every commit that changes the site: node stamp.mjs
   Puts one version (?v=...) on all scripts, styles and models, so a browser never mixes a new page with old cached files. */
import fs from 'fs';import {createHash} from 'crypto';
const html=['index.html','kistky.html','atlas.html','credits.html'],files=['style.css','audio.js','muscles.js','bones.js','attach.js','search.js','model.js',...fs.readdirSync('3d').filter(f=>/\.(glb|js)$/.test(f)).sort().map(f=>'3d/'+f)];
const h=createHash('sha256');for(const f of files)h.update(f).update(/\.glb$/.test(f)?fs.readFileSync(f):fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'));
const v=h.digest('hex').slice(0,8);
for(const p of html){const s=fs.readFileSync(p,'utf8'),t=s.replace(/(href|src)="((?:style|audio|muscles|bones|attach|search|model)\.(?:css|js))(?:\?v=\w+)?"/g,`$1="$2?v=${v}"`);if(t!==s)fs.writeFileSync(p,t)}
console.log('version',v);
