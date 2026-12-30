import asyncio,json
from playwright.async_api import async_playwright
U='https://joshua-new-and-improved.github.io/golden-chain/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True,color_scheme='dark',service_workers='block');g=await c.new_page()
    await g.goto(U+'#read-john-11-35');await g.wait_for_timeout(5000);await g.evaluate("document.documentElement.setAttribute('data-theme','dark')")
    await g.evaluate("""(()=>{const v=document.querySelector('p.v[data-ref="john|11|35"]');v.scrollIntoView({block:'center'});window.scrollBy(0,40);v.classList.remove('flash')})()""");await g.wait_for_timeout(1500);await g.screenshot(path='app/read.png')
    q=await g.evaluate("""(()=>{const r=document.querySelector('p.v[data-ref="john|11|35"]').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()""")
    await g.evaluate("""document.querySelector('[data-cv="35"]').click()""");await g.wait_for_timeout(1500)
    await g.evaluate("""document.querySelector('.cs-host [data-ctab="cat"]').click();document.activeElement.blur()""");await g.wait_for_timeout(600)
    r=await g.evaluate("""(()=>{const h=document.querySelector('.cs-host');const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.data.includes('teach men to weep'))break;let e=n.parentElement,s=e;while(s&&!(s.scrollHeight>s.clientHeight+4&&/auto|scroll/.test(getComputedStyle(s).overflowY)))s=s.parentElement;window.__s=s;window.__q=e;const a=s.getBoundingClientRect(),b=e.getBoundingClientRect();const sh=document.querySelector('.cs-host').closest('dialog,[role=dialog],.sheet,.cs')||s;return {s:s.className,top:a.y,h:a.height,q:b.y,qh:b.height,st:s.scrollTop,sheet:sh.className,sy:sh.getBoundingClientRect().y}})()""");print(r)
    tgt=r['q']-r['top']-r['h']*.50;n=60
    for i in range(n):
      t=i/(n-1);k=t*t*(3-2*t);k=k*k*(3-2*k) if False else k
      await g.evaluate(f"window.__s.scrollTop={tgt*k}");await g.wait_for_timeout(30);await g.screenshot(path=f'app/s{i:02d}.jpg',type='jpeg',quality=94)
    e=await g.evaluate("""(()=>{const q=window.__q;const R=document.createRange();const n=[...q.childNodes].find(x=>x.nodeType==3&&x.data.includes('teach men to weep'));const i=n.data.indexOf('Wherefore');R.setStart(n,i<0?0:i);R.setEnd(n,n.data.length);return [...R.getClientRects()].map(r=>[r.x,r.y,r.width,r.height])})()""");print(e)
    json.dump(dict(verse=q,sheet=r,quote=e,n=n),open('app/app.json','w'));await b.close()
asyncio.run(main())
