#!/usr/bin/env python3
"""Generate the Academy 'Year with St Thomas' plan for 2027 (80y_plan.js).
Weekdays: one ordered queue (lessons + book readings) in liturgical blocks with pinned dates.
Saturdays: Walshe, Principles of Catholic Apologetics (28 chapters), then P3/P4 psychology lessons.
Sundays: review of the week (generated in the reader)."""
import datetime as dt, json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
LES={}
src=open('gen_lesson_index.js').read()
for m in re.finditer(r'"?(\w+)"?:\{"?id"?:"(\w+)","?code"?:"([^"]*)","?title"?:"((?:[^"\\]|\\.)*)"',src): LES[m.group(2)]=m.group(4)
R={1:"Thomas's philosophical writings",2:"Thomas's theological works",3:"The Thomistic commentators",4:"Intelligible being and first principles",5:"Act and potency",6:"The nature of theological work",7:"The proofs of God's existence",8:"The divine eminence",9:"God's knowledge",10:"God's will and God's love",11:"Providence and predestination",12:"Omnipotence",13:"Augustine and Thomas",14:"The divine processions",15:"The divine relations",16:"The divine persons",17:"The notional acts",18:"Equality and union of the persons",19:"The Trinity naturally unknowable",20:"Proper names and appropriations",21:"The indwelling of the Blessed Trinity",22:"Sources of the treatise on creation",23:"Angelic nature and knowledge",24:"Angelic will",25:"Angelic merit and demerit",26:"The treatise on man",27:"The nature of the soul",28:"Union of soul and body",29:"The faculties of the soul",30:"The separated soul",31:"Original sin",32:"Introduction to Christology",33:"The hypostatic union",34:"Consequences of the hypostatic union",35:"Christ's freedom and impeccability",36:"Christ's victory and Passion",37:"Mariology",38:"The sacraments in general",39:"Transubstantiation",40:"The sacrifice of the Mass",41:"Attrition and contrition",42:"The reviviscence of merit",43:"The treatise on the Church",44:"The soul's immutability after death",45:"Man's ultimate end",46:"Human acts",47:"Virtues and vices",48:"Law",49:"The treatise on grace",50:"The theological virtues",51:"The moral virtues",52:"Christian perfection",53:"Charismatic graces",54:"Conclusion: the Thomistic synthesis",56:"Realism and first principles",57:"Realism and pragmatism",58:"Ontological personality",59:"Efficacious grace"}
C={1:"The mystery and fact of the Incarnation",2:"Could God become man?",3:"Why God became man (q.1)",4:"The union of the Word incarnate (q.2)",5:"The union on the part of the Person assuming (q.3)",6:"The union on the part of the nature assumed (q.4)",7:"The parts of the nature assumed (q.5)",8:"The order of assumption (q.6)",9:"The grace of Christ as an individual (q.7)",10:"Christ's grace as Head of the Church (q.8)",11:"Christ's knowledge in general (q.9)",12:"The beatific knowledge of Christ (q.10)",13:"The infused knowledge of Christ (q.11)",14:"The acquired knowledge of Christ (q.12)",15:"The power of Christ's soul (q.13)",16:"The bodily defects Christ assumed (q.14)",17:"The defects of soul Christ assumed (q.15)",18:"What follows from the union (q.16)",19:"The unity of Christ's being (q.17)",20:"The two wills of Christ (q.18)",21:"Christ's operation (q.19)",22:"Christ's relation to the Father (q.20)",23:"Christ's prayer (q.21)",24:"The priesthood of Christ (q.22)",25:"Is Christ adopted? (q.23)",26:"The predestination of Christ (q.24)",27:"The adoration of Christ (q.25)",28:"Christ the Mediator (q.26)",29:"The mystery of the Redemption: prefatory remarks",30:"The Redemption in Scripture and Tradition",31:"The Passion of Christ (q.46)",32:"Who caused the Passion? (q.47)",33:"How the Passion saves (q.48)",34:"The effects of the Passion (q.49)",35:"The sublime mystery of the Redemption",36:"Christ's threefold victory",37:"Christ's death and descent into hell",38:"The Resurrection and the Ascension",39:"Christ the King, Judge and Head",40:"A compendium of Mariology"}
W=["What Catholic apologetics is","The continuity of apologetic teaching","The value of first notions and principles; analogy","Pantheistic evolution","Agnosticism and rationalism","Creative evolution: Henri Bergson","The notion of revelation","Mystery and dogma","The supernatural","Can natural truths be revealed?","Can supernatural mysteries be revealed? (the object)","Can supernatural mysteries be revealed? (God and man)","Is revelation fitting and necessary?","Faith and credibility","Credibility","The motives of credibility: internal and intrinsic","Miracles","Prophecy","Has God in fact revealed?","Christ's testimony to his mission and doctrine","Christ's testimony to the founding of the Church","The value of Christ's testimony","Confirmation: the sublimity of the doctrine","Confirmation: the wonderful life of the Church","Confirmation through miracles","Confirmation through prophecy","Christianity and other religions","The duty to accept revelation"]
E={"intro":"Why Thomas, and why now?","i1":"The crisis of truth: modernism and relativism","i2":"The excellence of Thomism","i3":"Objections to Thomism, answered","ii1":"What potency is, and why it is really distinct from act","ii2":"Act and potency: climbing up to God","ii3":"Act and potency: coming down from God","ii4":"Act and potency in knowing and willing","th1":"The 24 Theses I: ontology","th2":"The 24 Theses II: the world of bodies","th3":"The 24 Theses III: the soul","th4":"The 24 Theses IV: God","hg":"Humani Generis and the 'new theology'"}
def L(i):return ("lesson",LES.get(i,i),i)
def Rb(*n):return ("book","Reality "+"–".join(str(x) for x in (n[0],n[-1]) if True) if len(n)>1 else "Reality "+str(n[0]), "R"+"-".join(map(str,n)), " · ".join(R[x] for x in n) if len(n)>1 else R[n[0]])
def Cb(*n):return ("book","Christ the Saviour "+("–".join(map(str,(n[0],n[-1]))) if len(n)>1 else str(n[0])),"C"+"-".join(map(str,n))," · ".join(C[x] for x in n) if len(n)>1 else C[n[0]])
def Eb(k):return ("book","Essence and Topicality of Thomism","E"+k,E[k])
def X(t,ref="rev"):return ("review",t,ref)
def Rp(n,k,of):return ("book","Reality %d (part %d of %d)"%(n,k,of),"R%d.%d"%(n,k),R[n]+(" (%d)"%k if of>1 else ""))
def Cp(n,k,of):return ("book","Christ the Saviour %d (part %d of %d)"%(n,k,of),"C%d.%d"%(n,k),C[n]+(" (%d)"%k if of>1 else ""))
# weekday queue, in order; ('pin',iso) markers force the next item to start no earlier than that date
Q=[]
def add(*it):Q.extend(it)
# Block 1 · Foundations (from 1 Jan)
add(Eb("intro"),Eb("i1"),Eb("i2"),Eb("i3"),L("f2"),Rb(4),L("f3"),Eb("ii1"),Rp(5,1,2),Rp(5,2,2),Eb("ii2"),L("f4"),Eb("ii3"),Eb("ii4"),Eb("th1"),Eb("th2"),Eb("th3"),Eb("th4"),L("f9"),("pin","2027-01-28"),Rb(1,2,3),Eb("hg"),L("f5"),
    L("f6"),Rb(6),L("f7"),L("t1"),L("t2"),L("t2b"))
