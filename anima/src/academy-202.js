A.pack("academy", A => {
/* PSY 202 at degree depth: seven lessons on personality. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"pers-psychodynamic", title:"Personality I: Freud", refs:"Freud (1923) · Vaillant (2000) · Shedler (2010) · ST I q.81 a.3; I-II q.24 a.3; CCC 1767–1770", mins:23,
outcomes:["Explain what a theory of personality has to do","Explain Freud's models of the mind and his theory of anxiety","Recognise the main defences and rank them by maturity","Describe the psychosexual stages and judge the evidence","Evaluate Freud fairly: what failed and what lasted","Contrast repression with Aquinas's 'politic' rule over the passions"],
sections:[
 {h:"What is a personality?", body:`Your friend walks down the passage and you know her by her step. You also know what she'd do if she were cheated of ten rand. **Personality** is whatever makes a person *consistently* herself and *different* from others, in how she thinks, feels and acts.

A good theory has to answer five questions.

- **Structure**: what is it made of?
- **Process**: what sets it going?
- **Growth**: how does it come to be?
- **Trouble**: what goes wrong?
- **Change**: how, if at all, can it be mended?

You'll meet four families of theory: *psychodynamic, humanistic, trait, social-cognitive*, and then an African one. Each began with different people in front of it. Freud had distressed adults on a couch, Rogers students in a counselling room, the trait theorists questionnaires, Bandura children in a laboratory. *What you look at decides a great deal of what you see.*

Ask of each: **What is a human being here? What does he most want? Is he free?** That's where theories of personality become philosophy, usually without saying so.`},
 S("pers-psychodynamic", "Freud's model"),
 {h:"Anxiety and the art of not knowing", body:`Freud's lasting idea is that we *hide things from ourselves*, and work hard at it.

A signal of **anxiety** warns the ego that something unbearable is coming up. Three kinds: of real danger; of one's own drives; and of conscience. The ego defends itself.

**George Vaillant** followed Harvard men for decades and put the defences in order of maturity (Vaillant, 2000).

- **Psychotic**: denying plain reality.
- **Immature**: *projection* ('He hates me'), *acting out*, *passive aggression*, *fantasy*.
- **Neurotic**: *repression*, *displacement* (he's shouted at by his boss, and shouts at the dog), *reaction formation* (too nice by half), *rationalisation*, *intellectualisation* (talking about her mother's cancer in percentages).
- **Mature**: *humour*, *altruism*, *sublimation* (anger into a painting, or a tackle), *anticipation*, *suppression*: 'I'll think about that after the exam', *and then doing so*.

Mature defences at forty-seven went with better work, love and health later on, and they didn't depend on class or IQ.

**Repression and suppression.** In the first I don't know that I'm doing it. In the second I decide. Keep that distinction for tonight.`},
 {h:"The stages, and the evidence", kind:"ev", body:`**Psychosexual stages**: oral, anal, phallic, latency, genital. Too much or too little gratification at one of them leaves a **fixation**. In the phallic stage a boy supposedly desires his mother and fears his father (the **Oedipus complex**), and solves it by becoming like him.

**What failed**

- The stages and the Oedipus complex: no good support.
- *Penis envy*: Karen Horney replied that what women envied was *power*, and she had a point.
- The **method**: a handful of cases, reported by the man whose theory they proved, sometimes altered.
- **Falsifiability.** If you agree, he's right. If you object, that's resistance. A theory that can't lose can't win.

**What lasted**

- Most mental life goes on **outside awareness**. Cognitive science has confirmed this, though the unconscious it found is more like a competent clerk than a cellar of monsters.
- **Childhood** matters.
- We're often in **conflict** with ourselves.
- Old relationships are **replayed** in new ones, *transference*.
- **Talking** to someone who listens attentively is a treatment. It descends from him, whatever name it goes by.
- Therapy in his tradition, in modern forms, works about as well as others (Shedler, 2010), with fewer high-quality trials than CBT.`},
 {h:"Catch one", kind:"pr", body:`Defences are easy to see in others. Try *yourself*.

- When did you last insist, *loudly*, that you weren't upset?
- Whom do you find unbearable? What exactly is it about them? Is it anywhere in you?
- What do you joke about most?

Don't attack the defence. Ask what it's *protecting*. That's true of clients as well. One doesn't tear a coat off someone in winter.

**A warning about the word 'defensive'.** 'You're just being defensive' is usually said by someone who's losing an argument.`},
 S("pers-psychodynamic", "Reason's 'political' rule")
],
theo:{h:"Repress, indulge, or befriend?", body:`Freud thought that a person has two choices with a strong desire: **repress** it and fall ill, or **gratify** it as far as society allows. Civilisation is a grim bargain between the two. Many Christians have silently agreed, and chosen the first. Holiness then means a lid on a boiling pot.

Aquinas had a third way, and it's one of the best things he has to give to psychology.

**A free people.** The soul rules the *body* like a master his slave: I will it, and my hand goes up. But reason rules the *passions* 'by a politic and royal power', as one governs free citizens, who 'have nevertheless something of their own, by reason of which they can resist' (ST I q.81 a.3 ad 2). You can't order anger away as you raise your hand. You must *persuade* it: listen, consider whether it has a case, show it more of the picture, and train it over years.

**Passion isn't the enemy.** The Stoics held that every passion is a sickness. Aquinas disagrees. It belongs to the *perfection* of a human being that his passions also move toward the good (I-II q.24 a.3). To do right gladly is better than to do it through clenched teeth. The Catechism repeats it: moral perfection means being moved to the good 'not by his will alone, but also by his sensitive appetite' (CCC 1770).

**Baars and Terruwe.** Two Catholic psychiatrists, Conrad Baars and Anna Terruwe, read Freud with Aquinas in the other hand. They argued that in *healthy* self-control *reason* guides a feeling that has been felt and acknowledged. In **repression** another *emotion*, usually fear, pushes it down before reason has even seen it. Then nobody is governing. It's one mob holding down another. That kind of 'virtue' makes people rigid, scrupulous and tired. They called for *feeling* to be allowed, and then guided.

**In practice**, with anger, desire, envy or grief:

1. **Notice it.** 'I'm furious.'
2. **Name it before God**, without polishing. The Psalms do.
3. **Ask what good it's after.** Every passion is after *some* good. Anger wants justice. Envy wants to matter.
4. **Choose** what to do. Feeling isn't yet consent.

**On guilt.** Freud's superego is the voice of parents taken inside. There is such a voice, and it is *not* conscience. The superego says, 'You're bad and they'll stop loving you.' Conscience says, 'That was wrong; go and put it right.' The first is about being loved. The second is about the good. A great deal of therapy, and of confession, consists in telling them apart.`,
 terms:[["Politic rule","Reason's guidance of the passions as of free subjects (ST I q.81 a.3 ad 2)."],["Repression","Pushing a feeling out of awareness, usually by fear."],["Superego and conscience","The internalised voice of others; reason's judgement of right and wrong."],["Integration","Feelings and reason moving together toward the good."]],
 read:"ST I q.81 a.3; ST I-II q.24 a.1–3; ST I q.79 a.13; CCC 1767–1770, 1776–1778"},
terms:[["Personality","A person's consistent and distinctive ways of thinking, feeling and acting."],["Id, ego, superego","Drives; the realistic self; internalised standards."],["Pleasure and reality principles","Seeking gratification now; adjusting to what is possible."],["Defence mechanism","An unconscious way of protecting oneself from anxiety."],["Sublimation","Turning a drive into something valued."],["Suppression","Deciding to set a feeling aside for now."],["Fixation","Remaining stuck at an early stage."],["Falsifiability","Being open to being shown wrong."],["Transference","Replaying old relationships in new ones."]],
sources:A.lessons["pers-psychodynamic"].sources + `

Vaillant, G.E. (2000) Adaptive mental mechanisms: their role in a positive psychology. *American Psychologist*, 55(1), 89–98. doi:10.1037/0003-066X.55.1.89.

Terruwe, A.A. & Baars, C.W. (1972) *Loving and Curing the Neurotic*. New Rochelle, NY: Arlington House.`,
mem:{keys:[["Mature defences","Humour, altruism, sublimation, anticipation, suppression"],["What lasted","Unconscious processes, conflict, childhood, transference, listening"],["Third way","Not repress or indulge, but govern as free citizens (I q.81 a.3)"]],
 cards:[["How do repression and suppression differ?","Repression is unconscious; suppression is a deliberate decision to set something aside for now."],["Why did critics call Freud's theory unscientific?","It rested on few cases and could explain any outcome, so it couldn't be falsified."],["What does Aquinas mean by reason's 'politic' rule?","Reason governs the passions like free citizens who can resist, so they must be persuaded and trained."],["How do superego and conscience differ?","The superego is the internalised voice of others and fears loss of love; conscience is reason judging what is right."]]}});

L({id:"pers-neofreud", track:"core", title:"Personality II: after Freud", refs:"Jung · Adler · Horney · Winnicott (1965) · Rohrer et al. (2015) · ST II-II q.129 a.3; q.161", mins:22,
outcomes:["Explain Jung's main ideas and judge them","Explain Adler on inferiority and social interest, and the evidence on birth order","Explain Horney's basic anxiety and three movements","Explain object relations and Winnicott's true and false self","Assess the projective and type tests that came from this tradition","Contrast inferiority and superiority with humility and magnanimity"],
sections:[
 {h:"Jung: the shadow in the cellar", body:`**Carl Jung** was to be Freud's crown prince. They broke in 1913, chiefly over whether everything is about sex.

- **Personal unconscious**: my forgotten and rejected things.
- **Collective unconscious**: shared by all humanity, full of **archetypes**, patterns that turn up in myths and dreams everywhere: the hero, the great mother, the wise old man.
- **Persona**: the mask that I show. Necessary; dangerous only if I believe it.
- **Shadow**: what I refuse to see in myself, and so see everywhere else.
- **Individuation**: the task of the second half of life, to become *whole* by making peace with what was left out.

He also gave us **introvert** and **extravert**, which survived better than anything else of his.

**How does it stand?** The collective unconscious can't be tested in the form in which he gave it. Similar myths may arise simply because all people are born, love, fear the dark and die. Yet 'shadow' names something that every honest person recognises. Treat Jung as you would a great novelist: true about much, evidence of little.

**For Christians.** He took religion seriously when his colleagues sneered, and he's popular on retreats. But he treated God as an *image in the psyche*, and put wholeness, *including evil*, in the place of holiness. Read him with that in mind.`},
 {h:"Adler: the child who couldn't keep up", body:`**Alfred Adler** was a sickly boy who nearly died of pneumonia. He came to think that what moves us isn't sex but the wish to *overcome*.

Every child is small in a world of giants, and feels **inferior**. That's normal and useful. We **compensate**. It becomes a *complex* when we give up, or when we cover it with a **superiority complex**, the loud boaster who's afraid.

**What's the cure?** *Gemeinschaftsgefühl*, **social interest**: a feeling of belonging to the human community and wanting to contribute. For Adler this is the very measure of mental health. A neurotic is someone who's always asking, 'How do *I* look?' He told depressed patients, half joking, that they'd be well in two weeks if every day they thought how to please someone.

**Style of life**: by about five each of us has a private story ('I must be first', 'I'm the one who's left out') and interprets everything by it. It's Beck's *schema*, forty years early.

**Birth order.** He claimed that first-borns are responsible, middle ones rebels, and last-borns spoilt. It's a wonderful party game. With 20,186 people from three countries, researchers found **no** lasting effects of birth order on extraversion, stability, agreeableness or conscientiousness, and only a slight advantage in intelligence for the first-born (Rohrer et al., 2015).`},
 {h:"Horney: moving toward, against, away", body:`**Karen Horney** objected that Freud took *Vienna* for human nature. What he put down to biology she put down to culture and to how children are treated.

A child who isn't securely loved develops **basic anxiety**, a feeling of being 'isolated and helpless' in a hostile world. She finds one of three ways of living with it.

- **Toward** people: *If you love me, you won't hurt me.* Pleasing, clinging.
- **Against** people: *If I have power, no one can hurt me.* Controlling, competing.
- **Away** from people: *If I withdraw, nothing can hurt me.*

Healthy people use all three as needed. The troubled have only one.

Behind it stands the **idealised self**, a glorious picture of who I *must* be, with its **tyranny of the shoulds**: *I should never be tired. I should understand everyone. I should have done it already.* The more I hate the actual self, the more I need the picture; the more I need the picture, the more I hate the actual self.

Do you recognise which way *you* move when you're frightened?`},
 {h:"Object relations: the people inside", body:`The next generation dropped drives and looked at **relationships**. An 'object', oddly, means a *person*, as taken into the mind.

**Melanie Klein**: a baby can't yet grasp that the mother who feeds and the mother who doesn't come are *one*. So he **splits**: all good, all bad. Growing up means bearing the truth that the one I love is also the one I'm angry with, which brings guilt and the wish to repair.

**Donald Winnicott**, a children's doctor who had seen thousands of mothers and babies, left phrases that everyone uses.

- **The good-enough mother**, who adapts almost wholly at first, then *fails him in small doses*, so that he can grow.
- **The holding environment**: first arms, then a home, later perhaps a therapist or a parish.
- **The transitional object**: the blanket that is neither me nor you.
- **True and false self.** If a child must constantly fit in with an adult's moods, he learns to *seem*. The false self may be charming and get distinctions. The person inside feels empty and unreal.

This tradition flows straight into attachment theory (Bowlby trained in it), mentalisation, and work with borderline patients.`},
 {h:"Tests from the couch", kind:"ev", body:`**The Rorschach.** Ten ink-blots: 'What might this be?' With careful scoring a few of its scales detect disordered thinking reasonably well. Many others have weak support. It shouldn't be used to decide whether a child has been abused, nor who gets a job.

**The TAT.** 'Tell me a story about this picture.' It has been useful in research on the need to achieve. For individual diagnosis it's more a way of starting a conversation than a measurement.

**The Myers–Briggs** (MBTI) comes from Jung's types and is taken by millions. The problems: people are sorted into *boxes* although nearly everyone is somewhere in the *middle*; a good many get a different type a few weeks later; and it predicts little. It's harmless fun until someone uses it to choose a spouse or an employee.

**Rule.** A test is as good as its evidence, however *true* it feels. Nearly everyone finds a vague description of himself accurate ('You have a great need to be liked, and yet you're critical of yourself'). This is the **Barnum effect**. Horoscopes live on it.`},
 {h:"The Thomistic lens", kind:"th", body:`Adler's insight that social interest measures health has an ancestor. Some people, Aquinas reports, thought that prudence means looking after one's own good. He replies that this is contrary to charity, and also to right reason: whoever seeks the good of the many 'seeks in consequence his own good', since no one can do well without the family, the city or the kingdom (ST II-II q.47 a.10). A person curled in on himself isn't only less good. He is less well.`}
],
theo:{h:"Small and great: the cure for the inferiority complex", body:`Adler saw a seesaw: inferior, superior; crushed, puffed up. He was right that they're two ends of one plank. How does one get *off*?

The tradition has a pair of virtues which at first sight contradict each other.

- **Humility** keeps us from reaching for what's above us (ST II-II q.161 a.1).
- **Magnanimity**, greatness of soul, reaches for great things and thinks itself worthy of them (q.129 a.3).

Isn't one man told to think little of himself, and the other much? Aquinas takes the objection head on, and his answer deserves to be learned by heart (q.129 a.3 ad 4). There are *two things* in a person: something great, which he has *as God's gift*, and something defective, which comes from the weakness of his nature. **Magnanimity** makes him think himself worthy of great things 'in consideration of the gifts he holds from God'. **Humility** makes him think little of himself 'in consideration of his own deficiency'. There's no contradiction, since they look at different things. *A person can be both at once*, and to be well he must.

**Off the seesaw.** The inferior and the superior person make the same mistake: both look at *themselves* and compare. The humble and magnanimous person looks at the *gift* and at the *work*. St Teresa of Ávila said that humility is walking in *truth*. It isn't saying that you're bad at maths when you're good at maths. It's knowing where it came from and what it is for.

**Horney's shoulds.** The idealised self is a small idol with your own face, and it demands sacrifice daily. The Gospel begins somewhere else: 'By the grace of God, I am what I am' (1 Corinthians 15:10). Paul doesn't say 'I am what I ought to be'. Nor does he stop there: 'and his grace in me hath not been void, but I have laboured more abundantly than all they.' Accepted first. *Then* the labour, and it's free.

**True and false self.** Winnicott's compliant child exists in every parish: always helpful, always smiling, and nobody home. God doesn't love the false self, for the simple reason that it doesn't exist. Prayer begins when the mask comes off. Jesus's harshest words were for *hypokritai*, which is the Greek word for *actors*. His gentlest were for people whose mask had been torn off in public.

**The shadow.** Jung said: integrate it. Christians would say: *bring it to light*, which is what an examination of conscience is, and then to someone who can absolve it. What's evil isn't to be made friends with. What was only hidden from shame may turn out to have been a gift.`,
 terms:[["Humility","Truth about one's own limits, especially before God."],["Magnanimity","Reaching for great things in reliance on gifts received."],["Pride","Wanting to be above what one is."],["Hypocrite","From the Greek for an actor: one who plays at being good."]],
 read:"ST II-II q.129 a.3; ST II-II q.161 a.1, a.3; ST II-II q.47 a.10; ST II-II q.162 a.1; CCC 2540, 2559"},
terms:[["Archetype","Jung's inherited pattern of image and meaning."],["Persona and shadow","The mask we show; what we refuse to see in ourselves."],["Individuation","Becoming whole by including what was left out."],["Inferiority complex","Being overwhelmed by a sense of inferiority."],["Social interest","Adler's feeling of community, the mark of health."],["Basic anxiety","Horney's sense of helplessness in a hostile world."],["Splitting","Seeing people as wholly good or wholly bad."],["Good-enough mother","One who adapts and then fails in bearable doses."],["True and false self","The spontaneous self; the compliant mask."],["Barnum effect","Finding vague statements personally accurate."]],
sources:`Adler, A. (1927/1998) *Understanding Human Nature*. Center City, MN: Hazelden.

Horney, K. (1945) *Our Inner Conflicts*. New York: Norton.

Jung, C.G. (1953) *Two Essays on Analytical Psychology*. London: Routledge & Kegan Paul.

Lilienfeld, S.O., Wood, J.M. & Garb, H.N. (2000) The scientific status of projective techniques. *Psychological Science in the Public Interest*, 1(2), 27–66.

Rohrer, J.M., Egloff, B. & Schmukle, S.C. (2015) Examining the effects of birth order on personality. *PNAS*, 112(46), 14224–14229. doi:10.1073/pnas.1506451112.

Winnicott, D.W. (1965) *The Maturational Processes and the Facilitating Environment*. London: Hogarth.`,
mem:{keys:[["Three movements","Toward, against, away from people (Horney)"],["Birth order","No lasting effect on personality in 20,186 people"],["Both at once","Magnanimity looks at the gift, humility at the defect (II-II q.129 a.3 ad 4)"]],
 cards:[["What did Adler think was the measure of mental health?","Social interest: feeling part of the human community and wanting to contribute."],["What are Horney's three ways of dealing with basic anxiety?","Moving toward people, against them, or away from them."],["What is Winnicott's false self?","A compliant mask developed to fit an adult's needs, with emptiness behind it."],["How can one person be both humble and magnanimous?","Magnanimity considers God's gifts in him; humility considers his own deficiency (II-II q.129 a.3 ad 4)."]]}});

L({id:"pers-humanistic", title:"Personality III: humanistic and existential theories", refs:"Rogers (1957) · Maslow (1954) · Frankl (1946) · Tay & Diener (2011) · Vos et al. (2015) · ST I-II q.2–3; CCC 27, 1718", mins:24,
outcomes:["Explain Rogers's theory of the self and the conditions of growth","Evaluate Maslow's hierarchy with cross-national evidence","Explain Frankl's logotherapy and other existential themes","Summarise the evidence for empathy and for meaning-centred therapy","Criticise the humanistic view of human nature","Explain why, for Aquinas, no created good can satisfy the will"],
sections:[
 {h:"A third force", body:`By 1950 psychology offered two pictures of you. For the behaviourists you were a rather complicated rat. For the Freudians you were a battlefield. Some psychologists answered: *I've met people, and they aren't like that.* They called themselves the **third force**.

They began not with the sick or the laboratory animal, but with *experience as it is lived* (**phenomenology**). They held that a person is a *whole*, *free* to choose, and drawn *forward* by what he can become, and not only pushed from behind by what happened to him.

**A potato in the cellar.** Rogers remembered from his boyhood on a farm the potatoes stored in a dark basement. They put out pale, spindly shoots, two or three feet long, straining toward a small window. They would never become plants. But they were *striving to become*. He thought of them when he met clients whose lives had been terribly bent. Behaviour that looks bizarre, he wrote, may be the only way in which the person has found to go on growing.`},
 S("pers-humanistic", "Carl Rogers"),
 S("pers-humanistic", "The core conditions"),
 {h:"Maslow's pyramid: was he right?", kind:"ev", body:`Maslow's five steps, **bodily needs, safety, love, esteem, self-actualisation**, are on every slide about motivation. (The *pyramid* isn't his. A management consultant drew it later.)

**The test.** Data from **123 countries** showed that meeting each of these needs went with more wellbeing *everywhere* (Tay & Diener, 2011). So far Maslow was right: they're real and widespread. But each contributed *more or less independently of the others*. People with too little food still gained from being respected and loved. There's no strict staircase.

Anyone who has lived in a poor community could have said so. People sing at funerals in the poorest places on earth. The starving in Warsaw's ghetto held concerts. *Love isn't the third floor.*

One finding deserves a line of its own. A person's wellbeing depended also on whether *others around him* had their needs met. It's better to live in a society that flourishes than to flourish alone.

**Self-actualisers** were chosen by Maslow because he admired them. So it's hardly surprising that they turned out admirable. Late in life he added a level above: **self-transcendence**.`},
 {h:"Frankl and the existentialists", body:`**Four givens** (Irvin Yalom): *death, freedom, isolation, meaninglessness*. We spend much energy on not looking at them, and that itself makes us ill.

**Viktor Frankl** was deported in 1942. His parents, his brother and his young wife all died in the camps. In the camps he noticed that those who had something or someone *waiting for them*, a child, a book to finish, held out better in spirit. He wasn't claiming that hope kept people alive by magic; most of those who died had plenty to live for, and he says that *the best did not return*.

**Logotherapy**. Our deepest drive is for **meaning**. It's found in three ways: in what we *give* (work), in what we *receive* (love, beauty), and in the *stand we take* toward a suffering that can't be changed. It isn't *invented*. It's *found*, since life is what puts the question to *us*.

**His techniques**: **paradoxical intention**, wishing for the very thing you fear ('Tonight I'll try to stay awake as long as possible'), and **dereflection**, turning attention from oneself to someone or something else.

**Does it help?** In a meta-analysis, therapies centred on meaning strengthened a sense of meaning (d = 0.65) and reduced distress moderately (d = 0.47); other existential therapies did less. There were only six such trials, mostly with physically ill people (Vos et al., 2015).`},
 {h:"Weighing it", kind:"pr", body:`**It gave us**: listening as a skill, the client and not the 'patient', research on empathy, and the courage to talk about freedom and meaning in a science that found them embarrassing.

**What troubles critics**

- *Is there really nothing but good in there?* Rogers and the theologian Reinhold Niebuhr, and Rogers and his friend Rollo May, argued about evil. May thought that Rogers couldn't see it, and that clients noticed.
- *'Be yourself'*: which one? Cruelty can also be authentic.
- *Whose self?* The lonely individual who fulfils himself looks odd in Limpopo.
- *Approval and acceptance* are easily confused. Unconditional positive regard is for the *person*. It doesn't mean that everything he does is fine.

**Try it.** Write down *three* moments in your life when you felt most alive. Then ask: was I looking at myself in any of them?`},
 S("pers-humanistic", "Happiness and the last end")
],
theo:{h:"The hunger that nothing fills", body:`Maslow says that when one need is met another appears, up to the top. And at the top? He noticed that even his self-actualised people grew restless.

**Aquinas's argument** is severe and beautiful. He goes through everything that people seek, as one would go through a wardrobe: wealth, honour, fame, power, health, pleasure, even virtue and knowledge (ST I-II q.2 a.1–7). Each is good, and each fails. Money is only for getting something else. Honour is in the one who gives it. Pleasure *follows* from having some good; it isn't the good itself. Then he asks whether *any* created thing could do it, and says no. The will is made for **good without limit**, 'the universal good', as the mind is made for all truth. 'Naught can lull man's will, save the universal good' (q.2 a.8). That isn't to be found in any creature, but in God alone.

*Lull* is the right word. The heart is like a crying child, and we go on offering it toys.

**So restlessness isn't a symptom.** It's a *compass*. 'The desire for God is written in the human heart' (CCC 27). A psychology that finds dissatisfaction at the top of the pyramid, and concludes that people are ungrateful, has misread the needle.

**Rogers and the prodigal.** *Unconditional positive regard* has a face in the Gospel: a father who sees his son a great way off, runs, and won't let him finish his prepared speech (Luke 15:20–22). Rogers, who had once been a student for the ministry, took something real from there. But notice the difference. The father's regard doesn't say that the pigs were a valid choice. It says: *'This my son was dead, and is come to life again.'* Love there is stronger than acceptance: it *raises*.

**'Become what you are.'** Is there an *actualising tendency*? Aquinas would gladly say yes, with two notes in the margin. First, there's a *wound*: we also do what we don't want (Romans 7), and any account that leaves this out will end by blaming people for not blooming. Second, what we're made for is beyond our own reach. The potato needs the *sun*. No one grows into seeing God by trying. It's *given* (I-II q.5 a.5).

**The paradox.** The person who aims at self-fulfilment gets a self and not much fulfilment. 'He that will save his life, shall lose it: and he that shall lose his life for my sake, shall find it' (Matthew 16:25). Frankl found the same with no theology in the room: happiness must *ensue*, it can't be pursued.`,
 terms:[["Last end","That for whose sake everything else is wanted; for Aquinas, God."],["Universal good","Good without limit, which alone fulfils the will (I-II q.2 a.8)."],["Beatitude","The perfect happiness of seeing God."],["Self-gift","Finding oneself by giving oneself."]],
 read:"ST I-II q.2 a.1–8; ST I-II q.3 a.8; ST I-II q.5 a.3, a.5; CCC 27–30, 1718–1724"},
terms:[["Phenomenology","Study of experience as it is lived."],["Actualising tendency","Rogers's drive toward growth in every living thing."],["Conditions of worth","Being valued only when one meets others' terms."],["Congruence","Agreement between experience, awareness and what one shows."],["Unconditional positive regard","Acceptance of the person, though not of every act."],["Hierarchy of needs","Maslow's five levels; real needs, but no strict order."],["Logotherapy","Frankl's therapy centred on meaning."],["Paradoxical intention","Deliberately wishing for what one fears."],["Givens of existence","Death, freedom, isolation, meaninglessness."]],
sources:A.lessons["pers-humanistic"].sources + `

Tay, L. & Diener, E. (2011) Needs and subjective well-being around the world. *Journal of Personality and Social Psychology*, 101(2), 354–365. doi:10.1037/a0023779.

Vos, J., Craig, M. & Cooper, M. (2015) Existential therapies: a meta-analysis of their effects on psychological outcomes. *Journal of Consulting and Clinical Psychology*, 83(1), 115–128. doi:10.1037/a0037167.

Yalom, I.D. (1980) *Existential Psychotherapy*. New York: Basic Books.`,
mem:{keys:[["Maslow tested","The needs are real worldwide; the strict staircase isn't"],["Frankl","Meaning in what we give, receive and the stand we take"],["The compass","'Naught can lull man's will, save the universal good' (I-II q.2 a.8)"]],
 cards:[["What are conditions of worth?","The terms on which a child learns that it is loved, which lead it to disown parts of itself."],["What did data from 123 countries show about Maslow's needs?","Each adds to wellbeing everywhere, largely independently of the others, so there's no strict order."],["In what three ways is meaning found, according to Frankl?","In what we give, in what we receive, and in the stand we take toward unavoidable suffering."],["Why can't any created good make us perfectly happy, for Aquinas?","The will is made for the universal good, which is found in no creature but in God alone (I-II q.2 a.8)."]]}});

L({id:"pers-traits", title:"Personality IV: traits", refs:"Soto (2019) · Roberts et al. (2007) · Bouchard et al. (1990) · Fetvadjiev et al. (2015) · Gurven et al. (2013) · ST I-II q.51 a.1; q.46 a.5", mins:24,
outcomes:["Explain how traits are found and measured","Describe the Big Five and what each predicts","Explain heritability, stability and change of traits","Resolve the person–situation debate","Evaluate whether the Big Five is universal, using African evidence","Relate temperament, habit and responsibility in Aquinas"],
sections:[
 {h:"How do you find a trait?", body:`Take a dictionary. Write out every word for what people are like. **Allport and Odbert** did it in 1936 and found nearly 18,000. The idea (the **lexical hypothesis**) is that if a difference between people matters, some language will have a word for it.

Then ask thousands of people to rate themselves and others, and see which words *go together*. The one who's *punctual* is usually also *tidy* and *reliable*. **Factor analysis** finds these bundles. The bundles are the traits.

**Cattell** arrived at sixteen. **Eysenck** said two or three, and tied them to the nervous system: extraverts are *under*-aroused and look for stimulation; introverts are easily over-aroused and look for a quiet corner. (Put a drop of lemon juice on an introvert's tongue and, on average, he salivates more. One of psychology's more charming findings.)

Then, over forty years and in many languages, **five** kept turning up.`},
 S("pers-traits", "The Big Five"),
 {h:"Do they matter?", kind:"ev", body:`**For life.** From studies that followed people for years, traits predicted death, divorce and success at work about as well as did *social class* or *intelligence* (Roberts et al., 2007). The effects of any one trait are modest. So are those of aspirin on heart attacks.

**For study.** Across more than 70,000 students, **conscientiousness** predicted marks nearly independently of intelligence, and added as much at university as intelligence did, once school marks were taken into account (Poropat, 2009). *Turning up is half of cleverness.*

**Is it solid?** Of 78 published links between traits and outcomes, **87%** held when carefully repeated, though somewhat weaker (Soto, 2019). By the standards of our science that's excellent.

**Dark ones.** *Narcissism, Machiavellianism* and *psychopathy*, the 'dark triad', share a cold disregard for others. The sixth trait of **HEXACO**, honesty–humility, catches what the Big Five misses here.`},
 S("pers-traits", "Where do traits come from", {kind:"ev", body:`**Twins.** Identical twins *raised apart* turned out about as alike in personality as those raised together (Bouchard et al., 1990). Two conclusions, both surprising. **Genes matter**: about 40% of the difference between people overall. And growing up in the *same house* makes people hardly more alike. What parents do matters, but it doesn't stamp the same pattern on each child.

**Change.** Across 92 long studies people became, on average, more conscientious and calmer, mostly between twenty and forty (Roberts et al., 2006). *And with help*: in 207 studies of therapy and other programmes, traits shifted noticeably in about six months (d = 0.37), most of all emotional stability, and it lasted (Roberts et al., 2017).

**The great quarrel.** In 1968 Walter Mischel pointed out that knowing a person's trait tells you little about what he'll do *on a particular occasion*. Was personality an illusion? **William Fleeson** settled much of it. He had people report many times a day for weeks. A *typical* person showed nearly *every* level of every trait in the course of two weeks. The extravert was sometimes silent. But each one's *average* was almost perfectly stable (Fleeson, 2001). A trait is like **climate**, and behaviour like **weather**. You can't tell from the climate of Cape Town whether it'll rain on Tuesday. You can be sure that it isn't Upington.`}),
 {h:"Five everywhere? The view from here", kind:"ev", body:`Most of this research was done with students who could read and were used to questionnaires.

**In the Bolivian forest**, 632 Tsimane, farmers and foragers, mostly unable to read, answered the same questions. The five factors *didn't* appear. Something closer to *two* did, one of them general goodness toward others (Gurven et al., 2013).

**In South Africa** a team did what ought to be done everywhere. They *began* with interviews in all **eleven** official languages: *'Describe someone you know well.'* From some 50,000 descriptions they built the **South African Personality Inventory** (SAPI). Six dimensions emerged. Extraversion, neuroticism, conscientiousness and openness looked familiar. But the large area of how one is *with other people* fell into **two**: a **positive** one (warm, guiding, keeping relations in harmony) and a **negative** one (stirring conflict, hostile, arrogant). It held for Black, Coloured, Indian and White participants alike (Fetvadjiev et al., 2015).

So when people here are asked what somebody is *like*, a great deal of the answer is what he's like *to us*. 'Agreeableness' was too small a box.

**In the workplace** the Employment Equity Act (s 8) forbids tests that aren't valid, reliable, fair to all and unbiased.`},
 S("pers-traits", "Temperament, habit")
],
theo:{h:"'That's just how I am'", body:`Few sentences do more damage. 'I've got a temper, that's just how I am.' Is it true?

**Half.** Aquinas took temperament quite seriously. Following the medicine of his day, he explained it by humours: a 'bilious' man flares up quickly, and this tendency can be handed down (ST I-II q.46 a.5). Change the chemistry and one could print it today. From birth, by bodily constitution, some are disposed to chastity, some to gentleness, some to thought (q.51 a.1). *We don't start from the same line.* It's unjust to judge people as if we did.

**But disposition isn't destiny**, and it isn't yet *virtue* either. The naturally calm person hasn't got patience. He has a head start. A born daredevil isn't brave. Virtue begins when *reason and choice* take up what nature gave (q.63 a.1). A shy woman who speaks up has more courage in that minute than a born orator in a lifetime.

**C. S. Lewis** has a version of it which many find consoling: God sees what people did *with the raw material*. Someone who has done a small kindness against a cruel upbringing and a violent temper may have done more than you or I by giving our lives. We see the result. God sees the starting point.

**Is any temperament holier?** No. There are melancholy saints (Jerome, who was also terrible-tempered) and sunny ones (Philip Neri, who once shaved off half his beard as a joke). There are introverts (Bruno, the Carthusian) and people who couldn't stop talking (Catherine of Siena). Grace doesn't replace a temperament. It *perfects* it. The Church needed Peter and John.

**The gift hidden in the fault.** Usually the two are the same thing, used well or badly. *Stubborn* and *faithful*. *Critical* and *discerning*. *Anxious* and *careful*. *Lazy* and *peaceful*, let us hope. Ask what virtue your worst trait would be if it were converted.

**So say instead**: 'That's how I *start*.' It's accurate. It's humble. And it leaves the door open.

**One caution, both ways.** Don't tell a depressed person that she lacks virtue. And don't tell a cruel man that he has a syndrome.`,
 terms:[["Temperament","The bodily disposition with which we begin."],["Natural virtue and acquired virtue","A good inclination from nature; a good habit formed by choice."],["Second nature","What habit adds to what we were born with."],["Grace perfects nature","God's gift heals and raises what we are, without replacing it."]],
 read:"ST I-II q.46 a.5; ST I-II q.51 a.1; ST I-II q.63 a.1; CCC 1803–1811, 1936–1937"},
terms:[["Trait","A stable tendency to think, feel and act in certain ways."],["Lexical hypothesis","Important differences between people become words."],["Factor analysis","A method of finding clusters of items that go together."],["OCEAN","Openness, conscientiousness, extraversion, agreeableness, neuroticism."],["HEXACO","A six-factor model that adds honesty–humility."],["Heritability","The share of differences in a population linked to genes."],["Non-shared environment","Experiences that make siblings different."],["Person–situation debate","Whether traits or situations explain behaviour."],["SAPI","Personality inventory built from South Africa's own languages."],["Dark triad","Narcissism, Machiavellianism, psychopathy."]],
sources:A.lessons["pers-traits"].sources + `

Bouchard, T.J. et al. (1990) Sources of human psychological differences: the Minnesota Study of Twins Reared Apart. *Science*, 250(4978), 223–228. doi:10.1126/science.2218526.

Fetvadjiev, V.H. et al. (2015) The South African Personality Inventory (SAPI). *Psychological Assessment*, 27(3), 827–837. doi:10.1037/pas0000078.

Fleeson, W. (2001) Toward a structure- and process-integrated view of personality. *Journal of Personality and Social Psychology*, 80(6), 1011–1027. doi:10.1037/0022-3514.80.6.1011.

Gurven, M. et al. (2013) How universal is the Big Five? *Journal of Personality and Social Psychology*, 104(2), 354–370. doi:10.1037/a0030841.

Poropat, A.E. (2009) A meta-analysis of the five-factor model of personality and academic performance. *Psychological Bulletin*, 135(2), 322–338. doi:10.1037/a0014996.

Roberts, B.W. et al. (2007) The power of personality. *Perspectives on Psychological Science*, 2(4), 313–345. doi:10.1111/j.1745-6916.2007.00047.x.

Roberts, B.W. et al. (2017) A systematic review of personality trait change through intervention. *Psychological Bulletin*, 143(2), 117–141. doi:10.1037/bul0000088.`,
mem:{keys:[["Climate and weather","Traits predict the average, not the occasion"],["SAPI","Built from eleven languages; relations with others need two dimensions"],["'That's how I start'","Temperament is a beginning, not a destiny (I-II q.51 a.1)"]],
 cards:[["How did Fleeson reconcile traits and situations?","People show nearly all levels of a trait over days, but each one's average is very stable."],["What did the SAPI add to the Big Five?","Two broad social-relational dimensions, positive and negative, found across South African groups."],["What did the Tsimane study show?","The five factors didn't appear clearly in a largely illiterate society, so they may not be universal."],["Does a naturally gentle person have the virtue of gentleness?","Not yet; it's a natural beginning that becomes virtue through reason and choice (I-II q.63 a.1)."]]}});

L({id:"pers-social-cognitive", title:"Personality V: learning, efficacy and self-control", refs:"Bandura (1977) · Mischel & Shoda (1995) · Richardson et al. (2012) · Wood & Neal (2007) · ST I-II q.40 a.1, a.5; II-II q.17 a.1", mins:23,
outcomes:["Explain observational learning and reciprocal determinism","Explain self-efficacy, its sources and its effects","Explain locus of control and if–then signatures","Explain how habits form and what willpower can and can't do","Apply the theory to studying","Compare self-efficacy with hope in Aquinas"],
sections:[
 S("pers-social-cognitive", "Bandura"),
 S("pers-social-cognitive", "Self-efficacy"),
 {h:"Does believing help? The evidence", kind:"ev", body:`Richardson, Abraham and Bond (2012) gathered 241 data sets on what goes with university marks and compared **50** different factors. Of the 42 that aren't about ability, the strongest was **performance self-efficacy**: *'I expect that I can get this mark.'* It beat motivation, study style and stress. Then came *grade goals* and *effort regulation*, keeping going when it's dull.

**Careful, though.** Students who expect good marks have often *had* good marks. Some of the arrow points backwards. The best evidence that belief itself matters comes from experiments that change the belief and see what follows: effects exist, and are smaller.

**The order matters.** Praise doesn't make people able: 'You're brilliant!' to someone who's failing sounds like mockery. *Do something small and real*, and the belief will follow. That's why **mastery experience** is first on Bandura's list.

**Collective efficacy.** Neighbours who believe that *together* they can get something done, such as telling a gang of boys to go home, live on safer streets, even at the same level of poverty.`},
 {h:"If this, then that", body:`Mischel, having demolished traits, spent thirty years on what to put in their place. Watch two boys at a holiday camp. Both are aggressive *about equally often*. But Thabo hits when *other children tease him*, and Pieter when *an adult tells him off*. The averages are the same. The boys aren't.

A person's **signature** is the pattern: *if* … *then* …. 'If I'm criticised, I go quiet.' 'If I'm ignored, I make a joke.' (Mischel & Shoda, 1995). It explains why your friend is 'not herself' at home, and it's far more useful to a therapist than a score.

**Locus of control** (Julian Rotter): is what happens to me in *my* hands, or in the hands of luck and powerful people? Those who say 'mine' mostly do better. But someone in a shack who says 'It isn't up to me' may just be *well informed*. Telling the poor to believe in themselves, while the tap is dry, is an insult with a smile.

**Write yours.** Finish three sentences: *If I'm tired, then I… If someone praises me, then I… If I've made a mistake, then I…*`},
 {h:"Habit, not willpower", kind:"pr", body:`People who seem to have great self-control mostly *don't use* it much. They've arranged life so that they needn't. The famous claim that willpower runs down like a battery failed when 23 laboratories tried it together (see *The self*).

**What a habit is.** Repeat an act *in the same setting*, and slowly the setting itself sets it off, with no decision (Wood & Neal, 2007). Slowly: a much-quoted study found a median of about 66 days, with a range from 18 to over 250. Missing one day didn't matter.

**So**

- **Change the setting.** Phone in another room. Book open on the desk the night before.
- **Hook it on.** 'After I've poured the coffee, I read one page.'
- **Make it small.** A habit first has to *exist*. Later it can grow.
- **Say when and where**: 'If it's 8:30, then I sit down at the desk.' Such *if–then plans* clearly raise the odds that good intentions happen.
- **When you slip**, begin again at the next cue. Self-contempt has never built a habit.

This app is made the same way: morning, midday, night. The *time* does the remembering.`},
 {h:"The whole family of ideas, weighed", body:`**For**: it's testable, it takes situations seriously, and it *works* (much of CBT grew from it).

**Against**: it's thin on feeling, on the body and on what lies out of awareness. It describes *how* people pursue goals, and hardly asks *which goals are worth it*. An efficient, confident, well-regulated person can be a swindler.

**And the marshmallows?** Mischel's children turned out to say as much about *trustworthy homes* as about willpower (Watts et al., 2018).`},
 S("pers-social-cognitive", "Self-efficacy and the virtue")
],
theo:{h:"'I can': efficacy, hope and grace", body:`Bandura: *I believe that I can.* St Paul: 'I can do all things in him who strengtheneth me' (Philippians 4:13). How far apart are they?

**The same shape.** Aquinas says that hope is about a good that is *future, difficult* and *possible* (ST I-II q.40 a.1). Take away 'difficult' and you've only a wish. Take away 'possible' and you've despair. What makes it possible? Whatever increases our power, and *experience*: doing a thing teaches us that it can be done (q.40 a.5). Mastery experience, in the 13th century.

**Two ways of being possible.** Then he adds a sentence on which the whole difference turns. A thing may be possible to us 'first, by ourselves; secondly, by means of others' (II-II q.17 a.1). In *natural* hope I lean on my powers and my friends. In the **theological virtue** of hope I reach for something entirely out of my range, God himself, and I lean on *God's* help. So it doesn't collapse when I do.

**What each does well**

- Self-efficacy gets you through statistics. It's *true* that you can. To pray for a pass and not open the book isn't trust. It's *presumption*.
- Hope holds when self-efficacy is *rightly* low. The alcoholic knows by experience that he can't. The dying can't get better by trying. The sinner has promised it a hundred times. 'You can do it!' has nothing more to say to them. 'He can, and he's here' does.

**Two ways to lose it** (II-II q.20–21). **Despair** says: it's impossible. **Presumption** says: it's easy, or I can do it alone, or God will do it without me. Both have stopped *leaning*.

**Grace doesn't replace effort.** Look at Paul again: 'I have laboured more abundantly than all they: yet not I, but the grace of God with me' (1 Corinthians 15:10). *I laboured. Not I.* He leaves both standing. God moves our will in such a way that it's really *ours* (cf. I-II q.10 a.4). It's like a child learning to write with her father's hand around hers. Who wrote it? *She* did. She couldn't have.

**In practice.** Do the small thing that's within your power *as if* it depended on you. Then hand over the rest, truly, before you go to sleep. St Ignatius is often quoted to that effect. Most of us do it the other way about: we skip the small thing, and lie awake over the rest.`,
 terms:[["Hope (passion)","Movement toward a difficult but possible good."],["Hope (theological virtue)","Leaning on God's help for eternal life and the means to it."],["Presumption","Expecting without cause: from oneself alone, or from God without effort."],["Despair","Giving up a possible good as impossible."],["Cooperation","Our free acting with God's grace."]],
 read:"ST I-II q.40 a.1, a.5; ST II-II q.17 a.1; ST II-II q.20–21; ST I-II q.10 a.4; CCC 1817–1821, 2090–2092"},
terms:[["Observational learning","Learning by watching: attention, retention, reproduction, motivation."],["Reciprocal determinism","Person, behaviour and environment shape one another."],["Self-efficacy","Belief that one can do what a task requires."],["Collective efficacy","A group's shared belief that it can act together."],["Locus of control","Where one places the control of what happens."],["If–then signature","A person's stable pattern of reacting to certain situations."],["Implementation intention","A plan that ties an act to a cue: if X, then Y."],["Habit","An act set off by a setting through repetition."]],
sources:A.lessons["pers-social-cognitive"].sources + `

Lally, P. et al. (2010) How are habits formed: modelling habit formation in the real world. *European Journal of Social Psychology*, 40(6), 998–1009. doi:10.1002/ejsp.674.

Richardson, M., Abraham, C. & Bond, R. (2012) Psychological correlates of university students' academic performance. *Psychological Bulletin*, 138(2), 353–387. doi:10.1037/a0026838.

Wood, W. & Neal, D.T. (2007) A new look at habits and the habit–goal interface. *Psychological Review*, 114(4), 843–863. doi:10.1037/0033-295X.114.4.843.`,
mem:{keys:[["Four sources","Mastery, models, persuasion, bodily state; mastery first"],["Habit","The setting sets it off; arrange life rather than strain the will"],["Two 'possibles'","By ourselves, or by means of others (II-II q.17 a.1)"]],
 cards:[["What was the strongest non-ability correlate of university marks in Richardson et al. (2012)?","Performance self-efficacy, expecting that one can get the mark."],["What is an if–then signature?","A stable pattern of how a person responds to particular kinds of situations."],["What is an implementation intention?","A plan of the form 'if it's this time or place, then I do this'."],["How does theological hope differ from self-efficacy?","It leans on God's help and not one's own power, so it can hold when one's own power fails."]]}});

L({id:"pers-african", track:"core", title:"Personality VI: ubuntu and personhood in Africa", refs:"Nwoye (2017) · Mbiti (1969) · Markus & Kitayama (1991) · Ratele (2017) · ST I q.29 a.1–4; I q.96 a.4; CCC 1879, 1936–1939", mins:23,
outcomes:["Explain why African psychologists criticise imported theories of personality","Describe Nwoye's Africentric theory of personhood","Explain ubuntu and its limits and abuses","Compare independent and interdependent selves without caricature","Apply this to assessment and therapy","Compare ubuntu with person and relation in Christian thought"],
sections:[
 {h:"Whose psychology?", body:`Open the personality chapter of nearly any textbook. Vienna, Zürich, Chicago, Stanford. The people studied are mostly what Joseph Henrich called **WEIRD**: Western, Educated, Industrialised, Rich, Democratic. That's about one-eighth of humanity.

The theories share a hidden picture: a person is a self-contained individual with an *inside*, who grows up by *separating*. Freud's child must break with the parents. Rogers's client discovers his *own* values. Maslow's top step is *self*-actualisation.

**Augustine Nwoye**, a Nigerian psychologist who taught for years in KwaZulu-Natal, asks: what if a student in Limpopo reads all this and finds that nobody there resembles anyone she knows? She may conclude that the theory is narrow. More often she'll conclude that *something is wrong with her people*.

**Two warnings.** Africa isn't *one* culture; it has some two thousand languages. And 'the West' isn't one either: a Sicilian grandmother would understand a Zulu gogo quite well. These are differences of *emphasis*.`},
 {h:"Nwoye: persons are made", body:`Nwoye (2017) sets out from a claim that sounds odd at first. *Mature human beings are not born but made.* A baby comes with the raw materials of heredity. To become a *person* in the full sense, *umuntu* and not merely alive, is an achievement, and it takes others.

**The world she comes into** has two sides, visible and invisible, in touch with each other. It thinks *both–and* rather than *either–or*: an illness may be a virus *and* a broken relationship. Trouble may have biological, psychological, social or *spiritual* sources, and one asks about all four.

**What moves people?** He names five springs. They're turned toward *others*, where Maslow's turn toward the self:

- to avoid **shame**;
- to rise above the limits of **one's birth**;
- to keep up with one's **age-mates**;
- not to **anger the ancestors**;
- to keep one's **membership**, and not be cast out.

**Who makes a person?** Parents, older children, elders, teachers, age-mates, the whole neighbourhood, *and* the ancestors as invisible guardians. **How?** Stories and proverbs, songs, initiation, learning when to be silent, and *being given work early*. A child of six who's trusted to fetch water learns that she's needed.

**And the individual?** He isn't swallowed. Maturity is a *balance* of community and individuality.`},
 {h:"Ubuntu, and its counterfeits", body:`*Umuntu ngumuntu ngabantu.* A person is a person through other persons.

It isn't a slogan about being nice. It's a claim about *what a person is*. My humanity is caught up in yours. When I humiliate you I damage myself. Desmond Tutu used it in just that sense when he asked perpetrators and victims to sit in one room.

**The Kenyan priest and philosopher John Mbiti** put it in answer to Descartes. Descartes said 'I think, therefore I am'. Mbiti: *'I am, because we are'*.

**What it gives**: responsibility without contracts, hospitality, restorative justice, no one eating alone.

**Its shadows**, and African writers say this most clearly.

- *Pressure*: the one who earns must carry twenty.
- *Silence*: 'Don't shame the family' has protected many an abuser.
- *Borders*: 'We' can stop at the edge of the clan. South Africa has burnt foreigners alive under the same sky under which it quotes ubuntu.
- *Marketing*: it now sells computers and corporate retreats.

Kwame Gyekye, the Ghanaian philosopher, argues for a **moderate** communitarianism. The community forms me, yet doesn't exhaust me. I can judge it. A person has worth *also* when the village throws her out.`},
 {h:"What does research say?", kind:"ev", body:`Hazel Markus and Shinobu Kitayama (1991) distinguished the **independent** self (I'm my qualities: funny, ambitious) from the **interdependent** (I'm my relationships: a daughter, a deacon). Ask people to finish 'I am…' twenty times, and the lists differ.

**It reaches down to feelings.** Where the self is independent, high-energy pride feels *good*. Where it's interdependent, calm and harmony do.

**But**

- People everywhere have *both*, and situations bring out one or the other.
- Differences *within* countries are large. Joburg isn't Venda.
- Much 'cross-cultural' research compared American with Japanese students and then generalised to 'collectivists', Africans included, without going to look.

The best evidence from *here* you've met already. When South Africans described people in eleven languages, *how one is with others* took up two whole dimensions (SAPI; Fetvadjiev et al., 2015).

**Kopano Ratele** adds a useful provocation: *all* psychology done by, with and about Africans is African psychology, including a study of depression with an ordinary questionnaire. It needn't wear beads to qualify.`},
 {h:"In the consulting room", kind:"cl", body:`**Lerato**, 27, an accountant, is exhausted. She sends half of her salary home, pays for a brother's studies, and hasn't bought herself shoes in two years. A counsellor trained on Rogers may hear *conditions of worth* and *poor boundaries*, and encourage her to 'put herself first'.

Wait. Ask:

- *What does it mean to you to send that money?* (Perhaps: 'It's the proudest thing I do.')
- *Who has a say in this? Who could speak with your mother?* An uncle may do in an afternoon what assertiveness training won't in a year.
- *What would be enough, and what is too much?* Now it's about *measure*, not about separating.
- *What would your grandmother say if she saw how tired you are?*

**Do**: draw a family tree; ask who else should be in the room; ask about dreams, ancestors and church as naturally as about sleep.

**Don't** assume. Some come to a psychologist precisely to have *one* place away from the family. Ask *her*.`},
 {h:"The Thomistic lens", kind:"th", body:`On whether we're made for one another, Aquinas is on the African side. 'Man is naturally a social being', he writes, and so there would have been life in society even if no one had ever sinned (ST I q.96 a.4). Company isn't a remedy for weakness. It belongs to what we are. And since the individual good can't exist without the good of family and city, whoever seeks the good of the many seeks his own as well (II-II q.47 a.10).`}
],
theo:{h:"Substance and relation: where ubuntu meets the Trinity", body:`'A person is a person through other persons.' Is it true? If one takes it strictly there's a danger. If others *make* me a person, others could *unmake* me: the unborn child whom nobody has greeted, the hermit, the woman with dementia whom no one visits, the outcast.

**The Christian tradition says two things at once.**

**First, being a person isn't conferred by the village.** Boethius: 'an individual substance of a rational nature' (ST I q.29 a.1). Everyone who is human *is* a person, before anyone acknowledges it. Aquinas adds that 'person' names 'what is most perfect in all nature' (q.29 a.3). It's not a prize for social skills.

**Second, relation goes to the very bottom.** Where did our word *person* get its depth? From Christians arguing about *God*. How can God be one, and Father, Son and Spirit? Aquinas's answer: in God the persons are distinct *only* by their relation to one another. The Father *is* fathering. A divine person signifies *a relation as subsisting* (q.29 a.4). At the origin of everything that exists there isn't a lonely Self but *a communion*. If we're made in *that* image, it's no wonder that we wither alone.

So: we are persons **by nature**, and we *flourish* as persons **through others**. The two halves of ubuntu are both kept, *umuntu* as gift and as task. The Second Vatican Council says it in one sentence: man, the only creature on earth that God willed for its own sake, can fully discover himself only in a sincere *giving of himself* (*Gaudium et Spes* 24).

**The Catechism could have been written in Bulawayo.** Society isn't something added to a person from outside, 'but a requirement of his nature' (CCC 1879). We come into the world lacking what we need, *so that* we'd need one another: talents aren't shared out equally, and God wants it so (CCC 1936–1937).

**The body of Christ** is ubuntu with a name: 'If one member suffer any thing, all the members suffer with it' (1 Corinthians 12:26). It breaks the border of the clan, too. When Jesus is asked who counts as neighbour, he tells a story about a foreigner.

**And the ancestors?** Most African Christians feel no need to choose between the communion of saints and the living memory of those who went before. The Church prays *for* her dead and asks the saints to pray for *us*. She doesn't fear them, bargain with them, or seek hidden knowledge from them through divination (CCC 2116). With those lines drawn, there's a great deal of room at the table.`,
 terms:[["Subsistent relation","How Aquinas understands the persons of the Trinity (ST I q.29 a.4)."],["Communion","A unity of persons in love, without loss of difference."],["Common good","The conditions in which a community and its members can flourish."],["Solidarity","Firm commitment to the good of all as our own (CCC 1939–1942)."]],
 read:"ST I q.29 a.1–4; ST I q.96 a.4; ST II-II q.47 a.10; CCC 1877–1882, 1936–1942, 2116"},
terms:[["Ubuntu","Humanity realised through others: umuntu ngumuntu ngabantu."],["WEIRD","Western, Educated, Industrialised, Rich, Democratic samples."],["Africentric paradigm","Study of human life starting from African worldviews."],["Independent and interdependent self","Defined by inner qualities; defined by relationships."],["Personhood (Nwoye)","A maturity formed through others, not simply given at birth."],["Moderate communitarianism","Gyekye: community forms the person but doesn't exhaust her."],["Black tax","What a first earner owes to family."],["Responsibilisation","Giving children real tasks early."]],
sources:`Fetvadjiev, V.H. et al. (2015) The South African Personality Inventory (SAPI). *Psychological Assessment*, 27(3), 827–837. doi:10.1037/pas0000078.

Gyekye, K. (1997) *Tradition and Modernity*. New York: Oxford University Press.

Henrich, J., Heine, S.J. & Norenzayan, A. (2010) The weirdest people in the world? *Behavioral and Brain Sciences*, 33(2–3), 61–83. doi:10.1017/S0140525X0999152X.

Markus, H.R. & Kitayama, S. (1991) Culture and the self. *Psychological Review*, 98(2), 224–253. doi:10.1037/0033-295X.98.2.224.

Mbiti, J.S. (1969) *African Religions and Philosophy*. London: Heinemann.

Nwoye, A. (2017) An Africentric theory of human personhood. *PINS (Psychology in Society)*, 54, 42–66. doi:10.17159/2309-8708/2017/n54a4.

Ratele, K. (2017) Six theses on African psychology for the world. *PINS*, 54, 1–9. doi:10.17159/2309-8708/2017/n54a1.

Second Vatican Council (1965) *Gaudium et Spes*, 24.`,
mem:{keys:[["Nwoye","Mature persons are made, through others; five motives turned toward others"],["Shadows of ubuntu","Pressure, silence, borders, marketing"],["Both halves","Persons by nature, flourishing through others (I q.29; CCC 1879)"]],
 cards:[["What are Nwoye's five springs of motivation?","Avoiding shame, rising above one's birth, keeping up with age-mates, not angering the ancestors, keeping membership."],["What does WEIRD stand for?","Western, Educated, Industrialised, Rich, Democratic."],["What is Gyekye's moderate communitarianism?","The community forms the person but doesn't exhaust her; she can judge it and has worth apart from it."],["How does Christian thought keep both substance and relation?","Everyone is a person by nature, and persons flourish in communion, in the image of the Trinity."]]}});

L({id:"pers-whole", track:"core", title:"Personality VII: the whole person", refs:"McAdams & Pals (2006) · Roberts et al. (2017) · Wood & Neal (2007) · ST I-II q.49 a.4; q.55 a.4; q.65 a.1; CCC 1803–1845", mins:22,
outcomes:["Integrate the theories using McAdams's levels","Explain narrative identity and redemptive stories","Compare what each theory says about freedom, growth and change","Write a short personality sketch of someone with all the tools","Explain character as distinct from personality","Explain the unity of the virtues and why Christ is the measure"],
sections:[
 {h:"One woman, six theories", body:`**Nomsa** is 45, a matron in a large hospital. She's punctual, tireless and sharp with doctors, tender with cleaners. Her mother died when she was nine, and she brought up three brothers. She can't sit still. She doesn't cry. She sings.

- **Freud**: the pain of loss was turned into work. *Sublimation*, and a good one.
- **Horney**: she moves *against* people who have power over her. What happens to her when no one needs her?
- **Winnicott**: a child who had to be the mother. Where did *she* go?
- **Rogers**: she learned that she counts when she's useful. *Conditions of worth.*
- **Frankl**: she has found what she's for.
- **Traits**: high conscientiousness, low agreeableness *upward*.
- **Mischel**: *if* a doctor is rude, *then* she's ice. *If* a cleaner is ill, *then* she's a mother.
- **Bandura**: at nine she found that she *could*.
- **Nwoye**: a full person: she made her brothers, and they made her.

None of it is false. None of it is Nomsa.`},
 {h:"Three floors", body:`**Dan McAdams** offers a house to put them in (McAdams & Pals, 2006). A personality has three levels.

1. **Dispositional traits**: the broad outline. How you'd describe someone after a week. *The actor.*
2. **Characteristic adaptations**: goals, values, schemas, defences, if–then patterns, attachments. They belong to a certain time, place and role. *The agent.*
3. **Life narrative**: the story by which someone makes sense of having been and becoming *one* person. *The author.*

Below them is **human nature**, common to all. Around them is **culture**, which hardly touches the first floor, shapes the second, and supplies most of the plots for the third.

Traits theorists live on the ground floor, Bandura, Beck and Horney on the first, and Frankl, Erikson and Nwoye at the top. *Much of their quarrelling was between floors.*

To *know* someone you need all three. At a party we exchange traits. Friends know each other's goals. Only a few are told the story.`},
 {h:"The story I tell", kind:"ev", body:`McAdams has collected hundreds of life stories. Some patterns recur.

- **Redemption**: bad turned to good. 'I lost the job, and that's how I found nursing.'
- **Contamination**: good spoilt. 'It was the best holiday, and then the phone rang.'

People who tell redemptive stories are on average less depressed and more *generative*: they put more into the next generation. Which comes first is hard to say; probably both. In studies of psychotherapy the *story* often changes before the mood: people begin to describe themselves as someone who can *act*, and improvement follows.

**A caution.** The happy ending isn't a duty. Forcing one on somebody else, 'You'll see, it was for the best', is unkind. American culture especially loves it, says McAdams, and some things aren't redeemed in this life. A true story may simply end: *'It was terrible, and I'm still here.'*

**Try it.** Divide your life into chapters and give each a title. Which one are you in? *Who has been holding the pen?*`},
 {h:"Can a person change?", body:`Put each theory's answer in one line.

- **Freud**: a little, with much work.
- **Rogers**: yes, if you're loved without conditions.
- **Frankl**: always, at least in the stand you take.
- **Traits**: slowly, by themselves toward maturity; and measurably, with help (Roberts et al., 2017).
- **Bandura**: yes, one small success at a time.
- **Nwoye**: yes, and never alone.

Put together it makes good sense: **someone who accepts you, small real steps, a changed setting, a truer story, people who expect it of you, and time.**

**And freedom?** Between 'I'm the product of my past' and 'I can be anything I like' lies what most of us know from experience. I didn't choose the clay. I'm not the only potter. My hands are on it.`},
 {h:"Personality isn't character", kind:"pr", body:`Allport threw the word **character** out of psychology in the 1920s. It smelled of sermons. *Character is personality evaluated*, he said, and science doesn't evaluate.

But look at a reference that you'd write for someone. 'Extraverted, open to experience' tells an employer something. What he wants to know is: *Is she honest? Will she stand by me? Can she be trusted with the key?* That's character.

**A sketch of someone you know well** (don't show it to them):

1. Three words for the *outline*.
2. What do they *want*? What are they afraid of? Finish one *if–then*.
3. The *story* that they tell about themselves, and one chapter they leave out.
4. What are they *good at being*? Where do they still have to grow?
5. What do they do for the person that *you* are?

Then read number four again, and answer it for yourself.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas has no word for 'personality', but he has all three floors. **Temperament** from the body (ST I-II q.51 a.1). **Habits**, by which our powers are well or badly set toward acting (q.49 a.4), so close to McAdams's adaptations that one could translate it. And above them the **last end** that a life is about (q.1), the thread on which its story hangs. What he adds is the question that Allport put out of the door: *is it good?*`}
],
theo:{h:"Christ, the measure of a person", body:`Every theory of personality carries a picture of a *healthy* person, usually hidden in a drawer. Freud's can love and work. Rogers's is open and congruent. Maslow's resembles Maslow's friends. Christianity's has a face.

**What did Jesus of Nazareth have for a personality?** It's surprisingly hard to fill in the questionnaire. Extraverted? Crowds, weddings, children; and whole nights alone on a hill. Agreeable? He let a woman weep on his feet, and overturned tables. Calm? He slept through a storm, and sweated blood. He *fits none of the boxes*. It isn't that he's bland, a five out of ten on everything. He has what the moment asks for, *entirely*, every time.

**The unity of the virtues.** There's a name for that. We suppose that people are brave *or* kind, honest *or* tactful. Aquinas says that this is so only as long as virtues are imperfect, mere inclinations. *Perfect* virtues are **connected**: none can exist without the others, since all of them need prudence and prudence needs them all (ST I-II q.65 a.1). Courage without justice is only daring. Kindness without courage is only niceness. In a mature person they grow *together*, as the fingers of a hand do.

**So character isn't one more trait.** It's what you get when the traits, whatever they were, have been put in the service of what is good. **Virtue** 'makes its subject good' and his work good as well (cf. q.55 a.3). There can be no holy *extraversion*. There can be a holy extravert.

**Then won't we all turn out alike?** The opposite. Vice is monotonous: read a few court records. Look at the saints: Francis and Thomas More, Thérèse and Joan of Arc, Augustine Tolton and Josephine Bakhita. The closer they came to Christ, the *more themselves* they grew. Light through a window doesn't make all the colours the same. It makes them *visible*.

**The author.** McAdams says that we're authors of our lives. It's nearly right. I hold a pen, but I didn't write the first chapter, and I shan't write the last one. St Augustine, who practically invented the autobiography, wrote it in the *second person*. The whole of the *Confessions* is addressed to God. He discovered that he couldn't tell his story by himself, since Someone else had been there all along and remembered it better.

**A name.** Scripture promises to whoever overcomes 'a white counter, and in the counter, a new name written, which no man knoweth, but he that receiveth it' (Apocalypse 2:17). After all the theories, that's the last word on personality: there's *someone* that only you can be. God knows who it is. And he hasn't given up on it.`,
 terms:[["Connection of the virtues","Perfect moral virtues exist together, through prudence (ST I-II q.65 a.1)."],["Habitus","A settled disposition by which we act well or badly with ease."],["Character","Settled moral quality of a person, as distinct from temperament or traits."],["Imitation of Christ","Growing into his likeness in one's own particular way."]],
 read:"ST I-II q.49 a.4; ST I-II q.55 a.3–4; ST I-II q.65 a.1; CCC 1803–1845, 520–521"},
terms:[["Dispositional traits","Broad outline of a person: level one."],["Characteristic adaptations","Goals, values, schemas and coping styles: level two."],["Narrative identity","The inner story that makes a life one: level three."],["Redemption and contamination","Story patterns in which bad turns to good, or good to bad."],["Generativity","Care for the next generation."],["Character","The moral quality of a personality."],["Integration","Bringing several levels or theories into one account."]],
sources:`Allport, G.W. (1937) *Personality: A Psychological Interpretation*. New York: Holt.

McAdams, D.P. & Pals, J.L. (2006) A new Big Five: fundamental principles for an integrative science of personality. *American Psychologist*, 61(3), 204–217. doi:10.1037/0003-066X.61.3.204.

McAdams, D.P. & McLean, K.C. (2013) Narrative identity. *Current Directions in Psychological Science*, 22(3), 233–238. doi:10.1177/0963721413475622.

Roberts, B.W. et al. (2017) A systematic review of personality trait change through intervention. *Psychological Bulletin*, 143(2), 117–141. doi:10.1037/bul0000088.

Augustine, *Confessions*.`,
mem:{keys:[["Three floors","Traits, adaptations, life story"],["What changes people","Acceptance, small steps, a new setting, a truer story, others, time"],["Connected","Perfect virtues come together, through prudence (I-II q.65 a.1)"]],
 cards:[["What are McAdams's three levels of personality?","Dispositional traits, characteristic adaptations and the life narrative."],["What is a redemption sequence?","A story pattern in which something bad leads to something good."],["How does character differ from personality?","Character is the moral quality of a person: whether traits and habits serve the good."],["What does Aquinas mean by the connection of the virtues?","Perfect virtues can't exist without one another, since all need prudence and prudence needs them (I-II q.65 a.1)."]]}});
});
