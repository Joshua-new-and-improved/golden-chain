import sys,subprocess,re,os
from fs import get
import json
M=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
ids=dict(chant_rome=780488,chant_spain=787598,choir_serb=869841,choir1=500862,choir_intro=684074,choir_intro2=684603,ooh=413713,church_murmur=654533,sanctuary=427862,bread1=813436,bread2=723851,bread3=142299,
march_loop=240732,march_army=480656,march_squad=333907,march1=663935,fire_close=588401,fire_kind=660298,fire_bon=563764,fire_tick=537531,crickets=502907,crickets2=535765,desert=651241,steps_grp=758223,steps3=789609,steps_stone=677069,steps_boot=521590,shuffle=189230,
page=726518,page2=665083,bookdrop=178611,book2=836521,heavyfall=351374,doorkick=160213,doorbreak=723974,doorbang=362633,doorbang2=315935,knock_heavy=119833,doorforce=565920,
gasp=635110,gasp_shock=324898,gasp_grp=763993,scream=459101,chain1=370877,chain2=387240,chain3=401622,chain4=508386,armor=877792,torchsw=647220,
imp1=754422,imp2=754420,imp3=408141,imp_sub=856174,imp4=347561,boom=608429,sub=59540,riser1=859482,riser2=545798,revswell=877966,shimmer=632344,sparkle=844398,magshim=831805,revcym=23127,revcym2=383901,
taiko1=486140,taiko2=486141,taiko_seq=459561,drone1=871189,drone2=874894,drone3=593785,drone4=323052,heart=688735,heart2=332819,
bells1=870014,bells2=554653,bells3=877688,bells4=871100,bells5=627198,bells6=529668,whoosh1=776651,whoosh2=169867,whoosh3=127197,wind=651241,sword=107590)
if __name__=='__main__':
    for k,i in ids.items():
        f=f'raw/{k}.mp3'
        if os.path.exists(f) and os.path.getsize(f)>2000:continue
        u=None
        h=get(f'https://freesound.org/s/{i}/');m=re.search(r'https://cdn\.freesound\.org/previews/[\d/_]+-[lh]q\.mp3',h);lic='Creative Commons 0' in h or 'publicdomain/zero' in h;t=re.search(r'<title>(.*?)</title>',h,re.S);u2=re.search(r'data-username="(.*?)"',h)
        if not m:print('no',k,i);continue
        u=m.group(0).replace('-lq','-hq');subprocess.run(['curl','-s','-L','-m','90','-A','Mozilla/5.0','-o',f,u]);M[k]=dict(id=i,title=(t.group(1).strip() if t else ''),user=u2.group(1) if u2 else '',cc0=lic,url=f'https://freesound.org/s/{i}/')
    json.dump(M,open('meta.json','w'),indent=1);print(len(M),'not cc0:',[k for k,v in M.items() if not v['cc0']])