# Block 2 · Lent: Christ the Saviour (Ash Wednesday 10 Feb)
add(("pin","2027-02-10"),Cb(1),Cb(2),Cb(3),L("t11l3"),L("t11l2"),Cb(4),Cb(5),Cb(6),Cb(7,8,9),L("t11l4"),Rb(33),Cb(10),Cb(11,12),Cb(13,14),Cb(15),Cb(16,17),L("t11l5"),Cb(18,19),Cb(20,21),L("t11l6"),Cb(22,23),Cb(24),Cb(25,26,27),Cb(28),Rb(34,35),L("t11l7"),Cb(29,30),
    ("pin","2027-03-22"),Cb(31),Cb(32),Cb(33),Cb(34),Cb(35))
# Block 3 · Easter: sacraments, Church, Mary
add(("pin","2027-03-29"),Cb(36),L("t11"),L("t11l9"),Rb(32),Rb(58),Rb(36),L("t13"),Rb(38),L("ms1"),L("ms2"),L("ms3"),Rb(40),L("ms4"),L("ms5"),Rb(39),L("ms6"),L("ms7"),L("t16a"),Rb(41),Rb(42),L("t6l12"),L("t6l13"),L("t14"),Rb(43),
    ("pin","2027-05-03"),Cp(40,1,2),L("t12"),Rp(37,1,2),L("t4l7"),Rb(21),X("Eastertide in review"))
