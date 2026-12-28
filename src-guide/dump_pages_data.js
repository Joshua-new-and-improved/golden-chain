// Dump app data (Mass notes, word studies, book introductions) to JSON for gen_pages.py
const fs=require('fs'),vm=require('vm');process.chdir(__dirname);
const out=process.argv[2]||'/tmp/pages_data.json';
const files=fs.readdirSync('.').filter(f=>/^29[a-z]\d*_(mass|deep)/.test(f)||/^24[a-f]_intro/.test(f)).filter(f=>f!=='29_mass.js').sort();
let src='var esc=x=>x,S={};var document={addEventListener(){}},window={addEventListener(){}};var BOOK_INTRO={};\n';
const mn=files.filter(f=>f.startsWith('29a'));const rest=files.filter(f=>!f.startsWith('29a')&&!/29h_heart/.test(f));
src+=mn.concat(rest).map(f=>fs.readFileSync(f,'utf8')).join('\n;\n');
const w=fs.readFileSync('28_words.js','utf8');src+='\n;'+w.slice(0,w.indexOf('function wordFor'));
src+='\n;globalThis.OUT={mass:MASS_NOTES,words:WORD_AT,intro:BOOK_INTRO};';
const ctx={console};ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
fs.writeFileSync(out,JSON.stringify(ctx.OUT));const k=Object.keys(ctx.OUT.mass).sort();
console.log(files.length,'files; mass notes',k.length,k[0],k[k.length-1],'words',Object.keys(ctx.OUT.words).length,'intros',Object.keys(ctx.OUT.intro).length);
