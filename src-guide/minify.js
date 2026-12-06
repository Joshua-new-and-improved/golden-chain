// Post-build minification (speed): shrinks the inline core <script> and <style> in index.html and every pack.
// Global (top-level) names are kept, because inline handlers and packs refer to them by name.
const fs=require('fs');let terser,css;
try{terser=require('terser');css=require('lightningcss');}catch(e){console.log('minify: terser/lightningcss not installed, skipping');process.exit(0);}
const T={compress:{passes:2,keep_fargs:true,keep_fnames:true},mangle:{keep_fnames:true},format:{comments:false,ascii_only:false}};
(async()=>{
  let html=fs.readFileSync('index.html','utf8');const before=html.length;
  // style blocks
  html=html.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>{try{const r=css.transform({filename:'a.css',code:Buffer.from(c),minify:true,errorRecovery:true});return '<style>'+r.code.toString()+'</style>';}catch(e){console.warn('css skipped',e.message);return m;}});
  // the big core script = the last <script> with no src
  const i=html.lastIndexOf('<script>\n');const j=html.indexOf('</script>',i);
  const code=html.slice(i+9,j);const r=await terser.minify(code,T);
  if(r.code.includes('</script'))throw new Error('script close tag in output');
  html=html.slice(0,i)+'<script>\n'+r.code+html.slice(j);
  fs.writeFileSync('index.html',html);
  let pk=0,pk2=0;
  for(const f of fs.readdirSync('packs')){const p='packs/'+f;const s=fs.readFileSync(p,'utf8');const m=await terser.minify(s,T);pk+=s.length;pk2+=m.code.length;fs.writeFileSync(p,m.code);}
  console.log('minify: index',before,'->',html.length,'| packs',pk,'->',pk2);
})().catch(e=>{console.error('minify failed',e);process.exit(1);});