# Block 4 · Pentecost to June: the Trinity, then God (Pentecost 16 May, Trinity Sunday 23 May)
add(("pin","2027-05-17"),L("t4"),L("t4l2"),Rb(14),Rb(15),L("t4l3"),Rb(16),L("t4l4"),Rb(17),Rb(18),L("t4l5"),Rb(19,20),L("t4l6"),Rb(13),
    Rp(7,1,2),Rp(7,2,2),L("t3l2"),Rp(8,1,2),Rp(8,2,2),L("t3l3"),L("t3l4"),L("t3l5"),L("t3l6"),Rb(9),L("t3l7"),Rb(10),L("t3l8"),Rb(11),L("t3l9"),Rb(12),L("t3l10"),X("De Deo: God one and three, in review"))
# Block 5 · July–August: creation, angels, man; psychology foundations
add(("pin","2027-07-01"),L("t5"),Rb(22),L("t5l2"),Rb(23),Rb(24),Rb(25),L("t5l3"),L("t5l4"),L("t5l5"),L("t5l6"),Rb(26),Rb(27),Rb(28),Rb(29),L("t5l7"),Rb(31),L("t6l8"),
    L("p1"),L("p1b"),L("p2"),L("p3"),L("p4"),L("p5"),L("p6"),L("p7"),L("p8"),L("p9"),L("p10"),L("p11"),L("f8"),Rb(56),X("Creation and the human person, in review"))
# Block 6 · September–October: the moral life, grace and the virtues
add(("pin","2027-08-16"),Rb(45),Rb(57),L("t6"),Rb(46),L("t6l2"),L("t6l3"),L("t6l4"),L("t6l5"),L("t6l6"),Rb(47),L("t6l7"),L("t6l9"),L("t6l10"),L("t6l11"),Rb(48),Rp(49,1,3),Rp(49,2,3),Rp(49,3,3),Rp(59,1,2),Rp(59,2,2),Rp(50,1,2),Rp(50,2,2),L("t7"),L("t7l2"),L("t7l3"),L("t7l4"),L("t7l5"),L("t7l6"),L("t7l7"),L("t7l8"),L("t7l9"),L("t7l10"),
    Rb(51),L("t8"),L("t8pr1"),L("t8pr2"),L("t8ju1"),L("t8ju2"),L("t8tr1"),L("t8tr2"),L("t8tr3"),L("t8tr4"),L("t8fo"),L("t8te"),L("t10"),X("The moral life, in review"))
