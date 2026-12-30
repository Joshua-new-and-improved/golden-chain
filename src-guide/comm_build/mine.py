import glob,pickle
from lib import *
CODE={'gen':'genesis','exo':'exodus','lev':'leviticus','num':'numbers','deu':'deuteronomy','jos':'joshua','jdg':'judges','rut':'ruth','1sa':'1-samuel','2sa':'2-samuel','1ki':'1-kings','2ki':'2-kings','1ch':'1-chronicles','2ch':'2-chronicles','ezr':'ezra','neh':'nehemiah','tob':'tobit','jth':'judith','est':'esther','job':'job','psa':'psalms','pro':'proverbs','ecc':'ecclesiastes','son':'song-of-songs','wis':'wisdom','sir':'sirach','isa':'isaiah','jer':'jeremiah','lam':'lamentations','bar':'baruch','eze':'ezekiel','dan':'daniel','hos':'hosea','joe':'joel','amo':'amos','oba':'obadiah','jon':'jonah','mic':'micah','nah':'nahum','hab':'habakkuk','zep':'zephaniah','hag':'haggai','zec':'zechariah','mal':'malachi','1ma':'1-maccabees','2ma':'2-maccabees','mat':'matthew','mar':'mark','luk':'luke','joh':'john','act':'acts','rom':'romans','1co':'1-corinthians','2co':'2-corinthians','gal':'galatians','eph':'ephesians','phi':'philippians','col':'colossians','1th':'1-thessalonians','2th':'2-thessalonians','1ti':'1-timothy','2ti':'2-timothy','tit':'titus','phm':'philemon','heb':'hebrews','jam':'james','1pe':'1-peter','2pe':'2-peter','1jo':'1-john','2jo':'2-john','3jo':'3-john','jud':'jude','rev':'revelation'}
MK=re.compile(r'⟦([^⟧]*)⟧')
def clean(h):
    h=re.sub(r'<(script|style)[^>]*>.*?</\1>','',h,flags=re.S)
    def ref(m):
        a=re.search(r'bible/([0-9]?[a-z]+)(\d{3})\.htm(?:#verse(\d+))?"[^>]*>(.*?)</a>',m[0],re.S)
        if not a or a[1] not in CODE:return m[0]
        lab=html.unescape(re.sub('<[^>]+>','',a[4])).replace('\xa0',' ').strip()
        return f' ⟦{CODE[a[1]]}|{int(a[2])}|{a[3] or ""}|{lab}⟧'
    h=re.sub(r'(?:<span class="stiki"[^>]*>\s*)?<a href="\.\./bible/[^>]*>.*?</a>(?:\s*</span>)?',ref,h,flags=re.S)
    h=h.replace('<q>','“').replace('</q>','”')
    h=re.sub(r'<br ?/?>',' ',h)
    t=html.unescape(re.sub(r'<[^>]+>','',h)).replace('\xa0',' ')
    t=re.sub(r'\s+',' ',t).strip();t=re.sub(r'\baIl\b','all',t);t=re.sub(r'\bwiIl\b','will',t)
    t=re.sub(r'(^|[\s(\[—–-]|(?<=[.:,;])(?="[A-Za-z]))"(?=\S)',r'\1“',t).replace('"','”')
    return t
ABB=re.compile(r'\b(St|Sts|SS|Ep|Epist|chap|ch|c|v|ver|vv|tom|lib|hom|Hom|cap|q|a|art|Ps|Dr|Mr|Rev|p|ed|viz|cf|i|ii|iii|iv|vi|vii|viii|ix|x|xi|xii|xiii|xiv|xv|xvi|xvii|xviii|xix|xx|l|b|B|n|num|Isa|Matt|Cor|Rom|Gen|Heb|Jer|Eccl|Serm|Tract|Dei|De|Ethic|Metaph|Div|Nom|Cf|obj|ad|Qu|QQ|Q|A|lxx|Exod|Sam|e\.g|i\.e|Doctr|Christ|Orat|Contra|Conf|Trin|Moral|Joan|Hier|Eccles|Coel|Dist|D|II-II|Sent|Fid|Orth|Verb|Dom)\.(?=\s)')
def sents(t):
    t=ABB.sub(lambda m:m[1]+'\x01',t)
    return [x.replace('\x01','.') for x in re.split(r'(?<=[.!?])((?:[”"’)]|\s?⟦[^⟧]*⟧)*)\s+(?=[“"‘(A-Z0-9])',t) if x is not None]
def sents2(t):
    t=ABB.sub(lambda m:m[1]+'\x01',t);out=[];i=0
    for m in re.finditer(r'[.!?](?:\s?[”"’)]|\s?⟦[^⟧]*⟧\.?)*\s+(?=[“"‘(]?[A-Z])',t):
        out.append(t[i:m.end()].replace('\x01','.').strip());i=m.end()
    if t[i:].strip():out.append(t[i:].replace('\x01','.').strip())
    return out
def rng(lab,v):
    m=re.search(r':(\d+)\s*[-–]\s*(\d+)\s*$',lab)
    return int(m[2])-int(m[1]) if m and int(m[2])>=int(m[1]) and int(m[2])-int(m[1])<=12 else 0
def quote_before(txt,pos):
    """quoted words belonging to a citation: after it when it reads '(Rom 5:5): "...', else just before it, else the sentence itself"""
    a=txt[pos:pos+700];n=re.match(r'\s*⟦[^⟧]*⟧\s*[)\]]?\s*([,.:;]*)\s*((?:[a-zA-Z ,\']{0,40}[,:]?\s*)?)“([^“”]{4,600})”?',a)
    pre=re.search(r'(“[^“”]*”?[\s,.;:]*[(\[]?\s*)$',txt[max(0,pos-700):pos])
    if n and not pre and (':' in n[1] or not n[2].strip() or len(n[2])<25):return MK.sub(' ',n[3]),1
    b=txt[max(0,pos-700):pos];m=list(re.finditer(r'“([^“”]{6,600})”?',b))
    if m and len(b)-m[-1].end()<40:
        q=m[-1][1]
        if len(cont(q))<3 and len(m)>1 and m[-1].start()-m[-2].end()<80:q=m[-2][1]+' '+q
        return MK.sub(' ',q),1
    if n:return MK.sub(' ',n[3]),1
    c=re.search(r'\s([^.;:?!]{0,300})$',MK.sub(' ',b));s=(c[1] if c else '')
    d=re.match(r'\s*⟦[^⟧]*⟧\s*[)\]]?([^.;:?!]{0,300})',a);return s+' '+MK.sub(' ',d[1] if d else ''),0
