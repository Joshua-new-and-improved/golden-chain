import sys,re,urllib.parse,subprocess,html,json,time
def get(u):return subprocess.run(['curl','-s','-L','-m','40','-A','Mozilla/5.0',u],capture_output=True).stdout.decode('utf8','ignore')
def search(q,dur=None,n=12,sort='score desc'):
    f='license:"Creative Commons 0"'+(f' duration:[{dur[0]} TO {dur[1]}]' if dur else '');u='https://freesound.org/search/?'+urllib.parse.urlencode(dict(q=q,f=f,s=sort));h=get(u);R=[]
    for m in re.finditer(r'class="bw-player"(.*?)tabindex',h,re.S):
        a=dict(re.findall(r'data-([\w-]+)="(.*?)"',m.group(1),re.S));R.append(dict(id=a.get('sound-id'),t=html.unescape(a.get('title','')),d=round(float(a.get('duration',0)),1),mp3=a.get('mp3'),dl=a.get('num-downloads') or a.get('downloads'),lic=a.get('license')))
    return R[:n],len(h)
if __name__=='__main__':
    for q in sys.argv[1:]:
        q,*d=q.split('|');r,l=search(q,[float(x) for x in d[0].split('-')] if d else None);print('##',q,l)
        for x in r:print('  ',x['id'],x['d'],x['t'][:70],x['dl'])
        time.sleep(1)
