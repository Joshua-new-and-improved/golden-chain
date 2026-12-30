from summa import *
CI=json.load(open('/home/claude/work/comm0/index.json'));AU=CI['authors']
AID={v['n']:int(k) for k,v in AU.items()}
AMAP=[('Chrysostom','John Chrysostom',3),('Augustine','Augustine',3),('Gregory the Great','Gregory the Great',3),('Basil','Basil of Caesarea',3),('Jerome','Jerome',3),('Leo the Great','Leo the Great',3),('Cyprian','Cyprian of Carthage',2.5),('Athanasius','Athanasius of Alexandria',3),('Cassian','John Cassian',2),('Gregory of Nyssa','Gregory of Nyssa',2.5),('Ambrose','Ambrose',3),('Gregory Nazianzen','Gregory of Nazianzus',3),('Cyril of Jerusalem','Cyril of Jerusalem',3),('Hilary','Hilary of Poitiers',3),('Irenaeus','Irenaeus of Lyons',2.2),('John of Damascus','John Damascene',3),('Ephraim','Ephrem the Syrian',2.6),('Aphrahat','Aphrahat the Persian Sage',2.2),('Vincent of Lerins','Vincent of Lérins',2.5),('Ignatius','Ignatius of Antioch',2.5),('Justin Martyr','Justin Martyr',2),('Clement of Rome','Clement of Rome',0),('Methodius','Methodius of Olympus',2),('Hippolytus','Hippolytus of Rome',1.6),('Victorinus','Victorinus of Pettau',1.8),('Origen','Origen',1.2),('Tertullian','Tertullian',.9),('Clement of Alexandria','Clement of Alexandria',1),('Lactantius','Lactantius',1),('Theodoret','Theodoret of Cyrus',.8),('Polycarp','Polycarp of Smyrna',2.5),('Peter of Alexandria','Peter of Alexandria',1.8),('Gregory Thaumaturgus','Gregory of Neocaesarea',1.8),('Alexander of Alexandria','Alexander of Alexandria',1.8),('Dionysius','Dionysius of Alexandria',1.4),('Sulpitius','Sulpicius Severus',1.4)]
# works left out: spurious, heretical, or reporting other people's errors
SKIP=re.compile(r'Spurious|Pseudo|Clementine|Recognitions|Diatessaron|Marcion|On Modesty|On Monogamy|On Fasting|De Corona|On the Veiling|On Exhortation to Chastity|Refutation of All Heresies|Against Heresies, I\.|Against Heresies, II\.|Montan|Apolog(y|ies) \(Rufinus|Counter-Statements|Against Praxeas NOPE|Letter \d+ \(Theodoret|Disputation|Acts or|On Baptism \(Tertull|Against the Valentin|On the Soul \(Tert|Table of Contents|Introduct|Against Celsus NOPE|Answer to Petilian, Book I\b|Against Faustus NOPE|Jewish|Trypho|Answer to the Jews|Against the Jews|In Answer to the Jews|Against Apion|De Principiis',re.I)
def author(ti):
    a=re.findall(r'\(([^()]*(?:\([^)]*\))?[^()]*)\)\s*$',ti)
    if not a:
        if 'Didache' in ti:return 'Didache',2
        if 'Letters of St. Jerome' in ti:return 'Jerome',3
        return None
    for k,n,w in AMAP:
        if k in a[-1] and w:return n,w
def src(ti):
    t=re.sub(r'^CHURCH FATHERS:\s*','',ti);t=re.sub(r'\s*\((?:St\. )?[^()]*(?:\([^)]*\))?[^()]*\)\s*$','',t);return t.strip()
