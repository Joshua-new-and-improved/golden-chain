A.pack("academy", A => {
/* PSY 301 at degree depth, part 1. S(id, h) reuses a section already checked in an earlier pass. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "clinical", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"path-models", title:"What is a mental disorder? Models and classification", refs:"Wakefield (1992) · Engel (1977) · Kotov et al. (2017) · Stein et al. (2008) · ST I q.48 a.3; I-II q.10 a.3", mins:25,
outcomes:["Define mental disorder and criticise each criterion","Compare the DSM-5-TR and ICD-11 with dimensional and network alternatives","Explain biological, psychological and sociocultural models and their integration","State how common mental disorders are in South Africa","Trace changing explanations of madness from antiquity to today","Explain evil as privation and use it to think about disorder"],
sections:[
 S("path-models", "Defining abnormality"),
 {h:"A short history of explanations", body:`Three kinds of explanation have competed for as long as there are records.

- **Supernatural**: possession, curse, punishment.
- **Natural**: something wrong in the body. Hippocrates (5th century BC) insisted that epilepsy was no more 'sacred' than other illnesses and blamed the brain. Galen's theory of four **humours** lasted fifteen centuries.
- **Moral and psychological**: something wrong in a life, in learning or in relationships.

The Middle Ages are often painted as an age of witch-burning. In fact most medieval physicians and theologians took natural causes seriously, and hospitals run by religious orders took in the mad; the great witch-hunts came *later*, in the 16th and 17th centuries. In the late 18th century Philippe Pinel in Paris and the Quaker William Tuke in York replaced chains with **moral treatment**: kindness, order and work. The asylums that followed grew vast and grim. After 1950, medicines, scandal and human-rights campaigns led to **deinstitutionalisation**, often without the community care that was promised.

South Africa has its own warning. In 2016, 144 psychiatric patients died after the Gauteng health department moved them from **Life Esidimeni** homes to unlicensed NGOs to save money. No theory of madness excuses a failure of care.`},
 S("path-models", "Classification"),
 S("path-models", "Causal models"),
 {h:"How common are they here?", kind:"ev", body:`The **South African Stress and Health** study interviewed 4,351 adults across the country. **30.3%** had met criteria for a disorder at some point: anxiety disorders 15.8%, substance use disorders 13.4%, mood disorders 9.8% (Stein et al., 2008). Substance use disorders were unusually common by world standards, and began earliest (median age 21).

The survey is now two decades old and left out psychosis and dementia. No national study has replaced it. So quote it, with its date.

One figure should trouble every student: only about one in four people with a disorder had sought *any* treatment in the past year.`},
 S("path-models", "New frameworks"),
 S("path-models", "In the clinic"),
 S("path-models", "When the body binds reason")
],
theo:{h:"What is wrong with 'something wrong'? Evil as privation", body:`To say that something is *disordered*, we need some idea of *order*. This is where philosophy enters, whether invited or not.

**Aquinas's definition.** Evil isn't a thing. It is a **privation**: the absence of a good that *ought to be there*. Not every absence counts. A man isn't badly off because he lacks a deer's speed or a lion's strength. But 'the privation of sight is called blindness' (ST I q.48 a.3), because eyes are *for* seeing.

**Compare Wakefield.** He says that a disorder is a *harmful dysfunction*: a mechanism failing to do what it is *for*, with harm as a result. It is nearly the same analysis, seven centuries later. Both need the idea of **natural function**. Remove that idea, and 'disorder' comes to mean only 'what we dislike'. That is how dissidents came to be declared insane in the Soviet Union, and how American doctors in the 1850s could call the wish of enslaved people to escape a *disease* ('drapetomania').

**What follows**

- A disorder is something wrong *with* a good nature, not a different or worse nature. The person remains good, and the illness is a lack *in* that good (ST I q.48 a.3–4).
- **Suffering isn't always disorder.** Grief is love meeting loss. To feel nothing would be the privation.
- **Disorder isn't always sin.** Aquinas separates the evil we *suffer* (**evil of pain**) from the evil we *do* (**evil of fault**) (I q.48 a.5). Illness belongs to the first. When a mind is ill, the second may be lessened or absent.
- **Healing is restoration**: helping a power to do again what it is for.

**Demons?** The Church believes that evil spirits exist, and is slow to see them. The Catechism requires that, before an exorcism, it be made certain that one is dealing with 'the presence of the Evil One, and not an illness' (CCC 1673). The normal path runs through a doctor. A Catholic who tells a person with psychosis that he only needs deliverance is acting *against* the Church's own rule.`,
 terms:[["Privation","The lack of a good that ought to be present, as blindness in the eye."],["Natural function","What a power or part is for."],["Evil of pain and evil of fault","What we suffer; what we do wrong (ST I q.48 a.5)."],["Major exorcism","A solemn rite, performed only by a priest with the bishop's permission after illness has been excluded."]],
 read:"ST I q.48 a.1–5; ST I-II q.10 a.3; CCC 309–311, 1673"},
terms:[["Harmful dysfunction","Wakefield's definition: failure of a natural function that causes harm."],["Categorical classification","A person has the disorder or hasn't."],["Comorbidity","Two or more disorders together."],["Diathesis–stress model","Disorder arises when stress exceeds a person's vulnerability."],["Biopsychosocial model","Engel's integration of biological, psychological and social levels."],["RDoC","Research framework of dimensions from genes to behaviour."],["HiTOP","A hierarchy of symptom dimensions based on how symptoms go together."],["Network model","Symptoms that cause and sustain one another."],["Deinstitutionalisation","Moving care from large hospitals to the community."],["Lifetime prevalence","The share of people who have ever had a condition."]],
sources:A.lessons["path-models"].sources + `

Stein, D.J. et al. (2008) Lifetime prevalence of psychiatric disorders in South Africa. *British Journal of Psychiatry*, 192(2), 112–117. doi:10.1192/bjp.bp.106.029280.`,
mem:{keys:[["Wakefield","Disorder = harmful dysfunction: a natural function failing, with harm"],["South Africa","30.3% lifetime prevalence; substance use unusually common"],["Aquinas","Evil is the privation of a good that ought to be there (I q.48 a.3)"]],
 cards:[["What are the two parts of Wakefield's definition?","A factual part (failure of a natural function) and an evaluative part (harm by social values)."],["How do HiTOP and DSM differ?","HiTOP groups symptoms on dimensions by how they co-occur; the DSM uses categories with thresholds."],["Why isn't lacking a lion's strength an evil for a man, while blindness is?","Evil is the privation of a good that ought to be there; sight is due to the eye, a lion's strength isn't due to man."],["What must be established before a major exorcism?","That one is dealing with the presence of evil and not with an illness (CCC 1673)."]]}});

L({id:"anx-what", title:"Anxiety disorders: nature and causes", refs:"Hettema et al. (2001) · Clauss & Blackford (2012) · Clark (1986) · ST I-II q.41–44; II-II q.19", mins:23,
outcomes:["Distinguish fear, anxiety and anxiety disorder","Describe the main anxiety disorders and tell them apart","Explain genetic, temperamental, brain and learning factors","Explain the cognitive models of panic, social anxiety and worry","Explain Aquinas's kinds of fear, including the fear of the Lord"],
sections:[
 {h:"Fear, anxiety and disorder", body:`**Fear** is the alarm for a danger that is *here*: the heart pounds, muscles tense, and we fight, flee or freeze. **Anxiety** is preparation for a danger that *may come*: tension, vigilance, worry. **Panic** is the fear alarm going off when nothing is there.

All three are gifts. A person without fear wouldn't live long. Anxiety becomes a **disorder** when it is out of proportion to the real danger, lasts (usually six months or more), and costs the person something: a course, a friendship, sleep, freedom.

**South Africa.** Anxiety disorders are the commonest mental disorders here: 15.8% of adults at some time in life (Stein et al., 2008). They start early, tend to last, and are treated late.`},
 {h:"The disorders", body:`- **Generalised anxiety disorder**: worry about many things, hard to control, with tension, fatigue, irritability and broken sleep. *'What if…?'*
- **Panic disorder**: repeated *unexpected* attacks, a surge of fear that peaks within minutes with palpitations, breathlessness, dizziness and a sense of dying or going mad, followed by fear of the next one.
- **Agoraphobia**: avoiding places where escape would be hard or help far away, such as taxis, queues, open spaces, being out alone.
- **Social anxiety disorder**: fear of being watched and judged, *because I'll show it, and they'll think less of me*. It isn't shyness, which is a temperament and often a pleasant one.
- **Specific phobia**: animals, heights, storms, injections, flying.
- **Separation anxiety disorder** and **selective mutism**, mostly in children. A child who speaks freely at home and never at school isn't being stubborn.

**Telling them apart.** Ask *what* is feared. In a crowded mall: 'I'll have a heart attack' (panic), 'I won't get out' (agoraphobia), 'They're all looking at me' (social), 'Someone will hurt me, like last time' (PTSD), 'I'll catch something' (OCD). The place is the same. The fear isn't.`},
 {h:"Why some people?", kind:"ev", body:`- **Family and genes.** Close relatives of someone with an anxiety disorder have 4 to 6 times the usual odds. Twin studies put heritability at about 43% for panic disorder and 32% for generalised anxiety (Hettema et al., 2001). So most of the difference between people isn't genetic.
- **Temperament.** About 15% of small children show strong **behavioural inhibition**: they freeze or cling at anything new. In a meta-analysis of seven studies, they had more than *seven times* the odds of later social anxiety disorder (OR 7.59) (Clauss & Blackford, 2012). Many of them never develop it. Gentle, steady encouragement to approach, rather than rescue or force, seems to help.
- **Brain.** The **amygdala** detects threat quickly and roughly; the **prefrontal cortex** and **hippocampus** check, and place it in context. In anxiety the alarm is sensitive and the checking weaker. These are differences of degree.
- **Learning.** Direct conditioning, watching a frightened parent, and hearing warnings.
- **Life.** Threat and unpredictability, especially in childhood. *Loss* tends to bring depression, *danger* anxiety.
- **Society.** Crime, debt, insecure work and academic pressure aren't 'in the mind'.`},
 {h:"How fear is learned: a century of argument", body:`**Watson and Rayner** (1920) paired a white rat with a loud noise until a baby known as Little Albert cried at the rat. By today's standards it was unethical, and it was badly reported. But it launched the idea that phobias are *conditioned*.

**Mowrer** (1947) added the second half. Fear is *learned* by association (classical conditioning) and *kept* by avoidance, because avoiding brings relief (operant conditioning). This is **two-factor theory**.

**The problems.** Many people with phobias recall no frightening event, and many who had one developed no phobia. So the theory grew.

- **Rachman's three pathways**: direct experience, *watching* someone else's fear, and being *told*.
- **Preparedness** (Seligman): we acquire fear of snakes, heights and strangers more easily than of cars and plugs, though the plugs kill more.
- **History matters.** A child bitten after years of happy play with dogs is partly protected; one bitten at the first meeting isn't. Whether the event could be *controlled* matters as well (Mineka & Zinbarg, 2006).

**Barlow's triple vulnerability** (2000) puts it together: (1) an inherited tendency to strong emotion; (2) an early sense that life can't be predicted or controlled; (3) a specific lesson about *what* to fear, such as 'bodily sensations are dangerous' or 'people will laugh'. The first two explain why someone becomes anxious at all. The third explains *which* disorder.`},
 {h:"What keeps it going", body:`**Attention** goes to threat first. **Interpretation** takes the ambiguous as dangerous. **Avoidance** prevents the test. Beyond this, each disorder has its own circle.

- **Panic** (David Clark, 1986): sensation → 'I'm dying' → fear → more sensation.
- **Social anxiety** (Clark and Wells): attention turns inward, the person sees an imagined film of a blushing fool, and misses the friendly faces outside.
- **Worry** (Thomas Borkovec): verbal worry keeps vivid *images* of disaster, and the fear they carry, at arm's length. So it is rewarded. It also feels responsible: 'If I stop worrying, it'll happen.' Since nearly all feared things don't happen, worry gets the credit.

**Safety behaviours** (sitting by the door, rehearsing sentences, carrying tablets 'just in case') quietly protect every one of these circles.`},
 {h:"Watch your own", kind:"pr", body:`Pick something that makes you moderately anxious. Fill in four lines:

- *What exactly do I fear will happen?*
- *How likely is it, honestly, out of 100?*
- *What do I do to prevent it?*
- *What has that stopped me from finding out?*

The fourth line is where change begins.

If anxiety is taking over your days, you deserve more than a worksheet. Student Counselling is free to UP students, and the UP Student Careline is 0800 747 747.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas's map of fear is remarkably precise. Its object is 'a future evil, difficult and irresistible' (ST I-II q.41 a.2). We fear most what is *great*, *near* and *sudden*. Fear contracts the body, makes the voice and limbs tremble (q.44 a.1, a.3), and, when intense, disturbs thought so much that a person 'can find no counsel' (q.44 a.2 ad 2). Modest fear helps us act with care (q.44 a.4). He had seen the curve that Yerkes and Dodson drew six centuries later.`}
],
theo:{h:"Which fear is the beginning of wisdom?", body:`Scripture says 'Fear not', over and over. It also says that 'the fear of the Lord is the beginning of wisdom' (Psalm 110:10). Aquinas untangles this by asking what each fear *is afraid of* (ST II-II q.19 a.2).

- **Worldly fear**: I turn from God because I'm afraid of losing comfort or approval. This is the disordered one.
- **Servile fear**: I turn to God because I'm afraid of punishment. It is the fear of a servant. It's a beginning, and it can be good as far as it goes.
- **Initial fear**: some of both, in a person who is growing.
- **Filial fear**: I'm afraid of *offending* or being separated from someone I love. It is the fear of a good son or daughter.

As charity grows, servile fear shrinks, 'perfect charity casteth out fear' (1 John 4:18). Filial fear *grows*, because the more you love, the more you'd hate to wound (II-II q.19 a.9–10). In heaven it remains as pure reverence.

**Why it matters clinically.** Many anxious believers live entirely in servile fear, and think that this is holiness. Their God is a security camera. The gift of the Holy Spirit called **fear of the Lord** isn't that. It is awe with its hand in its Father's. A good question for such a client, or for oneself, is: *When you imagine God looking at you, what is his face like?*

**Is anxiety a sin?** The feeling isn't; a passion isn't praised or blamed in itself (ST I-II q.24 a.1; CCC 1767). Christ himself 'began to fear and to be heavy' (Mark 14:33). An anxiety disorder is an illness of the powers that feel fear. God doesn't ask people with anxiety to feel calm. He asks them to trust him, shaking if need be, and to accept help.`,
 terms:[["Servile fear","Turning to God through fear of punishment."],["Filial fear","Fear of offending one who is loved; it grows with charity."],["Fear of the Lord","A gift of the Holy Spirit: reverent awe before God."],["Worldly fear","Fear of losing created goods that turns one from God."]],
 read:"ST I-II q.41 a.2; ST I-II q.44 a.1–4; ST II-II q.19 a.2, a.9–10; ST I-II q.24 a.1; CCC 1767, 1831"},
terms:[["Two-factor theory","Fear is learned by association and kept by avoidance (Mowrer)."],["Triple vulnerability","Barlow: inherited, general psychological and specific psychological vulnerability."],["Fear, anxiety, panic","Response to present danger; anticipation of danger; alarm without danger."],["Behavioural inhibition","A temperament of wariness toward the new."],["Agoraphobia","Fear of places where escape or help would be difficult."],["Amygdala","A brain structure central to detecting threat."],["Attentional bias","Noticing threat before anything else."],["Cognitive avoidance","Using worry or distraction to keep feared images away."],["Heritability","The share of differences in a population linked to genes."],["Selective mutism","Consistent failure to speak in some settings despite speaking in others."]],
sources:`Barlow, D.H. (2000) Unraveling the mysteries of anxiety and its disorders from the perspective of emotion theory. *American Psychologist*, 55(11), 1247–1263. doi:10.1037/0003-066X.55.11.1247.

Mineka, S. & Zinbarg, R. (2006) A contemporary learning theory perspective on the etiology of anxiety disorders. *American Psychologist*, 61(1), 10–26. doi:10.1037/0003-066X.61.1.10.

Clark, D.M. (1986) A cognitive approach to panic. *Behaviour Research and Therapy*, 24(4), 461–470.

Clauss, J.A. & Blackford, J.U. (2012) Behavioral inhibition and risk for developing social anxiety disorder. *JAACAP*, 51(10), 1066–1075. doi:10.1016/j.jaac.2012.08.002.

Hettema, J.M., Neale, M.C. & Kendler, K.S. (2001) A review and meta-analysis of the genetic epidemiology of anxiety disorders. *American Journal of Psychiatry*, 158(10), 1568–1578. doi:10.1176/appi.ajp.158.10.1568.

Stein, D.J. et al. (2008) *British Journal of Psychiatry*, 192(2), 112–117. doi:10.1192/bjp.bp.106.029280.

American Psychiatric Association (2022) *DSM-5-TR*. World Health Organization (2022) *ICD-11*.`,
mem:{keys:[["Ask what is feared","Same mall, five fears, five disorders"],["Inhibited toddlers","About 7.6 times the odds of later social anxiety; many never develop it"],["Two fears of God","Servile (punishment) shrinks with love; filial (offending) grows"]],
 cards:[["How do fear and anxiety differ?","Fear responds to danger that is present; anxiety prepares for danger that may come."],["Why does worry persist, according to Borkovec?","It keeps vivid frightening images at a distance and seems to prevent what wouldn't have happened anyway."],["What is behavioural inhibition?","A temperament of freezing or clinging at the new, a strong risk factor for social anxiety."],["What is filial fear?","The fear of offending or losing someone loved; it grows with charity (ST II-II q.19)."]]}});

L({id:"anx-assess", title:"Assessing anxiety", refs:"DSM-5-TR · GAD-7 · Cultural Formulation Interview · ST II-II q.30 a.1; I-II q.14 a.3", mins:20,
outcomes:["Take a focused history of an anxiety problem","Carry out a functional analysis of a recent episode","Exclude medical causes and recognise danger signs","Use measures suitably in South African settings","Write a formulation of an anxiety case","Explain mercy as the root of good listening"],
sections:[
 {h:"Six questions to open", body:`- *Tell me about the last time it happened.* A particular moment is worth ten summaries.
- *What went through your mind? What was the worst thing that could have happened?*
- *What did you feel in your body?*
- *What did you do then?* Listen for escape, avoidance and safety behaviours.
- *What does this stop you doing?* Work, study, church, sleep, love.
- *When did it begin, and what was going on in your life then?*

Then widen: earlier episodes, family history, trauma, low mood, alcohol, cannabis, coffee, medicines, and always thoughts of suicide. About half of people with one anxiety disorder also have another, or depression.

**People hide avoidance.** They don't say 'I avoid lifts'. They say 'I prefer the stairs'. Ask: *What would you do differently next week if the fear were simply gone?*`},
 {h:"Slow the film down: functional analysis", kind:"pr", body:`Take one episode and go through it frame by frame, using **A–B–C**.

- **A, antecedents**: where, when, who, what sensation or thought came first?
- **B, behaviour**: thoughts, feelings, actions.
- **C, consequences**: what happened next? What did the action *spare* you?

**Example.** Naledi, 19, leaves a lecture. *A*: the lecturer begins asking questions around the room; her heart thumps. *B*: 'I'll go red and stammer. Everyone will see I don't belong here'; she packs up and goes. *C*: relief in the passage, then shame; she borrows notes; next week she sits by the door.

The relief explains why it will happen again. The thought explains what treatment must test. The words 'I don't belong here' tell you that this isn't only about blushing.`},
 S("anx-assess", "Rule out the body first", {body:`Some illnesses look like anxiety: an overactive thyroid, asthma, heart rhythm problems, low blood sugar, anaemia, inner-ear disorders, and, rarely, an adrenal tumour. So can substances: too much caffeine or energy drink, stimulants, some asthma pumps, cannabis, and *withdrawal* from alcohol or sedatives, which can be dangerous.

**Send someone to a doctor promptly** if there's chest pain on effort, fainting, a first attack after about 45, weight loss, fever or fits. Someone can have panic attacks *and* heart disease.

But don't let testing become the problem. One careful medical examination reassures. The seventh keeps the fear alive.`}),
 {h:"Naledi, worked through", body:`After the first interview, a student psychologist writes this.

**Presenting problem.** Fear of being asked to speak in class; leaves early or stays away; has missed two tests. Worst fear: 'They'll see that I don't belong at this university.'

**Predisposing.** A cautious child; mother 'also shy'. First in her family to study. Teased at school for her English.

**Precipitating.** In March a lecturer corrected her pronunciation and the class laughed.

**Perpetuating.** She leaves (relief); she watches her own face from the inside; she borrows notes, so no one notices she's struggling; she is alone on weekends and has time to replay it.

**Protective.** Determined; close to an aunt; sings in the church choir (*sings*, before three hundred people, without fear).

**What to notice**

- The choir shows that the fear isn't of being *seen*. It is of being *judged as not belonging*. That is also a social fact, and not only a thought error. Has anyone at the university made her welcome?
- **Differential.** Not panic disorder: attacks come only when she's watched. Not generalised anxiety: worries keep to this theme. Depression? Low since April, so *ask again*. Autism? Friendships at home are easy. No.
- **Hypothesis to test**: 'If she stays, and speaks once, she'll find that nobody laughs, and that the voice in her head is louder than the room.'

**Share it with her.** 'This is how I've understood it so far. What have I got wrong?' A formulation belongs to two people.`},
 {h:"Measures, and their limits", kind:"cl", body:`The **GAD-7** has seven short questions and tracks general anxiety. The **PDSS** is for panic, the **SPIN** or **LSAS** for social anxiety, and the **SCARED** for children. Structured interviews (MINI, SCID-5) improve diagnostic reliability.

**In South Africa** ask three things: has it been translated *and tested* in this language? Is the cut-off right for this population? Does 'being on edge' mean anything in the person's idiom? In isiZulu and isiXhosa distress is often told through the heart: a *sore*, *heavy* or *frightened* heart. Learn the words your clients use.

**Bodily and spiritual presentations.** Many people first bring headaches, burning feet or 'high blood', or say that they're bewitched. Don't argue. Ask what they think is causing it, what they've tried, who else they've seen. An explanation you've been *told* is one you can work with.`},
 S("anx-assess", "Formulation"),
 {h:"The Thomistic lens", kind:"th", body:`An assessment is a kind of **counsel** (*consilium*), and Aquinas says that counsel properly means several people sitting together, because in particular, uncertain matters there are many circumstances that one person easily misses and several can see (ST I-II q.14 a.3). The client is one of the several. She is the expert on her own life. An interview in which only one person takes counsel is an interrogation.`}
],
theo:{h:"Mercy: a heart that aches with another's", body:`Techniques of interviewing can be learned in a year. What makes them *safe* is something older.

**The word.** Following St Augustine, Aquinas defines **mercy** as 'heartfelt sympathy for another's distress, impelling us to succour him if we can'. *Misericordia* comes from *miserum cor*, a heart made sorrowful by another's sorrow (ST II-II q.30 a.1).

**Two halves.** Note both parts of the definition. *Sympathy* alone is a feeling that may drown us, and *help* alone may be cold. Mercy is feeling that turns into help, governed by reason (a.3). That is the difference between empathy that burns people out and compassion that sustains them. Aquinas adds that we grieve over another's trouble as our own either because love makes us one with them, or because we know that the same could happen to us (a.2). So the proud, who think themselves beyond misfortune, lack mercy. To have known fear oneself is a qualification.

**God first.** Mercy belongs to God above all. In him there is no sorrow, but there is supremely the *work* of mercy, driving out distress (ST I q.21 a.3). The Catechism, too, speaks of Christ's compassion for all who suffer, so close that he identifies himself with them: 'I was sick and you visited me' (CCC 1503).

**Listening as a work of mercy.** To *comfort the sorrowful* and *counsel the doubtful* are spiritual works of mercy (II-II q.32 a.2). The first gift to an anxious person is usually neither. It is unhurried attention: the sense that someone can hear the worst of it and not be afraid.

**A small examination** before you see someone: *Am I here to be helpful, or to be thought helpful? Am I listening, or waiting? If this were my sister, what would I want for her?*`,
 terms:[["Mercy","Sympathy for another's distress that moves us to help, ruled by reason."],["Counsel (consilium)","Inquiry about what to do, best made together."],["Works of mercy","Seven bodily and seven spiritual ways of helping others."]],
 read:"ST II-II q.30 a.1–4; ST I q.21 a.3; ST I-II q.14 a.3; CCC 1503, 2447"},
terms:[["Functional analysis","Examining what comes before and after a behaviour to see what maintains it."],["Antecedent","What comes immediately before a behaviour."],["Medical mimic","A physical illness that resembles a mental disorder."],["GAD-7","A seven-item measure of general anxiety."],["Idiom of distress","A culture's way of expressing suffering."],["Explanatory model","A person's own account of what is wrong and why."],["Structured interview","A diagnostic interview with set questions."],["Perpetuating factor","What keeps the problem going."]],
sources:A.lessons["anx-assess"].sources + `

Foxcroft, C. & de Kock, F. (eds) (2023) *Introduction to Psychological Assessment in the South African Context*. 6th edn. Cape Town: Oxford University Press Southern Africa.`,
mem:{keys:[["Start with","'Tell me about the last time it happened'"],["A–B–C","Antecedent, behaviour, consequence; relief explains the repeat"],["Mercy","Sympathy that moves us to help, governed by reason (II-II q.30)"]],
 cards:[["What does the C in a functional analysis reveal?","What the behaviour achieves, usually relief, and so why it's repeated."],["When does an anxious person need a doctor promptly?","Chest pain on effort, fainting, a first attack after about 45, weight loss, fever or fits."],["What is an explanatory model?","The person's own account of what is wrong, what caused it and what would help."],["What two elements make up mercy, according to Aquinas?","Heartfelt sympathy for another's distress, and the impulse to help, ruled by reason."]]}});

L({id:"path-ocd", title:"Obsessive-compulsive and related disorders", refs:"Salkovskis (1985) · Öst et al. (2015) · ST I q.79 a.13; I-II q.19 a.5", mins:23,
outcomes:["Define obsessions and compulsions and their common themes","Describe the related disorders","Explain the cognitive model and thought–action fusion","Plan exposure and response prevention","Recognise scrupulosity and work with a priest","Explain conscience, certainty and temptation in Catholic teaching"],
sections:[
 S("path-ocd", "Obsessions and compulsions"),
 {h:"What it feels like", body:`A mother of a newborn is at the sink with a knife. An image flashes: *hurting the baby*. She is horrified. *What kind of person thinks that?* She locks up the knives, won't be alone with him, asks her husband every night whether she's dangerous. She isn't. She is probably among the *least* likely mothers to harm her child. What frightens her is precisely that it is the last thing she'd want.

This is the cruelty of OCD. It goes for what you *love*. The gentle fear violence, the careful fear fire, the devout fear blasphemy. Obsessions are **ego-dystonic**: they feel foreign and unwanted. That distinguishes them from the wishes of someone who truly intends harm, and an assessor must know the difference, since *treating an obsession as a risk* confirms the person's worst fear.

**Shame delays help**, often for many years. So ask everyone kindly: *Do you ever get thoughts that shock you, that you'd never want to act on?*`},
 S("path-ocd", "The related disorders"),
 S("path-ocd", "Why intrusive thoughts stick"),
 S("path-ocd", "Treatment"),
 {h:"Families and reassurance", kind:"cl", body:`Families join the rituals out of love: washing hands on arrival, answering 'Are you *sure* I locked it?' for the fortieth time. This is **family accommodation**. It lowers distress tonight and feeds the illness tomorrow.

Teach a kinder answer. Not 'Don't be silly', and not 'Yes, it's locked', but: *'That sounds like OCD asking. I love you, and I'm not going to answer it. Shall we have tea?'* Agree on it together *beforehand*.

**Try it.** Rate how much you'd like *certainty* that you didn't make an error in the last message you sent. Now don't check. Watch what the urge does over ten minutes.`},
 S("path-ocd", "Scrupulosity"),
 S("path-ocd", "Conscience and certainty")
],
theo:{h:"Scruples: when conscience is ill", body:`*Scrupulus* is Latin for a small sharp stone, the kind that gets into a sandal. Every step hurts, and the stone is tiny.

**Conscience isn't a feeling.** Aquinas calls it an *act*: applying what we know to what we've done or are about to do (ST I q.79 a.13). Feeling guilty isn't the same as being guilty. A smoke alarm that goes off for toast isn't telling you about fire. It is telling you about the *alarm*.

**Thoughts aren't sins.** Classical moral theology distinguishes three steps:

- **suggestion**: a thought or image arrives (no sin);
- **delight**: it pulls at us (not yet sin, if unwanted);
- **consent**: the will freely says yes. *Only here* can there be sin.

In OCD the thought is not only not consented to, it is *hated*. Horror at a blasphemous thought is evidence of love of God.

**How certain must I be?** Not absolutely. For practical life **moral certainty** is enough. Pastoral theologians such as St Alphonsus Liguori, who suffered from scruples himself, gave the scrupulous person strong permissions: act *against* the doubt; treat doubtful sins as *no* sins; don't repeat confessions; obey one wise confessor even when you feel he hasn't understood. A scrupulous person who follows these isn't being lax. Lax people don't worry about being lax.

**An erroneous conscience binds** (I-II q.19 a.5), but a *scrupulous* conscience isn't a judgement at all. It is a fear dressed as a judgement. One is bound to follow conscience, not anxiety.

**St Ignatius of Loyola** confessed the same sins over and over, and was tempted to despair, until he resolved not to confess past sins again. He later wrote rules about scruples for others. St Thérèse of Lisieux suffered from them for more than a year. If you do, you're in good company, and there is a way out.

**For priests and therapists together.** The confessor sets *one* clear rule ('Monthly, five minutes, nothing doubtful'). The therapist helps the person to bear the uncertainty. Neither gives reassurance on demand. It is the most effective partnership of clergy and clinic there is.`,
 terms:[["Scruple","An unfounded fear of sin; from the Latin for a small sharp stone."],["Suggestion, delight, consent","The three stages of temptation; only consent can be sin."],["Moral certainty","Certainty that excludes reasonable doubt; enough for acting."],["Lax conscience","The opposite error: judging something lawful without sufficient reason."]],
 read:"ST I q.79 a.13; ST I-II q.19 a.5; ST I-II q.74 a.8; CCC 1776–1794; St Ignatius, Spiritual Exercises 345–351"},
terms:[["Obsession","A recurrent, unwanted thought, image or urge that causes distress."],["Compulsion","A repeated act or mental ritual meant to reduce distress or prevent harm."],["Ego-dystonic","Felt as foreign to oneself and one's values."],["Thought–action fusion","Believing that thinking something is like doing it or makes it likelier."],["Inflated responsibility","Believing one must prevent every possible harm."],["Family accommodation","Relatives taking part in or making room for rituals."],["Exposure and response prevention","Meeting triggers without performing the ritual."],["Body dysmorphic disorder","Preoccupation with a flaw that others barely see."],["Scrupulosity","OCD with religious or moral themes."]],
sources:A.lessons["path-ocd"].sources + `

Ignatius of Loyola (1548) *Spiritual Exercises*, nos 345–351.`,
mem:{keys:[["The cruelty of OCD","It attacks what you love; obsessions are unwanted"],["ERP","Meet the trigger, don't do the ritual, let uncertainty be"],["Three steps","Suggestion, delight, consent; only consent can be sin"]],
 cards:[["What does ego-dystonic mean?","The thought feels foreign and contrary to the person's values, unlike a real intention."],["What is thought–action fusion?","The belief that having a thought is as bad as acting on it or makes it more likely."],["How should a family respond to reassurance-seeking?","Kindly, without answering the doubt: name it as OCD and turn to something else, as agreed beforehand."],["How certain must one be before acting?","Morally certain: beyond reasonable doubt, not beyond every doubt."]]}});

L({id:"ptsd-what", title:"Trauma and PTSD: nature and causes", refs:"Atwoli et al. (2013) · Koenen et al. (2017) · Brewin et al. (2000) · ST I q.78 a.4; I-II q.37 a.1", mins:23,
outcomes:["Describe PTSD, acute stress disorder and complex PTSD","Compare trauma and PTSD in South Africa with other countries","Explain who develops PTSD and why","Explain the brain and memory theories of PTSD","Explain moral injury","Relate lament and the Cross to traumatic suffering without explaining it away"],
sections:[
 S("ptsd-what", "Trauma is common"),
 S("ptsd-what", "The core features"),
 {h:"Who develops it?", kind:"ev", body:`In surveys of 24 countries, **3.9%** of people had had PTSD at some time, and **5.6%** of those exposed to trauma. Half of the cases lasted a long time. In poorer countries fewer than one in four sought any treatment (Koenen et al., 2017).

**What raises the risk?** A meta-analysis of 14 risk factors found that things *during and after* the event, its severity, **lack of social support** and further stress, mattered somewhat more than what the person brought to it, such as earlier trauma or psychiatric history (Brewin et al., 2000).

Read that again as a neighbour rather than a student. What people do *afterwards* is among the strongest influences on whether a person recovers. Being believed, being accompanied, being brought a meal: these are not extras.

**What the event was** matters as well. Harm done *deliberately by other people*, especially sexual violence, carries more risk than accidents or disasters. In South Africa **witnessing** violence carried unusual risk (Atwoli et al., 2013), perhaps because so much of it happens in public, and near home.`},
 {h:"How trauma stays present", body:`- **Fear conditioning.** Sights, sounds and smells that were there become alarms. A braai can bring back a fire.
- **Memory.** Chris Brewin's **dual representation** theory: under extreme stress, vivid *sensory* memory is stored strongly, while the *contextual* memory (where, when, 'and then it ended') is stored weakly. So the past returns as *now*, without a date.
- **Meaning.** 'The world is dangerous; I'm helpless; I'm to blame.' Trauma may shatter beliefs that a good life rested on.
- **Brain.** The amygdala is over-active, the medial prefrontal cortex is less able to quiet it, and the hippocampus, which supplies context, is on average smaller. Studies of twins suggest that a smaller hippocampus is partly a *vulnerability* rather than a wound.
- **Body.** Some people become numb and unreal rather than frightened. This is **dissociation**, the freezing of a creature that can't fight or flee. Many survivors of rape reproach themselves for not having struggled. *Freezing isn't consent.* It's a reflex.`},
 {h:"When the danger isn't over", body:`The very name *post*-traumatic assumes that it's finished. In the 1980s South African clinicians, among them Gill Straker, who counselled young activists hiding from the police, saw that for many people it wasn't. They spoke of **continuous traumatic stress**. Gillian Eagle and Debra Kaminer (2013) have revived the idea for places with gang wars, xenophobic attacks or violent homes.

**It changes the questions.**

- Is this vigilance a symptom or good sense? A mother in Hanover Park who makes her children sleep on the floor isn't 'hypervigilant'.
- Treatment that says 'You're safe now' would be a lie. The first task is to tell *real* danger from *remembered* danger, and to build what safety there is.
- The treatment for some of it is *policing, housing and justice*, not therapy.

**Complex PTSD** describes something related but different: the mark left by long, inescapable harm, often in childhood and by people who should have protected one. To the usual symptoms it adds trouble in managing feelings, a settled sense of being worthless, and difficulty in being close to anyone. ICD-11 recognises it; DSM-5-TR doesn't list it separately.

**A whole people?** Trauma can be shared and handed down: through silence, fear, harsh discipline, poverty. The **Truth and Reconciliation Commission** gave some of it a public hearing. Many who testified felt honoured. Many also said that telling, without repair, wasn't enough. Both are worth remembering in a consulting room.`},
 S("ptsd-what", "Moral injury"),
 {h:"What helps a friend", kind:"pr", body:`- **Believe them.** The first response is remembered for life.
- **Don't press for details.** 'You can tell me as much or as little as you like.'
- **Don't explain it.** Not 'Everything happens for a reason'.
- **Give back control.** Offer choices: 'Shall I stay, or fetch your sister?'
- **Be there on ordinary days**, in week six, when everyone else has gone.
- **After sexual assault**, medical care within 72 hours matters. Offer to go with them.

**If this is you.** What happened wasn't your fault, and what you feel now isn't weakness. In South Africa: GBV Command Centre 0800 428 428, SADAG 0800 567 567, emergencies 112 or 10111.`},
 S("ptsd-what", "The Thomistic lens")
],
theo:{h:"The Cross doesn't explain. It accompanies.", body:`**The temptation to explain.** Job's friends did one thing right: they sat with him in silence for seven days. Then they began to *explain*, and God was angry with them. The New Testament never gives survivors a theory of why it happened to *them*. When the tower of Siloam fell and killed eighteen people, Jesus refused the idea that they were worse than others (Luke 13:4).

**What Aquinas does say.**

- God doesn't will evil. He *permits* it, being able to bring good even out of evil (ST I q.2 a.3 ad 1; q.19 a.9; CCC 311). 'Permits' isn't 'plans for your benefit'. No one should tell a raped woman that God meant it for good.
- Much evil comes from *human freedom*. God has bound himself to that gift. The guilt is the offender's.
- What good God may draw out of it is usually not visible for a long time, and it isn't for bystanders to announce.

**Christ and trauma.** He was betrayed, stripped, mocked, tortured in public, and abandoned. He 'began to grow sorrowful and to be sad' (Matthew 26:37). He asked for company, and his friends slept. He cried out that God had forsaken him. So a survivor who feels all this isn't far from Christ. She is where he was.

**Holy Saturday.** Between Good Friday and Easter there is a day on which nothing seems to happen. God is silent, and the disciples lock the door. Christians tend to hurry past it. Trauma is a long Holy Saturday, and the Church's task is to *keep watch there*, not to shout 'Alleluia' through the keyhole. The descent into hell means that there is no place so dark that Christ hasn't been in it (CCC 632–635).

**Then, gently, hope.** The risen Christ didn't reproach his frightened friends. He came through locked doors, said 'Peace be to you', and *showed them his wounds*.`,
 terms:[["Permission of evil","God allows evil without willing it, able to draw good from it."],["Lament","Prayer that brings grief and protest to God."],["Holy Saturday","The day of Christ in the tomb; the Church's silence and waiting."],["Descent into hell","Christ's going down to the dead to free them (CCC 632–637)."]],
 read:"ST I q.2 a.3; ST I q.19 a.9; ST III q.15 a.5–6; CCC 309–314, 632–637; Job 2:11–13; Psalm 87"},
terms:[["Acute stress disorder","Similar symptoms from three days to a month after trauma."],["Re-experiencing","Intrusive memories, nightmares or flashbacks."],["Hypervigilance","Constant scanning for danger."],["Conditional risk","The chance of PTSD among those exposed to a trauma."],["Dual representation","Brewin's theory of separate sensory and contextual trauma memories."],["Dissociation","Disconnection of awareness, memory, identity or perception."],["Tonic immobility","Involuntary freezing under extreme threat."],["Continuous traumatic stress","The effect of living under danger that is real and hasn't ended."],["Moral injury","Lasting harm from acts that violate deep moral beliefs."],["Post-traumatic growth","Positive change some report after struggling with trauma; never to be demanded."]],
sources:A.lessons["ptsd-what"].sources + `

Brewin, C.R., Andrews, B. & Valentine, J.D. (2000) Meta-analysis of risk factors for posttraumatic stress disorder. *Journal of Consulting and Clinical Psychology*, 68(5), 748–766. doi:10.1037/0022-006X.68.5.748.

Eagle, G. & Kaminer, D. (2013) Continuous traumatic stress: expanding the lexicon of traumatic stress. *Peace and Conflict: Journal of Peace Psychology*, 19(2), 85–99. doi:10.1037/a0032485.

Kaminer, D. & Eagle, G. (2010) *Traumatic Stress in South Africa*. Johannesburg: Wits University Press.

Koenen, K.C. et al. (2017) Posttraumatic stress disorder in the World Mental Health Surveys. *Psychological Medicine*, 47(13), 2260–2274. doi:10.1017/S0033291717000708.`,
mem:{keys:[["Most recover","About 5.6% of those exposed develop PTSD worldwide; 3.5% in South Africa"],["Afterwards matters","Lack of support is among the strongest risks"],["Freezing","A reflex, not consent"]],
 cards:[["Which factors predict PTSD somewhat more strongly: before, or during and after?","During and after: severity, lack of social support and further life stress (Brewin et al., 2000)."],["What is the dual representation theory?","Sensory trauma memory is stored strongly and context weakly, so the past returns as if it were now."],["What is moral injury?","Lasting guilt, shame and loss of trust after acts that violate deep moral beliefs."],["What does it mean that God 'permits' evil?","He doesn't will it, but allows it and can draw good from it; it doesn't mean he planned the harm."]]}});

L({id:"dep-what", title:"Depression: nature and causes", refs:"Tomlinson et al. (2009) · Kendler et al. (1999) · Howard et al. (2019) · ST I-II q.35–39; II-II q.20", mins:24,
outcomes:["Describe major depressive disorder, persistent depression and prolonged grief","Distinguish sadness, grief, depression, acedia and the dark night","Summarise the epidemiology of depression in South Africa","Explain genetic, stress, cognitive, behavioural and inflammatory accounts","Explain why depression is commoner in women","Explain Aquinas on sorrow and Christ's own sorrow"],
sections:[
 {h:"What depression is", body:`Sadness visits everyone. **Major depressive disorder** is different in depth, breadth and duration. In summary: for at least two weeks, most of the day, nearly every day, there is **low mood** or **loss of interest and pleasure** (*anhedonia*), together with several other changes:

- sleep and appetite, too little or too much;
- energy; movement slowed or restless;
- concentration and decisions;
- worthlessness or excessive guilt;
- thoughts of death.

It may look like tears. Often it looks like *nothing*: a flat face, a silent phone, dishes in the sink. In men it may look like anger, drink or overwork. In children, irritability and stomach-aches. In older people, complaints about memory. In many South Africans, pain.

**Varieties**: with **melancholic** features (no pleasure in anything, worse in the morning, early waking); with **psychotic** features; with **peripartum onset**, around pregnancy and birth; **persistent depressive disorder**, milder but lasting two years or more, so that people think it's their character.`},
 {h:"What it isn't", body:`- **Grief.** In grief, pain comes in *waves*, tied to memories of the dead, and warmth and even laughter are possible between them. Self-worth usually survives. In depression the grey is constant and the self is the target. The two can occur together. **Prolonged grief disorder** describes intense yearning that stays disabling: for at least a year in adults in DSM-5-TR, six months in ICD-11.
- **Bipolar depression.** It may look identical *today*. Only the history tells.
- **Burnout**: exhaustion and cynicism tied to work. It can slide into depression.
- **Acedia** and the **dark night** are discussed tonight.

**Codes.** ICD-11: single episode 6A70, recurrent 6A71, dysthymic disorder 6A72, prolonged grief disorder 6B42. DSM-5-TR: F32, F33, F34.1.`},
 {h:"How common?", kind:"ev", body:`In the national survey **9.7%** of South African adults had had major depression at some time, and 4.9% in the past year. Rates were higher in women and in people with little education. More than **90%** of those affected said that it had impaired their lives (Tomlinson et al., 2009).

**Women** are affected about twice as often as men from puberty onward. No single cause explains it. Candidates include hormones, more sexual abuse and domestic violence, more poverty and unpaid care, a more ruminative style of coping, and men's reluctance to say so. Men die by suicide more often, so 'men get less depressed' may partly mean 'men tell fewer people'.`},
 {h:"Causes", kind:"ev", body:`- **Genes**: heritability about **37%** (Sullivan et al., 2000), lower than for bipolar disorder. A study of 807,553 people found 102 genetic variants, each of tiny effect, many of them concerned with synapses in the prefrontal cortex (Howard et al., 2019).
- **Stress.** In the month of a serious life event, the odds of an episode were about **5.6** times higher. By comparing identical twins, the researchers estimated that about two-thirds of the link is *causal*; the rest arises because vulnerable people also drift into more stressful lives (Kendler et al., 1999). **Humiliation** and **entrapment** are especially depressing.
- **Thinking**: Beck's triad; **learned helplessness** and hopelessness (Seligman, Abramson): 'It's my fault, it's always like this, it spoils everything'; and **rumination**, which of six coping styles in 114 studies had the strongest link with psychopathology (Aldao et al., 2010).
- **Behaviour**: withdrawal and loss of reward.
- **Body**: disturbed stress hormones (the HPA axis), sleep, and in some people low-grade **inflammation**. The simple story of 'low serotonin' isn't supported.
- **Relationships and society**: isolation, conflict, unemployment, hunger.

These aren't rival theories. They're strands of one rope.`},
 {h:"The great theories, side by side", body:`**Freud** (1917): in *Mourning and Melancholia* he noticed that the mourner's *world* has become poor, while in melancholia it's the *self*. He thought that anger at a lost person had been turned inward. The mechanism is doubtful. The observation still helps in telling grief from depression.

**Beck** (1967): early experience lays down **schemas** ('I'm only lovable if I succeed'). They sleep until an event wakes them. Then the **negative triad** (self, world, future) runs of its own accord. *Evidence*: depressed people do think so, and changing it helps. *Doubt*: does the thinking cause the mood, or follow it? Both.

**Seligman**: dogs given shocks that they couldn't escape later didn't try, even when they could: **learned helplessness**. Abramson, Seligman and Teasdale (1978) added *how we explain* bad events: internal, stable and global ('It's me, it's for ever, it's everything'). Forty years later Maier and Seligman (2016) turned the theory round. On the evidence from the brain, passivity is the *unlearned* first response to long hardship. What is *learned* is **control**. So therapy doesn't remove helplessness; it teaches that what I do makes a difference.

**Lewinsohn**: too little rewarding contact with the world.

**Brown and Harris** (1978) went from door to door in Camberwell, London. Severe events led to depression above all in women *without a confiding relationship*, with several young children at home, with no job outside it, or who had lost their mother before the age of eleven. It's a psychology of kitchens and rent. A single person to confide in made a very large difference.

**Which is right?** Ask what each lets you *do*: change a thought, an action, a relationship, a wage.`},
 {h:"A vicious circle, drawn by you", kind:"pr", body:`Think of a low week. Draw five boxes in a ring: *what happened*, *what I told myself*, *what I felt*, *what I stopped doing*, *what that led to*. Which box would be the easiest to change?

**If you're in it now.** Depression tells you that nothing will help and that you're a burden. Those are symptoms, not facts. Tell one person today. UP Student Careline 0800 747 747; SADAG Suicide Crisis Helpline 0800 567 567, both free, day and night.`},
 S("dep-what", "Is depression a spiritual problem?")
],
theo:{h:"Four sorrows, and the sorrow of Christ", body:`Holy people have confused these four, and others have been hurt by it.

**1. Fitting sorrow.** Aquinas treats sorrow as a natural response to a present evil. To be sad at what *is* sad is a sign of a good heart: it shows that one judges and feels rightly (ST I-II q.39 a.1). 'Blessed are they that mourn' (Matthew 5:5).

**2. Depression.** An illness in which the power of sorrow has lost its measure. Aquinas knew sorrow could become so heavy that it 'depresses' the soul, blocks action and harms the body more than any other passion (q.37 a.4). It needs treatment.

**3. Acedia.** The will's weariness with *God's* good. It needs repentance and perseverance.

**4. The dark night.** St John of the Cross describes how God weans a person of prayer from consolations, so that they may love him for himself. He gives signs that distinguish it from 'melancholy or some other humour' (*Dark Night* I.9): the person finds no comfort in the things of God *nor in anything else*; but they keep a painful care about serving God; and they can no longer meditate as before. He himself says that illness may be the cause, or may be mixed in. Practically: in a dark night a person usually goes on functioning, working and loving. In depression, functioning collapses. When unsure, *treat the depression*. God isn't offended by a doctor.

**Christ was sorrowful.** 'My soul is sorrowful even unto death' (Matthew 26:38). Aquinas defends this against those who thought sadness unworthy of a perfect man. There was true sorrow in Christ, without sin and without losing his reason (ST III q.15 a.6). Sadness, even deadly sadness, isn't a lack of faith. The Son of God has felt it.

**What about guilt?** Depression produces guilt as a fever produces heat. A helpful rule: *real* guilt is about something particular, is in proportion, and is relieved by confession. Depressive guilt is about everything, grows on inspection, and comes back an hour after absolution. The first needs a priest. The second needs a priest who'll say, 'This isn't sin, it's your illness. Go and see someone.'`,
 terms:[["Fitting sorrow","Sadness in right measure at a real evil; a mark of right judgement."],["Dark night","A purification of prayer in which consolations are withdrawn (St John of the Cross)."],["Melancholy","The old medical name for depression, thought to come from black bile."],["Consolation and desolation","Felt increase, or loss, of faith, hope and love (St Ignatius)."]],
 read:"ST I-II q.37 a.4; ST I-II q.39 a.1; ST III q.15 a.6; ST II-II q.20 a.4; CCC 2729–2731, 1501"},
terms:[["Anhedonia","Loss of interest and pleasure."],["Melancholic features","Severe depression with lack of reactivity, early waking and morning worsening."],["Persistent depressive disorder","Low mood on most days for two years or more."],["Prolonged grief disorder","Disabling yearning that persists long after a death (a year in DSM-5-TR for adults, six months in ICD-11)."],["Learned helplessness","Giving up after uncontrollable events."],["Rumination","Passive, repetitive focus on distress."],["HPA axis","The hormonal stress system: hypothalamus, pituitary, adrenals."],["Kindling hypothesis","Later episodes needing less stress to start."],["Peripartum depression","Depression beginning in pregnancy or soon after birth."]],
sources:`Abramson, L.Y., Seligman, M.E.P. & Teasdale, J.D. (1978) Learned helplessness in humans: critique and reformulation. *Journal of Abnormal Psychology*, 87(1), 49–74. doi:10.1037/0021-843X.87.1.49.

Brown, G.W. & Harris, T. (1978) *Social Origins of Depression*. London: Tavistock.

Maier, S.F. & Seligman, M.E.P. (2016) Learned helplessness at fifty: insights from neuroscience. *Psychological Review*, 123(4), 349–367. doi:10.1037/rev0000033.

Aldao, A., Nolen-Hoeksema, S. & Schweizer, S. (2010) Emotion-regulation strategies across psychopathology. *Clinical Psychology Review*, 30(2), 217–237. doi:10.1016/j.cpr.2009.11.004.

Howard, D.M. et al. (2019) Genome-wide meta-analysis of depression identifies 102 independent variants. *Nature Neuroscience*, 22(3), 343–352. doi:10.1038/s41593-018-0326-7.

Kendler, K.S., Karkowski, L.M. & Prescott, C.A. (1999) Causal relationship between stressful life events and the onset of major depression. *American Journal of Psychiatry*, 156(6), 837–841. doi:10.1176/ajp.156.6.837.

Sullivan, P.F., Neale, M.C. & Kendler, K.S. (2000) Genetic epidemiology of major depression. *American Journal of Psychiatry*, 157(10), 1552–1562. doi:10.1176/appi.ajp.157.10.1552.

Tomlinson, M. et al. (2009) The epidemiology of major depression in South Africa. *South African Medical Journal*, 99(5 Pt 2), 367–373.

American Psychiatric Association (2022) *DSM-5-TR*. World Health Organization (2022) *ICD-11*. St John of the Cross, *Dark Night of the Soul*, I.9.`,
mem:{keys:[["Two core symptoms","Low mood or loss of pleasure, with other changes, for two weeks or more"],["Causes","Heritability about 37%; serious life events raise the odds about 5.6 times"],["Four sorrows","Fitting sorrow, depression, acedia, dark night"]],
 cards:[["How does grief usually differ from depression?","Grief comes in waves tied to the loss and self-worth survives; depression is constant and attacks the self."],["What did Kendler et al. (1999) estimate about stress and depression?","Serious life events raised the odds about 5.6 times that month, and about two-thirds of the link is causal."],["How can you tell depressive guilt from real guilt?","Real guilt is particular, proportionate and relieved by confession; depressive guilt is global, grows and returns."],["Was Christ ever sorrowful?","Yes, truly, 'even unto death', without sin and without losing the use of reason (ST III q.15 a.6)."]]}});

L({id:"dep-assess", title:"Assessing depression", refs:"PHQ-9 · Cholera et al. (2014) · Mental Health Care Act 17 of 2002 · ST I-II q.38 a.2–3; II-II q.106", mins:20,
outcomes:["Interview for depression in a way that opens conversation","Exclude bipolar disorder, medical illness and substance use","Judge severity and choose a level of care","Use the PHQ-9 properly in South Africa","Explain the kinds of care under the Mental Health Care Act","Explain why being heard relieves sorrow"],
sections:[
 {h:"Opening the door", body:`Depressed people speak slowly, blame themselves, and expect to be a nuisance. So slow down. Leave silences. Ask short questions.

- *How have you been in yourself lately?*
- *What do you still enjoy? When did you last laugh?*
- *What's the worst part of the day?*
- *What have you stopped doing?*
- *What do you find yourself thinking about yourself?*
- *Sometimes when people feel like this they think that life isn't worth living. Has that happened to you?*

Then ask about the beginning (what changed?), earlier episodes and what helped, family history, losses, trauma, alcohol, and what a normal day looks like.

**Don't argue with the darkness.** 'But you have so much to be grateful for' tells her that you haven't understood. 'It sounds as if everything has become very heavy' tells her that you're beginning to.`},
 {h:"Four things not to miss", body:`- **Bipolar disorder.** *Have you ever had a time, for days, when you needed very little sleep, and felt unusually energetic, talkative or irritable, not like yourself?* Ask a relative too.
- **Medical illness**: an underactive thyroid, anaemia, vitamin B12 deficiency, diabetes, HIV, TB, sleep apnoea, chronic pain; medicines such as steroids and some contraceptives. A physical check and basic bloods belong in every first assessment.
- **Alcohol and drugs.** Alcohol is a depressant. Mood often lifts after some weeks without it.
- **Psychosis**: *Have you felt that you deserved punishment, or heard anyone speaking when no one was there?*

And one more: **violence at home**. Ask when alone. Someone who is being hurt doesn't chiefly need a thought record.`},
 {h:"Measuring", kind:"cl", body:`The **PHQ-9** covers the nine symptoms and gives 0 to 27: 5 mild, 10 moderate, 15 moderately severe, 20 severe. In the Johannesburg study, a score of 10 or more caught 79% of cases, and *most positives weren't depressed*. So it opens an interview and doesn't replace one. It serves well for **tracking** the same person over time.

**Item nine** asks about thoughts of death or self-harm. *Never* file a form without looking at it. Any answer above zero needs a conversation the same day.

The **BDI-II**, **HADS** (for people with physical illness) and **EPDS** (around childbirth, used in the Khayelitsha trial) have their own uses.

**Language.** Few African languages have one word for 'depression'. People speak of thinking too much, a sore heart, being finished. Ask what words the person uses, and keep them in your notes.`},
 {h:"How severe, and where to?", body:`Severity depends on the number of symptoms, how strong they are, and above all **function and safety**.

- **Mild**: managing, with effort. Guided self-help, exercise, support; review soon.
- **Moderate**: work, study or home is failing. A psychological therapy or medication.
- **Severe**: hardly functioning, or psychotic, or at high risk. Combined treatment, a psychiatrist, perhaps hospital.

**Under the Mental Health Care Act 17 of 2002**, care may be

- **voluntary**: the person agrees;
- **assisted**: the person can't make an informed decision but *doesn't refuse*;
- **involuntary**: the person can't decide, *refuses*, and is likely to come to or cause serious harm.

Involuntary care requires an application, two independent examinations, a 72-hour assessment and an independent **Review Board**. These steps exist because people were once locked away without them. They protect the patient, and you.`},
 {h:"Mr Botha, worked through", body:`Mr Botha is 58, a retrenched boilermaker from Pretoria West. His daughter brings him because he 'sits in the garage'. He says that he's only tired. PHQ-9: 17. Item nine: 1.

**What you might miss, in order**

1. *Item nine.* You ask at once. 'Sometimes I think that they'd manage better with the insurance.' That is burdensomeness, plainly said. You ask about plans, and whether anything he might use is within reach. He agrees that his brother will take it away and keep it. You write a safety plan together *before anything else*.
2. *His body.* Weight loss, a cough, thirst. You refer him for blood sugar, TB and thyroid tests. Tiredness has many fathers.
3. *Alcohol.* 'A few brandies.' How many? Every day? He has shaking hands in the mornings: he mustn't stop suddenly by himself.
4. *Bipolar?* No past highs, and his daughter agrees.

**Formulation.** A man whose worth was his work (*predisposing*) lost it in June (*precipitating*). He drinks, sleeps by day, has stopped going to church because people ask how he is (*perpetuating*). His daughter, his skill with his hands and an old friend from the shift are still there (*protective*).

**Severity**: moderately severe, with risk. **Plan**: a doctor this week, medication discussed, an appointment in three days, his daughter's number, and one small thing: on Thursday the friend wants help with a gate.

**What made the difference?** Asking the question that he'd hoped someone would ask.`},
 S("dep-assess", "Formulation"),
 {h:"The Thomistic lens", kind:"th", body:`Why does it help merely to *tell* someone? Aquinas gives two reasons that a clinician could use. A pain 'hurts yet more if we keep it shut up', since the soul is fixed on it; speaking spreads attention outward (ST I-II q.38 a.2). And when a friend shares our sorrow, it seems as though others were bearing the burden with us, 'striving, as it were, to lessen its weight'. The better reason, he says, is that we see that we are *loved* (q.38 a.3). A good first interview is already the first treatment.`}
],
theo:{h:"The dignity of the one who is asked", body:`**Being seen.** When Jesus met the woman with the haemorrhage, he could have let her go: she was healed. He stopped a crowd to *look for her* and to hear 'all the truth' (Mark 5:33). She had been ill for twelve years, had 'suffered many things from many physicians', and had spent everything. He called her 'Daughter'. Healing the body took a moment. He gave the *telling* its own time.

**The one who suffers is worth your best.** A depressed person feels worthless, and will watch your face to see whether you agree. The Christian claim isn't that she *feels* precious, or that she's useful. It is that she is **loved into being**. Aquinas says that God's love differs from ours in just this way. We love things because they are good. *God's love makes them good*: it 'infuses and creates goodness' (ST I q.20 a.2). Worth isn't achieved. It's received, and it isn't withdrawn in illness.

**Involuntary care and freedom.** Is it ever right to treat someone against their will? For a Thomist the will is *rational* appetite: it needs a working judgement (ST I-II q.6, q.9). When illness has overpowered judgement, a person's refusal may not be *their* free act but the illness's. Protecting them then serves their freedom, like holding back a sleepwalker. That gives a real ground for involuntary treatment, and sets its **limits**: only when judgement is truly lost, only to prevent serious harm, only as long as needed, with others checking. A bad decision isn't the same as an incapable one.

**Asking about faith.** Try: *Does faith or anything spiritual play a part in your life? Is it a help just now, or has it become hard?* Many depressed believers feel that God has left. Don't correct the feeling. The Psalms let it stand: 'Lord, why castest thou off my prayer: why turnest thou away thy face from me?' (Psalm 87:15). That psalm ends in darkness, without a happy verse. The Church prays it every Friday night, on behalf of those who can say nothing else.`,
 terms:[["Creative love","God's love, which causes the goodness of what it loves (ST I q.20 a.2)."],["Rational appetite","The will: desire that follows judgement."],["Capacity","The ability to understand, weigh and decide."],["Compline","The Church's night prayer."]],
 read:"ST I q.20 a.2; ST I-II q.38 a.2–3; ST I-II q.6 a.1; CCC 1730–1735, 2559; Psalm 87"},
terms:[["PHQ-9","A nine-item measure of depressive symptoms."],["Voluntary, assisted, involuntary care","The three kinds of care under the Mental Health Care Act."],["Review Board","An independent body that reviews assisted and involuntary care."],["Severity","Judged by symptoms, function and safety."],["Medical work-up","Physical examination and tests to exclude bodily causes."],["Psychomotor retardation","Visible slowing of movement and speech."],["Collateral history","Information from someone who knows the person."],["Capacity","Ability to understand, weigh and communicate a decision."]],
sources:`Cholera, R. et al. (2014) *Journal of Affective Disorders*, 167, 160–166. doi:10.1016/j.jad.2014.06.003.

Kroenke, K., Spitzer, R.L. & Williams, J.B.W. (2001) The PHQ-9. *Journal of General Internal Medicine*, 16(9), 606–613. doi:10.1046/j.1525-1497.2001.016009606.x.

Mental Health Care Act 17 of 2002 (South Africa).

American Psychiatric Association (2022) *DSM-5-TR*. Health Professions Council of South Africa: Ethical rules of conduct.`,
mem:{keys:[["Don't miss","Bipolar, medical illness, substances, psychosis, violence at home"],["Item nine","Any answer above zero needs a conversation the same day"],["Three kinds of care","Voluntary, assisted, involuntary, with a Review Board"]],
 cards:[["What single question screens for past hypomania?","'Have you ever had days when you needed little sleep and felt unusually energetic or irritable, not like yourself?'"],["How do assisted and involuntary care differ?","In both the person can't decide; in assisted care they don't refuse, in involuntary care they refuse and serious harm is likely."],["What are the PHQ-9 cut-offs?","5 mild, 10 moderate, 15 moderately severe, 20 severe."],["How does God's love differ from ours, according to Aquinas?","We love things because they're good; God's love makes them good (ST I q.20 a.2)."]]}});

L({id:"path-suicide", title:"Suicide: understanding, assessment and prevention", refs:"WHO (2025) · Franklin et al. (2017) · Stanley et al. (2018) · ST II-II q.64 a.5 · CCC 2280–2283", mins:23,
outcomes:["Describe the scale of suicide and its risk factors","Explain the interpersonal theory","Ask about suicidal thoughts directly and kindly","Explain why prediction fails and what replaces it","Build a safety plan and support people after a suicide","State the Church's teaching on suicide, responsibility and hope"],
sections:[
 S("path-suicide", "A note before you begin"),
 S("path-suicide", "The scale of the problem"),
 S("path-suicide", "The interpersonal theory"),
 S("path-suicide", "Asking is safe"),
 {h:"Why we can't predict, and what to do instead", kind:"ev", body:`A meta-analysis of 365 studies over fifty years reached a humbling result. Every known risk factor, alone, predicted suicidal thoughts and acts only *slightly better than chance*, and prediction hadn't improved in half a century (Franklin et al., 2017).

This doesn't mean that nothing can be done. It means a change of question: from *'What category of risk is this person?'* to ***'What is this person's pain, and what would make the next days safer?'*** Labels such as 'low risk' give false comfort: many of those who die had been given one.

Suicidal states **come and go**, often within hours. That's why time, company and distance from means save lives. It's also why *'He seemed better'* isn't reassurance enough.`},
 S("path-suicide", "Safety planning works"),
 {h:"Those who are left", kind:"cl", body:`After a suicide the family's grief is heavy with questions: *Why? What did I miss?* There may be shame, anger, relief, and silence from neighbours who don't know what to say. The bereaved are themselves at higher risk. Support for them is called **postvention**.

- Say the name of the person who died. Say *'died by suicide'*, not 'committed'.
- 'You couldn't have known what you know now.'
- Keep coming.
- **In schools and parishes**: tell the truth simply, avoid detail about how, don't glorify, don't condemn, and watch over those who were close. Careless reporting can lead to imitation (the **Werther effect**). Stories of people who came through a crisis can protect (the **Papageno effect**).

**For helpers.** Losing a client is one of the hardest things in this work. Tell your supervisor the same day. You'll need care, too.`},
 S("path-suicide", "Life as gift")
],
theo:{h:"What the Church teaches, whole", body:`Half of this teaching, quoted alone, has done harm. Here is all of it.

**1. Life is a gift, held in trust.** We are stewards, not owners, of our lives (CCC 2280). Aquinas gives three reasons why suicide is gravely wrong: it goes against the natural love of oneself, it injures the community to which each of us belongs, and it takes over what belongs to God (ST II-II q.64 a.5). Read the second as good news as well: *you belong. Your death would be a wound in others, whatever the illness tells you.*

**2. Responsibility may be greatly reduced.** The Catechism goes on at once: 'Grave psychological disturbances, anguish, or grave fear of hardship, suffering, or torture' can diminish it (CCC 2282). Aquinas's own principle is that an act done when passion or illness has taken away the use of reason isn't fully voluntary (I-II q.77 a.7). Today we know how often a severely ill mind stands behind a suicide. We shouldn't presume that a person *freely* rejected God.

**3. There is hope.** The Catechism tells us 'not to despair' of the salvation of those who have died this way. God can give them, in ways that only he knows, the chance to turn to him, and the Church prays for them (CCC 2283). They're buried with Mass and prayer. Families who remember a time when this was refused should be told, plainly, that it isn't so now.

**A story often told** of St John Vianney: a widow whose husband had jumped from a bridge stood in despair at the edge of the crowd. The priest, who didn't know her, whispered as he passed: he is saved; between the parapet and the water he had time to make an act of contrition. Whether or not every detail is history, the Church has kept telling it, because it says what she hopes.

**Belonging protects.** Among 89,708 American nurses, those who attended religious services weekly had about a **five-fold lower** suicide rate than those who never did, and the link was strongest among Catholics (VanderWeele et al., 2016). It is an observational study of one group of women, and doesn't prove cause. But a parish is, among other things, a place where someone notices when you don't come. *Be that someone.*

**If you're carrying this yourself**: your life is worth more than you can feel tonight. Tell someone now. SADAG 0800 567 567; UP Student Careline 0800 747 747.`,
 terms:[["Stewardship of life","Life is received from God and held in trust (CCC 2280)."],["Imputability","How far an act can be charged to a person's free responsibility."],["Salutary repentance","Turning to God that leads to salvation."],["Intercessory prayer","Prayer on behalf of others, including the dead."]],
 read:"ST II-II q.64 a.5; ST I-II q.77 a.7; CCC 1735, 2280–2283, 1032"},
terms:[["Suicidal ideation","Thoughts of ending one's life."],["Thwarted belongingness","The painful sense of not belonging."],["Perceived burdensomeness","The mistaken belief that others would be better off without one."],["Acquired capability","Lowered fear of death through painful experience."],["Means restriction","Putting distance between a person in crisis and lethal means."],["Safety plan","A written, collaborative list of steps for a crisis."],["Postvention","Care for those bereaved by suicide."],["Werther and Papageno effects","Harmful imitation after careless reporting; protection from stories of coping."]],
sources:A.lessons["path-suicide"].sources + `

Franklin, J.C. et al. (2017) Risk factors for suicidal thoughts and behaviors: a meta-analysis of 50 years of research. *Psychological Bulletin*, 143(2), 187–232. doi:10.1037/bul0000084.

VanderWeele, T.J. et al. (2016) Association between religious service attendance and lower suicide rates among US women. *JAMA Psychiatry*, 73(8), 845–851. doi:10.1001/jamapsychiatry.2016.1243.`,
mem:{keys:[["Change the question","Not 'what risk category?' but 'what is the pain, and what makes the next days safer?'"],["Safety plan","Signs, coping, people, helpers, professionals, distance from means"],["Hope","We're not to despair of those who have died by suicide (CCC 2283)"]],
 cards:[["What did fifty years of research show about predicting suicide?","Known risk factors predict only slightly better than chance (Franklin et al., 2017)."],["What two states together create the desire for death in the interpersonal theory?","Thwarted belongingness and perceived burdensomeness."],["What is postvention?","Support for those bereaved by suicide, who are themselves at higher risk."],["What does the Catechism say about responsibility and hope in suicide?","Grave psychological disturbance can diminish responsibility, and we should not despair of their salvation (CCC 2282–2283)."]]}});
});
