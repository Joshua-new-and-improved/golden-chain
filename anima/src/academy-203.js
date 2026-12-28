A.pack("academy", A => {
/* PSY 203 at degree depth: nine lessons on social psychology. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"soc-self", title:"The self", refs:"Higgins (1987) · Baumeister et al. (2003) · Hagger et al. (2016) · ST II-II q.25 a.4, a.7; I q.87 a.1; I-II q.29 a.4", mins:23,
outcomes:["Explain where the self-concept comes from","Distinguish self-esteem, self-compassion and narcissism","Explain self-discrepancy, self-presentation and self-awareness","Evaluate ego depletion as a lesson about science","Explain the independent and interdependent self","Explain rightly ordered love of self in Aquinas"],
sections:[
 S("soc-self", "Self-concept"),
 {h:"On stage", body:`**Erving Goffman** compared social life to theatre. There's a *front stage*, where the waiter glides, and a *back stage*, the kitchen, where he swears. We all manage impressions. It isn't necessarily dishonest: you'd be a poor friend if you wore your exam face at a funeral.

Some do it more. **High self-monitors** (Mark Snyder) read the room and adapt. **Low** ones are the same everywhere, admirably or tactlessly.

**When the light falls on oneself.** Put someone in front of a mirror and he compares himself with his standards. Usually he then behaves *better*: people cheat less. But constant self-focus is miserable. It goes with depression and social anxiety, and it's what drink, noise and endless scrolling are often meant to switch off.

**The spotlight effect.** Students had to walk into a room in an embarrassing T-shirt. They guessed that about half of those present had noticed. About a quarter had. *Nobody is looking at you as much as you are.* Learn that sentence by heart.

**We flatter ourselves**, moderately. Most drivers think that they're better than average. In 266 studies people took credit for success and explained away failure, a large effect (d = 0.96). It was smallest in depressed people (0.21), and smaller in Asian samples (Mezulis et al., 2004).`},
 S("soc-self", "Self-esteem"),
 {h:"Kindness instead of applause", body:`**Kristin Neff** proposes a different aim from high self-esteem: **self-compassion**. When you fail, speak to yourself as you would to a friend. It has three parts:

- **kindness** rather than harshness;
- **common humanity**: 'Others go through this too', rather than 'Only me';
- **mindfulness**: feeling it without drowning in it.

Self-esteem asks, 'Am I *better*?' and needs victories. Self-compassion asks, 'How can I *help* here?' and works precisely when you've lost. In many studies it goes with less anxiety and depression. Contrary to what people fear, it doesn't make one lazy: those who forgave themselves for putting off studying for the first test put off less before the next.

**Narcissism** isn't too much self-love. It is a hunger for admiration with little underneath. It rises when children are told that they're *better than others*. What they need is *warmth*. 'You're special' and 'I love you' aren't the same message.`},
 S("soc-self", "Self-regulation", {kind:"ev"}),
 S("soc-self", "Culture and the self"),
 S("soc-self", "Knowing oneself")
],
theo:{h:"May I love myself?", body:`Christians are often embarrassed by this question. Haven't we been told to deny ourselves? And hasn't the world told us to love ourselves *first*? Aquinas is calm about it.

**Not only may you: you do.** Strictly speaking no one can hate himself. Everyone by nature wants good for himself. Those who seem to hate themselves are seeking something that looks to them like good, even if it's only an end to pain (ST I-II q.29 a.4).

**It's the pattern for loving others.** 'The love with which a man loves himself is the form and root of friendship' (II-II q.25 a.4). The commandment presupposes it: thou shalt love thy neighbour *as thyself*. If you'd speak to your neighbour as you speak to yourself in the mirror, be glad he isn't listening.

**There's a right way and a wrong way** (II-II q.25 a.7). Everyone loves what he takes himself to *be*. People who think that they're chiefly their body and its appetites love *that*, and end by neglecting themselves. The good know that the inner person is the chief thing in them, and love that. Then he gives five marks of friendship, and applies them to oneself:

1. they wish the inner person to *live*;
2. they want truly *good things* for it;
3. they *do* something about it;
4. they *enjoy its company*: 'they take pleasure in entering into their own hearts';
5. they're *of one mind* with it, not torn.

The fourth is a remarkable test. **Can you sit in a quiet room with yourself for ten minutes, without a phone?** The bad, he says, *don't want to* go home to themselves, because of what they'd find there. Perhaps most of us are somewhere in between, and dreading a mess that would take an hour to tidy.

**Self-denial**, then, isn't self-hatred. It says no to the outward man *for the sake of* the inward one. An athlete who gets up at five doesn't hate his body.

**And the ground of it all?** Self-esteem rests on my performance. Self-compassion rests on common humanity, and that's better. Charity goes one step further back. We love ourselves *as something that belongs to God* (cf. q.25 a.4). I'm to look after this person as I would after someone that a friend had put into my care. He isn't mine to spoil. He isn't mine to despise.

**Tonight**: name one harsh sentence that you said to yourself today. Would you say it to someone whom God loves? You did.`,
 terms:[["Ordered self-love","Willing true good to oneself, body and above all soul."],["Inward and outward man","St Paul's terms for the rational self and the bodily one."],["Self-denial","Refusing a lesser good of oneself for a greater one."],["Reflexive knowledge","Knowing oneself through one's acts (ST I q.87 a.1)."]],
 read:"ST II-II q.25 a.4, a.7; ST I-II q.29 a.4; ST I q.87 a.1; CCC 1931, 1944, 2055"},
terms:[["Self-concept","The organised beliefs one has about oneself."],["Looking-glass self","Seeing ourselves as we think others see us."],["Self-discrepancy theory","Gaps between actual, ideal and ought selves produce different feelings."],["Impression management","Shaping how one appears to others."],["Spotlight effect","Overestimating how much others notice us."],["Self-serving bias","Taking credit for success and explaining away failure."],["Self-compassion","Kindness, common humanity and mindfulness toward oneself."],["Ego depletion","The claim that self-control runs out; not supported in large replication."],["Implementation intention","An if–then plan."]],
sources:A.lessons["soc-self"].sources + `

Gilovich, T., Medvec, V.H. & Savitsky, K. (2000) The spotlight effect in social judgment. *Journal of Personality and Social Psychology*, 78(2), 211–222.

Goffman, E. (1959) *The Presentation of Self in Everyday Life*. New York: Doubleday.

Mezulis, A.H. et al. (2004) Is there a universal positivity bias in attributions? *Psychological Bulletin*, 130(5), 711–747. doi:10.1037/0033-2909.130.5.711.

Neff, K.D. (2003) Self-compassion: an alternative conceptualization of a healthy attitude toward oneself. *Self and Identity*, 2(2), 85–101.`,
mem:{keys:[["Spotlight","Nobody is looking at you as much as you are"],["Kindness beats applause","Self-compassion works when you've lost; self-esteem needs wins"],["Root of friendship","Love of self is the pattern for love of others (II-II q.25 a.4)"]],
 cards:[["What did the review by Baumeister et al. (2003) conclude about self-esteem and marks?","The link is modest and good marks partly cause self-esteem; raising it doesn't improve results."],["What are the three parts of self-compassion?","Kindness to oneself, a sense of common humanity, and mindfulness."],["What happened to ego depletion in the 23-laboratory replication?","The effect was close to zero (d = 0.04)."],["Which test of ordered self-love does Aquinas give in II-II q.25 a.7?","The good take pleasure in entering into their own hearts."]]}});

L({id:"soc-cognition", title:"Making sense of people", refs:"Jones & Harris (1967) · Malle (2006) · Mezulis et al. (2004) · ST II-II q.60 a.2–4; CCC 2477–2478", mins:22,
outcomes:["Explain first impressions, schemas and self-fulfilling prophecies","Apply Kelley's covariation model","Explain the fundamental attribution error and its cultural limits","Correct the textbook story of the actor–observer bias","Apply attribution in therapy and daily life","Explain rash judgement and charitable interpretation"],
sections:[
 S("soc-cognition", "Thinking about people"),
 {h:"In a tenth of a second", body:`You see a face for a tenth of a second, and you already have a view: trustworthy or not. Give people longer, and they grow *surer*. They hardly change their minds. These quick judgements agree between people. They aren't especially *accurate*.

**What comes first colours the rest.** Solomon Asch described someone as 'intelligent, industrious, impulsive, critical, stubborn, envious'. Others heard the same list *backwards*, and thought much less of the man. (**Primacy**.) One word, *warm* or *cold*, changed the meaning of all the others. We judge people first on **warmth** (friend or foe?) and then on **competence** (can he do it?).

**We then make it true.** In the famous **Pygmalion** study (1968) teachers were told that certain children were about to 'bloom'. The names had been drawn at random. The claim that these children's IQs shot up was overstated. Later work shows a real but modest effect, stronger for children who are already looked down on. A teacher who expects little asks easier questions, waits a shorter time for the answer and smiles less. Nobody notices, except the child.

**We look for what we believe** (**confirmation bias**). 'Is he an introvert?' and we ask when he likes to be alone.`},
 S("soc-cognition", "Attribution theory"),
 S("soc-cognition", "The fundamental attribution error", {body:`**The essay study.** Participants read an essay for or against Fidel Castro, and were told that the writer had been *ordered* to take that side. They still thought that he half believed it (Jones & Harris, 1967). Lee Ross (1977) named this the **fundamental attribution error**: we see the *person* and overlook the *situation*.

Someone cuts in front of you on the N1: *What an idiot.* You do it yourself: *I was late for the hospital.*

**So far the textbook, and it goes on to say** that this is the **actor–observer bias**: we explain others by character and ourselves by circumstances. It sounds obviously right. In 2006 Bertram Malle combined **173 studies** and found that, on average, it *hardly exists* (d between −0.02 and 0.10). What is real is narrower. For *bad* events we excuse ourselves more than others; for *good* events it's the other way round. In other words, it isn't about actors and observers. It's about *looking good* (Malle, 2006).

Keep this as a small warning. A thing can be vivid, plausible, in every textbook, and wrong.

**Between groups** the same slant does harm. When *they* do wrong, it's how they are. When *we* do, it was an exception (the **ultimate attribution error**, Pettigrew).`}),
 S("soc-cognition", "Culture changes"),
 S("soc-cognition", "Clinical relevance"),
 {h:"Three more explanations", kind:"pr", body:`She hasn't answered your message since this morning. Your mind already has a reason.

**The exercise.** Write down the first explanation. Then *three more* that would fit equally well. *She's in theatre. Her battery is flat. She read it, and is thinking about what to say.*

You needn't believe them. The aim is to feel how thin the evidence for the first one was.

**In couples** it's closely tied to how things go. Unhappy partners explain kindness by circumstances ('He only did it because my mother was here') and faults by character ('He's selfish'). Happy ones do it the other way round. They aren't cleverer. They're more generous, and that generosity is a *habit*.

**For a psychologist**: when a client is late, note your first explanation. You've just learned something about *yourself*.`},
 S("soc-cognition", "Judge charitably")
],
theo:{h:"Interpreting for the best", body:`Aquinas gives a whole article to a rule that would empty half of the internet (ST II-II q.60 a.4).

**The rule.** Unless we have *evident signs* of someone's wickedness, 'we ought to deem him good, by interpreting for the best whatever is doubtful about him'.

**The objection** he puts himself, honestly: but then I'll often be *wrong*! There are many bad people. His answer is one of the noblest sentences in the *Summa*. Yes. You may well be deceived more often. *It is better* 'to err frequently through thinking well of a wicked man, than to err less frequently through having an evil opinion of a good man, because in the latter case an injury is inflicted, but not in the former' (ad 1).

In statistics one would say: he prefers *false negatives* to *false positives*. He has weighed the two kinds of error, and by a different measure from ours. We reckon what a mistake costs *me*. He reckons what it costs *the other*.

**Why do we suspect?** He gives three causes, and they could be a chapter in social cognition (q.60 a.3).

1. *From ourselves.* A person who knows his own wickedness readily assumes it in others. Psychologists call it **projection** and **false consensus**.
2. *From dislike or envy.* 'Everyone easily believes what he desires': **motivated reasoning**, in five words.
3. *From long experience.* Old people have often been disappointed. This one, he says kindly, is nearer to knowledge than to vice.

**Is it naïve?** No. He distinguishes *judging a person* from *guarding against a danger*. When we must apply a remedy to some evil, it's sensible 'to take the worst for granted', since that is a precaution and not a verdict (q.60 a.4 ad 3). So a school may do police checks on every volunteer without insulting one of them. *Prudence about risk, charity about persons.*

**The Catechism's method** (CCC 2478, from St Ignatius) is good clinical practice.

1. Try to give a *favourable* interpretation.
2. If you can't, *ask* how he understands it.
3. If he understands it badly, *correct him with love*.

Step two is nearly always skipped. We go from what someone said to what he must have meant, and straight on to what sort of person he is, without once asking him.

**'Judge not'** (Matthew 7:1) doesn't mean: have no opinions. In the same sermon Jesus says that we should beware of wolves. It means: *you don't see the inside.* You've seen an act. God alone has read the file.

**For the examination of conscience**: whom did I convict today, on what evidence, and did I hear the defence?`,
 terms:[["Rash judgement","Assuming another's fault as true without sufficient foundation (CCC 2477)."],["Suspicion","Thinking evil of someone on slight indications."],["Detraction and calumny","Revealing real faults without good reason; spreading false ones."],["Favourable interpretation","Reading what is doubtful in the best sense."]],
 read:"ST II-II q.60 a.2–4; CCC 2477–2479"},
terms:[["Schema","An organised structure of knowledge that guides what we notice."],["Primacy effect","Early information weighs most."],["Halo effect","One good quality colours the rest."],["Self-fulfilling prophecy","An expectation that brings about what it expects."],["Attribution","Explaining the cause of behaviour."],["Covariation model","Consensus, distinctiveness, consistency (Kelley)."],["Fundamental attribution error","Seeing the person and overlooking the situation."],["Actor–observer bias","A supposed asymmetry that hardly appears in 173 studies."],["Hostile attribution bias","Reading unclear acts as hostile."]],
sources:A.lessons["soc-cognition"].sources + `

Asch, S.E. (1946) Forming impressions of personality. *Journal of Abnormal and Social Psychology*, 41(3), 258–290.

Jussim, L. & Harber, K.D. (2005) Teacher expectations and self-fulfilling prophecies. *Personality and Social Psychology Review*, 9(2), 131–155. doi:10.1207/s15327957pspr0902_3.

Malle, B.F. (2006) The actor–observer asymmetry in attribution: a (surprising) meta-analysis. *Psychological Bulletin*, 132(6), 895–919. doi:10.1037/0033-2909.132.6.895.`,
mem:{keys:[["See the person, miss the situation","The fundamental attribution error; weaker in collectivist cultures"],["173 studies","The actor–observer bias hardly exists; the self-serving bias does"],["Better to err","By thinking well of the wicked than ill of the good (II-II q.60 a.4)"]],
 cards:[["What three kinds of information does Kelley's model use?","Consensus, distinctiveness and consistency."],["What did Malle's meta-analysis show?","On average there's almost no actor–observer asymmetry; it appears for negative events and reverses for positive ones."],["Why does Aquinas prefer to err by thinking well of a bad person?","Because thinking ill of a good one does him an injury; the other error doesn't."],["What are the three steps in CCC 2478?","Interpret favourably; if you can't, ask how he understands it; if badly, correct him with love."]]}});

L({id:"soc-attitudes", title:"Attitudes, persuasion and dissonance", refs:"Festinger & Carlsmith (1959) · Vaidis et al. (2024) · Webb & Sheeran (2006) · Roozenbeek et al. (2022) · ST II-II q.109–110; I-II q.9 a.2; CCC 2482–2485", mins:23,
outcomes:["Explain what attitudes are and when they predict behaviour","Explain the two routes to persuasion and the main compliance techniques","Explain cognitive dissonance and what has happened to its two classic studies","Explain inoculation against misinformation","Design a persuasive and honest campaign","Explain truthfulness and the ethics of persuasion"],
sections:[
 S("soc-attitudes", "What attitudes are"),
 S("soc-attitudes", "Do attitudes predict", {body:`In the 1930s Richard **LaPiere** drove round the United States with a Chinese couple. Of some 250 hotels and restaurants *one* refused them. When he wrote afterwards to ask whether they'd accept Chinese guests, over 90% replied *no*. What people say and what they do are different things.

Attitudes predict behaviour better when they're **strong**, **specific** ('recycling my bottles this week', not 'the environment'), come easily to mind and grew from experience.

**Icek Ajzen's theory of planned behaviour** (1991): *behaviour* follows *intention*, and intention grows out of

- the **attitude** (Is it a good thing?);
- **subjective norms** (What do people who matter to me think?);
- **perceived control** (Can I?).

**How far does intention get us?** In 47 experiments that succeeded in changing people's *intentions* by a good deal (d = 0.66), *behaviour* moved about half as much (d = 0.36) (Webb & Sheeran, 2006). This is the **intention–behaviour gap**. The road through it is paved with *when, where and how*. See *Habit, not willpower*.`}),
 S("soc-attitudes", "Persuasion"),
 {h:"Six levers, and how to notice them", body:`**Robert Cialdini** took jobs with car salesmen and fund-raisers in order to learn their trade. He came back with a list.

- **Reciprocity**: a free sample, and you feel you owe something.
- **Commitment**: a small yes, then a bigger one (*foot in the door*).
- **Social proof**: 'Our most popular plan.'
- **Liking**: people like you, who like you.
- **Authority**: the white coat in the toothpaste advertisement.
- **Scarcity**: 'Only two left!'

Add **door in the face** (a huge request first, so that the real one seems modest) and **low-balling** (the price goes up after you've said yes).

None of them is wicked in itself. Health campaigns and churches use them too. The question is whether they help someone *see* or keep him from *thinking*.

**Defence.** When you feel a sudden pressure to decide *now*, that is the signal. Ask: 'If nobody were waiting, and it were still here tomorrow, would I want it?'`},
 {h:"Dissonance: a classic under repair", kind:"ev", body:`**The theory** (Leon Festinger, 1957): when what I believe and what I do clash, it *hurts*, and I change whichever is easier to change.

**The story everyone tells.** A small sect expected a great flood on 21 December 1954. Midnight came. Nothing. According to *When Prophecy Fails*, they then began to recruit with *more* zeal than before. In 2025 the authors' papers were opened. The historian Thomas **Kelly** concludes from them that the group had been recruiting *earlier*, that the leader soon took it all back and the group fell apart, and that the researchers, who had joined secretly, had themselves fed its beliefs (Kelly, 2026). Not everybody accepts all of his case. But the story can't be told any longer as if nothing had happened.

**The classic experiment** (1959): people paid *one* dollar to say that a dull task had been fun came to believe it more than those paid *twenty*. Twenty dollars is a reason. One isn't, so I must have meant it.

**The test.** In 2024, **39 laboratories** in 19 countries, with **4,898** participants, repeated the central design: write an essay against your own opinion, *freely* or *under orders*. The theory says that those who chose freely should shift more. They *didn't*. Writing against one's view did move opinions a little compared with a neutral essay, but choice made no difference (Vaidis et al., 2024). The authors say that this particular method may no longer be good evidence for dissonance.

**What do we make of it?** Two of its best-known legs have been shaken within two years. The *phenomenon*, that people defend what they've sacrificed for and explain away what they regret, has other support. How strong it is, and when it happens, is open again. Anyone who still teaches these two studies as settled is behind the news. You aren't.`},
 S("soc-attitudes", "Applying it", {h:"Persuading honestly", kind:"pr", body:`**A campus campaign for free counselling.**

- **Attitude**: 'Six sessions helped me pass.' (A real person, by permission.)
- **Norm**: 'Hundreds of students come every month.' *Never* 'Too few students seek help', which tells everyone that *not* going is normal.
- **Control**: a QR code, two minutes, what will happen at the first visit.
- **When and where**: 'Book now, while the queue moves.'

**Inoculation.** A small dose of the trick makes people immune to it. Short videos that explain *how* one is manipulated (emotional language, scapegoats, false dilemmas) helped people to recognise such tricks, both in laboratory studies with 6,464 participants and on YouTube with 22,632 (Roozenbeek et al., 2022). It worked across political camps. It teaches *how* to look, not *what* to think.

**Changing one person's mind.** Arguments seldom do. What helps: listen first, ask how he came to his view, tell a story, find the value that you share, *leave him a way to change without losing face*. Facts matter, *after* that.`}),
 S("soc-attitudes", "'As a man is", {h:"As a man is, so the end seems to him"})
],
theo:{h:"The ethics of getting people to agree", body:`Is persuasion a respectable trade? Advertisers write copy, priests preach, and psychologists 'motivate'. Everyone wants to change minds. When is it a service, and when a theft?

**Truthfulness as a virtue.** Aquinas counts it as a part of justice: it gives people something that's *owed* to them (ST II-II q.109 a.3). We live together only because we can take each other's word. So a lie harms not only the person deceived. It uses up something that belongs to all.

**What a lie is.** Saying what one holds to be false (q.110 a.1). He allows no exception, not even the useful or polite lie, while saying that such lies are far less serious than those that do harm (q.110 a.3–4). Many good people find this too strict. Let it at least trouble us. And it's stricter than it looks: a statement may be *true in every word* and be told in order to deceive.

**The difference between persuading and manipulating** lies in what one does with the other person's *reason*.

- To **persuade** is to help him see something, so that *he* judges. He's freer afterwards.
- To **manipulate** is to go *round* his judgement by using a weakness, such as fear, vanity or tiredness. He's been handled.

A test: *Would it still work if he knew what I was doing?* Good arguments survive the light. So does honest beauty. Tricks don't.

**Feelings aren't cheating.** God himself doesn't address us by syllogism only. Jesus told stories, and people wept. Since we're moved to the good also through feeling (CCC 1770), an appeal to the heart is honest *when the thing really is sad, or lovely, or urgent*.

**Dissonance and conversion.** Dissonance theory describes accurately how a person avoids conversion: he does wrong, feels the pinch, and moves the *belief* until it stops hurting. King David was a master at it, until Nathan told him a story about a lamb, and then said: 'Thou art the man' (2 Kings 12:7). There are always two ways out of the discomfort. One is to change the *story*. The other is to change the *act*. The first is called rationalising, the second repentance. **The discomfort itself is a grace.** Don't be too quick to cure it, in yourself or in a client.

**It works the other way as well.** Act according to what's good before you feel it, and the feeling often follows. Pray, and faith may come. Be kind to someone you can't bear, and you'll find that he's become a little more bearable. C. S. Lewis called it one of the great secrets. Aquinas called it *habituation*.`,
 terms:[["Truthfulness","The virtue of showing oneself in word and deed as one is (II-II q.109)."],["Lie","Saying what one holds to be false (II-II q.110 a.1)."],["Manipulation","Moving someone by going round his judgement."],["Rationalisation","Changing the reasons to fit the act."],["Compunction","The sting of conscience that opens the way to change."]],
 read:"ST II-II q.109 a.1–3; ST II-II q.110 a.1–4; ST I-II q.9 a.2; CCC 2464–2470, 2482–2487, 2493–2499"},
terms:[["Attitude","An evaluation, with feeling, belief and readiness to act."],["Theory of planned behaviour","Intention from attitude, norms and perceived control."],["Intention–behaviour gap","People do less than they intend."],["Central and peripheral routes","Persuasion by arguments; by cues."],["Foot in the door, door in the face","A small request first; a huge one first."],["Cognitive dissonance","Discomfort when beliefs and acts clash."],["Induced compliance","Getting people to act against their views; the classic dissonance method."],["Inoculation","Resistance built by a weakened dose of manipulation."]],
sources:A.lessons["soc-attitudes"].sources + `

Cialdini, R.B. (2021) *Influence: The Psychology of Persuasion*. New and expanded edn. New York: Harper Business.

Festinger, L., Riecken, H.W. & Schachter, S. (1956) *When Prophecy Fails*. Minneapolis: University of Minnesota Press.

Kelly, T. (2026) Debunking 'When Prophecy Fails'. *Journal of the History of the Behavioral Sciences*, 62, e70043. doi:10.1002/jhbs.70043.

Roozenbeek, J. et al. (2022) Psychological inoculation improves resilience against misinformation on social media. *Science Advances*, 8(34), eabo6254. doi:10.1126/sciadv.abo6254.

Vaidis, D.C. et al. (2024) A multilab replication of the induced-compliance paradigm of cognitive dissonance. *Advances in Methods and Practices in Psychological Science*, 7(1). doi:10.1177/25152459231213375.

Webb, T.L. & Sheeran, P. (2006) Does changing behavioral intentions engender behavior change? *Psychological Bulletin*, 132(2), 249–268. doi:10.1037/0033-2909.132.2.249.`,
mem:{keys:[["Half the way","Changing intention by 0.66 moves behaviour by 0.36"],["2024","39 labs: free choice made no difference; the classic dissonance method failed"],["Persuade or manipulate","Would it still work if he knew what I was doing?"]],
 cards:[["What three things shape intention in the theory of planned behaviour?","Attitude, subjective norms and perceived behavioural control."],["What did the 39-laboratory replication find about dissonance?","Freely choosing to write against one's view didn't change attitudes more than being told to."],["How does inoculation work?","A weakened dose of a manipulation technique, explained, helps people recognise and resist it."],["What separates persuasion from manipulation?","Persuasion helps the other to judge; manipulation goes round his judgement."]]}});

L({id:"core-social", title:"Conformity and obedience", refs:"Milgram (1963) · Haslam et al. (2014) · Burger (2009) · Le Texier (2019) · ST II-II q.104 a.5; I-II q.96 a.4; CCC 1903, 2242", mins:24,
outcomes:["Explain normative and informational influence","Describe Milgram's studies, their variations and what later research adds","Explain why the Stanford Prison Experiment can't bear the weight put on it","Explain engaged followership and minority influence","Read a famous study critically","Explain the limits of obedience and the duty to refuse"],
sections:[
 {h:"Which line is longer?", body:`Seven people sit round a table. 'Which of these three lines is as long as the first?' It's child's play. The first says *B*. It's obviously *C*. The second says B. So does the third. You're the last, and you don't know that the others are actors.

In **Solomon Asch's** studies people gave the wrong answer about *a third of the time*. Three in four did so at least once. And: most answers were *right*, even under that pressure, and one person in four never gave way. The textbooks tend to forget that half.

**Two reasons for going along.**

- **Normative**: I don't want to stand out. (I say B and see C.)
- **Informational**: Perhaps they know something I don't. (I begin to doubt my eyes.)

**One ally changes everything.** If a single other person gave the right answer, conformity fell by about three-quarters. It helped even when the ally wore thick glasses and plainly couldn't see well. Remember this in a staff meeting. You needn't win. It's often enough to be *the second*.

Conformity isn't stupidity. Most of the time others *do* know: which queue is moving, which mushrooms not to eat. It's higher where harmony is prized.`},
 {h:"Milgram's machine", body:`New Haven, 1961, while Eichmann stood trial in Jerusalem. A man in a grey coat asks you to test someone's memory. For every mistake you press a switch, 15 volts more each time. From the next room come groans, then screams, then silence. You turn round. 'The experiment requires that you continue.'

**26 of 40** went to the last switch, 450 volts. (There were no shocks. The victim was an actor.) Experts had guessed one in a thousand.

**That figure is from one version of about two dozen.** Taking together 21 conditions with 740 people, **43.6%** went to the end (Haslam et al., 2014). And it ranged from nobody to nearly everybody.

- Victim in the *same room*: fewer. Teacher must *press his hand* on the plate: fewer still.
- Orders by *telephone*: many fewer. Some only pretended to press.
- *Two* scientists who disagree: none.
- *Others refuse*: only one in ten goes on.

In 2006 Jerry Burger repeated it up to 150 volts, the point at which the victim first asks to be let out, and stopped there for ethical reasons. Obedience was only slightly lower than 45 years before (Burger, 2009).`},
 {h:"What does it really show?", kind:"ev", body:`**'People blindly follow orders'** is the usual moral. Look closer.

- They weren't blind. They sweated, argued, laughed nervously. Of the four scripted prods the last was the only real order: *'You have no other choice, you must go on.'* It was the one that **worked least**. In Burger's repeat nobody who got as far as that sentence went on.
- Alex **Haslam** and Stephen **Reicher** therefore speak of **engaged followership**. People went on because they *identified* with science, and thought they were serving something important. That's more disturbing than blind obedience. Harm is done most thoroughly by those who believe that it's *good*.
- Many had doubts whether it was real. Those who fully believed in the shocks tended to stop *earlier*.
- People were deceived and distressed, and some weren't told the truth for months. It would not be allowed today.

**The Stanford Prison Experiment** (1971) is even better known: students play guards and prisoners, and within days the guards become sadists. *Situations make monsters.* Thibault **Le Texier** (2019) went through the archives. The guards had been *told* how to be harsh. Data were collected selectively. One prisoner later said that he had acted his breakdown in order to get out. When British psychologists ran a similar study with proper observation, the guards *didn't* slide into tyranny; they couldn't agree on how to use their power (Reicher & Haslam, 2006).

Don't cite Stanford as an experiment. Cite it as a lesson in how a good story outruns its evidence.`},
 {h:"The ones who refuse", body:`Every one of these studies has them, and for years nobody asked them anything.

Who refuses? No single type. Some features recur. They **see the victim** as a person, and *speak to him*. They **speak up early**; the longer one waits, the harder it gets, since each step justifies the last. They **say it aloud** ('I won't do this') and don't only think it. And they often have an **example** in mind: a grandmother, a teacher, a faith.

**How a minority wins.** Serge Moscovici showed that a few can move the many if they're **consistent**, confident, reasonable, and not in it for gain. Majorities change what people *say*. Minorities change, more slowly, what they *think*. In October 1955 some 2,000 women went to the Union Buildings to protest against passes. In August 1956 some 20,000 stood there.

**A whistle-blower** needs more than courage. He needs *evidence*, an *ally*, a *lawyer*, and people who'll still sit with him at lunch. South Africa's **Protected Disclosures Act 26 of 2000** offers some protection, on paper. Babita Deokaran, who had exposed corruption in Gauteng's health department, was shot outside her home in 2021. We owe such people more than admiration.`},
 {h:"The replication crisis, in brief", kind:"ev", body:`In 2015 a hundred published studies were repeated. Of the originals **97%** had been 'significant', of the repeats **36%**. Effects were half as large (Open Science Collaboration, 2015).

**Why?** Small samples; publishing only what 'worked'; and testing many things until something came out (**p-hacking**). Mostly not fraud, but hope.

**What changed**: announcing the analysis in advance (**preregistration**), large samples, open data, and many laboratories working together. You've met the results in this module: ego depletion gone, dissonance shaken, actor and observer nearly gone, while contact, conformity and the self-serving bias still stand.

It isn't a scandal that a science corrects itself. It would be one if it didn't. *A student who has learned to ask 'How big was the sample, and has anyone done it again?' has learned most of what there is.*`},
 {h:"Rehearse your sentence", kind:"pr", body:`Refusing is a *skill*, and those who've practised can do it.

Write down one sentence for each and say it aloud:

- *Someone tells a joke about a colleague that isn't funny.* ('I don't get it. Can you explain it?' works surprisingly well.)
- *Your boss asks you to backdate a form.* ('I'm not able to do that. Shall I ask someone how we can put it right?')
- *Friends want to drive home drunk.* ('Give me the keys. You can be angry tomorrow.')
- *A supervisor wants you to alter a report.* ('I'd need that in writing.')

And decide *now*, on a quiet evening, what you'd never do whoever asked. In the room it's too late to look for the line.`}
],
theo:{h:"We ought to obey God rather than men", body:`One might suppose that the Church is on the side of the man in the grey coat. *Obey your superiors!* Aquinas holds that obedience is indeed a virtue, since without it no school, hospital or army could last a day. Then he asks: *must one obey in all things?*

**No** (ST II-II q.104 a.5). There are two reasons why a subject need not obey.

1. **A higher authority says otherwise.** If the emperor commands one thing and God another, one must disregard the first. The apostles before the court: 'We ought to obey God, rather than men' (Acts 5:29).
2. **The matter isn't his to command.** Then comes a passage, borrowed from the pagan Seneca, that must have startled a feudal world: slavery doesn't fall on the *whole* man. 'His body is subjected and assigned to his master but his soul is his own.' In what concerns the inner movement of the will we are bound to obey *God alone*. And since by nature all men are equal, not even in matters of the body such as marriage may a master command.

So **no one can hand over his conscience**. 'I was only following orders' was no defence in the 13th century either.

**Unjust laws.** A law against the common good, or beyond the lawgiver's power, or with unfair burdens, is among the 'acts of violence rather than laws', and doesn't bind in conscience, except perhaps to avoid scandal or disorder. A law against *God's* law must *not* be obeyed at all (I-II q.96 a.4). Martin Luther King quoted Aquinas on exactly this from a cell in Birmingham. The Catechism puts it as a duty: the citizen is 'obliged in conscience' not to follow directives that go against the moral order or fundamental rights (CCC 2242).

**Franz Jägerstätter** was an Austrian farmer with three small girls. In 1943 he refused to fight for Hitler. His priest, his bishop and his neighbours all told him: *think of your family; it isn't your responsibility; it won't change anything.* It didn't. He was beheaded in August. In 2007 he was beatified, with his widow Franziska, aged 94, sitting in the cathedral. Milgram's experiment has a proper *control condition*, and it's called the martyrs.

**How does one get such a spine?** Not by courage alone. **Haslam** says that we follow those with whom we identify. Precisely. The question isn't *whether* you identify, but *with whom*. Someone who kneels before God daily has already settled who's in the room when the grey coat speaks.

**And the obedient?** Most of us aren't Jägerstätter. We pressed some switch, or stood by. The Catechism counts among our sins the evil in which we *co-operated*: by ordering, advising, praising, *or by not hindering it* when we had a duty to (CCC 1868). It isn't said to crush us. Peter denied three times beside a fire because of what a servant girl might think. He was asked three times beside another fire: *Do you love me?* And then he was given the sheep to feed.`,
 terms:[["Obedience","The virtue of following a legitimate superior in what is rightly his to command."],["Unjust law","A command against the common good, justice or God's law; it doesn't bind in conscience."],["Conscientious objection","Refusing on grounds of conscience to do what one is ordered."],["Cooperation in evil","Taking part in another's wrongdoing by act, approval or silence."]],
 read:"ST II-II q.104 a.1, a.5–6; ST I-II q.96 a.4; CCC 1868–1869, 1897–1904, 2242–2243"},
terms:[["Normative influence","Going along in order to be accepted."],["Informational influence","Going along since others may know better."],["Obedience","Doing what an authority orders."],["Agentic state","Milgram's idea that people see themselves as instruments."],["Engaged followership","Harming because one identifies with the cause or leader."],["Demand characteristics","Cues that tell participants what is expected of them."],["Minority influence","How a consistent few change the many."],["Preregistration","Publishing the plan of analysis before seeing the data."],["P-hacking","Trying analyses until one is significant."]],
sources:`Asch, S.E. (1956) Studies of independence and conformity. *Psychological Monographs*, 70(9), 1–70.

Burger, J.M. (2009) Replicating Milgram: would people still obey today? *American Psychologist*, 64(1), 1–11. doi:10.1037/a0010932.

Haslam, N., Loughnan, S. & Perry, G. (2014) Meta-Milgram: an empirical synthesis of the obedience experiments. *PLoS ONE*, 9(4), e93927. doi:10.1371/journal.pone.0093927.

Haslam, S.A. & Reicher, S.D. (2012) Contesting the 'nature' of conformity. *PLoS Biology*, 10(11), e1001426. doi:10.1371/journal.pbio.1001426.

Le Texier, T. (2019) Debunking the Stanford Prison Experiment. *American Psychologist*, 74(7), 823–839. doi:10.1037/amp0000401.

Reicher, S. & Haslam, S.A. (2006) Rethinking the psychology of tyranny: the BBC prison study. *British Journal of Social Psychology*, 45(1), 1–40. doi:10.1348/014466605X48998.

` + A.lessons["core-social"].sources,
mem:{keys:[["One ally","A single dissenter cuts conformity by about three-quarters"],["43.6%","Obedience across 21 Milgram conditions, from none to nearly all"],["The soul is his own","No one can hand over his conscience (II-II q.104 a.5)"]],
 cards:[["What are the two kinds of social influence behind conformity?","Normative (to be accepted) and informational (others may know better)."],["What does 'engaged followership' add to Milgram's account?","People harmed because they identified with the scientist's cause, not because they blindly obeyed orders."],["Why shouldn't the Stanford Prison Experiment be cited as evidence?","Guards were instructed to be harsh, data were selective, and careful later work didn't find the same."],["In what may no human being command another, according to Aquinas?","In the inner movement of the will, where we're bound to obey God alone (II-II q.104 a.5)."]]}});

L({id:"soc-groups", track:"core", title:"Groups, crowds and leaders", refs:"Karau & Williams (1993) · Janis (1972) · Reicher (1984) · Tuckman (1965) · ST II-II q.47 a.10; I q.96 a.4; CCC 1879–1885, 1905–1912", mins:22,
outcomes:["Explain social facilitation and social loafing","Explain polarisation and groupthink, and how to prevent them","Correct the myth of the mindless mob","Describe what good leaders do","Run a group so that it thinks better than its members","Explain the common good, subsidiarity and structures of sin"],
sections:[
 {h:"Better and worse together", body:`Cyclists ride faster against each other than against the clock. Norman **Triplett** noticed it in 1898, and it became one of social psychology's first experiments. But pianists make *more* mistakes in front of an audience. Which is it?

**Robert Zajonc's** answer: the presence of others *arouses* us, and arousal strengthens whatever comes *most easily*. If you can do it in your sleep, an audience helps (**social facilitation**). If you're still learning, it hurts. So *study alone, rehearse in company*, and revise in the hall in which you'll write.

**Now put people on one rope.** In 1913 Max **Ringelmann** found that eight men pulling together don't pull eight times as hard. Partly it's coordination. Partly it's **social loafing**: I pull less, since no one can tell. It shows up in 78 studies, across tasks and cultures (Karau & Williams, 1993), somewhat less in women and in Eastern cultures.

**It goes away when**

- each contribution can be *seen*;
- the task *matters* and is interesting;
- the group is *small*;
- the members care about each other.

You now know how to run a group assignment. Give everyone a *named* piece.`},
 {h:"How groups go wrong", body:`**Polarisation.** One might expect discussion to bring people to the middle. It moves them *further out*, in the direction in which they were already leaning. Cautious people come out more cautious, angry ones angrier. We hear more arguments on our own side, and we want to be a little better at it than the average member. An online group in which everybody agrees is a machine for producing extremists out of moderates.

**Groupthink** (Irving **Janis**, 1972). He studied disasters such as the Bay of Pigs. The signs: a feeling of being invulnerable; 'We're the good ones'; doubts not spoken; pressure on whoever does; *mind-guards*, who shield the leader from bad news; and silence taken for consent. As a complete theory it has had mixed support. As a list of warnings to hang on the boardroom wall it's excellent.

**Shared information bias.** Groups talk about what *everyone* already knows. The one fact known only to the cleaner, or to the youngest nurse, isn't mentioned, or is mentioned once and dropped. It's often the one that mattered.

**What helps**

- The *leader speaks last*.
- Everyone *writes down* his view before anyone talks.
- Someone is *given the job* of disagreeing (better still, find someone who really does).
- A **pre-mortem**: 'It's a year from now and this has failed. Why?'
- Ask the quietest person by name.`},
 {h:"The myth of the mad crowd", kind:"ev", body:`Gustave **Le Bon** wrote in 1895 that in a crowd a man descends several rungs on the ladder of civilisation. He sinks into a primitive mass mind. Generals, policemen and dictators liked the book. *Deindividuation* theory gave it a scientific dress: anonymity takes the brakes off.

**Look at real crowds.** Stephen **Reicher** studied a riot in Bristol in 1980. It wasn't mindless at all. The crowd attacked *certain* targets, the police and banks above all, and mostly left local shops and houses alone. It directed the traffic. People didn't *lose* identity. They *shifted* from 'I' to 'we', and followed the norms of that *we* (**social identity**).

So it depends on *who 'we' is*. Anonymity makes people *more* like their group, for good or ill. In studies in which anonymous participants were dressed as *nurses*, they grew gentler.

**In emergencies** crowds mostly **don't panic**. In the London bombings of 2005 strangers underground helped one another, shared water, and queued. People who die in crushes die mostly from bad *planning*, not from selfishness. Calling it a *stampede* blames the dead.

**For South Africa**: a protest that turns violent usually has a history of not being heard, and often a moment at which policing treated everyone as the enemy and so made them one. That *explains*. It doesn't *excuse* a man who burns a library, still less one who burns a neighbour.`},
 {h:"Leaders", body:`**Great Man or right moment?** Traits help a little (extraversion, conscientiousness, intelligence). The situation counts for more. Which *style*?

- **Autocratic**: fast; good in a fire; resented afterwards.
- **Democratic**: slower; better morale, and work that goes on when the leader's out of the room.
- **Laissez-faire**: nobody knows what's going on.

**Transformational** leaders give people a reason and see each one as a person. **Servant leadership** (Robert Greenleaf) asks: *do those served grow as persons?* **Social identity** research puts it more sharply. Leaders succeed when they're seen as *one of us*, *doing it for us*, and *making us into something*. That's true of Mandela in a Springbok jersey in 1995. It's also true of demagogues. *Influence isn't yet goodness.*

**Power** changes those who hold it. They interrupt more, listen less, and see others less as persons. Good leaders know this and build in someone who may tell them the truth.

**How a group grows** (Bruce Tuckman): **forming** (polite), **storming** (Who's in charge here?), **norming** (how we do things), **performing**, **adjourning**. If yours is quarrelling in week three, it isn't sick. It's in week three.`},
 {h:"Run the next meeting", kind:"pr", body:`Whether it's a parish council, a class project or a family:

1. **One question**, written at the top. ('What do we do about the youth group?' not 'Youth'.)
2. **Two silent minutes** in which everyone writes.
3. **Go round once**, the youngest or newest first. No comments yet.
4. *What do any of us know that hasn't been said?*
5. **Pre-mortem**, five minutes.
6. **Who does what by when?** By name.
7. **Stop on time.**

Then watch who has spoken. In a well-known study a *group's* performance depended less on its cleverest member than on whether people took *turns* and could read one another's faces (Woolley et al., 2010; how large this is remains disputed).`},
 {h:"The Thomistic lens", kind:"th", body:`Why have leaders at all? Aquinas asks whether, if nobody had ever sinned, some would still have been in charge. Not as *masters over slaves*, he says; that came with sin. But yes, as those who direct *free* people toward their own good or the common good. Life together needs someone to look after what is common, for 'many, as such, seek many things, whereas one attends only to one' (ST I q.96 a.4). So authority isn't a necessary evil. It's a *service* that free people need, and the test of it is the word *free*.`}
],
theo:{h:"The common good, and sin that has grown walls", body:`**More than the sum.** What's a family *for*? A choir? A country? The modern answer is: for its members, who each get something out of it. An older answer: for the *common good*, something that no one can have alone and everyone has more of when it's shared. A song, peace, a language, trust. When I give you my bread I have less. When I sing with you I have more.

The Church defines it as the sum of those conditions of social life that let groups and individuals reach their fulfilment more fully and easily (CCC 1906). It has three parts: respect for *persons*, *wellbeing and development*, and *peace* (1907–1909).

**Two ways to destroy it.** One puts the individual above everything, and there's nobody left to sing with. The other sacrifices the individual to the group: *it's better that one man should die for the people*. That sentence is in the Gospel. Caiaphas says it.

**Subsidiarity** (CCC 1883) is one of the most useful ideas that the Church has ever given to organisational psychology. What a smaller group can do for itself, a larger one mustn't take from it, but should *help*. It's Vygotsky for societies. Do for people what they can't do; do *with* them what they nearly can; and keep your hands off what they can. It holds for the state and the family, for bishop and parish, and for a mother and a boy with a shoelace.

**Structures of sin.** Can a *system* be sinful? Only persons sin. But sins *settle*. They become laws, habits, budgets, pay scales, 'how we do things here', until one can do wrong all day by just coming to work. The Catechism calls them 'structures of sin', the expression and effect of *personal* sins, which 'lead their victims to do evil in their turn' (CCC 1869). Apartheid was such a thing. No one now alive drew up the first of those laws, and everyone has lived in the house.

What follows? *Conversion of heart* comes first, and it 'in no way eliminates but on the contrary imposes' the duty of changing the institutions (CCC 1888). Those who only convert hearts leave the walls standing. Those who only pull down walls find the same people building new ones.

**Babel and Pentecost.** Scripture has two pictures of a crowd. At **Babel** they've one language and one project, *let us make our name famous*, and end by not understanding one another. It's the first case of groupthink on record. At **Pentecost** a crowd from every nation hears *each in his own tongue*. The Spirit doesn't make them the same. He makes them *understand*. Peter gets up and speaks, and they don't become a mob. They ask: 'What shall we do?' (Acts 2:37).

**He who leads.** 'He that will be first among you, shall be your servant' (Matthew 20:27). Then he took a towel. It remains the least imitated leadership seminar in history.`,
 terms:[["Common good","The conditions of social life that let persons and groups flourish (CCC 1906)."],["Subsidiarity","Larger bodies should support and not replace smaller ones (CCC 1883)."],["Structures of sin","Institutions that express personal sins and draw others into them (CCC 1869)."],["Solidarity","Commitment to one another's good."]],
 read:"ST I q.96 a.4; ST II-II q.47 a.10; ST I-II q.90 a.2; CCC 1868–1869, 1877–1889, 1905–1912"},
terms:[["Social facilitation","Doing easy things better, and hard ones worse, before others."],["Social loafing","Working less when one's effort can't be seen."],["Group polarisation","Discussion moves a group further in its first direction."],["Groupthink","Wish for agreement that crowds out judgement."],["Deindividuation","The older idea that people lose themselves in crowds."],["Social identity model of crowds","People shift from personal to shared identity and its norms."],["Pre-mortem","Imagining failure in advance in order to find its causes."],["Transformational leadership","Leading by purpose and care for each person."],["Forming, storming, norming, performing","Tuckman's stages of a group."]],
sources:`Drury, J. (2018) The role of social identity processes in mass emergency behaviour. *European Review of Social Psychology*, 29(1), 38–81.

Haslam, S.A., Reicher, S.D. & Platow, M.J. (2020) *The New Psychology of Leadership*. 2nd edn. London: Routledge.

Janis, I.L. (1972) *Victims of Groupthink*. Boston: Houghton Mifflin.

Karau, S.J. & Williams, K.D. (1993) Social loafing: a meta-analytic review and theoretical integration. *Journal of Personality and Social Psychology*, 65(4), 681–706.

Reicher, S.D. (1984) The St Pauls' riot. *European Journal of Social Psychology*, 14(1), 1–21.

Tuckman, B.W. (1965) Developmental sequence in small groups. *Psychological Bulletin*, 63(6), 384–399.

Woolley, A.W. et al. (2010) Evidence for a collective intelligence factor in the performance of human groups. *Science*, 330(6004), 686–688. doi:10.1126/science.1193147.

Zajonc, R.B. (1965) Social facilitation. *Science*, 149(3681), 269–274.`,
mem:{keys:[["Study alone, rehearse in company","Arousal helps what's easy and harms what's new"],["Crowds","They don't lose identity; they shift to 'we'"],["Sin with walls","Structures of sin come from persons and draw others in (CCC 1869)"]],
 cards:[["When does an audience improve performance?","When the task is easy or well learned; it harms new or difficult ones."],["Name three ways to prevent groupthink.","Leader speaks last, everyone writes a view first, someone is appointed to disagree, or a pre-mortem."],["What did Reicher find in the St Pauls riot?","The crowd chose its targets and kept to norms; it acted from a shared identity, not mindlessly."],["What is subsidiarity?","A larger body should support a smaller one and not take over what it can do itself (CCC 1883)."]]}});
});
