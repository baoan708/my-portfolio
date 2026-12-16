import{cpSync,mkdirSync,readFileSync,writeFileSync,rmSync,existsSync}from'node:fs';import{fileURLToPath}from'node:url';import path from'node:path';import{execFileSync}from'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url)),out=path.resolve(root,'dist');
execFileSync(process.execPath,['tools/check-projects.mjs'],{cwd:root,stdio:'inherit'});
if(out!==path.join(path.resolve(root),'dist')||!out.startsWith(path.resolve(root)+path.sep))throw Error('Invalid build output path');
if(existsSync(out))rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
for(const name of['index.html','styles.css','app.js','projects.js'])cpSync(path.join(root,name),path.join(out,name));cpSync(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
console.log('Built static portfolio: dist/ (HTML, CSS, JavaScript and your assets).');
