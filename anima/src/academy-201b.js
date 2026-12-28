A.pack("academy", A => {
/* PSY 201 at degree depth, part 2: conscience, adolescence, adversity, adulthood, ageing, death. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"dev-moral", title:"Moral development", refs:"Kohlberg (1981) · Gilligan (1982) · Jaffee & Hyde (2000) · ST I q.79 a.12–13; II-II q.45 a.2; q.47", mins:23,
outcomes:["Describe Kohlberg's levels and stages, and Piaget's before them","Evaluate the critiques from culture, care and intuition","Explain moral emotion, moral identity and how conscience grows","Compare several theories on one case","Distinguish synderesis, conscience and prudence","Explain judging by reasoning and judging by connaturality"],
sections:[
 {h:"Eleven broken cups", body:`Piaget told children two stories. John opens a door, not knowing that a tray stands behind it, and breaks *fifteen* cups. Henry climbs up to steal jam while his mother is out, and breaks *one*. Who is naughtier?

Before about seven, many say John: *fifteen!* They judge by damage. Later they say Henry: *he was doing wrong*. They judge by intention. Piaget called the first **heteronomous** morality (rules come from outside, like the weather) and the second **autonomous** (rules are agreed between people and can be fair or unfair). He thought that children learn the second mostly from *each other*, playing marbles and quarrelling about the rules, with no adult to decide.

It's rougher than he thought. Even three-year-olds notice intentions if the story makes them plain. They also know, without being told, that hitting is wrong *even if the teacher allows it*, whereas wearing pyjamas to school is wrong only because there's a rule. Elliot Turiel called these the **moral** and the **conventional** domains. Small children already hold a kind of natural law.`},
 S("dev-moral", "Kohlberg's stages"),
 S("dev-moral", "Critiques"),
 {h:"How a conscience grows", kind:"ev", body:`**Grazyna Kochanska** followed children from babyhood. What made for a strong conscience at five? Two things: a warm bond in which parent and child *enjoy cooperating*, and discipline gentle enough that the child hears the message and not only the shouting. **Temperament** matters. A fearful child learns from a raised eyebrow. A fearless one hardly notices threats, and learns through *affection*. Fear won't make him good. Wanting to please someone he loves may.

**Guilt and shame** aren't the same. Guilt says, 'I *did* something bad', and moves one to repair. Shame says, 'I *am* bad', and moves one to hide or attack (June Tangney). Ashamed people reoffend. Guilty people apologise.

**Moral identity.** Why do some *act*? Those who have rescued others at great risk rarely describe a dilemma. They say, 'What else could I have done?' Being decent had become *who they were*.

**Knowing isn't doing.** Reasoning at a higher stage predicts better conduct only modestly. Kohlberg's own project, the *just community* school, concluded that people learn justice by living in a place that practises it.`},
 S("dev-moral", "Applying it"),
 S("dev-moral", "Synderesis, conscience")
],
theo:{h:"Two ways of knowing what is right", body:`Ask a moral philosopher whether a certain act is chaste, and he'll reason it out. Ask a chaste person, perhaps an old woman who left school at eleven, and she'll simply *know*. Aquinas says that both can judge rightly (ST II-II q.45 a.2).

- One judges by **the perfect use of reason**: he has 'learnt the science of morals'.
- The other judges 'by a kind of **connaturality**': she has the virtue, so goodness *tastes* right to her, as a musician hears a wrong note without naming the interval.

Kohlberg measured only the first. That explains his strangest result, that hardly anyone reached the top. His test was of moral *philosophy*. Many saints would have scored a three.

**'Such a man is, such does the end seem to him'**, says Aristotle, and Aquinas agrees (I-II q.58 a.5). This is the hardest sentence in ethics. What we *see* as good depends on what we've become. A greedy man doesn't argue himself into greed: the money simply shines. So a clear conscience needs more than information. It needs *virtue*. And one can't have full prudence without the moral virtues (same article). Kohlberg's opposite view, that the one who knows the good will choose it, is as old as Plato, and Aquinas thought it half true.

**Forming a conscience.** The Church calls it 'a lifelong task' (CCC 1784). The parts, in order of what a child needs:

1. **Example.** Seen, before it's explained.
2. **Affection and trust.** One imitates those whom one loves.
3. **Practice.** Small repeated acts: sharing, owning up, saying thank you.
4. **Reasons**, as soon as they can be understood.
5. **The word of God and prayer**, the witness of others, and the Church's teaching (CCC 1785).
6. **Examination.** Two minutes each night: *What went well? Where did I hurt someone? What will I do tomorrow?*

**Must I follow my conscience?** Yes: one must always obey its *certain* judgement (CCC 1790). But one can be sincerely wrong. So there are two duties: to follow it, and to keep forming it. 'I followed my conscience' is a complete answer only for someone who has also *taught* it something.

**The gift.** By charity, says Aquinas, we even become connatural with *God*, and begin to judge as friends do, who know without being told what the other would like. It's called the gift of **wisdom**, and it's given to simple people more often than to clever ones.`,
 terms:[["Synderesis","The natural habit of the first principles of what is to be done."],["Connaturality","Knowing by likeness or inclination, as a virtuous person senses what is good."],["Prudence","Right reason in action; it needs the moral virtues."],["Examination of conscience","Looking over one's acts before God."]],
 read:"ST I q.79 a.12–13; ST I-II q.58 a.5; ST II-II q.45 a.2; CCC 1776–1794, 1831"},
terms:[["Heteronomous and autonomous morality","Rules from outside; rules understood and agreed (Piaget)."],["Preconventional, conventional, postconventional","Kohlberg's three levels."],["Moral and conventional domains","What is wrong in itself; what is wrong because of a rule (Turiel)."],["Ethic of care","Gilligan's focus on relationships and responsibility."],["Social intuitionism","Haidt: judgement comes first, reasons after."],["Guilt and shame","'I did wrong'; 'I am bad'."],["Moral identity","How central being good is to who one is."],["Inductive discipline","Pointing to the effect on others."]],
sources:A.lessons["dev-moral"].sources + `

Kochanska, G. & Aksan, N. (2006) Children's conscience and self-regulation. *Journal of Personality*, 74(6), 1587–1617.

Piaget, J. (1932) *The Moral Judgment of the Child*. London: Kegan Paul.

Tangney, J.P., Stuewig, J. & Mashek, D.J. (2007) Moral emotions and moral behavior. *Annual Review of Psychology*, 58, 345–372.

Turiel, E. (1983) *The Development of Social Knowledge*. Cambridge: Cambridge University Press.`,
mem:{keys:[["Guilt or shame","'I did wrong' repairs; 'I am bad' hides or attacks"],["Kohlberg","He measured reasoning, which predicts action only modestly"],["Connaturality","The virtuous person senses the good as a musician hears a wrong note"]],
 cards:[["What did Piaget's cup stories show?","Younger children tend to judge by damage, older ones by intention."],["What is the difference between moral and conventional rules?","Moral wrongs are wrong even if allowed; conventional ones only because of a rule."],["In what two ways can a person judge rightly about morals, according to Aquinas?","By reasoning with moral science, or by connaturality through having the virtue (II-II q.45 a.2)."],["What two duties do we have toward conscience?","To follow its certain judgement and to keep forming it (CCC 1784, 1790)."]]}});

L({id:"dev-adolescence", title:"Adolescence", refs:"Steinberg (2008) · Gardner & Steinberg (2005) · Orth et al. (2018) · Kessler et al. (2005) · ST I-II q.40 a.6; II-II q.49 a.3; q.133 a.1", mins:24,
outcomes:["Describe puberty and the effects of its timing","Explain the dual-systems model and its limits","Explain peer influence and risk","Explain identity, self-esteem and life online","Recognise when to be worried","Explain vocation, magnanimity and chastity as tasks of youth"],
sections:[
 S("dev-adolescence", "Puberty"),
 S("dev-adolescence", "The adolescent brain"),
 S("dev-adolescence", "Peers and risk"),
 {h:"Who am I? Identity and self", body:`At eight you are what you *do*. At fourteen you begin to wonder who is doing it. **David Elkind** noticed two illusions that come with this new self-consciousness: the **imaginary audience** (everyone is looking at my pimple) and the **personal fable** (no one has ever felt this, and it won't happen to *me*).

**James Marcia** asked two questions: *Have you explored? Have you committed?*

- **Diffusion**: neither. 'Whatever.'
- **Foreclosure**: committed without exploring. 'I've always been going to be a doctor. Like my father.'
- **Moratorium**: exploring, not yet committed. Uncomfortable and healthy.
- **Achievement**: explored, and chosen.

People go round more than once: 'achieved' at twenty, in moratorium again at forty. And foreclosure isn't always a failure. In families and cultures where who I am is first of all *whose* I am, one may receive an identity gratefully and make it one's own.

**Self-esteem.** Across 331 samples it rises from four to eleven, holds level from **eleven to fifteen**, then climbs strongly to thirty and peaks about **sixty** (Orth et al., 2018). So the famous teenage collapse isn't true *on average*, and if you feel unsure at nineteen, you're on the early part of a long rise.

**In South Africa** young people build identity across languages: one at home, another at school, a third with friends. That's hard work, and a wealth that single-language psychology hardly sees.`},
 {h:"Life online", kind:"ev", body:`Did phones break a generation? Adolescent distress has risen in many countries since about 2012. Large studies find that the *average* link between screen time and wellbeing is small, and causes run both ways: lonely people scroll, and scrolling makes some lonelier. A fair reading asks *what, when, who* rather than *how long*.

- **What**: comparing bodies and lives is worse than talking to friends.
- **When**: phones in bed steal sleep, which is where much of the harm lies.
- **Who**: some young people are far more vulnerable, particularly girls in early puberty, and those already low.
- **Instead of what?** An hour on the phone is an hour *not* spent asleep, outside or bored. Boredom has been the mother of most hobbies.

Two real dangers deserve plain speech: **pornography**, which many meet by twelve or so and which teaches them that people are for use; and **sextortion**, threats to share a picture. If it happens: *don't pay, don't delete, tell an adult, report it.* It has happened to clever people. No picture is worth a life.`},
 S("dev-adolescence", "Identity and the onset", {h:"When to worry", kind:"cl", body:`Most teenagers aren't in crisis. 'Storm and stress' is the exception. That's *why* a real change should be taken seriously, and not waved away as 'just hormones'.

**Half of all lifetime disorders had begun by 14, three-quarters by 24** (Kessler et al., 2005).

Look twice at

- a *change* lasting more than two weeks: sleep, eating, friends, marks;
- giving up what they loved;
- self-harm, talk of being a burden, giving things away;
- suspicion, strange ideas, withdrawal over months;
- drinking to cope.

**How to ask.** In the car, side by side, not face to face. 'I've noticed you haven't been to soccer. I'm not cross. I'm wondering how you are.' Then drive on slowly and keep quiet.

**Confidentiality.** A child of 12 may consent to medical treatment in South Africa if mature enough to understand (Children's Act, s 129). Tell young people *early* what you can keep private and what you can't.`}),
 S("dev-adolescence", "Youth abounds in hope")
],
theo:{h:"Say not: I am a child", body:`Adolescence, as psychology describes it, is mostly a list of dangers. Scripture sees it differently. God seems to have a liking for teenagers.

Samuel was a boy when he was called by night. David was the youngest, forgotten in the field. Jeremiah objected, and was told: 'Say not: I am a child: for thou shalt go to all that I shall send thee' (Jeremias 1:7). Mary was probably in her mid-teens. St Paul writes to Timothy: 'Let no man despise thy youth: but be thou an example of the faithful' (1 Timothy 4:12).

**Who am I?** Marcia's answer is: *explore, and commit*. It's a good answer. The Christian adds that identity is not only constructed. It is first *given*, and discovered by answering. **Vocation** means being *called*, and one is called by name. 'Before I formed thee in the bowels of thy mother, I knew thee' (Jeremias 1:5). So the deepest question isn't 'What do I want to be?' but 'Who is calling, and what for?' This takes away a great weight. You needn't invent yourself out of nothing.

**Freedom to choose.** Aquinas is clear that, once past childhood, a person is free in what concerns the ordering of his own state of life, even against his parents' wish, provided they aren't in serious need of him (ST II-II q.189 a.6). The Church says so to parents today: don't press your children about a profession or a spouse; give counsel (CCC 2230).

**Two sins of the young, one of them unexpected.** Everyone warns them about *presumption*, trying more than they can do. Aquinas names the opposite as well. **Pusillanimity**, smallness of soul, is to refuse what one *is* capable of. It's a sin, and he gives as his example the servant who buried his master's money in the ground because he was afraid (II-II q.133 a.1). The virtue is **magnanimity**, 'stretching forth of the mind to great things' (q.129 a.1). A Church which only told young people what *not* to do would be teaching them to bury the talent.

**Chastity**, too, is usually put to them as a 'no'. The Catechism puts it as *integration*: 'the successful integration of sexuality within the person' (CCC 2337). It means that my body tells the truth. It isn't learned in a week. It grows through stages marked by imperfection, and often by sin (CCC 2343), with confession as its ordinary tool and patience as its climate. A young person who falls and gets up a hundred times is not a hypocrite. He's in training.

**Docility.** Find one older person whom you'd like to resemble, and ask them for coffee. In matters of prudence, says Aquinas, we stand 'in very great need of being taught by others, especially by old folk' (II-II q.49 a.3). He was himself locked up by his family for a year at about nineteen for wanting to join the Dominicans. He knew what he was talking about on both counts.`,
 terms:[["Vocation","God's call to a person, and the way of life in which it is answered."],["Magnanimity","Greatness of soul: stretching out to great things worth doing."],["Pusillanimity","Smallness of soul: refusing what one is capable of."],["Chastity","The integration of sexuality within the person, according to one's state of life."],["Docility","Readiness to be taught; a part of prudence."]],
 read:"ST I-II q.40 a.6; ST II-II q.49 a.3; ST II-II q.129 a.1; ST II-II q.133 a.1; CCC 2230, 2337–2345"},
terms:[["Puberty","The biological change to reproductive maturity."],["Dual-systems model","Reward sensitivity rises early; self-control matures late."],["Hot and cold cognition","Thinking when aroused or with peers; thinking when calm."],["Imaginary audience","The feeling of being always watched."],["Personal fable","The belief that one is unique and can't be harmed."],["Diffusion, foreclosure, moratorium, achievement","Marcia's identity statuses."],["Primary and secondary sex characteristics","Reproductive organs; other bodily signs of maturity."],["Sextortion","Threatening to share intimate pictures to get money or more pictures."]],
sources:A.lessons["dev-adolescence"].sources + `

Orth, U., Erol, R.Y. & Luciano, E.C. (2018) Development of self-esteem from age 4 to 94 years. *Psychological Bulletin*, 144(10), 1045–1080. doi:10.1037/bul0000161.

Orben, A. & Przybylski, A.K. (2019) The association between adolescent well-being and digital technology use. *Nature Human Behaviour*, 3(2), 173–182. doi:10.1038/s41562-018-0506-1.`,
mem:{keys:[["Same person, two brains","Sensible alone and calm; reckless when hot and watched"],["Self-esteem","Level from 11 to 15, climbs to 60"],["Two faults","Presumption tries too much; pusillanimity buries the talent (II-II q.133)"]],
 cards:[["What are Marcia's two questions?","Has the person explored? Has the person committed?"],["What does the dual-systems model claim?","Reward sensitivity rises around puberty while cognitive control matures slowly, so risk peaks in between."],["What happens to average self-esteem between 11 and 15?","It stays level; there's no general collapse."],["What is pusillanimity?","Refusing what one is capable of, like the servant who buried his talent (II-II q.133 a.1)."]]}});

L({id:"dev-adversity", title:"Adversity, resilience and the rights of the child", refs:"Felitti et al. (1998) · Masten (2001) · Children's Act 38 of 2005 · ST I-II q.85 a.2; II-II q.10 a.12; CCC 2285, 2389", mins:23,
outcomes:["Summarise the ACE study and its limits","Explain how adversity affects body, mind and relationships","Explain resilience as a process","Describe the kinds of maltreatment and how to respond to a disclosure","Apply the Children's Act and reporting duties","Explain the dignity of the child in the Gospel and the Church's duty to protect"],
sections:[
 S("dev-adversity", "Adverse childhood"),
 S("dev-adversity", "How adversity gets"),
 S("dev-adversity", "Resilience"),
 {h:"Recognising and answering", kind:"cl", body:`**Four kinds of maltreatment**: physical, sexual and emotional abuse, and **neglect**, the commonest and the least noticed.

**Signs** are never proof: injuries that don't fit the story; fear of going home; knowledge of sex beyond her years; a sudden change; a child who's always hungry, always early, always last to be fetched; a child who is *too* good.

**When a child tells you**

- Stay calm. Your face is the first answer.
- Listen. Don't press or put words in her mouth.
- 'I believe you. You were right to tell me. It isn't your fault.'
- Don't promise to keep it secret. 'I have to tell people whose job it is to keep you safe.'
- Write down her exact words, soon.
- **Report it the same day**: a social worker, the police (10111), Childline South Africa (116, free).
- Don't confront the person named.

Most children who are abused are harmed by someone they *know*. 'Stranger danger' misses it. Teach instead: *your body is yours; secrets that make your tummy hurt are for telling; I'll never be angry with you for telling me.*

**Not only victims.** Most abused children do *not* become abusers. Say so, clearly, to any adult who was one and is afraid of having children.`},
 S("dev-adversity", "Children's rights"),
 S("dev-adversity", "Applying it"),
 S("dev-adversity", "Wounded, not destroyed")
],
theo:{h:"The child in the middle", body:`In the ancient world a child counted for little. Unwanted babies were left on rubbish heaps, and no law forbade it. Into this, Jesus does something odd. His disciples are arguing about who's the greatest. He calls a child and *sets him in the middle*.

'He that shall receive one such little child in my name, receiveth me' (Matthew 18:5). It isn't that children are sweet. He *identifies himself* with someone who has no power. Then come his most frightening words: whoever scandalises one of these little ones, 'it were better for him that a millstone should be hanged about his neck, and that he should be drowned in the depth of the sea' (18:6). Early Christians were known, among other things, for collecting the babies from the rubbish heaps.

**The Church's own sin.** It must be said here and not left to others: priests and religious have abused children, and bishops have covered it up, in many countries, including ours. The Catechism calls such abuse, by those entrusted with the young, an offence made worse by the scandalous harm that it does; the young 'will remain scarred by it all their lives' (CCC 2389). Scandal is gravest when given by those who by nature or office are bound to teach (CCC 2285). It wasn't a failure of rules only. It was a betrayal of the child in the middle.

Since 2019 Church law (*Vos estis lux mundi*) obliges clerics and religious to report abuse and cover-ups to Church authorities, *without* replacing the duty to report to the state. If you know something, tell the **police or a social worker first**. No loyalty to the Church is greater than this one. It *is* the loyalty.

**Whose child is it?** Aquinas defends parents. A young child is held in their care as in a 'spiritual womb', and it's against natural justice to take him from it (ST II-II q.10 a.12). This protects families from an overreaching state, and he applied it to Jewish families, whose children some wished to baptise against their parents' will. But a womb is *for* the child. When it becomes a danger, those who intervene don't break the order of nature. They defend it.

**Healing.** Nature is wounded and not destroyed: the root always remains (I-II q.85 a.2). Survivors often say that what helped was *one person*. A teacher. A gogo. A priest who was decent. Masten calls it ordinary magic. Christians call it by other names, and it may be you.

**To someone who was hurt by the Church**, and is reading this: you owe it nothing. If you're still here, that's grace of a high order. If you can't come near, God isn't waiting on the other side of the door that hurt you. He's outside with you.`,
 terms:[["Scandal","An attitude or act that leads another to do evil or lose faith (CCC 2284–2287)."],["Subsidiarity","Larger bodies should support, not replace, families, unless the family fails the child."],["Safeguarding","Policies and habits that keep children and vulnerable people safe."],["Vos estis lux mundi","Church law of 2019, made permanent in 2023, on reporting abuse and cover-up."]],
 read:"ST I-II q.85 a.2; ST II-II q.10 a.12; CCC 2284–2287, 2388–2389; Matthew 18:1–14"},
terms:[["Adverse childhood experiences","Forms of abuse, neglect and household difficulty before 18."],["Dose–response relationship","More exposure, more harm."],["Toxic stress","Prolonged stress without a buffering adult."],["Resilience","Doing well despite serious risk, as a process."],["Protective factor","Something that lowers the effect of risk."],["Neglect","Failure to meet a child's basic needs."],["Best interests of the child","The paramount standard in South African law (Constitution s 28; Children's Act s 9)."],["Mandatory reporting","The legal duty to report suspected abuse (s 110)."]],
sources:A.lessons["dev-adversity"].sources + `

Francis (2019; revised 2023) *Vos estis lux mundi*. Vatican City.`,
mem:{keys:[["ACEs","More kinds of adversity, more illness; a risk for groups, not a fate for one"],["Ordinary magic","Resilience comes mostly from ordinary people and systems"],["When a child tells","Believe, don't press, don't promise secrecy, report today"]],
 cards:[["Why can't an ACE score predict one child's future?","It counts kinds of adversity without severity, timing or protective factors, and describes risk in groups."],["What does s 110 of the Children's Act require?","Listed professionals who reasonably conclude that a child is abused or deliberately neglected must report it."],["What should you never promise a child who discloses?","That you'll keep it secret."],["What does Aquinas say is never lost in human nature through sin?","The root of the inclination to virtue (I-II q.85 a.2)."]]}});

L({id:"dev-adult", title:"Adulthood: love and work", refs:"Arnett (2000) · Roberts et al. (2006) · Erikson (1950) · Stats SA (2026) · ST II-II q.26 a.11; q.187 a.3; CCC 1601–1658, 2427–2428", mins:24,
outcomes:["Describe emerging adulthood and evaluate its limits in South Africa","Explain intimacy, mate choice and what keeps couples together","Describe how personality changes in adulthood","Explain the psychological importance of work and unemployment","Explain the adjustment to parenthood","Explain marriage, single life and work as vocations"],
sections:[
 {h:"Neither here nor there: emerging adulthood", body:`Ask a twenty-one-year-old, 'Are you an adult?' The commonest answer is 'In some ways yes, in some ways no.' **Jeffrey Arnett** (2000) argued that in rich countries a new stage has opened between about eighteen and twenty-five: an age of trying things out, instability, self-focus, feeling in-between, and *possibility*.

What makes you an adult? People used to name events: marriage, a job, a child. Now they say: *taking responsibility for myself, making my own decisions, paying my own way.*

**Whose stage is it?** Arnett himself says that it exists only where young people are *allowed* a long time to explore. In South Africa it splits in two. For some there are degrees and gap years. For others there's **waithood**, a word used across Africa: finished with school, ready to work, marry and build a house, and unable to begin any of it. A man who can't pay lobola isn't exploring. He's *waiting*. And many are adults at fourteen, raising brothers and sisters.

**Black tax** is the name for what a first earner owes to those who got him there. It's a burden and an honour, and both should be said.`},
 {h:"Intimacy", body:`For Erikson the task is **intimacy or isolation**. Intimacy needs an identity, since I can only give away a self that I have. Rushing in *to get* a self through someone else is a common way of losing both.

**Whom do we choose?** Mostly someone *near* and *like us*, in age, faith, schooling, values. 'Opposites attract' is largely false.

**What keeps couples together?** John Gottman filmed couples as they argued. Four habits foretold trouble; he called them the *four horsemen*:

- **criticism** of the person ('You never…') rather than the act;
- **contempt**: sarcasm, eye-rolling. The worst;
- **defensiveness**;
- **stonewalling**: shutting down.

Their antidotes: begin gently; build a habit of respect; own your share; take a break of twenty minutes *and come back*. Stable couples had about five good moments for each bad one, *during a quarrel*. (His claims to *predict* divorce with 90% accuracy were never properly tested on new couples, and should be taken with salt.) About two-thirds of what couples quarrel over never goes away. Happy ones learn to talk about it with humour.

**Deciding, not sliding.** Couples who *drift* into living together, since the lease is up, tend to do worse than those who *choose* each step.`},
 {h:"Do people change?", kind:"ev", body:`William James thought that character was 'set like plaster' by thirty. He was wrong. In 92 longitudinal samples people became, on average, more *conscientious*, more emotionally *stable* and more *confident* socially, above all between twenty and forty (Roberts et al., 2006). Openness rises in youth and falls in old age. This is called the **maturity principle**.

What drives it? Partly biology. Mostly **roles**. A job, a marriage or a child *asks* you to be reliable, and slowly you become so. It's an encouraging finding: we grow by being needed.

**But**: averages hide people who go the other way, and the *rank order* is fairly steady. The tidiest in Grade 7 is probably still among the tidier.`},
 {h:"Work and the lack of it", body:`Work gives more than money. **Marie Jahoda**, who studied an Austrian village after its only factory closed in 1930, named its hidden gifts: a *structure* to the day, *contact* beyond the family, a shared *purpose*, *standing*, and regular *activity*. The unemployed men of Marienthal had all the time in the world. They stopped reading, walked more slowly, and couldn't say what they'd done that day.

In the third quarter of **2026**, **47.3%** of South Africans aged 15 to 34 in the labour force were unemployed (Stats SA). That's not a sum of personal failures. It is Marienthal on the scale of a country, and one should think of it when depression, drink and violence are discussed.

**If it's you.** Keep a structure: up at a fixed time, dressed, one thing for someone else each day. You are unemployed. You aren't *an* unemployed.

**Three ways of seeing the same job** (Amy Wrzesniewski): a *job* (for pay), a *career* (for advancement), a *calling* (for its own sake). Later, among hospital cleaners, she met some who spoke of themselves as part of the healing, and did their work quite differently from those for whom it was only mopping.`},
 {h:"Becoming parents", kind:"cl", body:`On average, satisfaction with the marriage *drops* after the first child, mostly through lack of sleep and quarrels about who does what. For most couples it's a dip and not a collapse. For a few it's a rise.

**What helps**: agree on tasks *before* the birth; talk about money; sleep in shifts; go out together, however briefly; accept help from gogos and don't fight about how she folds the nappy.

**Fathers** matter in their own right. Their brains and hormones change *through caring for the baby*. The more they hold the child, the more fatherly they become.

**Not everyone.** Infertility touches roughly one person in six at some time of life (WHO, 2023), and it's a hidden grief. Mothers' Day Mass can be the hardest hour of the year. Don't ask 'So, when are you two…?'

**Single people** aren't waiting to begin. Many do most of the caring in a family or parish and are thanked least.

**A conversation to have before you marry**: money; children; faith; your parents; what we do when we're angry; what we'd do if one of us fell ill. If you can't talk about these, that *is* the information.`},
 {h:"The Thomistic lens", kind:"th", body:`Whom should one love more, parents or spouse? Aquinas answers with a distinction worth framing (ST II-II q.26 a.11). With respect to what they *are* to us, the source of our life, parents claim more *reverence*. With respect to *union*, a man's wife is one flesh with him, and so he loves her 'more intensely'. Not *less* of one and *more* of the other, but two kinds. A great many quarrels about in-laws come from treating them as one scale.`}
],
theo:{h:"Two callings and a workbench", body:`**Love is the vocation of everyone.** God who created us out of love also calls us to love, 'the fundamental and innate vocation of every human being' (CCC 1604). *How* differs. There are two great ways of giving oneself wholly: marriage, and celibacy for the Kingdom.

**What marriage is.** For the Church it isn't a feeling that a ceremony makes official. It is a *covenant*: a man and a woman give and receive each other for the whole of life, for each other's good and for children (CCC 1601). Hence it's *one*, *faithful*, *lasting* and *open to life* (1643–1654). These aren't rules added to love. They're what love says when it means it: *only you, always, all of me.*

Aquinas saw in marriage a very great friendship. In the *Summa contra Gentiles* (III.123) he argues that the greater a friendship, the more solid and lasting it should be, and that there seems to be the greatest friendship between husband and wife, who share not only their bodies but their whole domestic life. That was written by a celibate friar in the 13th century, when many clerics spoke of wives as a danger.

**A sacrament** means that the couple aren't left to manage by their own strength. Christ stays with them, gives them the strength to take up their crosses, to rise again after they have fallen, to forgive (cf. CCC 1642). The spouses *are* the ministers. Every kindness at the sink is, so to speak, part of the sacrament.

**When it breaks.** Violence isn't a cross that anyone must lie down on. When living together has become practically impossible, the Church permits separation (CCC 1649). The divorced remain in the Church, and must not think themselves cut off from her (1651). A decree of nullity says that something essential was lacking *from the start*. It doesn't say that the love was unreal or the children illegitimate.

**Single by circumstance.** The Catechism has a tender paragraph on those who live alone, often not by choice. They are 'especially close to Jesus' heart' (CCC 1658).

**Work.** Aquinas gives four purposes for manual labour: food, the avoidance of idleness, mastery of desire, and having something to give (II-II q.187 a.3). St John Paul II added something deeper: through work a person not only makes things but *becomes more* himself (*Laborem Exercens* 9). God spent thirty years of his life on earth in obscurity, most of them, it seems, at a workbench. If you ever think your work too small, consider who has done it before you.

**And those who can't find any?** The Church says that access to work is owed to all without unjust discrimination (CCC 2433), and that society must help. An economy that leaves half its young people standing isn't merely inefficient. It wrongs them.`,
 terms:[["Covenant","A bond of persons who give themselves, not merely a contract about things."],["Indissolubility","The lasting nature of a valid, consummated Christian marriage."],["Decree of nullity","A judgement that a valid marriage never came to be."],["Celibacy for the Kingdom","Renouncing marriage to belong wholly to Christ and serve."],["Laborem Exercens","St John Paul II's encyclical on human work (1981)."]],
 read:"ST II-II q.26 a.11; ST II-II q.187 a.3; SCG III.123; CCC 1601–1658, 2427–2436"},
terms:[["Emerging adulthood","Arnett's stage from about 18 to 25 where long exploration is possible."],["Waithood","Prolonged waiting to become adult through lack of means."],["Intimacy versus isolation","Erikson's crisis of young adulthood."],["Four horsemen","Criticism, contempt, defensiveness, stonewalling."],["Maturity principle","People grow more conscientious, stable and confident through early adulthood."],["Latent functions of work","Structure, contact, purpose, status, activity (Jahoda)."],["Calling orientation","Seeing work as worth doing for its own sake."],["Homogamy","The tendency to choose a partner like oneself."]],
sources:`Arnett, J.J. (2000) Emerging adulthood. *American Psychologist*, 55(5), 469–480. doi:10.1037/0003-066X.55.5.469.

Gottman, J.M. & Silver, N. (1999) *The Seven Principles for Making Marriage Work*. New York: Crown.

Heyman, R.E. & Slep, A.M.S. (2001) The hazards of predicting divorce without crossvalidation. *Journal of Marriage and Family*, 63(2), 473–479.

Honwana, A. (2012) *The Time of Youth: Work, Social Change, and Politics in Africa*. Sterling, VA: Kumarian.

Jahoda, M., Lazarsfeld, P.F. & Zeisel, H. (1933/2002) *Marienthal: The Sociography of an Unemployed Community*. New Brunswick, NJ: Transaction.

Roberts, B.W., Walton, K.E. & Viechtbauer, W. (2006) Patterns of mean-level change in personality traits across the life course. *Psychological Bulletin*, 132(1), 1–25. doi:10.1037/0033-2909.132.1.1.

Statistics South Africa (2026) *Quarterly Labour Force Survey, Quarter 3: 2026*. Pretoria: Stats SA.

Wrzesniewski, A. et al. (1997) Jobs, careers, and callings. *Journal of Research in Personality*, 31(1), 21–33.

Wrzesniewski, A. & Dutton, J.E. (2001) Crafting a job. *Academy of Management Review*, 26(2), 179–201.

World Health Organization (2023) *Infertility Prevalence Estimates, 1990–2021*. Geneva: WHO. Thomas Aquinas, *Summa contra Gentiles* III.123. John Paul II (1981) *Laborem Exercens*.`,
mem:{keys:[["Four horsemen","Criticism, contempt, defensiveness, stonewalling; contempt is the worst"],["We grow by being needed","Roles make people more conscientious and stable, mostly between 20 and 40"],["Parents and spouse","More reverence for the first, more intense love for the second (II-II q.26 a.11)"]],
 cards:[["What did Jahoda say work gives besides pay?","Structure to the day, contact, shared purpose, standing and activity."],["Why is Gottman's 90% prediction of divorce doubtful?","It wasn't properly tested on new couples (no cross-validation)."],["What is the maturity principle?","On average people become more conscientious, stable and socially confident in early adulthood."],["How does Aquinas compare love of parents and of a wife?","Parents are owed greater reverence; a wife is loved more intensely because of the union (II-II q.26 a.11)."]]}});

L({id:"dev-ageing", title:"Midlife and ageing", refs:"Schaie (1994) · Carstensen et al. (1999) · Levy et al. (2002) · Galambos et al. (2020) · Holt-Lunstad et al. (2010) · ST II-II q.63 a.3; q.49 a.3", mins:23,
outcomes:["Evaluate the idea of a midlife crisis","Explain what declines, what lasts and what grows in the ageing mind","Explain socioemotional selectivity and the paradox of ageing","Describe ageing in South Africa, including elder abuse","Explain what makes for a good old age","Explain honour for the old and wisdom in Scripture and Aquinas"],
sections:[
 {h:"The middle", body:`Erikson: **generativity or stagnation**. By forty or so the question isn't 'Who am I?' but 'What am I *for*? What will outlast me?' Children, pupils, a business, a garden, a parish hall. People who only look after themselves at this age grow, oddly, less happy with the self that they're looking after.

**Is there a midlife crisis?** The sports car is mostly a joke. Only a minority report a crisis at that age, and crises occur at every other age too. There is a claim that happiness follows a **U-shape**, lowest in the forties. Researchers still argue about it: comparisons of different age groups at one time can mislead, following the same people gives mixed results, and many old people look back on midlife as a *good* time (Galambos et al., 2020). Treat it as an open question.

**The sandwich.** Many people in midlife carry children on one arm and parents on the other. In South Africa there may be a third layer: grandchildren.

**The body**: reading glasses; for women the **menopause**, commonly about fifty, with hot flushes and broken sleep for many, and grief for some, and relief for others; for men a slower change. These deserve good medicine and plain talk.`},
 {h:"What happens to the mind?", kind:"ev", body:`K. Warner **Schaie** tested more than 5,000 adults in Seattle, some for 35 years. When you compare age groups, ability seems to sink from thirty onward. When you follow the *same people*, most abilities hold until about **sixty**, and real, noticeable loss usually comes much later, and never in all abilities at once (Schaie, 1994). Much of the 'decline' was generation: the older ones had had less schooling.

**Fluid and crystallised** (Raymond Cattell).

- **Fluid** intelligence, speed and solving what's quite new, peaks in the twenties or thirties and slides.
- **Crystallised** intelligence, vocabulary, knowledge and judgement, rises for decades.

A young chess player calculates faster. The old one looks at fewer moves, and better ones.

**What fades**: speed, doing two things at once, names. **What lasts**: skills, meanings, emotional understanding. **What helps**: walking, hearing aids, learning something *hard*, and people.

**Training?** 'Brain games' mostly make you better at that game. Learn a language or an instrument, or teach a child to read. At least you'll have a language.`},
 {h:"The paradox of ageing", kind:"ev", body:`They lose strength, friends and hearing. One would expect them to be miserable. On average, up to very old age, they are *not*. They report fewer negative feelings than the young.

**Laura Carstensen's** explanation is about *time*, not age. When the future seems endless, we collect: contacts, skills, information. When time feels short, we *choose*: the people and things that matter. Her **socioemotional selectivity theory** predicts that young people facing a move or an illness should do the same, and they do (Carstensen et al., 1999). So an old person with a small circle isn't necessarily lonely. She may have *pruned*.

**Attitude reaches the body.** In a study of 660 people over fifty, those with a more positive view of their own ageing lived **7.5 years** longer than those with a negative one, even allowing for health, income and loneliness (Levy et al., 2002). It's one observational study. Still, jokes about being 'over the hill' may not be harmless.

**Company.** Across 148 studies, people with stronger social ties had **50%** better odds of surviving over the follow-up, an effect comparable to that of giving up smoking (Holt-Lunstad et al., 2010).`},
 {h:"Growing old in South Africa", kind:"cl", body:`The **gogo** holds a great part of this country together. On an old-age grant she feeds children, pays for uniforms and buries the dead. Millions of children live in households headed by a grandparent. It's a source of honour and of exhaustion.

**Risks.** Poverty, long clinic queues, loneliness in the suburbs, and **elder abuse**: money taken, neglect, violence, usually by family. Old women have been attacked as 'witches' because of dementia. The **Older Persons Act 13 of 2006** protects women from 60 and men from 65, and *anyone* who suspects that an older person is being abused must report it to the Department of Social Development or the police (s 26).

**Ageism in the clinic.** 'What do you expect at your age?' Depression is *not* normal in old age, and treatment works. Speak to *her*, not to her daughter. Don't say 'dear'.

**Life review.** Robert Butler noticed that the old look back, and that this isn't senility but *work*. **Reminiscence** therapy uses it: photographs, music, 'Tell me about the house where you were born.' It lifts mood a little, and gives grandchildren a treasure. Record it on your phone. This holiday.`},
 {h:"Integrity or despair", kind:"pr", body:`Erikson's last question: *Looking back, can I say yes to it?* Not that all went well. That it was *mine*, and that I'd not trade it for someone else's. The virtue is **wisdom**. He and his wife Joan, in their eighties and nineties, added that everything comes back once more: trust when you must be washed by strangers, autonomy when they take away the car keys.

**Three questions for an old person**, and one for you.

- What are you proud of that nobody knows?
- What would you tell yourself at twenty?
- Whom would you like to see?
- (For you) *What would I need to begin now, to be able to say yes at eighty?*`},
 {h:"The Thomistic lens", kind:"th", body:`When Aquinas explains why prudence needs teachers, he sends us to the old, 'who have acquired a sane understanding of the ends in practical matters' (ST II-II q.49 a.3). Practical life has endlessly many particulars; it takes *time* to have met them. That's Cattell's crystallised intelligence, with a moral edge: not only knowing how things go, but what they're for. A society that puts its old people away is discarding its prudence.`}
],
theo:{h:"The outward man and the inward", body:`**Honour isn't a reward.** 'Rise up before the hoary head, and honour the person of the aged man' (Leviticus 19:32). Aquinas asks why. We honour someone chiefly for *virtue*. The aged are honoured because old age is a *sign* of virtue, 'though this sign fail at times' (ST II-II q.63 a.3). He's no sentimentalist: there are wicked old men. And he quotes Wisdom: 'venerable old age is not that of long time, nor counted by the number of years; but the understanding of a man is grey hairs' (Wisdom 4:8–9). Honour the sign. Hope for the thing.

**What grows when everything shrinks?** 'Though our outward man is corrupted, yet the inward man is renewed day by day' (2 Corinthians 4:16). Every psychological curve that we've drawn turns down in the end. Charity needn't (II-II q.24 a.7). This isn't a pretty thought for the sick. It is a *claim*: that the important growth is still open to a woman who can't leave her bed. She can love, forgive, pray, suffer with someone. These are the works of the contemplative life, which Aquinas holds to be in itself the higher (II-II q.182 a.1). Old age may be a kind of monastery that nobody applied for.

**Simeon and Anna.** When the Child was carried into the Temple, the important people missed him. Two old people knew him: a man who had waited all his life, and a widow of eighty-four who 'departed not from the temple, by fastings and prayers serving night and day' (Luke 2:37). Simeon's words are prayed by the Church every night: 'Now thou dost dismiss thy servant, O Lord, according to thy word in peace' (Luke 2:29). It is Erikson's integrity, set to music.

**Letting oneself be helped.** The young Christian learns to give. The old one must learn something harder, to *receive*. Jesus said to Peter: 'When thou shalt be old, thou shalt stretch forth thy hands, and another shall gird thee, and lead thee whither thou wouldst not' (John 21:18). St John Paul II let the whole world watch him shake and drool. Some said that he should hide. He seemed to think that it was part of the job.

**The commandment, late.** 'Honour thy father and thy mother' is addressed to *adults*. The Catechism says that grown children, as much as they can, must give parents material and moral support in old age, illness, loneliness and distress (CCC 2218). Ring them. Go on a Wednesday, when nobody does. Ask a question to which you don't know the answer.`,
 terms:[["Honour","Recognition of another's excellence, shown outwardly."],["Contemplative life","A life directed above all to knowing and loving God."],["Nunc dimittis","Simeon's prayer, said at Compline each night."],["Respect of persons","Unjustly favouring someone for irrelevant reasons, such as wealth."]],
 read:"ST II-II q.49 a.3; ST II-II q.63 a.3; ST II-II q.182 a.1; CCC 2214–2218; Luke 2:22–38"},
terms:[["Generativity versus stagnation","Erikson's crisis of midlife."],["Integrity versus despair","Erikson's crisis of old age."],["Fluid and crystallised intelligence","Solving the new; accumulated knowledge."],["Socioemotional selectivity theory","As time shortens we choose emotionally meaningful goals."],["Positivity effect","Older people's tendency to attend to the good."],["Ageism","Prejudice on grounds of age."],["Life review","Looking back to make sense of one's life."],["Elder abuse","Harm to or neglect of an older person by someone trusted."]],
sources:`Carstensen, L.L., Isaacowitz, D.M. & Charles, S.T. (1999) Taking time seriously: a theory of socioemotional selectivity. *American Psychologist*, 54(3), 165–181. doi:10.1037/0003-066X.54.3.165.

Galambos, N.L., Krahn, H.J., Johnson, M.D. & Lachman, M.E. (2020) The U shape of happiness across the life course: expanding the discussion. *Perspectives on Psychological Science*, 15(4), 898–912. doi:10.1177/1745691620902428.

Holt-Lunstad, J., Smith, T.B. & Layton, J.B. (2010) Social relationships and mortality risk. *PLoS Medicine*, 7(7), e1000316. doi:10.1371/journal.pmed.1000316.

Levy, B.R. et al. (2002) Longevity increased by positive self-perceptions of aging. *Journal of Personality and Social Psychology*, 83(2), 261–270. doi:10.1037/0022-3514.83.2.261.

Older Persons Act 13 of 2006 (South Africa).

Schaie, K.W. (1994) The course of adult intellectual development. *American Psychologist*, 49(4), 304–313. doi:10.1037/0003-066X.49.4.304.`,
mem:{keys:[["Hold until sixty","Most abilities stay steady until about 60 when the same people are followed"],["Time, not age","When time feels short we choose what matters"],["Honour the old","Old age is a sign of virtue, 'though this sign fail at times' (II-II q.63)"]],
 cards:[["What is the difference between fluid and crystallised intelligence?","Fluid is speed and solving the new, and declines early; crystallised is knowledge and judgement, and grows for decades."],["What does socioemotional selectivity theory say?","When time seems limited, people turn to emotionally meaningful goals and people."],["What must anyone in South Africa do who suspects abuse of an older person?","Report it to the Department of Social Development or the police (Older Persons Act 13 of 2006, s 26)."],["Why should the aged be honoured, according to Aquinas?","Because old age is a sign of virtue, though the sign sometimes fails (II-II q.63 a.3)."]]}});

L({id:"dev-death", title:"Dying, death and grief", refs:"Bonanno et al. (2002) · Stroebe & Schut (1999) · Lundorff et al. (2017) · Temel et al. (2010) · ST I-II q.38 a.2; I q.89; II-II q.164 a.1; CCC 1005–1032", mins:25,
outcomes:["Explain how children come to understand death","Evaluate Kübler-Ross's stages","Explain the dual process model, continuing bonds and patterns of grief","Recognise prolonged grief and know who needs treatment","Describe good care for the dying","Explain Christian teaching on death, judgement, purgatory and resurrection"],
sections:[
 {h:"What a child understands", body:`'When is Oupa coming back?' A child of four isn't in denial. She doesn't yet know that death is **final**. Between about five and nine children put together four ideas: it's *irreversible*; the body *stops working*; it happens to *everyone*, me too; and it has a *cause*.

**Tell the truth, in small words.** 'Oupa died. His body stopped working and can't be mended. We can't see him any more, and it's very sad.'

- *Don't* say 'He went to sleep' (now she's afraid of bed) or 'We lost him' (then look for him!) or 'God needed another angel' (then God is a thief).
- You *can* say: 'We believe that he's with God, and that we'll see him again. And we're still sad.'
- Let her come to the funeral if she wants to, with someone whose only task is to look after *her*.
- She'll cry, and then ask for ice cream. Children grieve in **puddles**, stepping in and out.
- Watch for a secret fear: *Was it because I was cross with him?*`},
 {h:"The five stages, and what is wrong with them", body:`In 1969 the psychiatrist **Elisabeth Kübler-Ross** did what no one did: she sat down beside dying people and *asked*. It changed medicine. From about two hundred conversations she described denial, anger, bargaining, depression and acceptance.

They've become the best-known theory in psychology, and they're largely misunderstood.

- They came from people who were *dying*, not from the bereaved.
- They were a gathering of impressions, without a method that would allow testing.
- People *don't* go through them in order. Many never feel some of them.
- Worse, they've been turned into a *duty*. 'You haven't got to anger yet.'

What survives: that all of these are *normal*, and that dying people want to be talked with. Those are worth more than the ladder.`},
 {h:"How people really grieve", kind:"ev", body:`**Different paths.** George Bonanno's team had the rare luck of studying 205 people *before* they were widowed, and then for eighteen months. The commonest pattern was **resilience**: sorrow, waves of longing, and life going on. It wasn't coldness or denial. Others recovered slowly, some had been depressed all along, and some *improved*, having nursed someone through long suffering (Bonanno et al., 2002). There's no correct amount of tears.

**To and fro.** Margaret Stroebe and Henk Schut (1999) describe a **dual process**. We turn to the *loss* (photographs, weeping), then to *restoration* (the bank, the tap that he always fixed, a laugh), and back again. Both are needed. *Rest from grief is part of grieving.*

**Continuing bonds.** Freud thought that one must detach. Today we see that most people keep a relationship: they talk at the grave, cook his recipe, ask 'What would she say?' African traditions never thought otherwise. In isiZulu and isiXhosa homes **ukuzila** (mourning dress and restraint), the cleansing, the gathering a year later and the unveiling of the stone give grief a *shape* and an *end*, and don't leave anyone to do it alone.

**When it gets stuck.** About one bereaved adult in ten (**9.8%**) develops **prolonged grief disorder**, with intense, disabling yearning that doesn't ease (Lundorff et al., 2017). It is more likely after a sudden or violent death or the loss of a child.

**Does counselling help?** For *everyone*, no: small effects that fade. For those who are *stuck*, yes, clearly (Currier et al., 2008). Most need company, food and time. A few need treatment, and should get it.`},
 {h:"Care of the dying", kind:"cl", body:`Ask people what a good death would be, and they say much the same: without pain; not alone; at home; at peace with others; not a burden; *still myself*.

**Palliative care** aims at just that. In a trial with 151 people with advanced lung cancer, those who had it *early*, alongside normal treatment, felt better and were less depressed (16% against 38%). They had less aggressive treatment at the end, and lived **longer**: 11.6 months against 8.9 (Temel et al., 2010).

**Dignity therapy** (Harvey Chochinov): the dying person is asked, 'What do you most want your family to know or remember?' The answers are written up and given to them. In a trial it didn't lower measured distress, which was already low, but patients felt that it had helped and gave their families something (Chochinov et al., 2011).

**At the bedside**

- Sit *down*. It makes five minutes feel like twenty.
- 'What are you hoping for? What are you afraid of?'
- Four things that people need to say: *Please forgive me. I forgive you. Thank you. I love you.* (Ira Byock)
- Hearing is thought to go last. Go on talking.
- Morphine rightly used doesn't kill people. Untreated pain isn't holy.`},
 {h:"What to say, and what not", kind:"pr", body:`**Don't say**: 'He's in a better place.' 'At least she had a long life.' 'I know how you feel.' 'God never gives us more than we can bear.' 'Let me know if you need anything.' (She won't.)

**Do say**: 'I'm so sorry.' 'I don't know what to say.' 'I remember when he…' *Say the name.*

**Do**: bring supper on *Thursday*, in a dish that needn't come back. Fetch the children. Write in the diary *three months* on, and the birthday, and the anniversary. That's when everyone else has gone.

**If it's you.** You're not mad. You may hear her step in the passage; most widowed people do. Eat something. Sleep. Put off large decisions. Grief isn't an illness, and it isn't a test. If after many months you can't get out from under it, or you think of joining the one who died, *tell someone today*: SADAG 0800 567 567.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas treats weeping as *medicine*. 'Tears and groans naturally assuage sorrow' (ST I-II q.38 a.2): grief shut in hurts more, and weeping suits a person in sorrow, so there's even a certain ease in it. His whole list of remedies is: some pleasure, tears, the sympathy of friends, contemplating the truth and, last of all, a bath and a good sleep. A century that tells people to be strong could learn from his bedside manner.`}
],
theo:{h:"'My soul is not I': what Christians hope for", body:`Christians often comfort one another with something that isn't quite Christianity: *The body is only a shell. She's free now. Death is natural.* Aquinas would have interrupted.

**Death is an enemy.** With regard to matter, it's natural to us, since our bodies are made of what comes apart. With regard to the soul it isn't, and God had given us, at the start, a gift that held it off (ST II-II q.164 a.1). 'God made not death' (Wisdom 1:13). When Jesus stood at the grave of his friend, knowing that he was about to raise him, he didn't say 'He's in a better place.' 'And Jesus wept' (John 11:35). *You may be sad.* It's an accurate response.

**The soul goes on.** It is the kind of thing that doesn't fall apart (I q.75 a.6). At death it goes to meet God, in a **particular judgement**. St John of the Cross: at the evening of life we shall be judged on love (CCC 1022).

**But it isn't enough.** Commenting on St Paul, Aquinas says one of the most startling things he ever wrote: *anima mea non est ego*, 'my soul is not I'. If only my soul is saved, *I* am not saved. A human being is body and soul. A soul without its body exists in a state that isn't according to its nature (cf. I q.89 a.1), and it *waits*. That's why the Creed doesn't say 'I believe in the immortality of the soul'. It says: 'I believe in the resurrection of the body.' The very hands. St Paul: 'It is sown in corruption, it shall rise in incorruption' (1 Corinthians 15:42).

**Purgatory** isn't a second chance or a smaller hell. It's the final cleansing of those who die in God's friendship and are assured of heaven, but aren't quite ready for so much light (CCC 1030–1031). Many have thought of it as love that burns what isn't love. And so *we can help them*: by prayer, by almsgiving, above all by the Mass (CCC 1032). This is the Christian form of a *continuing bond*, and a much better one than the grave. You can still *do* something for him. Visit the cemetery in November. Have a Mass said. Tell him about it.

**Do they know about us?** By natural knowledge, no, says Aquinas. But the blessed, who see God, see in him what concerns them, and pray for us; the greater their charity, the more they pray (I q.89 a.8; II-II q.83 a.11).

**Those of whom we aren't sure.** We never know what passes between a soul and God in the last instant. The Church has declared many people to be in heaven. She has never declared of any named person that he's in hell. She prays for *all*.

**How to grieve.** St Paul doesn't say 'don't be sorrowful'. He says: not 'as others who have no hope' (1 Thessalonians 4:12). Hope doesn't cancel sorrow. It gives it somewhere to go. The preface of the funeral Mass says that for God's faithful 'life is changed, not ended' (CCC 1012).

**And you.** 'Remember that you will die' is not a morbid sentence. Carstensen showed that people who know that time is short choose better. The Church has been saying so every Ash Wednesday. Whom should you ring?`,
 terms:[["Particular judgement","The meeting of each soul with Christ at death (CCC 1021–1022)."],["Resurrection of the body","God's raising of our bodies and reunion with our souls at the last day."],["Purgatory","The final purification of those who die in God's friendship (CCC 1030–1032)."],["Communion of saints","The bond between the faithful on earth, in purgatory and in heaven."],["Viaticum","Communion for the dying, food for the journey."],["Suffrages","Prayers and Masses offered for the dead."]],
 read:"ST I-II q.38 a.1–5; ST I q.75 a.6; ST I q.89 a.1, a.8; ST II-II q.83 a.11; ST II-II q.164 a.1; CCC 988–1060, 2299–2301"},
terms:[["Irreversibility, universality","Two of the ideas that make up a mature concept of death."],["Five stages","Kübler-Ross's denial, anger, bargaining, depression, acceptance; not a sequence."],["Dual process model","Moving between loss and restoration."],["Continuing bonds","An ongoing relationship with the dead."],["Prolonged grief disorder","Disabling yearning that persists; about one bereaved adult in ten."],["Anticipatory grief","Grief before an expected death."],["Disenfranchised grief","Grief that others don't recognise, such as after a miscarriage."],["Palliative care","Relief of suffering for the seriously ill, best begun early."],["Dignity therapy","Recording what the dying wish to leave behind."]],
sources:`Bonanno, G.A. et al. (2002) Resilience to loss and chronic grief. *Journal of Personality and Social Psychology*, 83(5), 1150–1164. doi:10.1037/0022-3514.83.5.1150.

Chochinov, H.M. et al. (2011) Effect of dignity therapy on distress and end-of-life experience in terminally ill patients. *Lancet Oncology*, 12(8), 753–762. doi:10.1016/S1470-2045(11)70153-X.

Currier, J.M., Neimeyer, R.A. & Berman, J.S. (2008) The effectiveness of psychotherapeutic interventions for bereaved persons. *Psychological Bulletin*, 134(5), 648–661. doi:10.1037/0033-2909.134.5.648.

Klass, D., Silverman, P.R. & Nickman, S.L. (eds) (1996) *Continuing Bonds*. Washington, DC: Taylor & Francis.

Kübler-Ross, E. (1969) *On Death and Dying*. New York: Macmillan.

Lundorff, M. et al. (2017) Prevalence of prolonged grief disorder in adult bereavement. *Journal of Affective Disorders*, 212, 138–149. doi:10.1016/j.jad.2017.01.030.

Stroebe, M. & Schut, H. (1999) The dual process model of coping with bereavement. *Death Studies*, 23(3), 197–224. doi:10.1080/074811899201046.

Temel, J.S. et al. (2010) Early palliative care for patients with metastatic non-small-cell lung cancer. *New England Journal of Medicine*, 363(8), 733–742. doi:10.1056/NEJMoa1000678.

Thomas Aquinas, *Super I Epistolam ad Corinthios*, on 1 Corinthians 15 (lectio 2).`,
mem:{keys:[["To and fro","Loss and restoration; rest from grief is part of grieving"],["Who needs treatment","About one in ten get stuck; the rest need company, food and time"],["'My soul is not I'","Christian hope is the resurrection of the body, not only an immortal soul"]],
 cards:[["Name two things wrong with the way the five stages are used.","They came from dying people, not the bereaved, and people don't pass through them in order."],["What is the dual process model?","Healthy grieving moves back and forth between facing the loss and rebuilding life."],["What did early palliative care do in Temel's trial?","Improved quality of life and mood, reduced aggressive treatment, and lengthened survival (11.6 v. 8.9 months)."],["Why does Aquinas say 'my soul is not I'?","A human being is body and soul; so hope is for the resurrection of the body, not only the soul's survival."]]}});
});