BAD=re.compile(r"\b(jew|jews|jewish|synagogue|circumcis\w*|harlots?|whores?|whoredom\w*|eunuchs?|bastards?|concubin\w*|ethiop\w*|inferior sex|weaker sex|judaism|judaiz\w*|infidels?|sodom\w*|incest\w*|menstru\w*|dung|intercourse|lewd\w*|manich\w*|donat(us|ist)\w*|marcion\w*|valentin\w*|gnostic\w*|arius|arian\w*|eunomi\w*|pelagi\w*|c(oe|æ|e)lestius|faustus|petilian\w*|parmenian\w*|cresconius|adimantus|julian|sabelli\w*|apollinar\w*|nestori\w*|eutych\w*|novatian\w*|maximinus|gaudentius|fortunatus|felix|jovinian|rufinus|celsus|helvidius|vigilantius|heretics?|heretical|heres(y|ies)|aeons?|achamoth|demiurge|barbarian\w*|slave-?girls?|damsels?)\b",re.I)
SOFT=re.compile(r"\b(manuscript|septuagint|translat\w+|hebrew copies|version|chapter|book|treatise|letter|your letter|you write|as i said|as we have said|above|preceding|discourse|dictat\w+|brother|bishop)\b",re.I)
CUE=re.compile(r"\b(that is|which means|means|meaning|signif\w+|figure|mystery|mystical\w*|teach\w*|show\w*|shows|he calls|he says|he said|for he|the prophet|the apostle|the lord|the evangelist|understand|understood|denot\w+|represent\w*|signs?|spiritual\w*|let us|learn|christ|church|grace|faith|love|mercy|pray\w*|humility|charity)\b",re.I)
if __name__=='__main__':
    OUT=[];st=collections.Counter();aw=collections.Counter();sk=collections.Counter()
    for f in sorted(glob.glob('/tmp/fa/*.html')):
        h=open(f,encoding='utf8',errors='replace').read();m=re.search('<title>(.*?)</title>',h,re.S)
        if not m:continue
        ti=html.unescape(m[1]).strip();A=author(ti)
        if not A or SKIP.search(ti):sk[re.sub(r'\d+','#',ti)[:70]]+=1;continue
        h=h[h.find('<h1'):];hd=''
        for g in re.finditer(r'<h([2-4])[^>]*>(.*?)</h\1>|<p[^>]*>(.*?)</p>',h,re.S):
            if g[2] is not None:hd=clean(g[2]);hd=MK.sub('',hd);continue
            p=clean(g[3])
            if len(p)<80 or re.search(r'New Advent|gumroad|Copyright|About this page|Translated by',p):continue
            ms=[mm for mm in MK.finditer(p)]
            for mm in ms:
                s,c,v,l=mm[1].split('|');st['refs']+=1
                if not v:continue
                qt,isq=quote_before(p,mm.start());L=locate(s,int(c),int(v),qt)
                if not sig(qt,L,isq):st['weak']+=1;continue
                cc,vv,span=settle(L,int(c),int(v),rng(l,int(v)));z=vv+span if (s,cc,vv+span) in VS else vv
                t,cut0,cut1,n=window(p,mm.start(),75,170)
                if n<35 or n>190:st['len']+=1;continue
                if BAD.search(t):st['bad']+=1;continue
                nr=len(MK.findall(t));pl=MK.sub(' ',t)
                vw=vwords(s,cc,vv);ct=cont(pl);qs=set(cont(qt))
                # comment = words outside quotation marks
                out=re.sub(r'“[^”]*”',' ',pl);no=len(out.split());echo=sum(1 for w in cont(out) if w in vw)
                if no<25:st['noc']+=1;continue
                q=A[1]*1.2+min(L[1],40)/14+min(echo,8)*.45+min(len(CUE.findall(out)),6)*.35-max(0,nr-2)*.8-len(SOFT.findall(out))*.35+(.6 if isq else -.6)+(.5 if not cut0 else 0)-(1.2 if re.match(r'(And|But|For|Therefore|Thus|Hence|He|She|It|They|This|These|That|Those|Which|Because|Nor|Yet|So|Such|His|Him|Then|Also)\b',pl) else 0)
                # homily/tract on this very book
                hb=src(ti).lower();bn=s.replace('-',' ')
                if bn in hb and not re.search(r'letter',hb):q+=1.5
                OUT.append(dict(s=s,c=cc,v=vv,z=z,a=A[0],src=src(ti),hd=hd,t=t,q=round(q,2),url=f[8:-5],cut=(cut0,cut1),n=n,nom=(int(c),int(v))));st['ok']+=1;aw[A[0]]+=1
    print(st);print(aw);print(sk.most_common(80))
    pickle.dump(OUT,open('fath.pkl','wb'))
    V={(e['s'],e['c'],x) for e in OUT for x in range(e['v'],e['z']+1)};print('verses',len(V))
