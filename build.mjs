import { mkdir, copyFile } from 'node:fs/promises';
const files=['index.html','style.css','src.js','sw.js','manifest.webmanifest','icon.svg'];
await mkdir('dist',{recursive:true});
for(const file of files) await copyFile(file,`dist/${file}`);
console.log('Built Valhalla web app in dist/');
