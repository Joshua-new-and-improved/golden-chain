A.pack("academy", A => {
/* PSY 304 at degree depth: seven lessons on community and critical psychology. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"com-community", title:"What community psychology is", refs:"Rappaport (1981) · Bronfenbrenner (1979) · Seedat & Lazarus (2011) · Kloos et al. (2020) · ST I q.96 a.4; CCC 1883, 1905–1912", mins:22,
outcomes:["Explain why where you locate a problem decides what you do about it","Distinguish four meanings of community and the elements of belonging","Explain the ecological view and its levels","Describe how the field arose abroad and in South Africa","Compare the mental health, social action and liberation models","Relate the common good, subsidiarity and solidarity to community work"],
sections:[
 {h:"Where is the problem?", body:`A boy of nine hits other children. Where does the problem sit?

- *In him*: assess him, treat him.
- *In the family*: his father has lost his job, and drinks. Work with them.
- *In the class*: 58 children, one teacher, no playground.
- *In the street*: he hears shots at night and doesn't sleep.
- *In a policy*: that is why there's no playground.

All five may be true at once. **Where you locate the problem decides where you'll put your hand.** Clinical psychology has mostly looked in the first place. **Community psychology** looks at the *interaction between people and the settings in which they live*.

Four things mark it (Kloos et al., 2020; Naidoo et al., 2007):

- **social relevance**: it begins with what presses on people;
- **an ecological view**: person in context;
- **action**, above all to *prevent* and to *promote*;
- **values** that it states openly.

One caution straight away. 'Community' in South Africa is often a polite word for *poor and black*. That usage is itself a legacy of apartheid. Constantia is a community. So is a faculty.`},
 {h:"What makes a community?", body:`The word has at least four meanings: a **place** (Mamelodi), a **network** of relationships, a **way of life** (deaf South Africans, students, bikers), and a **political** body that can act together.

**Sense of community** (Seymour **Sarason**, 1974): the feeling of belonging to something larger that one can rely on. David McMillan and David Chavis found four elements:

1. **Membership**: I belong; there's an inside.
2. **Influence**: I matter to it, and it to me.
3. **Needs met**: I get something, and I give something.
4. **Shared emotional connection**: we've been through things together.

Test a parish by it. Would anyone notice if you stayed away (1)? Has anyone ever asked you what you thought (2)? Are you needed (3)? What have you *lived through* together (4)? If only the first holds, you have an audience.

**It has a shadow side.** Whatever has an inside has an outside. Strong communities can also exclude, control and keep silent about abuse.`},
 S("com-community", "Core values and the ecological view", {h:"The ecological view", body:`Urie **Bronfenbrenner** (1979) pictured a person's world as a set of nested dolls.

- **Microsystem**: where you *are*. Family, class, friends.
- **Mesosystem**: the *links* between them. Do mother and teacher talk to each other?
- **Exosystem**: places you've never entered that still reach you: your father's shift roster, the municipal budget.
- **Macrosystem**: culture, law, economy, beliefs about men and women.
- **Chronosystem**: *time*. What happened when, in your life and in history.

James **Kelly** added four ecological principles that are useful on the first day in any organisation:

- **Interdependence**: change one part and others move. (Close the clinic on Fridays; what happens on Thursday?)
- **Cycling of resources**: who gets what, and what gifts lie unused?
- **Adaptation**: people fit the setting they're in. 'Difficult' behaviour often fits very well.
- **Succession**: settings change. *What was here before us, and who tried this last time?*

Skipping the fourth is why so many projects are welcomed politely and then die.`}),
 {h:"Where it came from", body:`**The usual date** is May 1965, at **Swampscott** in Massachusetts. Clinical psychologists agreed that there would never be enough therapists to treat everyone one at a time, and that they'd have to deal with *causes*.

**That's one origin among several.** In Latin America a psychology of liberation was growing out of work with the poor. In Austria in the 1930s Marie **Jahoda** and her colleagues had moved into a village whose factory had closed. To let the field begin in America is, say its critics, to repeat just what it was meant to cure.

**In South Africa** it was born of shame and anger in the **1980s**. Psychology here served a small white minority. A few psychologists asked what use it was with police in the townships and children in detention. They formed organisations such as **OASSSA** (1983), counselled detainees, and argued about *relevance*. After 1994 came one body for all psychologists (PsySSA), and in 2011 a division for community psychology.

It isn't an HPCSA *registration category*. Many hold that this is right: *every* psychologist should think this way (Seedat & Lazarus, 2011).`},
 {h:"Three ways of working", kind:"pr", body:`A house in a low-lying street floods for the third summer.

- **Mental health model.** You help the family to mop up, see that the children sleep and that Granny has her pills. *Heal.* It is needed at once, and it helps people *adapt*.
- **Social action model.** You bring the street together. They find the blocked drain, clear it, and keep phoning the councillor. *Mobilise.* The **Treatment Action Campaign**, which fought for HIV medicine, is South Africa's great example.
- **Liberation model.** You ask why the drains here were built more cheaply than on the other side of the highway, who signed for it, and what must change so that nobody signs for it again. *Free.*

Purists play them off against each other. 'Mopping up only keeps the system going!' Perhaps. But whoever leaves a family standing in the water for the sake of the analysis has misunderstood something. *Care now. Change always.*

**The psychologist's roles** widen with it: helper, trainer, adviser, researcher, advocate. And sometimes simply the one who brings the key and puts out the chairs.`},
 {h:"The Thomistic lens", kind:"th", body:`For Aquinas man is *by nature* a social animal. Even in Paradise, had nobody ever sinned, people would have lived together, and someone would have looked after the common good (ST I q.96 a.4). So community isn't a crutch for the weak, nor a contract between individuals who could do without it.

But a community isn't a *super-person* either. It exists only in its members and for them. He therefore avoids both mistakes: the individual without the village, and the village that swallows the individual.`}
],
theo:{h:"What a community is for", body:`Community psychology has *values*. It lists them: wellbeing, sense of community, participation, respect for diversity, social justice. Good. But ask *why these* and the textbooks go quiet. Why should justice count for more than efficiency? Someone who builds on values should be able to say what they stand on.

The Church's social teaching offers four posts. They weren't invented by the Church for its own use. They claim to follow from what a human being *is*, and so anyone may test them.

1. **Dignity.** Every person has a worth that's *given*, not earned (CCC 1700, 1930). Rights 'are prior to society and must be recognized by it'. So no plan may treat someone as material, not even for his own good.
2. **The common good.** The conditions in which all, as groups and as individuals, can come to fulfilment more fully and easily (1906). It isn't the greatest happiness of the greatest *number*. Nobody may be written off.
3. **Subsidiarity.** What the smaller can do, the larger shouldn't take over, but *help* it to do (1883). This is **empowerment** with a reason attached. We don't let people decide because it's more motivating. We do so because they're *persons*, and to act for oneself belongs to being one.
4. **Solidarity.** We're responsible for one another, because we really are of one family (1939). Subsidiarity without solidarity becomes 'See to it yourselves'. Solidarity without subsidiarity becomes a social worker with a clipboard.

**The body.** St Paul has the best ecological model of all. 'If one member suffer any thing, all the members suffer with it' (1 Corinthians 12:26). And before that: 'the eye cannot say to the hand: I need not thy help' (12:21). Observe who is being addressed. Not the hand, that it should be content. The *eye*, that it shouldn't think itself sufficient. And 'those that seem to be the more feeble members of the body, are more necessary' (12:22). An L'Arche house, or a respite home for children with disabilities, knows what he means.

**How the first community psychologists went to work.** When the Greek widows were overlooked in the daily distribution of food, the apostles did five things in seven verses (Acts 6:1–7). They *listened* to the complaint. They called *everyone* together. They *didn't* take on the work themselves. They let the community *choose* seven people whom it trusted. And they gave them real authority. The seven names are all Greek. The group that had been overlooked was put in charge of the bread. Arnstein would have placed it near the top of her ladder.

**A warning.** 'Community' can become an idol. Bonhoeffer remarked that those who love their *dream* of community more than the community itself destroy it. Real people sing flat, and sit in your seat. *Those* are the ones we've been given.`,
 terms:[["Common good","The social conditions that let persons and groups reach their fulfilment (CCC 1906)."],["Subsidiarity","The larger body helps the smaller and doesn't replace it (CCC 1883)."],["Solidarity","Responsibility for one another as members of one human family (CCC 1939)."],["Mystical Body","The Church as one body with many members (1 Corinthians 12)."]],
 read:"ST I q.96 a.4; CCC 1877–1885, 1905–1917, 1928–1942; 1 Corinthians 12:12–27; Acts 6:1–7"},
terms:[["Community psychology","The study of people in interaction with the levels of their social setting, with action to improve it."],["Sense of community","The feeling of belonging to and being able to rely on a larger whole."],["Ecological systems theory","Micro-, meso-, exo-, macro- and chronosystem (Bronfenbrenner)."],["Interdependence, succession","Two of James Kelly's four ecological principles."],["Mental health model","Extending care to groups and communities."],["Social action model","Mobilising people to change their conditions."],["Liberation model","Changing the structures and beliefs that oppress."],["Praxis","Practice informed by theory and tested against it."]],
sources:A.lessons["com-community"].sources + `

Kelly, J.G. (1966) Ecological constraints on mental health services. *American Psychologist*, 21(6), 535–539.

Kloos, B. et al. (2020) *Community Psychology: Linking Individuals and Communities*. 4th edn. Washington, DC: American Psychological Association.

McMillan, D.W. & Chavis, D.M. (1986) Sense of community: a definition and theory. *Journal of Community Psychology*, 14(1), 6–23.

Sarason, S.B. (1974) *The Psychological Sense of Community*. San Francisco: Jossey-Bass.

Visser, M. et al. (2022) *Community Psychology: South African Praxis*. Pretoria: Van Schaik.`,
mem:{keys:[["Where is the problem?","Where you locate it decides where you put your hand"],["Heal, mobilise, free","The mental health, social action and liberation models"],["Eye to hand","'I need not thy help' is what no member may say (1 Cor 12:21)"]],
 cards:[["What are the four elements of a sense of community?","Membership, influence, needs met, and shared emotional connection."],["Give an example of an exosystem.","A setting that affects a person who isn't in it, such as a parent's workplace or the municipal budget."],["How do the three South African models differ?","Mental health: help people adapt. Social action: mobilise to change conditions. Liberation: change oppressive structures and beliefs."],["What is subsidiarity's link with empowerment?","It gives the reason: persons and small groups should do what they can themselves, with help from larger ones (CCC 1883)."]]}});

L({id:"com-prevention", track:"core", title:"Prevention, promotion and empowerment", refs:"Caplan (1964) · Rose (1985) · Rappaport (1981) · Petrosino et al. (2013) · Sakata et al. (2026) · ST II-II q.47 a.10–11; q.49 a.3, a.6; CCC 2288", mins:22,
outcomes:["Classify prevention in two ways","Explain Rose's population strategy and the prevention paradox","Evaluate which programmes work, which don't and which harm","Distinguish prevention, promotion and empowerment","Plan a small prevention programme","Explain foresight and political prudence in Aquinas"],
sections:[
 {h:"Upstream", body:`You're standing by a river. Somebody drifts past, drowning. You jump in and pull him out. Then comes another, and another. You're so busy saving people that you never have time to go upstream and see *who's pushing them in*.

It's an old story, told in every public-health course. Its point: no great disease has ever been defeated by treating one patient at a time. Cholera retreated before clean water.

**By stage** (Gerald **Caplan**, 1964)

- **Primary**: before it begins. Fewer *new* cases.
- **Secondary**: found early, treated early. *Shorter* cases.
- **Tertiary**: less harm and fewer relapses. *Lighter* cases.

**By whom it reaches**

- **Universal**: everybody (a lesson on friendship for all Grade 7s).
- **Selective**: groups at higher risk (children of a parent with depression).
- **Indicated**: those with first signs (learners who've begun to stay away).

**Don't confuse them.** The first asks *when*. The second asks *whom*.`},
 {h:"Rose's paradox", body:`The epidemiologist Geoffrey **Rose** (1985) asked two questions that sound the same and aren't. *Why did this person fall ill?* And: *Why does this population have so much of it?*

**Compare two strategies.**

- **High risk**: find the few who are most in danger and help them. Everyone sees the sense in it. But it must be done anew in each generation, since it leaves the *source* running.
- **Population**: shift *everyone* a little. Less salt in bread. A higher price for beer.

**The paradox.** Most cases come not from the few at high risk but from the *many at moderate risk*, because there are so many of them. So a measure that does a great deal for the *population* offers very little to each *individual*. That's why it's so hard to sell. No one ever writes to thank you for the accident he didn't have.

**In mental health**: a school in which bullying isn't tolerated does more than a good counsellor for those who've been bullied. You need both. But only one of them has an office with a name on the door.`},
 {h:"What works, and what harms", kind:"ev", body:`**It can work.** In **44 trials** with 9,519 people at raised risk, courses based on CBT roughly halved the odds of falling into depression (OR 0.52). Problem-solving and behavioural activation seemed to matter most (Sakata et al., 2026).

**It can do nothing.** The best-known American drug programme sent friendly policemen into classrooms for years. Everybody liked it. In careful studies it made almost no difference to drug use.

**It can harm.** In *Scared Straight* youngsters in trouble are taken into prisons, so that hardened inmates can frighten them on to the right path. Sounds convincing. Seven randomised trials found that those who went offended *more* afterwards than those who didn't (OR 1.68; Petrosino et al., 2013). The reviewers write that it's more harmful than *doing nothing*. It's still done, in South Africa too, since those who see the pale faces on the way out are quite sure that it helped.

**What the good ones have in common**

- They *practise* skills instead of only informing.
- They last long enough, and are repeated.
- They reach *several* levels: child, parent, school.
- They fit the local culture, and local people carry them.
- Someone *checks* whether they work.

Fear and facts alone hardly ever change behaviour.`},
 {h:"Promotion and empowerment", body:`**Prevention** looks at illness and wants less of it. **Promotion** looks at health and wants more of it. A child with no disorder but no friends either isn't a prevention case. He *is* a promotion case. The **Ottawa Charter** (1986) gives five fields: healthy policy, supportive surroundings, community action, personal skills, and health services that look beyond illness.

**Julian Rappaport** (1981) saw a danger in both. *Who decides* what's to be prevented? In prevention the expert still knows, and the others are 'at risk'. He therefore proposed **empowerment**: people gaining control over their own affairs. It works on three levels.

- **Person**: I *can* do something.
- **Organisation**: our group has a say.
- **Community**: resources and decisions have really *shifted*.

**Beware the cheap version.** A poster that says 'You are powerful!' on a clinic with no nurse isn't empowerment. If only the *feeling* of power has grown and nothing else has moved, someone has been soothed.

**Strengths first.** Asset-based work starts by asking what is already *there*. Every street has a woman to whom everyone goes. Find her before you train anyone.`},
 {h:"Plan it", kind:"pr", body:`**Too many first-years give up in April.** What would you do?

1. **Ask them**, and those who stayed. (Not only the staff.)
2. **Look upstream.** Money that comes late? Loneliness? The first failed test? A bus that doesn't run after six?
3. **Choose one cause** that can be shifted and matters.
4. **Say how it's supposed to work.** 'If each first-year has met four others by week two, fewer will vanish unnoticed, and so...' (That's your **logic model**.)
5. **Reach everybody**, with *more* for those who need more.
6. **Let second-years run it**, paid and trained.
7. **Decide beforehand** how you'll know. How many are registered in August, compared with last year and with a faculty that didn't do it?
8. **Ask what harm it could do.** Does it label anyone?
9. **What happens when you leave?**

Point 7 is always left out, and then nobody knows, and everyone's satisfied.`},
 {h:"The Thomistic lens", kind:"th", body:`Prevention has an old name: **foresight**, *providentia*. For Aquinas it's the chief part of prudence, for prudence is about what isn't yet but could be, and orders it to an end (ST II-II q.49 a.6). The word *prudence* itself comes from it: *pro-videns*, seeing ahead.

And there's more than one prudence. Besides the one for my own good he names *domestic* prudence for the household, and *political* prudence for the community (q.47 a.11). Someone may run his own life wisely and be hopeless on a committee. They're different virtues, and *both can be learnt*. It would be a good reason for having community psychology in the degree.`}
],
theo:{h:"Go and see to the well", body:`Christians know a great deal about mercy *downstream*. We've pulled people out of the river for two thousand years: hospitals, soup kitchens, orphanages. It's our glory. Are we as good *upstream*?

**Almsgiving and justice.** A saying of John Chrysostom, quoted in the Catechism, turns our picture upside down: not to share one's goods with the poor is to *steal* from them. And St Gregory: when we give the needy what is necessary, we give them what is *theirs*; it's paying a debt of justice more than doing a work of mercy (CCC 2446). What's due in justice, says the Council, mustn't be handed out as a gift of charity. *If a man is hungry because he's been cheated of his wages, soup is not enough.* He should have soup, *today*. And his wages.

**The Church has gone upstream before.** St Vincent de Paul was once so moved in a sermon about a sick family that the whole parish went running with bread. He watched the procession and thought: *Great charity, badly organised. They've too much today, and tomorrow they'll have nothing.* Out of it grew the first Ladies of Charity, with a rota. A rota is prudence in the service of love. It's one of the least sung forms of holiness.

**Is it lacking in trust?** 'Be not therefore solicitous for to morrow' (Matthew 6:34). Aquinas knows the objection. What's forbidden is *anxious* care, the kind that acts as if there were no Father, or that takes on in summer what belongs to autumn (ST II-II q.55 a.7). Foresight at the right *time* is a virtue. The ant is praised for it (Proverbs 6:6). Joseph in Egypt ran the largest primary prevention programme in Scripture: seven years of storing, before anybody was hungry (Genesis 41).

**Docility.** Nobody can see everything beforehand, says Aquinas. In practical matters we need above all to learn *from others*, especially from the old who have a sound judgement of what matters (q.49 a.3). *Docilitas*, the readiness to let oneself be taught, is a *part of prudence*. It's a virtue for *experts*. Someone who comes into a village with a finished programme isn't merely impolite. He's imprudent, in the strict sense of the word.

**Empowerment and grace.** How does God help? He could do everything himself. Instead he gives creatures the dignity of *causing* (I q.22 a.3), and that, says Aquinas, not from any lack of power but from the abundance of his goodness. The Almighty does with us what Rappaport asks of the expert. He doesn't replace us. He makes us able.

**An examination for helpers**: Whom do I keep dependent because I like being needed? Which hole do I keep filling so that I needn't ask who is digging it?`,
 terms:[["Foresight (*providentia*)","The chief part of prudence: ordering what lies ahead to its end (II-II q.49 a.6)."],["Political prudence","Practical wisdom about the common good (II-II q.47 a.11)."],["Docility","Readiness to be taught; a part of prudence (II-II q.49 a.3)."],["Secondary causality","God's giving creatures a real power to cause (I q.22 a.3)."]],
 read:"ST II-II q.47 a.10–11; q.49 a.3, a.6; q.55 a.7; ST I q.22 a.3; CCC 2288, 2443–2449; Acts 6:1–7"},
terms:[["Primary, secondary, tertiary","Fewer new cases; shorter cases; less harm."],["Universal, selective, indicated","Everyone; groups at risk; those with first signs."],["Prevention paradox","What helps the population much offers each individual little (Rose)."],["Population strategy","Shifting the whole distribution of risk."],["Health promotion","Strengthening health, and not only preventing illness."],["Empowerment","Gaining real control over one's own affairs."],["Logic model","A plain account of how a programme should lead to its result."],["Iatrogenic effect","Harm done by the help itself."]],
sources:`Caplan, G. (1964) *Principles of Preventive Psychiatry*. New York: Basic Books.

Petrosino, A. et al. (2013) 'Scared Straight' and other juvenile awareness programs for preventing juvenile delinquency. *Cochrane Database of Systematic Reviews*, 4, CD002796. doi:10.1002/14651858.CD002796.pub2.

Rappaport, J. (1981) In praise of paradox: a social policy of empowerment over prevention. *American Journal of Community Psychology*, 9(1), 1–25. doi:10.1007/BF00896357.

Rose, G. (1985) Sick individuals and sick populations. *International Journal of Epidemiology*, 14(1), 32–38. doi:10.1093/ije/14.1.32.

Sakata, M. et al. (2026) Components of cognitive-behavioral interventions to prevent the onset of depression among the high-risk population. *Behaviour Research and Therapy*, 197, 104960. doi:10.1016/j.brat.2026.104960.

World Health Organization (1986) *Ottawa Charter for Health Promotion*. Geneva: WHO.

Aquinas, *Summa Theologiae* I q.22 a.3; II-II q.47 a.10–11; q.49 a.3, a.6; q.55 a.7. *Catechism of the Catholic Church* 2288, 2443–2449.`,
mem:{keys:[["Upstream","Who's pushing them in?"],["Rose's paradox","Most cases come from the many at moderate risk"],["It can harm","Scared Straight: OR 1.68, worse than doing nothing"]],
 cards:[["How do Caplan's stages differ from universal, selective and indicated prevention?","Caplan asks when (before, early, after); the other asks whom (all, at risk, first signs)."],["State the prevention paradox.","A measure that brings great benefit to a population offers little to each person in it."],["What did the trials of Scared Straight show?","Those who took part offended more than those who had nothing (OR 1.68)."],["Which part of prudence corresponds to prevention?","Foresight, ordering future things to their end (II-II q.49 a.6)."]]}});

L({id:"com-services", track:"core", title:"Mental health care for a whole country", refs:"Docrat et al. (2019) · Singla et al. (2017) · Chibanda et al. (2016) · Nortje et al. (2016) · Mental Health Care Act 17 of 2002 · ST II-II q.188 a.2; CCC 1503–1510, 2288", mins:22,
outcomes:["Describe the treatment gap and where the money goes","Explain the WHO pyramid of services","Evaluate task-sharing and the Friendship Bench","Explain what went wrong at Life Esidimeni and what it teaches","Discuss work with traditional and faith healers","Explain the Church's care of the sick as a duty of justice and mercy"],
sections:[
 {h:"Nine in ten", body:`In 2019 a national survey worked out what South Africa spends on mental health and whom it reaches (Docrat et al., 2019).

- About **5%** of the public health budget.
- **86%** of that went on *in-patients*, nearly half of it in psychiatric hospitals.
- Of people without medical aid who needed care, an estimated 0.9% received in-patient and 7.4% out-patient treatment. In other words, some **nine in ten got nothing**.
- Almost a *quarter* of in-patients were back within three months, because there was so little for them *outside*.

This is the **treatment gap**. It can't be closed by training more people like you. If every psychology graduate in the country became a therapist tomorrow, the queue would still be there. *That* is why a clinical psychologist needs to know this lesson.

**The WHO pyramid** puts it in order. At the broad base: **self-care**, then **informal care** (family, church, school, a neighbour), then **primary health care**, then psychiatric services in *general hospitals* and in the *community*, and at the narrow tip long-stay hospitals. The higher, the dearer and the fewer. South Africa's spending stands on its tip.`},
 {h:"The grandmothers' bench", kind:"ev", body:`In Harare in 2006 the psychiatrist Dixon **Chibanda** had no money, no room and hardly any staff. He did have grandmothers: respected women who already worked at the clinics. They were trained for a short while in **problem-solving therapy**, and given a wooden bench under a tree. Their first task was *kuvhura pfungwa*, 'opening the mind'.

**The trial**: 573 people with common mental disorders. Six months later **14%** of those who'd sat on the bench had symptoms of depression, against **50%** of those who'd received the usual care with some extra support (Chibanda et al., 2016).

**It's no fluke.** Across **27 trials** in poorer countries, treatment by trained lay people had a moderate effect of about 0.49 (Singla et al., 2017).

This is **task-sharing**. What it needs: a *simple* treatment with a clear core; *supervision* that doesn't stop after the course; someone to *refer* to; and *payment*. Using poor women's kindness as a free resource isn't innovation.

**What remains for the psychologist?** To train, supervise, adapt, take the hard cases, and check whether it works. It's less glamorous than having a couch. It reaches a hundred times as many.`},
 {h:"Life Esidimeni", kind:"cl", body:`In 2015 the Gauteng health department decided to end its contract with **Life Esidimeni** and to move more than 1,400 long-stay patients. The words were beautiful: *deinstitutionalisation, community care, saving costs*. Professionals, families and organisations warned, wrote, and went to court. In 2016 the patients were moved, some on the backs of bakkies, some without files or medicines, to NGOs that had no proper licence. **144 people died**, many of hunger, thirst and neglect.

In 2018 the retired judge **Dikgang Moseneke** ordered compensation. In 2024 an inquest found that the conduct of two senior officials had on the face of it caused nine of the deaths. In April 2026 the National Prosecuting Authority announced that it would prosecute.

**What a psychologist should learn**

- *Good words can cover anything.* Community care means that something *is there* in the community.
- It's written in the **Mental Health Care Act 17 of 2002**: care must be given with respect for dignity, in the least restrictive setting *that is suitable*.
- People who can't speak for themselves need others who'll be a nuisance. SADAG, SASOP, SECTION27 and the families were, and it wasn't enough.
- Someone signed. Many knew. See *Conformity and obedience*.

The dead have names. Virginia Machpelah was one of them. Deborah Phehla was another.`},
 {h:"Healers", body:`Many South Africans with a mental illness go to a **traditional healer** or a **faith healer** before they go to a clinic, or *as well*. What does the evidence say?

A review of 32 studies from 20 countries (Nortje et al., 2016), most of them of poor quality, found: healers can help with *distress* and with mild depression and anxiety, much as a psychosocial treatment does. There's little evidence that they change the course of *severe* illness such as psychosis or bipolar disorder.

**What do they offer?** Time, shared language, a *meaning* for the illness, and the family in the room. We have something to learn from every item on that list.

**In practice**

- **Ask**, neutrally: 'Who else is helping you with this? What do they say it is?'
- **Don't mock.** He won't tell you a second time.
- **Watch for harm**: being chained, beaten, made to vomit or to stop medicines. Then say clearly *no*, and act.
- **Work together** where it can be done: 'Would you keep taking the tablets while you're doing this?'

A Catholic client may have his own questions here; the Church asks him not to seek hidden powers (CCC 2116–2117). That's *his* conscience, and a matter for his priest. It isn't yours to enforce.`},
 {h:"Peers", kind:"pr", body:`**A support group** costs a kettle and gives what no professional can: 'I've been there.' In South Africa SADAG helps people to start them. Alcoholics Anonymous has been doing it since 1935.

**What makes a group last**

- *A clear purpose*, one sentence long.
- *Same time, same place*, even if only two come.
- *Rules agreed at the start*: what's said here stays here; no advice unless it's asked for; nobody has to speak.
- *Two leaders*, who take turns.
- *Someone to phone* when it gets too heavy.
- *An ending* that is allowed.

**What to watch**: one person who fills every meeting; advice about medicines; and the moment at which the group is talking about someone who isn't there.

**If you'd like to begin**: a group for carers. They're the ones nobody asks.`},
 {h:"The Thomistic lens", kind:"th", body:`May one found an order just to look after the sick? In the 13th century that was in dispute, since weren't monks supposed to *pray*? Aquinas defends it. Services done to our neighbour for God's sake are done *to God*, and count as sacrifice (ST II-II q.188 a.2). He quotes Matthew 25: 'As long as you did it to one of these my least brethren, you did it to me' (25:40).

So nursing isn't what one does *when one isn't praying*. In the public health system on a Monday morning, that's good to know.`}
],
theo:{h:"He laid his hands on every one of them", body:`**What the Church did first.** Around the year 370 St **Basil** built a town outside Caesarea in which the poor, the sick and the lepers were looked after: the first hospital of any size that we know of. In Valencia in 1409 a Mercedarian friar, Joan **Gilabert Jofré**, came upon a crowd that was beating a madman. He protected him, and preached about it on the same day. A hospital for the mentally ill grew out of that sermon, among the earliest in Europe. St **John of God**, a bookseller in Granada, had himself been locked up as insane and whipped, as was the custom. When he came out he founded a hospital. He's the patron of the sick, and of those who've been *patients*.

And in **Geel** in Belgium families have taken mentally ill strangers into their homes since the Middle Ages, because pilgrims came to the shrine of St **Dymphna** and there was no room left in the church. They weren't cured. They got *a place at table*. Psychiatrists still travel there to study it.

One should add that Christians have also done the other thing. Sick people were chained, or treated as possessed, or hidden. The same faith, and different company.

**Is it charity or justice?** Both. The Catechism counts health care, food, housing and work among the conditions that *society* must help to provide (CCC 2288). It's owed. A mentally ill person in a corridor isn't an object of our kindness. He's a creditor.

**How Jesus healed.** Luke has a small sentence: at sunset they brought him all their sick, and 'he laying his hands on every one of them, healed them' (Luke 4:40). *On every one.* He could have done it with a word, all at once, from the hill. It would have been far more efficient. In a full waiting room one can't give everybody an hour. One can look at each of them *once*, and say his name.

**Does this rule out large systems?** On the contrary. When Moses sat from morning till evening settling disputes, his father-in-law watched for a day and said: 'The thing thou dost is not good.' You'll wear yourself out, and the people too. *Choose able men; let them judge the small matters, and bring you the great ones* (Exodus 18:13–23). It's task-sharing with referral, recommended by an outsider, and Moses *listened*. (He's called the meekest of men. It'll be connected.)

**The sick aren't only receivers.** Paul says something of the weak members that no health economist would: they are *necessary* (1 Corinthians 12:22). The Church asks the sick to unite their suffering with Christ's, and believes that it does something for others (CCC 1521–1522). Never use this to leave someone *without* treatment. But tell it to somebody who believes that he's now only a burden.

**To pray for tonight**: the 144.`,
 terms:[["Hospitality","Receiving the stranger and the sick as Christ."],["Geel","The Belgian town where families have housed the mentally ill for centuries."],["Active religious life","A life consecrated to serving one's neighbour (II-II q.188 a.2)."],["Union with the Passion","Joining one's suffering with Christ's for the good of others (CCC 1521)."]],
 read:"ST II-II q.188 a.2; CCC 1503–1510, 1520–1523, 2288; Exodus 18:13–27; Luke 4:38–44"},
terms:[["Treatment gap","The share of people who need care and don't get it."],["WHO pyramid","Self-care and informal care at the base, long-stay hospitals at the tip."],["Task-sharing","Trained non-specialists giving treatment under supervision."],["Friendship Bench","Problem-solving therapy by lay health workers in Zimbabwe."],["Deinstitutionalisation","Moving care from long-stay hospitals to the community."],["Least restrictive setting","Care with as little limit on freedom as is safe and suitable."],["Stepped care","Beginning with the simplest treatment that may work."],["Peer support","Help from someone who has been through the same."]],
sources:`Chibanda, D. et al. (2016) Effect of a primary care-based psychological intervention on symptoms of common mental disorders in Zimbabwe: a randomized clinical trial. *JAMA*, 316(24), 2618–2626. doi:10.1001/jama.2016.19102.

Docrat, S. et al. (2019) Mental health system costs, resources and constraints in South Africa: a national survey. *Health Policy and Planning*, 34(9), 706–719. doi:10.1093/heapol/czz085.

Moseneke, D. (2018) *Life Esidimeni Arbitration Award*. Johannesburg.

National Prosecuting Authority (2026) *Outcome of the Life Esidimeni Tragedy Inquest and Decision to Prosecute*. Press release, 13 April.

Nortje, G. et al. (2016) Effectiveness of traditional healers in treating mental disorders: a systematic review. *Lancet Psychiatry*, 3(2), 154–170. doi:10.1016/S2215-0366(15)00515-5.

Singla, D.R. et al. (2017) Psychological treatments for the world: lessons from low- and middle-income countries. *Annual Review of Clinical Psychology*, 13, 149–181. doi:10.1146/annurev-clinpsy-032816-045217.

South Africa (2002) *Mental Health Care Act 17 of 2002*.

Aquinas, *Summa Theologiae* II-II q.188 a.2. *Catechism of the Catholic Church* 1503–1510, 1521–1522, 2116–2117, 2288.`,
mem:{keys:[["Nine in ten","Of uninsured South Africans who need mental health care, some 92% get none"],["14% or 50%","Depression after the bench, and after usual care"],["Good words can cover anything","Life Esidimeni: community care without a community that could care"]],
 cards:[["What share of South Africa's public mental health spending went to in-patient care?","86% (Docrat et al., 2019)."],["What does task-sharing need in order to work?","A simple treatment, continuing supervision, someone to refer to, and payment."],["What did the review of traditional healers find?","Some help with distress and mild common disorders; little evidence for severe illness."],["What does Exodus 18 have to do with stepped care?","Jethro advises Moses to let others settle small matters and to take only the hard ones."]]}});

L({id:"com-poverty", track:"core", title:"Poverty, work and the mind", refs:"Lund et al. (2010) · Ridley et al. (2020) · McGuire et al. (2022) · Jahoda (1982) · Stats SA (2025) · ST II-II q.66 a.2, a.7; CCC 2402–2406, 2426–2436", mins:22,
outcomes:["Describe poverty in South Africa in figures, with their limits","Explain how poverty and mental illness cause each other","Evaluate the scarcity hypothesis","Explain what work gives besides money","Compare what cash and therapy do","Explain the universal destination of goods and the dignity of work"],
sections:[
 {h:"What poverty means", body:`In 2023 **37.9%** of people in South Africa lived below the *lower-bound* line of R1,300 a person per month: some 23 million people. That's a great deal fewer than in 2006 (57.5%). **17.6%** couldn't even afford enough *food* (Stats SA, 2025). Behind the averages lies one of the most unequal distributions of income in the world.

**A line in rands isn't the whole of it.** Ask poor people and they'll speak of other things. *Shame*, when the child has no shoes for the concert. *Waiting*: half a day for a clinic, two for a grant. *Risk*: one funeral and you're in debt. *Noise. No door that closes.* Amartya **Sen** therefore describes poverty as a lack of **capability**: being unable to be and do what one has good reason to value.

**And it's expensive to be poor.** A person who can only buy small packets pays more per kilogram. A person who lives far out pays more to look for work than he'd earn on the first day. Someone who hasn't been poor sees bad decisions. Someone who has been sees bad *choices* on offer.`},
 {h:"Which comes first?", body:`In 115 studies from poorer countries roughly three-quarters found a link between poverty and common mental disorders (Lund et al., 2010). It was strongest for *food insecurity, poor housing, little schooling and financial stress*, and weaker for income by itself. It isn't only how much. It's *how uncertain*.

**It runs in both directions** (Ridley et al., 2020).

- **Causation** (poverty makes ill): when harvests fail or factories close, depression rises. When people are *given* money, it falls.
- **Drift** (illness makes poor): someone who's depressed loses his job, his concentration, his friends. When people are *treated*, they work and earn more.

So it's a *circle*. That's bad news, and also good: *one can get in on either side*.

**How does poverty get under the skin?** Worry and uncertainty; violence and noise; hunger and pain; stress in the womb and early childhood; shame; and less chance of being treated.

**Two mistakes** to avoid. *'They're poor, of course they're depressed.'* No: most poor people aren't, and one who is deserves treatment. And *'It's depression'*, where the honest diagnosis is that there's nothing to eat.`},
 {h:"Does poverty make one think worse?", kind:"ev", body:`A famous study in *Science* (Mani et al., 2013): Indian sugar-cane farmers did worse on thinking tests *before* the harvest, when money was short, than *after*. The explanation: worry about money takes up **bandwidth**. The person isn't stupid; his head is *full*. The idea spread at once, as it's humane, and takes the blame off the poor.

**Is it true?** In 2021 a large team repeated **20** published experiments on the psychology of scarcity, with bigger samples. Only *four* gave a significant result; most effects were smaller than the originals, and three in ten pointed the *other* way (O'Donnell et al., 2021). Some studies held up well. But merely *reminding* people of scarcity in a laboratory usually does little.

**What remains?** Real, lasting want is something other than being reminded of it. That worry costs attention is well supported in general. But the neat experiment that proves it isn't there yet.

Notice what's difficult here. It's a *sympathetic* theory. One wants it to be true. **Precisely then one must check.** The poor aren't helped by weak evidence in their favour. It'll be used against them on the day it falls.`},
 {h:"What work gives", body:`In 1931 the factory in the Austrian village of **Marienthal** closed. Marie **Jahoda** and her team moved in. They'd expected anger. They found *tiredness*. People had all the time in the world, and did less and less. The library lent out fewer books. The men walked more slowly, and stopped more often. The women didn't: they still had work.

Jahoda later drew up what a job gives *besides* pay:

1. **structure** for the day;
2. **contact** with people outside the family;
3. a **shared purpose**;
4. **status**, an answer to 'And what do you do?';
5. regular **activity**.

In 38 studies that followed people over time, those without work had more symptoms (d = 0.19) and those who found work again had fewer, though the certainty of the evidence is low (Sterud et al., 2025).

**In South Africa**, where among people of 15 to 34 in the labour force nearly *half* have no work (47.3% in the third quarter of 2026), that means a whole generation is missing all five. A stipend replaces the wage. *It doesn't replace the other four.*

**So ask a client without work** about each of them. 'What gets you up?' A choir practice on Tuesdays is structure, contact and purpose. It isn't a job. It isn't nothing.`},
 {h:"Cash or therapy?", kind:"cl", body:`**Cash.** 45 studies, 116,999 people: giving poor people money, with no strings, improves wellbeing (d = 0.13) and mental health (d = 0.07) a little, and one still sees it after two years (McGuire et al., 2022). The more money, the greater the effect. They *don't*, by the way, drink it. That has been looked into many times.

**Therapy.** Its effect on depression is several times as large, but it reaches fewer people and fills no stomachs. And treated people tend to *work more*.

**So: both.** They aren't rivals. They work on different parts of the circle.

**In the consulting room**

- *Ask.* 'Did you eat today? How did you get here? Is there anyone at home who earns?' Most trainees never ask, since it's embarrassing. It's far more so for the client to have to bring it up.
- *Know the grants*: Child Support, Disability, Older Persons, SRD. Know who helps with the form.
- *Fit the homework to the life.* 'Go for a walk in the evening' isn't a neutral suggestion in some streets.
- *Don't turn hardship into a thought error.* 'I may not be able to feed them' isn't catastrophising if it's true.
- *And don't see only poverty.* He has a sense of humour as well.`},
 {h:"The Thomistic lens", kind:"th", body:`How much does one need in order to live well? Aquinas is no romantic about poverty. For the happiness of *this* life outward goods are necessary, not as its essence but as its *instruments* (ST I-II q.4 a.7). One needs them for *doing* good. Someone who has to queue the whole day for water can't also be a good neighbour, a good student and a man of prayer. (Some manage it. They're called saints, and we shouldn't base a budget on them.)

*Voluntary* poverty is a gift that one can make of oneself. *Involuntary* poverty is an evil that one should fight. Whoever praises the first in order to excuse the second has misread both.`}
],
theo:{h:"To whom does the bread belong?", body:`Aquinas asks whether a man may *own* anything. His answer has two halves, and people like to quote only one of them (ST II-II q.66 a.2).

**First half: yes, as regards *looking after* things.** Private property is allowed, and even necessary, for three plain reasons. People take better care of what's their own. There's less confusion when each has his own task. And there's more peace. (The second reason is also a fair account of social loafing.) So he's no communist.

**Second half: as regards *using* them, no.** There a man ought to hold outward things 'not as his own, but as common', so that he's *ready to share them* with others in their need. I'm the manager. I'm not the final owner.

**Then he draws the conclusion** (q.66 a.7), and it's hard. Whatever some have in *superabundance* is *due*, by natural law, to the support of the poor. Due. He quotes St Ambrose: 'It is the hungry man's bread that you withhold, the naked man's cloak that you store away.' And in *extreme* need, when there's no other way out, someone may take what he needs from another's property. *It isn't even theft*, properly speaking, since by then it has become his. The professor of theology, sober as ever, writes this down without an exclamation mark.

**The Church calls it** the *universal destination of goods* (CCC 2402–2406). The earth was given to everyone. Private property serves that purpose and is limited by it. It doesn't follow which tax rate is right. Catholics may argue about that with a good conscience. What isn't open to argument is the *question*: does this arrangement let the poor live?

**Work.** Man isn't there for work; work is there for man (CCC 2428). It isn't a punishment. Adam was put in the garden 'to dress it, and to keep it' (Genesis 2:15) *before* the Fall. The toil came later. In working we share in God's making. That's why the Catechism says that unemployment almost always *wounds* a man's dignity and unsettles his life (2436), and why Marienthal grew so tired. It's also why a wage may be unjust *even when both sides have signed* (2434).

**And God himself was a joiner.** For some thirty years, as far as we know, he preached nothing. He made door frames. The greatest part of the Incarnation took place in a workshop.

**For someone who has no work at present.** Your *worth* doesn't hang on it. It was there before your first payslip. 'Why stand you here all the day idle?' asks the householder in the parable. They reply: 'Because no man hath hired us.' It is five in the afternoon. He doesn't lecture them on getting up earlier. He says, 'Go you also into my vineyard,' and pays them for the whole day (Matthew 20:6–9), for a family needs a whole day's bread.

**Tonight**: is there something in my cupboard that belongs to someone else?`,
 terms:[["Universal destination of goods","The goods of creation are meant for all (CCC 2402)."],["Superabundance","What one has beyond real need; due to the poor by natural law (II-II q.66 a.7)."],["Just wage","Pay that allows a worker and his family a dignified life (CCC 2434)."],["Preferential love for the poor","Giving the poor the first claim on our concern (CCC 2448)."]],
 read:"ST II-II q.66 a.2, a.7; ST I-II q.4 a.7; CCC 2402–2406, 2426–2436, 2443–2449; Matthew 20:1–16"},
terms:[["Capability approach","Poverty as lack of real freedom to be and do (Sen)."],["Social causation","Hardship leads to illness."],["Social drift","Illness leads to hardship."],["Scarcity hypothesis","That want takes up mental bandwidth; experiments replicate weakly."],["Latent functions of work","Structure, contact, purpose, status, activity (Jahoda)."],["Cash transfer","Money given to poor households, with or without conditions."],["Food insecurity","Not knowing whether there'll be enough to eat."],["Learned helplessness","Giving up after what one does has made no difference."]],
sources:`Jahoda, M. (1982) *Employment and Unemployment: A Social-Psychological Analysis*. Cambridge: Cambridge University Press.

Jahoda, M., Lazarsfeld, P.F. & Zeisel, H. (1933/1971) *Marienthal: The Sociography of an Unemployed Community*. Chicago: Aldine-Atherton.

Lund, C. et al. (2010) Poverty and common mental disorders in low and middle income countries: a systematic review. *Social Science & Medicine*, 71(3), 517–528. doi:10.1016/j.socscimed.2010.04.027.

Mani, A. et al. (2013) Poverty impedes cognitive function. *Science*, 341(6149), 976–980. doi:10.1126/science.1238041.

McGuire, J., Kaiser, C. & Bach-Mortensen, A.M. (2022) A systematic review and meta-analysis of the impact of cash transfers on subjective well-being and mental health. *Nature Human Behaviour*, 6(3), 359–370. doi:10.1038/s41562-021-01252-z.

O'Donnell, M. et al. (2021) Empirical audit and review and an assessment of evidentiary value in research on the psychological consequences of scarcity. *PNAS*, 118(44), e2103313118. doi:10.1073/pnas.2103313118.

Ridley, M. et al. (2020) Poverty, depression, and anxiety: causal evidence and mechanisms. *Science*, 370(6522), eaay0214. doi:10.1126/science.aay0214.

Statistics South Africa (2025) *Poverty Trends in South Africa: An Examination of Absolute Poverty between 2006 and 2023*. Pretoria: Stats SA.

Sterud, T. et al. (2025) Mental health effects of unemployment and re-employment: a systematic review and meta-analysis of longitudinal studies. *Occupational and Environmental Medicine*, 82(7), 343–353. doi:10.1136/oemed-2025-110194.

Aquinas, *Summa Theologiae* I-II q.4 a.7; II-II q.66 a.2, a.7. *Catechism of the Catholic Church* 2402–2406, 2426–2436.`,
mem:{keys:[["A circle","Poverty makes ill, illness makes poor; get in on either side"],["Five things besides pay","Structure, contact, purpose, status, activity"],["Manager, not owner","Hold things as common in their use (II-II q.66 a.2)"]],
 cards:[["Which aspects of poverty are most closely linked with mental disorder?","Food insecurity, poor housing, little schooling and financial stress, more than income alone."],["What happened when experiments on scarcity were repeated?","Only 4 of 20 gave a significant result, and most effects were smaller than the originals (O'Donnell et al., 2021)."],["What are Jahoda's five latent functions of work?","Time structure, social contact, shared purpose, status and regular activity."],["When, according to Aquinas, is taking another's property not theft?","In extreme and evident need with no other remedy (II-II q.66 a.7)."]]}});

L({id:"com-par", track:"core", title:"Research with people, not on them", refs:"Lewin (1946) · Arnstein (1969) · Fals Borda · Montero (2012) · Catalani & Minkler (2010) · San Code of Research Ethics (2017) · ST I q.117 a.1; II-II q.49 a.3; CCC 1913–1917", mins:22,
outcomes:["Explain action research and its cycle","Distinguish degrees of participation with Arnstein's ladder and Wilcox's stances","Distinguish collaborative from participatory action research","Describe photovoice and what it can and can't do","Plan a small participatory project with its ethics","Explain teaching and docility in Aquinas as a model of dialogue"],
sections:[
 {h:"Who asks the question?", body:`A researcher comes to a village. She has a questionnaire, a grant and three weeks. People answer politely. She thanks them, leaves, and receives her doctorate. The village never hears of her again. This has a name: **extractive** research. It treats people as a mine.

**Kurt Lewin**, a Jewish psychologist who fled Germany in 1933, wanted something else. Research that produces nothing but books, he wrote, won't be enough. In **action research** (1946) one tries to understand a situation *by changing it*, in a spiral:

**plan → act → observe → reflect → plan again...**

It differs from ordinary research in that

- it begins with a *practical* problem;
- the people concerned *take part*;
- it goes through *several rounds*, each correcting the last;
- it's meant to *improve* something, and to be judged by that too.

A teacher who tries a new way of seating her class, writes down what happens, talks about it with two colleagues and tries again is doing it. She may not know that it has a name.`},
 {h:"The ladder", body:`'We consulted the community.' What does that mean? Sherry **Arnstein** (1969) drew a ladder with eight rungs.

**No participation**

1. *Manipulation*: a committee for the photograph.
2. *Therapy*: 'We'll help you to see it our way.'

**Tokenism**

3. *Informing*: you're told.
4. *Consultation*: you're asked. Then they do as they'd planned.
5. *Placation*: one seat on the board, and always outvoted.

**Citizen power**

6. *Partnership*: decisions are shared.
7. *Delegated power*: for this part, you decide.
8. *Citizen control*: you run it.

David **Wilcox** (1994) made of it five **stances**: *informing, consulting, deciding together, acting together, supporting* what people do themselves. His point: higher isn't always better. When a pipe has burst, I want to be informed. What's wrong isn't a low rung. What's wrong is a low rung *with a high one painted on it*.

Maritza **Montero** draws rings instead: a small *nucleus* that carries everything, then those who help often, now and then, once, and at the edge friendly onlookers. People move inwards and out. *That's normal.* Don't despise the outer rings. Every nucleus once stood there.`},
 {h:"Collaborative and participatory", body:`Two forms are easily confused.

- **Collaborative action research (CAR)**: *practitioners* study *their own work* together. Six psychologists at a clinic look into why clients don't come back. Its aim: better practice.
- **Participatory action research (PAR)**: *those concerned* are **co-researchers**. They choose the question, gather, interpret, and decide what's to be done with it. Its aim: better lives, and a shift of *power*. It was the Colombian sociologist Orlando **Fals Borda** who shaped it. Paulo Freire's teaching and later Ignacio Martín-Baró's psychology fed into it.

**Photovoice** (Wang & Burris, 1997) gives people a camera. 'Show us what makes it hard to stay healthy here, and what helps.' They take photographs, choose, tell the story, and show them to those who decide. A councillor who sleeps through a bar chart wakes up at a photograph of a child wading through sewage.

**What does it achieve?** A review of 37 projects found that 60% reported some action. The *longer* they lasted and the *better* the training and the relationship, the more came of it (Catalani & Minkler, 2010). The evaluations were mostly thin. Brendon **Barnes** (2018) warns us not to expect too much. Research can show and explain. By itself it doesn't move those in power. For that one needs a *movement*.`},
 {h:"Can it be tested?", kind:"ev", body:`Some say that work of this kind can't be measured. Some of it can.

**SASA!** in Kampala trained ordinary residents and leaders over several years to talk about power between men and women, at the hairdresser's, in the market, at the police station. Eight communities were assigned by lot (Abramsky et al., 2014).

- Women in SASA! areas were much less inclined to think violence acceptable (risk ratio 0.54; 95% CI 0.38 to 0.79).
- Physical violence by a partner in the past year was **52% lower** (0.48; 95% CI **0.16 to 1.39**).

**Read that interval.** It includes 1. The true effect may be very large; it may be nothing. *Eight* communities are few, however many women live in them. So 'halves violence' is what the poster says. 'Promising, but uncertain' is what the numbers say. You may write both, if you write the second one first.

**Implementation science** asks the question *after* that. Something works in a trial. Why does it fall apart in Limpopo? Was it carried out as intended (**fidelity**)? Was it sensibly fitted to the place (**adaptation**)? Did it reach people? Did it last once the grant had run out? Most good programmes don't fail because the *idea* was bad.`},
 {h:"Doing it decently", kind:"pr", body:`In 2017 the **San** of South Africa published their own code of research ethics, the first by an indigenous people in Africa. For a century people had measured their heads, recorded their stories and taken their knowledge of plants. Four words are enough for it: **respect, honesty, justice and fairness, care**. And a *process*: come to us *before* you've written your proposal.

**A plan you could carry out**: *What makes it hard for students with a disability to study here?*

1. **Go and listen**, before you have a question.
2. **Form a group**, in which they're the majority.
3. **Agree in writing**: who decides, who's paid, whose name goes on it, who owns the photographs.
4. **Ethics.** The committee wants to know exactly what you'll do. In PAR you can't know. Ask it to approve a *process*, and report at each turn. Ask people for consent *again* at each stage, and for a photograph especially.
5. **One round, small**: three weeks, ten photographs, one afternoon.
6. **Reflect** together. What surprised us?
7. **Bring it to someone who can change something.** Invite her *early*.
8. **Give back**, in plain words, on *one page*.
9. **Don't stop in the middle.** Raising hope and vanishing does more harm than not coming.`},
 {h:"The Thomistic lens", kind:"th", body:`How does one person teach another? Not by *pouring* knowledge into him, says Aquinas. The teacher is like a doctor. The doctor doesn't make health. *Nature* heals, and he helps it with the right means. So also the learner has the seeds of knowledge in himself; the teacher offers signs and examples, and the learner's *own* mind does the seeing (ST I q.117 a.1).

It's the best argument against what Freire calls the 'banking' model of education. And it was written by a professor.`}
],
theo:{h:"All should have some share", body:`**Participation isn't only a method.** The Catechism calls it an *obligation* that follows from human dignity: everyone should take part, each according to his place, in furthering the common good (CCC 1913). So it's something we *owe* people to make possible, and also something they owe.

**Aquinas on government.** Asked which constitution is best, he gives an answer that surprises those who think of the Middle Ages as a long line of kings. The first rule of good order is 'that all should take some share in the government'. This keeps the peace, and people love and *guard* such an arrangement (ST I-II q.105 a.1). Then he describes a mixture: one at the head, several with authority, and the whole people, since the rulers can be chosen *from* all and *by* all. As his model he takes ancient Israel. *What people have had a share in, they look after.* It's in every handbook of community development.

**Why listen?** There are three reasons, in ascending order.

1. *Because it works better.* True, and the least of them. Somebody who listens for that reason will stop as soon as it no longer works.
2. *Because they know something I don't.* In practical things there are infinitely many details, says Aquinas; *no one* can see them all (II-II q.49 a.3). The woman who has lived beside the river for sixty years knows where it goes when it rains.
3. *Because of who they are.* Someone who's asked to say what he sees is treated as what he is: a creature with reason, who has a share in truth. Not to ask him is to treat him as less.

**How God does research.** Here it gets odd. The one Being who doesn't need to ask keeps asking. 'Where art thou?' (Genesis 3:9). 'What wilt thou that I do to thee?' to a *blind* man (Luke 18:41). It would have been obvious to any professional. Jesus lets him say it himself. 'Whom do men say that the Son of man is?... But whom do *you* say that I am?' (Matthew 16:13, 15). At twelve he sits among the teachers, 'hearing them, and asking them questions' (Luke 2:46).

And before he began to teach anybody he lived for some thirty years *among* them, spoke with the accent of the place, and went to its weddings. No one has ever done longer fieldwork.

**Emmaus is the model** (Luke 24:13–35). He joins them on *their* road, which is going the wrong way. He asks: 'What are these discourses that you hold one with another?' He lets them tell the whole story, though he knows it rather better. Only then does he explain. He acts as if he'd go farther. *They* invite *him*. And when they've recognised him he vanishes, and *they* get up and do it themselves. Participation, dialogue, withdrawal at the right time. All that's missing is the report.

**For today**: ask somebody a question to which you believe you already know the answer. Then wait.`,
 terms:[["Participation","The free and generous involvement of a person in social life (CCC 1913)."],["Mixed government","One, few and all sharing in rule (I-II q.105 a.1)."],["Teaching as assistance","The teacher helps the learner's own mind to see (I q.117 a.1)."],["Synod","'Walking together': the Church's way of listening and deciding."]],
 read:"ST I q.117 a.1; ST I-II q.105 a.1; ST II-II q.49 a.3; CCC 1913–1917; Luke 24:13–35"},
terms:[["Action research","Understanding a situation by changing it, in cycles (Lewin)."],["CAR","Practitioners studying their own work together."],["PAR","Those concerned as co-researchers, with a shift of power."],["Ladder of participation","Arnstein's eight rungs, from manipulation to citizen control."],["Tokenism","Being asked without having a say."],["Photovoice","Taking photographs to document, discuss and persuade."],["Fidelity and adaptation","Doing it as designed; fitting it to the place."],["Extractive research","Taking data and giving nothing back."]],
sources:`Abramsky, T. et al. (2014) Findings from the SASA! Study: a cluster randomized controlled trial. *BMC Medicine*, 12, 122. doi:10.1186/s12916-014-0122-5.

Arnstein, S.R. (1969) A ladder of citizen participation. *Journal of the American Institute of Planners*, 35(4), 216–224.

Barnes, B.R. (2018) Decolonising research methodologies: opportunity and caution. *South African Journal of Psychology*, 48(3), 379–387.

Catalani, C. & Minkler, M. (2010) Photovoice: a review of the literature in health and public health. *Health Education & Behavior*, 37(3), 424–451. doi:10.1177/1090198109342084.

Lewin, K. (1946) Action research and minority problems. *Journal of Social Issues*, 2(4), 34–46.

South African San Institute (2017) *San Code of Research Ethics*. Kimberley: SASI.

Visser, M. et al. (2022) *Community Psychology: South African Praxis*. Pretoria: Van Schaik.

Wang, C. & Burris, M.A. (1997) Photovoice: concept, methodology, and use for participatory needs assessment. *Health Education & Behavior*, 24(3), 369–387.

Aquinas, *Summa Theologiae* I q.117 a.1; I-II q.105 a.1; II-II q.49 a.3. *Catechism of the Catholic Church* 1913–1917.`,
mem:{keys:[["Plan, act, observe, reflect","And round again: Lewin's spiral"],["A low rung painted high","Tokenism is worse than honest informing"],["Read the interval","52% lower, but 0.16 to 1.39: promising and uncertain"]],
 cards:[["How do CAR and PAR differ?","In CAR practitioners study their own work; in PAR those concerned are co-researchers and power is meant to shift."],["Name the three groups of rungs on Arnstein's ladder.","No participation, tokenism, and citizen power."],["What are the four principles of the San Code?","Respect, honesty, justice and fairness, and care."],["What is the first rule of good government in I-II q.105 a.1?","That all should take some share in it."]]}});

L({id:"com-critical", title:"Critical psychology", refs:"Henrich et al. (2010) · Arnett (2008) · Parker · Foucault · Hook (2004) · ST I q.16 a.1; I q.85 a.7; I-II q.94 a.4; q.95 a.2; CCC 1930", mins:23,
outcomes:["Explain what critical psychology criticises, and how","Explain ideology, discourse and social construction with examples","Describe psychology's own record, especially in South Africa","Evaluate the WEIRD argument","Judge the strengths and limits of critical psychology fairly","Explain how truth and natural law give critique a standard"],
sections:[
 {h:"Turning the lamp round", body:`Psychology shines a lamp on people. **Critical psychology** turns it round and asks about the one who's holding it. *Whom does this knowledge serve? What does it take for granted? Whom does it leave out?*

Four accusations keep returning.

1. **It individualises.** A cleaner with three hours of travelling a day and no contract is offered a course in stress management. The course may be good. But it says, without words: *the problem is you*.
2. **It pretends to be neutral.** 'I only give the facts.' Someone decided *which* facts, with whose money, and what would count as normal.
3. **It takes a part for the whole.** Most of what is called 'human' was found in Western students.
4. **It serves power.** It has sorted people for armies, factories, schools and prisons, and seldom asked whether the sorting was just.

You needn't accept all of this in order to learn from it. A science that can't stand these questions isn't a strong one. And asking them is no excuse for not knowing the science.`},
 {h:"Three tools", body:`**Ideology.** Ideas that make an unjust arrangement look *natural*. 'There'll always be rich and poor.' 'Women are just better at it.' It works best when nobody has to say it.

**Social construction.** Much that seems given has been *made*. Money is paper that we agree to accept. 'Teenagers' didn't exist as a group with its own music in 1850. In 1851 a doctor in Louisiana discovered an illness called **drapetomania**: it made slaves run away. That's the best single argument for critical psychology. A *diagnosis* was invented to explain why someone in chains wanted to be free.

**Discourse.** Michel **Foucault**: ways of speaking don't merely describe people. They *make positions* that people then live in. When a child has become 'an ADHD', what may he now expect of himself, and what do others no longer expect of him? In **discourse analysis** one asks of a text not 'Is it true?' but 'What does it *do*?'

*Try it.* 'Service users.' 'Patients.' 'Clients.' 'People we serve.' Four words for the same woman in the waiting room. Who is *in charge* in each?`},
 {h:"Psychology's own record", body:`In South Africa this is no theory.

- In the **1920s and 30s** M. Laurence **Fick** gave tests made for white children to black ones, and concluded that they were by nature less educable. In 1943 Simon **Biesheuvel** answered him point by point: food, schooling, language, familiarity with the test. The science was *available*. It was the other one that was convenient.
- The great **Carnegie** inquiry into 'poor whites' (1932) had psychologists on its staff. It saw clearly that poverty was made by circumstances, *in the case of whites*.
- **Hendrik Verwoerd**, who did more than anyone to build apartheid, had been a professor of psychology at Stellenbosch.
- The professional body split in 1962 when some members wanted no black colleagues.
- When **Steve Biko** died in detention in 1977, doctors had seen him and signed. Psychologists as a profession said little for a long time.

**And there were the others**: Biesheuvel; the detainee counsellors of OASSSA; and Noel Chabani **Manganyi**, the country's first black clinical psychologist, who wrote *Being-Black-in-the-World* in 1973, when it could cost one a good deal.

Why tell it? Not to feel guilty about what others did. So as to ask: *what are we signing now that will look like that in fifty years?*`},
 {h:"The WEIRD people", kind:"ev", body:`Joseph **Henrich** and his colleagues (2010) looked through the findings from around the world and coined a word: psychology's participants are mostly **W**estern, **E**ducated, **I**ndustrialised, **R**ich and **D**emocratic. And these aren't average human beings. In many tests, from optical illusions to fairness, they're *outliers*. Jeffrey **Arnett** (2008) counted the authors and samples of six leading journals. They came overwhelmingly from the USA, with under 5% of the world's people; some 96% of samples were from Western industrialised countries, where about 12% of humanity lives.

**What follows, and what doesn't?**

- *It follows* that 'people tend to...' ought to read 'American students tended to...' until somebody has checked.
- *It follows* that norms need local data. (See *Psychological assessment*.)
- *It doesn't follow* that nothing is universal. Everywhere people grieve, recognise fear in a face, attach themselves to those who care for them, and want to be treated fairly. Much has been tested in dozens of countries, and it holds.
- *Nor does it follow* that a finding is wrong *because* it comes from Boston. That's judging a claim by its passport. It's just what one was criticising.

**In a sentence**: *where it comes from tells you what to check. It doesn't tell you what you'll find.*`},
 {h:"Criticising the critics", kind:"pr", body:`Give critical psychology what it demands of others.

**Its strengths**: it notices what habit hides. It has made the profession more honest. It asks after power, and power is there.

**Its weak spots**

- **Everything is construction?** Then so is that sentence. If no account is truer than another, 'apartheid was unjust' is only one more discourse. The critic needs *truth* more than anyone.
- **Suspicion never rests.** If agreeing shows that you've been indoctrinated and disagreeing that you're defending your privilege, nothing can count against it. Popper would raise an eyebrow.
- **It's better at taking apart than at building.** What do I do on Monday with the woman who can't sleep?
- **It can despise ordinary help.** The person who's drowning doesn't want to hear that swimming lessons individualise the problem.

**How to use it.** Take any study or programme and ask *six* questions: Who paid? Who was asked? Who wasn't? What is called 'normal'? Who gains if we believe it? And: *is it true?* The sixth isn't answered by the other five.

**For an essay**: state the mainstream view so fairly that its supporter would nod. Then the criticism, as strongly as you can. Then *your* judgement, and what would change your mind.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas has a surprising amount of room for 'construction'. Human law comes from natural law in *two* ways, he says (ST I-II q.95 a.2). Some things follow as a *conclusion*: don't murder. Others are *determinations*, like an architect's: a house must have a door; how wide, he decides. Which side of the road we drive on, how one shows respect, how old one must be to vote: these are *made*, and could have been otherwise.

So the question isn't 'nature *or* construction?' but 'which is this?' Much injustice consists in passing off the second as the first: *that's just how women are*. And much confusion in passing off the first as the second: *dignity is only a Western idea*.`}
],
theo:{h:"The truth will make you free", body:`Critical psychology says, 'Look for the interest behind the claim.' It's good advice. The prophets gave it earlier, and in a louder voice.

**Isaiah** saw through ideology: 'Woe to you that call evil good, and good evil: that put darkness for light, and light for darkness' (Isaiah 5:20). **Amos** saw through religious discourse: 'Take away from me the tumult of thy songs... But judgment shall be revealed as water, and justice as a mighty torrent' (Amos 5:23–24). **Jesus** did discourse analysis on people who said 'Corban' ('it's a gift to God') so that they needn't support their parents (Mark 7:9–13). What does the word *do*? It lets one off.

**But they had a standard.** That's the difference. They didn't say, 'You have your truth.' They said, *This is evil, and you know it.* A critique without a standard can only unmask. It can't accuse. In the end it unmasks itself.

**What is truth?** Pilate asked, and didn't stay for the answer. Aquinas did: truth is in the mind when it's *conformed to the thing* (ST I q.16 a.1). Not to my group. Not to what is useful. The thing measures me, and not I the thing. It's a humble definition. It means that *anyone* can correct me, if he has seen the thing better: a child, an opponent, a cleaner. So nobody is more open to criticism than a realist. Someone for whom everything is a construct can't really be wrong.

**Doesn't each see from where he stands?** He does. One person can understand the same thing better than another, Aquinas says (I q.85 a.7). We see *partially*. It doesn't follow that we see *nothing*. If six people look at a mountain from six sides, it's a reason to talk, and no proof that there isn't a mountain.

**Natural law as a critic.** 'That which is not just seems to be no law at all' (Augustine, quoted in I-II q.95 a.2). For 2,500 years this has been the most dangerous sentence in political thought. The rights of the person are 'prior to society' (CCC 1930). The state doesn't *grant* them, so it can't take them away. Without that, one can say of the pass laws that they were *unpopular*. One can't say that they were *wrong*.

**And the general principle bends in the particular** (I-II q.94 a.4). The deeper we go into details, the more exceptions we meet. Goods should be given back to their owner. But not when he claims them in order to fight against his own country. So Aquinas agrees with the critics that rules can't simply be exported from Paris to Pretoria. He just doesn't conclude that there's nothing in common.

**The lamp turned on ourselves.** Suspicion is healthy only if it begins at home. 'Why seest thou the mote that is in thy brother's eye; and seest not the beam that is in thy own eye?' (Matthew 7:3). It's the first rule of critical method, and also its *limit*. Because it ends: 'and *then* shalt thou see to cast out the mote.' It doesn't say: leave him the mote.

'You shall know the truth, and the truth shall make you free' (John 8:32). *Not*: freedom will make you true.`,
 terms:[["Truth","The conformity of mind and thing (I q.16 a.1)."],["Determination","A human decision that gives shape to a general principle (I-II q.95 a.2)."],["Natural law","The rational creature's share in the eternal law; the measure of human laws."],["Ideology","Ideas that hide or justify injustice as natural."]],
 read:"ST I q.16 a.1; I q.85 a.7; ST I-II q.94 a.4; q.95 a.2; CCC 1930, 1954–1960, 2465–2470; Isaiah 5:18–23; John 8:31–36"},
terms:[["Critical psychology","Psychology that examines its own assumptions, interests and effects."],["Individualising","Treating a social problem as a personal failing."],["Ideology","Ideas that make an unjust order seem natural."],["Social constructionism","The view that many of our categories are made in language and history."],["Discourse","A way of speaking that produces positions and possibilities."],["WEIRD","Western, educated, industrialised, rich, democratic."],["Drapetomania","A 'disease' of 1851 that made slaves run away."],["Reflexivity","Examining one's own position and its influence on what one sees."]],
sources:A.lessons["com-critical"].sources + `

Arnett, J.J. (2008) The neglected 95%: why American psychology needs to become less American. *American Psychologist*, 63(7), 602–614. doi:10.1037/0003-066X.63.7.602.

Biesheuvel, S. (1943) *African Intelligence*. Johannesburg: South African Institute of Race Relations.

Dubow, S. (1995) *Scientific Racism in Modern South Africa*. Cambridge: Cambridge University Press.

Fick, M.L. (1939) *The Educability of the South African Native*. Pretoria: South African Council for Educational and Social Research.

Manganyi, N.C. (1973) *Being-Black-in-the-World*. Johannesburg: Spro-Cas/Ravan.

Parker, I. (2007) *Revolution in Psychology: Alienation to Emancipation*. London: Pluto.

Aquinas, *Summa Theologiae* I q.16 a.1; I q.85 a.7; I-II q.94 a.4; q.95 a.2.`,
mem:{keys:[["Turn the lamp round","Whom does this knowledge serve, and what does it take for granted?"],["Passport","Where a finding comes from tells you what to check, not what you'll find"],["Conclusion or determination","What follows from nature, and what we've decided (I-II q.95 a.2)"]],
 cards:[["What does it mean to say that psychology 'individualises'?","It treats the effects of social conditions as faults in the person."],["What does WEIRD stand for, and why does it matter?","Western, educated, industrialised, rich, democratic; findings from such samples may not hold for others."],["Why does critique need a standard of truth?","Without one 'this is unjust' is only another discourse, and the critique undoes itself."],["In what two ways is human law derived from natural law?","As a conclusion from principles, and as a determination of something general."]]}});

L({id:"com-decolonial", track:"core", title:"Liberation, decolonial and African psychology", refs:"Fanon (1952) · Biko (1978) · Martín-Baró (1994) · Freire (1970) · Nwoye (2015) · Ratele (2017) · Barnes (2018) · ST II-II q.10 a.8, a.10, a.12; CCC 856, 1204, 2414", mins:25,
outcomes:["Explain Fanon, Biko, Freire and Martín-Baró","Distinguish colonialism, coloniality and decolonisation","Describe forms of African psychology","Evaluate decolonial arguments, including criticisms from within","Explain what decolonising practice looks like in a consulting room","Give an honest account of the Church's part, and of Vitoria's and Aquinas's arguments"],
sections:[
 {h:"Four voices", body:`**Frantz Fanon** (1925–1961), a psychiatrist from Martinique, ran a hospital ward in Algeria under French rule. By day he treated torturers and tortured. In *Black Skin, White Masks* he describes what it does to a person to be looked at all his life as *less*, until he looks at himself with those eyes. He resigned: one can't cure people of madness in a country that's mad.

**Steve Biko** (1946–1977), a medical student from the Eastern Cape, saw that the strongest weapon of the oppressor was the *mind* of the oppressed. As long as black people believed that they were worth less, no law had to keep them down. **Black Consciousness** said: first stand up *inside*. He died of his injuries in police custody, at thirty.

**Paulo Freire** (1921–1997) taught Brazilian farm workers to read, starting with words that mattered to them: *brick, land, wage*. While learning to read words they learnt to read the *world*. He called it **conscientisation**: seeing the causes, and beginning to act.

**Ignacio Martín-Baró** (1942–1989), Jesuit and social psychologist in El Salvador, used *opinion polls* to show his country what it really thought about the war, in place of what the government said it thought. He asked for a psychology that *starts from the poor*. Soldiers shot him on 16 November 1989, along with five fellow Jesuits, their housekeeper and her teenage daughter.`},
 {h:"What was done, and what remains", body:`**Colonialism** is an *event*: land taken, people ruled, language and faith imposed. It has an end date.

**Coloniality** (Aníbal **Quijano**) is what stays behind when the flag comes down: the ranking in people's heads. Whose accent sounds clever? Whose hair is 'neat'? Which name does the teacher shorten? It needs no policeman, since we do it ourselves, and to one another. Two forms:

- **Coloniality of being**: it gets into how I see *myself*. Creams that lighten the skin are sold by people of every colour, to people who've been told that it matters.
- **Coloniality of knowledge**: what counts as knowing. What a professor wrote is a *theory*. What a grandmother says is a *belief*.

**Decolonisation** ended the rule. **Decoloniality** works on what remained.

**A psychological point that is easily tested.** In the **doll studies** of Kenneth and Mamie Clark in the 1940s, black American children were asked which doll was *nice*. Most pointed to the white one. Then: 'Which one looks like you?' Some ran out of the room crying. The studies helped to bring down segregated schools in 1954. Methodologically they're simple. As a picture nobody has bettered them.`},
 {h:"African psychology", body:`What *is* it? Kopano **Ratele** (2017) says that several different things go by the name.

- **Psychology *in* Africa**: the usual kind, done here.
- **Cultural African psychology**: it begins from African ideas of the person, health and healing.
- **Critical African psychology**: it asks about power.
- **Psychological African studies**: Africa's own questions, worked on with psychology among other tools.

Augustine **Nwoye** (2015) asks for a psychology of *Africans' experience*: in part recovering what's old, in part looking at how people here live *now*. That includes load-shedding, taxis, migration, the grandmother with six grandchildren, the pastor on television, and TikTok.

**What does it add?**

- A person as *relational*. (See *Personality in Africa*.)
- Time that includes the dead and those not yet born.
- Illness as something that has gone wrong *between* people as well.
- Healing as something one does *together*, with singing.

**What would be a mistake**: to treat 'African' as one thing. Two thousand languages. A systems analyst in Lagos and a herdsman in Lesotho aren't the same African any more than a Finn and a Sicilian are the same European.`},
 {h:"Cautions from within", kind:"ev", body:`The sharpest criticisms come from people who share the aim. The textbooks call them *cautions*, not refutations.

1. **Power changes its clothes.** The oppressed of yesterday can be the gatekeepers of today, with the same rules.
2. **Essentialism.** 'Africans are communal, the West is individualist.' That's Verwoerd's own method: turning culture into *nature*. An old distinction is useful here. A *nature* is what makes a being what it is: for us, rational and free. Customs are *accidents*, in the philosopher's sense: real, precious, and changeable. Confuse them and you lock people up in their heritage.
3. **'Self-determination' can be misused.** The Bantustans were set up in its name. *Ask who decides, and who gains.*
4. **Talking about identity while the roof leaks.** Wahbie **Long** complains that a good deal of the debate is carried on by the comfortable, and passes over *class* and hunger.
5. **Methods aren't magic.** A photovoice project isn't yet justice (Barnes, 2018).

**And one from outside**: a claim is true or false whoever makes it. Mental arithmetic isn't Western, nor is exposure therapy. If a treatment has helped Zulu speakers in a proper trial, it would be a strange liberation that withheld it from them.

*Whoever can state all six fairly and still say why the project matters has understood it.*`},
 {h:"On Monday morning", kind:"pr", body:`**What does it change in the consulting room?**

- **Language.** 'In which language do you dream?' Offer it if you can. Learn to greet in it if you can't. Never use the client's child as an interpreter.
- **The name.** Ask how it's pronounced and what it means. Often half the history is in the name.
- **Explanation.** 'What do *you* call this? What does your family say it is? What do you think would help?' (The **Cultural Formulation Interview** in DSM-5-TR has such questions.)
- **The genogram** gets more boxes: the uncle who paid the fees, the grandmother who raised her, the dead who are still consulted.
- **History.** 'What happened to your family under apartheid?' Ask it of white clients as well.
- **Tests.** For whom was this normed? If not for her, say so *in the report*.
- **Yourself.** How do I appear to her before I've opened my mouth?

**What it doesn't mean**: guessing a client's beliefs from his skin. The young Zulu lawyer in front of you may be a Presbyterian who loves Bach and can't stand his family. *Ask him.* Decolonising begins and ends with letting the other person tell you who he is.`},
 {h:"The Thomistic lens", kind:"th", body:`On three questions Aquinas laid down principles that were later used against the conquerors.

- *May one force people to believe?* By no means, those who've never accepted the faith, 'because to believe depends on the will' (ST II-II q.10 a.8).
- *Do unbelievers lose the right to rule themselves?* Not as such: 'the Divine law which is the law of grace, does not do away with human law which is the law of natural reason' (q.10 a.10).
- *May one baptise children against their parents' will?* No. It would be *against natural justice* (q.10 a.12).

He also wrote sentences in the same articles that we find hard, about restraining unbelievers and heretics. But the seed was sown. Three hundred years later a Dominican in Salamanca took it up.`}
],
theo:{h:"Grace doesn't abolish: the Church, conquest and culture", body:`One mustn't make it easy for oneself here, in either direction.

**What has to be admitted.** In the 1450s popes granted the kings of Portugal the right to subdue non-Christian peoples and take their goods. Missionaries often arrived on the same ship as the soldiers. Many of them taught that to become a Christian one had to become a European, with a new name and new trousers. In South Africa there were Catholic schools and churches that separated people by colour. In 2023 the Holy See stated that those bulls didn't adequately reflect the equal dignity and rights of indigenous peoples, and repudiated the 'doctrine of discovery' that had been built on them.

**What also belongs to the truth.** The *first* great protest against the conquest came from within the Church, in its first generation. In 1511 the Dominican Antonio de **Montesinos** asked the settlers of Hispaniola from the pulpit: *Are these not men? Have they not rational souls?* **Bartolomé de las Casas**, who then held Indians himself, let them go a few years later, and fought for the Indians for fifty years. In 1537 Pope **Paul III** declared that Indians and all other peoples yet to be discovered are truly human, and may *not* be deprived of freedom or property, even though they're outside the faith. And **Francisco de Vitoria** in Salamanca used Aquinas to show that neither emperor nor pope had a right to their lands. They're the *true owners*. Unbelief takes away nobody's property. It's one of the birthplaces of international law. Not many kings read it.

**The principle** is Aquinas's: *grace doesn't destroy nature but perfects it* (I q.1 a.8 ad 2). If that's so, the Gospel doesn't come into an empty house. It finds there something that God has already made. The Catechism speaks of 'elements of truth and grace' found among the peoples, 'as it were, a secret presence of God' (CCC 856). Cultures aren't to be abolished by it but *redeemed and fulfilled* (1204).

**The council that settled it** took place about AD 49 (Acts 15). The question: must a Greek first become a Jew in order to be a Christian? Must he be circumcised, and eat as we do? After much disputing they answered *no*. It was the first act of decolonisation in the Church, and it was the *insiders* who gave up the privilege. They've been reminded of it many times since.

**A test for both sides.** Every culture, *ours included*, has something in it that's to be received, something to be healed and something to be given up. Whoever says that only of others is a colonialist. Whoever says it of no culture has nothing to say to a girl who's to be married off at fourteen.

**Liberation**: from what, for what? 'Stand fast, and be not held again under the yoke of bondage' (Galatians 5:1). In Exodus God first hears the *cry*, then breaks the chains, and only then gives the Law. But it goes on. They're out of Egypt in one night. It takes *forty years* to get Egypt out of them. They long for the pots of meat. Biko and Fanon would have understood this chapter better than most preachers.

**Josephine Bakhita** was kidnapped in Sudan as a small child, sold again and again, and scarred with a razor. She'd been so frightened that she forgot her own name; *Bakhita*, 'lucky', was what the slavers called her. In Italy she learnt that there was a Master above all masters, that he knew her, and that he himself had been flogged. When she was to be fetched back she said *no*, before a court, and stayed free. She was canonised in 2000. Nobody gave her dignity. Someone told her that she *had* it.`,
 terms:[["Doctrine of discovery","The claim that Christian powers could take the lands of non-Christians; repudiated by the Holy See in 2023."],["*Sublimis Deus* (1537)","Paul III's bull declaring the freedom and property rights of indigenous peoples."],["School of Salamanca","Theologians who used Aquinas to defend the rights of all peoples."],["Inculturation","The Gospel taking root in a culture, purifying and fulfilling it (cf. CCC 1204)."],["Conscientisation","Coming to see the causes of one's situation and acting on them (Freire)."]],
 read:"ST II-II q.10 a.8, a.10, a.12; ST I q.1 a.8 ad 2; CCC 854–856, 1204, 2104–2109, 2414; Acts 15:1–31; Joint Statement on the 'Doctrine of Discovery' (30 March 2023)"},
terms:[["Colonialism","The taking and ruling of others' lands and lives."],["Coloniality","The hierarchies that remain in minds and institutions (Quijano)."],["Coloniality of being and of knowledge","In how one sees oneself; in what counts as knowing."],["Internalised oppression","Believing the oppressor's view of oneself."],["Black Consciousness","Biko's movement for psychological liberation and self-reliance."],["African psychology","Several projects that start from African experience and questions."],["Essentialism","Treating changeable customs as fixed nature."],["Pluriversality","The view that there are several valid ways of knowing."]],
sources:`Barnes, B.R. (2018) Decolonising research methodologies: opportunity and caution. *South African Journal of Psychology*, 48(3), 379–387.

Biko, S. (1978) *I Write What I Like*. London: Bowerdean.

Clark, K.B. & Clark, M.P. (1947) Racial identification and preference in Negro children. In T.M. Newcomb & E.L. Hartley (eds) *Readings in Social Psychology*. New York: Holt.

Dicasteries for Culture and Education and for Promoting Integral Human Development (2023) *Joint Statement on the 'Doctrine of Discovery'*, 30 March. Vatican City.

Fanon, F. (1952/2008) *Black Skin, White Masks*. London: Pluto. Fanon, F. (1961/1963) *The Wretched of the Earth*. New York: Grove.

Freire, P. (1970) *Pedagogy of the Oppressed*. New York: Herder & Herder.

Long, W. (2017) Essence or experience? A new direction for African psychology. *Theory & Psychology*, 27(3), 293–312.

Martín-Baró, I. (1994) *Writings for a Liberation Psychology*. Cambridge, MA: Harvard University Press.

Nwoye, A. (2015) What is African psychology the psychology of? *Theory & Psychology*, 25(1), 96–116.

Quijano, A. (2007) Coloniality and modernity/rationality. *Cultural Studies*, 21(2–3), 168–178.

Ratele, K. (2017) Four (African) psychologies. *Theory & Psychology*, 27(3), 313–327.

Vitoria, F. de (1539/1991) On the American Indians. In A. Pagden & J. Lawrance (eds) *Political Writings*. Cambridge: Cambridge University Press.

Aquinas, *Summa Theologiae* I q.1 a.8 ad 2; II-II q.10 a.8, a.10, a.12. *Catechism of the Catholic Church* 854–856, 1204, 2414.`,
mem:{keys:[["What was done, what remains","Colonialism has an end date; coloniality lives on in minds"],["Nature and custom","Confuse them and you lock people up in their heritage"],["Acts 15","A Greek needn't become a Jew; the insiders gave up the privilege"]],
 cards:[["What is the difference between colonialism and coloniality?","Colonialism is the rule itself; coloniality is the hierarchy that remains in minds, knowledge and institutions."],["Name two cautions raised from within the decolonial project.","For example: essentialism; self-determination misused as in the Bantustans; neglect of class; overclaiming for methods."],["What did Pope Paul III declare in 1537?","That indigenous peoples are truly human and may not be deprived of liberty or property, even outside the faith."],["Why may no one be forced to believe, according to II-II q.10 a.8?","Because to believe depends on the will."]]}});
});
