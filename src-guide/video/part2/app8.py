import asyncio,json
from playwright.async_api import async_playwright
U='https://joshua-new-and-improved.github.io/golden-chain/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,is_mobile=True,has_touch=True,color_scheme='dark',service_workers='block');g=await c.new_page()
    await g.goto(U);await g.wait_for_timeout(5000);await g.evaluate("document.documentElement.setAttribute('data-theme','dark')");await g.keyboard.press('Escape');await g.wait_for_timeout(900)
    await g.evaluate("(()=>{const x=document.querySelector('.notice-x');if(x)x.click();document.activeElement.blur()})()");await g.wait_for_timeout(600);await g.screenshot(path='app2/home.png')
    m=await g.evaluate("""(()=>{const e=[...document.querySelectorAll('nav a,nav button,.tabbar a,a')].filter(e=>e.innerText.trim()=='Mass').map(e=>e.getBoundingClientRect()).find(r=>r.y>700);return [e.x,e.y,e.width,e.height]})()""")
    await g.evaluate("location.hash='#mass'");await g.wait_for_timeout(4000);await g.screenshot(path='app2/mass.png')
    await g.evaluate("""[...document.querySelectorAll('button.mc-h')].find(e=>/THE MASS READINGS/i.test(e.innerText)).click()""");await g.wait_for_timeout(2500)
    await g.evaluate("""(()=>{const nav=[...document.querySelectorAll('nav')].find(e=>getComputedStyle(e).position=='fixed');nav.style.visibility='hidden'})()""");await g.wait_for_timeout(300);await g.screenshot(path='app2/tall1.png',full_page=True);await g.evaluate("""(()=>{const nav=[...document.querySelectorAll('nav')].find(e=>getComputedStyle(e).position=='fixed');nav.style.visibility=''})()""")
    await g.evaluate("""(()=>{const s=document.getElementById('m2-john-1-14');window.__b=[...document.querySelectorAll('.vc-btn[data-vc="14"]')].find(e=>s.compareDocumentPosition(e)&4);window.__b.click()})()""");await g.wait_for_timeout(2500)
    await g.evaluate("""window.__b.nextElementSibling.querySelector('[data-ctab="cat"]').click()""");await g.wait_for_timeout(900);await g.evaluate("document.activeElement.blur()")
    await g.evaluate("window.scrollTo(0,window.__b.getBoundingClientRect().y+scrollY-300)");await g.wait_for_timeout(900);await g.screenshot(path='app2/open.png')
    r=await g.evaluate("""(()=>{const f=e=>{const r=e.getBoundingClientRect();return [r.x,r.y+scrollY,r.width,r.height]};const h=window.__b.nextElementSibling;
      const card=[...document.querySelectorAll('button.mc-h')].find(e=>/THE MASS READINGS/i.test(e.innerText));
      const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.data.includes('born of man'))break;const i=n.data.indexOf('Know that God'),j=n.data.indexOf('born of man.')+12;const R=document.createRange();R.setStart(n,i);R.setEnd(n,j);
      const nav=[...document.querySelectorAll('nav')].find(e=>getComputedStyle(e).position=='fixed');
      return {btn:f(window.__b),host:f(h),verse:f(document.getElementById('m2-john-1-14')),v1:f(document.getElementById('m2-john-1-1')),card:f(card),quote:[...R.getClientRects()].map(r=>[r.x,r.y+scrollY,r.width,r.height]),nav:nav?f(nav):null,navc:nav?nav.className:'',sy:scrollY,H:document.documentElement.scrollHeight}})()""");print(r)
    await g.evaluate("""(()=>{const nav=[...document.querySelectorAll('nav')].find(e=>getComputedStyle(e).position=='fixed');if(nav)nav.style.visibility='hidden'})()""")
    await g.evaluate("window.scrollTo(0,0)");await g.wait_for_timeout(700);r['cardy']=await g.evaluate("[...document.querySelectorAll('button.mc-h')].find(e=>/THE MASS READINGS/i.test(e.innerText)).getBoundingClientRect().y+scrollY");print(r['cardy']);await g.screenshot(path='app2/tall.png',full_page=True)
    r['mass']=m;json.dump(r,open('app2/app.json','w'));await b.close()
asyncio.run(main())