# Block 7 · November: the last things and the Church
add(("pin","2027-11-01"),L("t15"),Rb(30),Rb(44),L("p3l11"),L("t16"),L("p3l12"),("pin","2027-11-15"),Cp(39,1,2),Cp(39,2,2),X("Christ the King: the end of all things"))
# Block 8 · Advent: the spiritual life and Christian perfection
add(("pin","2027-11-29"),L("t9a"),Rb(52),L("t9"),Rb(53),L("p4l9"),X("The three ages of the interior life"),("pin","2027-12-08"),Cp(40,2,2),Rp(37,2,2),X("The Incarnation once more: Advent with Christ the Saviour"))
# Block 9 · Christmas: the year in review
add(("pin","2027-12-27"),Rb(54),X("The year in review I: philosophy"),X("The year in review II: God and Christ"),X("The year in review III: grace, virtue and the Christian life"),X("A rule of study for 2028"))
SAT=[("walshe",W[i],"W%d"%(i+1)) for i in range(len(W))]
for i in ["p12","p13","p14","p15","p16","p17","p18","p19","p3l9","p3l10","p3l13","p3l14","p3l15","p3l16","p20","p4l2","p4l3","p4l4","p4l5","p4l6","p4l7","p4l8","p4l10"]:SAT.append(("lesson",LES.get(i,i),i))
SPECIAL={"2027-03-27":Cb(37),"2027-03-28":Cb(38),"2027-12-25":X("Christmas: the Word made flesh")}
BN={"2027-11-29":"Advent recollection: rest, review and pray","2027-12-08":"Advent recollection: rest, review and pray","2027-12-27":"Christmas week: rest and review","2027-11-01":"November: review, and pray for the dead","2027-11-15":"November: review, and pray for the dead"}
# split queue into blocks at pins
blocks=[];cur=[];start="2027-01-01"
for q in Q:
  if q[0]=="pin":
    blocks.append((start,cur));cur=[];start=q[1]
  else:cur.append(q)
blocks.append((start,cur))
days=[];d=dt.date(2027,1,1)
while d.year==2027:days.append(d);d+=dt.timedelta(1)
wkdays=[x.isoformat() for x in days if x.weekday()<5 and x.isoformat() not in SPECIAL]
assign={};carry=[]
for bi,(st,items) in enumerate(blocks):
  en=blocks[bi+1][0] if bi+1<len(blocks) else "2028-01-01"
  slots=[x for x in wkdays if st<=x<en];items=carry+items;carry=[]
  if len(items)>len(slots):carry=items[len(slots):];items=items[:len(slots)];print("overfull block",st,len(carry))
  gap=len(slots)-len(items);pos=set()
  if gap>0:
    step=len(slots)/gap
    pos={min(len(slots)-1,max(1,int(step*(k+1))-1)) for k in range(gap)}
    free=[k for k in range(len(slots)-1,0,-1) if k not in pos]
    while len(pos)<gap:pos.add(free.pop(0))
  it=iter(items)
  for k,sl in enumerate(slots):
    assign[sl]=X(BN.get(st,"Consolidate: review, recall and catch up")) if k in pos else next(it)
plan=[];si=0;cons=sum(1 for v in assign.values() if v[0]=="review" and v[1].startswith("Consolidate"))
for d in days:
  iso=d.isoformat();wd=d.weekday()
  if iso in SPECIAL:it=SPECIAL[iso]
  elif wd==6:it=("sunday","The Lord's Day: the week in review","sun")
  elif wd==5:
    it=SAT[si] if si<len(SAT) else X("Saturday: catch up and consolidate");si+=1
  else:it=assign[iso]
  plan.append([iso]+list(it))
qi=len(Q);warn=[]
print("carry over end:",len(carry))
left=[q for q in Q[qi:] if q[0]!="pin"]
print("days",len(plan),"consolidation",cons,"unplaced",len(left),[x[1][:30] for x in left][:10])
# report where pins landed late
for i,q in enumerate(Q):
  if q[0]=="pin":
    nxt=Q[i+1];got=next((p[0] for p in plan if p[1:3]==list(nxt[:2])),None)
    if got and got!=q[1]:warn.append((q[1],got,nxt[1][:30]))
print("pins late:",warn)
open('80y_plan.js','w').write("// Generated by gen_year.py: the Academy year (2027).\nconst YPLAN="+json.dumps(plan,ensure_ascii=False,separators=(',',':'))+";\n")
