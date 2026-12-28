A.pack("academy", A => {
/* PSY 306 at degree depth: nine lessons on research methodology. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };

L({id:"res-paradigms", title:"What counts as knowing: paradigms of research", refs:"Popper (1959) · Kuhn (1962) · Lakatos (1970) · Guba & Lincoln (1994) · ST I q.32 a.1 ad 2; I q.85 a.2; I q.16 a.1", mins:23,
outcomes:["Define ontology, epistemology and methodology and show how they hang together","Compare positivism, post-positivism, interpretivism, critical theory and pragmatism","Explain Popper, Kuhn and Lakatos","Explain underdetermination of theory by data","Choose a paradigm that fits a question, and defend it","Explain Aquinas's realism and why it welcomes criticism"],
sections:[
 {h:"Three questions before the first question", body:`Two students want to find out about loneliness on campus. One sends a questionnaire to 800 people. The other spends two hours each with nine. They aren't only using different *tools*. They're giving different answers to three older questions.

1. **Ontology**: *What is there?* Is loneliness a thing with a size, the same everywhere? Or is it something that only exists in how people live and tell it?
2. **Epistemology**: *How can one know it?* From a distance, so as not to disturb it? Or only up close, by understanding?
3. **Methodology**: *So how do I proceed?*

The answers hang together like a chain. Whoever believes that loneliness is a measurable quantity will want a scale and many people. Whoever believes that it's a lived meaning will want time and few.

A **paradigm** is such a chain: a set of basic beliefs that guides what one does. You have one *already*. The point of this lesson is that you should know which, and be able to give reasons for it. Nothing irritates an examiner so much as a method that has fallen from the sky.`},
 {h:"Five families", body:`- **Positivism**: there's one reality; observe it objectively; look for laws. (Comte, the early behaviourists.) Hardly anyone still holds it in its pure form.
- **Post-positivism**: there's one reality, but we grasp it only imperfectly. So measure, control, test, *and* be ready to be wrong. This is the home of most quantitative psychology.
- **Interpretivism / constructivism**: people live in meanings that they make together. To understand them, one has to get inside. The researcher is the instrument. (Interviews, observation.)
- **Critical**: knowledge is never without interests. Research should lay bare injustice and help to change it. (See *Critical psychology* and *Research with people*.)
- **Pragmatism**: stop quarrelling. Which method answers *this* question? (Mixed methods.)

**What the quarrel is about.** A post-positivist fears *bias*: that I see what I want to. An interpretivist fears *distance*: that I count without having understood. A critical researcher fears *innocence*: that I don't notice whom I'm serving. All three fears are well founded.

**A common mistake**: 'I'm using a mixed approach because it's more complete.' More complete for *which* question?`},
 {h:"How science moves", body:`**Karl Popper** (1959): no number of white swans proves that all swans are white. *One* black one refutes it. So science doesn't grow by confirming but by **trying to refute**. A theory that forbids nothing says nothing. His own examples of theories that explained everything, and so nothing, were Freud's and Adler's.

**Thomas Kuhn** (1962): look at how scientists really behave. For most of the time they do **normal science** within a paradigm, solving puzzles. Misfits (**anomalies**) are put in a drawer. When the drawer is full there's a **crisis**, and at last a **revolution**: everyone sees the duck as a rabbit. Behaviourism to cognitive psychology is the example usually given. Kuhn was read as saying that it's all a matter of fashion. He protested.

**Imre Lakatos** (1970) mediates. We don't test single sentences but **research programmes**, with a *hard core* that one doesn't give up at once and a *protective belt* that one adjusts. That's allowed. The question is whether the programme is **progressive** (does it predict new things that turn out right?) or **degenerating** (does it only patch holes?).

*Use this on something you love.* Is attachment theory progressive? Is ego depletion?`},
 {h:"More than one theory fits", kind:"ev", body:`Any set of data can be explained by *more than one* theory. This is called **underdetermination**. SSRIs help in depression. Does that prove that depression is a lack of serotonin? Aspirin helps with headaches. It doesn't follow that a headache is a lack of aspirin.

The fallacy has a form.

- If the theory is true, we'll see X.
- We see X.
- So the theory is true. *(Wrong!)*

Something else might have produced X as well. Most discussion sections in psychology contain this mistake in polite language.

**What does one do about it?** One looks for a *severe* test: something that this theory predicts and its *rivals don't*. Not 'Do depressed people think negatively?', since every theory expects that. Rather: 'If we change *only* the thinking, does the mood follow?'

**A habit worth having.** Beneath every result write down *two other* explanations, and *what one would have to see* in order to decide between them. Your supervisor will ask anyway.`},
 {h:"Write your own paragraph", kind:"pr", body:`Every dissertation has a paragraph on the paradigm. Most are copied and mean nothing. A good one says four things, and could stand in no other dissertation.

1. **What I'm asking.** 'How do first-generation students at one university describe the moment at which they first felt that they belonged?'
2. **What I take it to be.** 'I treat belonging as an experience that's formed in relationships and told in language, and not as a quantity that people have more or less of.'
3. **How it can therefore be known.** 'So I need detailed accounts from a few.'
4. **What I lose by it.** 'I won't be able to say how common this is.'

The fourth sentence is the one that gets the marks. *Someone who knows the price of his method has understood it.*

**Try it now** for this question: 'Does a peer-mentoring programme reduce dropout?' And then for: 'What does "dropping out" mean to those who did?'`},
 {h:"The Thomistic lens", kind:"th", body:`Seven hundred years before the philosophy of science had the word, Aquinas saw underdetermination. In astronomy, he says, one assumes eccentrics and epicycles because with them one can explain what's seen in the sky. But that isn't *sufficient proof*, 'forasmuch as some other theory might explain them' (ST I q.32 a.1 ad 2).

It was the best-confirmed theory of his age. It had held for more than a thousand years. And he puts a small question mark beside it, in passing, in an article on the Trinity. Not quite three hundred years later the other theory came. It's the attitude that you need: *work with the best that there is, and don't swear by it.*`}
],
theo:{h:"Is honey really sweet?", body:`Behind the paradigms lies a question that everyone has asked at some time in the bath. *Do I see the world, or only my picture of it?*

**Aquinas knows the temptation.** Some, he reports, have said that our mind knows only *the impressions made on it*. It sits inside, so to speak, and looks at pictures. He rejects this for two reasons (ST I q.85 a.2).

1. Then every science would be only about what's *in our heads*, and none about things. Astronomy would be the study of astronomers.
2. Then *everything that seems so would be true*. If I judge only my own impression, I can never be mistaken about it. A healthy tongue says that honey is sweet, a sick one that it's bitter, and both are right. **But then nobody could ever be corrected.** Nor could anyone ever learn anything.

**His own answer** is a fine distinction. The impression isn't *what* I know. It's that *by which* I know. Like spectacles: I look *through* them and not *at* them. (One can take them off and examine them. That's reflexivity. It's useful. But whoever does nothing else no longer sees the street.)

**What follows for research**

- *There is something there*, and it's the measure of what I know, and not the reverse (I q.14 a.8 ad 3). That's why one can be *wrong*, and it's a great honour to be able to be wrong.
- *I receive it in my own way*. 'Whatever is received is received according to the mode of the receiver.' Someone from the Cape and someone from Limpopo hear the same interview differently. The constructivists are right in this. It isn't a reason to despair, but one to *compare notes*.
- *Different things need different ways of knowing.* A person isn't known like a stone. One can weigh him. But what he hopes for he has to *tell* me, and he's free not to. **The method must fit the thing.** Aristotle already said that an educated person expects of each subject only as much exactness as its nature allows.

So a Thomist can work in more than one paradigm without changing his skin. He's a *realist*: there's a truth about loneliness on this campus. He knows that a number shows *one side* of it, and a story *another*. Both can be true, both can be false. Both must submit to the thing.

**Humility, precisely understood**, isn't thinking little of one's mind. It's the readiness to be corrected by *what is*. Every good experiment is a kind of examination of conscience: *Tell me where I've been wrong.* And every retracted paper is a confession.

The *eccentrics* are gone from the sky. The stars are still there. For the researcher that's the whole of the good news: *it was never up to us to hold them up.*`,
 terms:[["Realism","The view that things exist and are what they are independently of our thinking, and can be known."],["Species","The likeness by which, not at which, the mind knows a thing (I q.85 a.2)."],["*Quidquid recipitur*","Whatever is received is received in the manner of the receiver."],["Saving the appearances","Explaining what is seen, without yet proving the theory (I q.32 a.1 ad 2)."]],
 read:"ST I q.32 a.1 ad 2; I q.85 a.2; I q.14 a.8; I q.16 a.1; CCC 159, 2293–2294; John Paul II, *Fides et Ratio* 27–29"},
terms:[["Ontology","What there is."],["Epistemology","How it can be known."],["Paradigm","A set of basic beliefs that guides inquiry; in Kuhn also a shared model of good science."],["Post-positivism","One reality, known imperfectly; test and correct."],["Interpretivism","Understanding meanings from within."],["Falsifiability","A theory must forbid something that could be observed."],["Anomaly","A finding that doesn't fit the paradigm."],["Underdetermination","The same data fit more than one theory."],["Severe test","One that the theory would probably fail if it were false."]],
sources:`Guba, E.G. & Lincoln, Y.S. (1994) Competing paradigms in qualitative research. In N.K. Denzin & Y.S. Lincoln (eds) *Handbook of Qualitative Research*. Thousand Oaks, CA: Sage, 105–117.

Kuhn, T.S. (1962) *The Structure of Scientific Revolutions*. Chicago: University of Chicago Press.

Lakatos, I. (1970) Falsification and the methodology of scientific research programmes. In I. Lakatos & A. Musgrave (eds) *Criticism and the Growth of Knowledge*. Cambridge: Cambridge University Press.

Popper, K. (1959) *The Logic of Scientific Discovery*. London: Hutchinson.

Terre Blanche, M., Durrheim, K. & Painter, D. (eds) (2006) *Research in Practice: Applied Methods for the Social Sciences*. 2nd edn. Cape Town: UCT Press.

Aquinas, *Summa Theologiae* I q.14 a.8; I q.16 a.1; I q.32 a.1 ad 2; I q.85 a.2.`,
mem:{keys:[["Ontology, epistemology, methodology","What is there, how can I know it, so what do I do"],["Aspirin","That it helps doesn't show what was lacking"],["Some other theory might explain it","Aquinas on epicycles (I q.32 a.1 ad 2)"]],
 cards:[["How do Popper and Kuhn differ?","Popper: science grows by trying to refute bold claims. Kuhn: scientists work within a paradigm until anomalies bring a crisis and a revolution."],["What is underdetermination?","The same data can be explained by more than one theory, so fitting the data doesn't prove a theory."],["What makes a test severe?","The theory predicts something that its rivals don't, and would probably fail if it were false."],["Why does Aquinas reject the view that we know only our own impressions?","Science would be about our heads and not about things, and everything that seems would be true (I q.85 a.2)."]]}});

L({id:"res-question", title:"From a topic to a question", refs:"Booth et al. (2016) · Page et al. (2021) · PICO · ST II-II q.166 a.1–2; q.167 a.1; I-II q.14", mins:22,
outcomes:["Turn a topic into a question that can be answered","Find, sort and read the literature systematically","Write a review that argues instead of listing","Define and operationalise concepts","Frame hypotheses and aims, also for conceptual work","Explain studiousness and curiosity in Aquinas"],
sections:[
 {h:"A topic isn't a question", body:`'I want to do something on trauma.' That isn't a project. It's a country.

**Four steps down**

1. *Topic*: trauma.
2. *Narrower*: nurses, after the death of a patient.
3. *Question*: What do junior nurses in public hospitals do in the hours after a patient dies?
4. *So what?* If we knew it, one could give them something better than a phone number.

The test for step four comes from Booth and his colleagues (2016): **'I'm studying ___ because I want to find out ___ in order to help my reader understand ___.'** Whoever can fill in the third gap has a project.

**FINER**: is it *feasible* (in eight months, by you, without money)? *Interesting* (to someone who isn't your mother)? *Novel*? *Ethical*? *Relevant*?

**Common faults**

- too large ('the influence of social media on young people');
- a value judgement in disguise ('Why do parents fail at...?');
- already answered;
- a yes or no that no one would argue about;
- the answer is built in ('How does the *harmful* effect of...').

*A good question can disappoint you.* If you already know what will come out, write a sermon.`},
 {h:"Question types and what they need", body:`The question chooses the method, not the other way round.

- **How many? How much?** → a survey, with a proper sample.
- **Are they connected?** → correlation, regression.
- **Does it work? Does it cause?** → an experiment, or a good quasi-experiment.
- **How does it develop?** → longitudinal.
- **What is it like? What does it mean?** → interviews, phenomenology.
- **How does it come about?** → grounded theory, process studies.
- **How is it talked about, and what does that do?** → discourse analysis.
- **Is this concept clear? Does this argument hold?** → **conceptual** research.

For *clinical* questions there's **PICO**: **p**opulation, **i**ntervention, **c**omparison, **o**utcome. 'In adults with panic disorder (P), does online CBT (I), compared with face to face (C), reduce attacks (O)?'

**Conceptual work** is research too. Its data are texts and arguments. It has a method: collect the uses of a concept; distinguish them; find the hidden premises; test them against difficult cases; propose something better; answer the strongest objection. It's judged by clarity, fairness to opponents, and whether something follows from it. *It isn't the easy way out for those who don't like statistics.*`},
 {h:"Searching so that others could repeat it", kind:"ev", body:`**Where**: PsycINFO, PubMed, Scopus, Google Scholar; for South Africa also Sabinet and SciELO SA. Your librarian is the most underused expert on campus.

**How**: list each concept with its synonyms. *Synonyms* are joined with OR, *concepts* with AND.

(nurse* OR 'nursing staff') AND ('patient death' OR bereavement) AND (coping OR distress)

Then **snowball**: backwards through the references of the best paper, and forwards through those who have cited it. Write down *what* you searched for, *where* and *when*.

**Kinds of review**

- **Narrative**: an expert tells the story. Readable, and easily biased.
- **Scoping**: what's out there at all?
- **Systematic**: a fixed question, a complete search, clear criteria, each study appraised. Reported according to **PRISMA 2020** (27 items and a flow diagram; Page et al., 2021).
- **Meta-analysis**: a systematic review that also *pools the numbers*.

**Read in this order**: title, abstract, the *last* paragraph of the introduction (the question), the tables, the methods. The discussion last, since there the authors tell you what you're supposed to think. *Never cite something of which you've read only the abstract.* You'll be found out, and besides, it's a small lie.`},
 {h:"A review is an argument", body:`Weak: 'Smith (2010) found... Dlamini (2015) found... Naidoo (2019) found...' That's a *shopping list*. The paragraph begins with a *name*.

Strong: 'Whether debriefing helps is disputed. Early studies reported relief; the controlled trials don't. The difference may lie in...' Here the paragraph begins with a *claim*. The names stand in brackets, where they belong.

**A matrix** saves weeks. One row for each study; columns for question, sample, method, finding, weakness, and *what it has to do with mine*. Then read *down the columns*. That's how you see that all the samples were American, or that nobody has asked the night shift.

**The gap**. 'Little research has been done on...' isn't an argument. Perhaps there's a good reason. Say instead why it *matters* that we don't know. Good gaps: contradictory findings; a group left out; a method that couldn't see something; a concept that everyone uses differently.

**Order**: from the broad to the narrow, like a funnel. At the bottom the question falls out, and the reader should think: *of course. Someone has to look into that.*`},
 {h:"From concept to measure", kind:"pr", body:`**Conceptualise**: what do I mean by 'stress'? An *event*? A *feeling*? A *reaction of the body*? Three different studies.

**Operationalise**: how do I recognise it? 'Score on the Perceived Stress Scale.' 'Cortisol in saliva at 08:00.' 'Number of days off sick.'

Between the two lies a gap in which most studies get lost. **What does the measure miss?** A person who says on the form that he's fine, and hasn't slept for a week.

**Hypothesis**: directed, testable, with its reason. 'Because an unfinished task keeps attention busy, students who write a to-do list before bed will fall asleep sooner than those who write about what they've finished.' *(It has been tested, with 57 people in a sleep laboratory. They did.)*

**Aim and objectives** (for qualitative and conceptual work): one aim, three to five objectives, each beginning with a *verb that can be checked*: to describe, to compare, to distinguish. Not 'to look at', nor 'to raise awareness'.

**Exercise.** Take 'faith' and write down three operationalisations. What does each miss? (Mass attendance. A scale. What someone does when no one is looking.) Then decide which of your questions may be asked with a scale, and which may not.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas has a whole question on *how to study*, and places it, surprisingly, under **temperance** (ST II-II q.166). Everyone by nature wants to *know*, as he wants to eat. So this desire too can go wrong in two directions: greed and sluggishness. **Studiousness** is the right measure. It holds back the person who wants to know everything at once. It also drives on the one who'd rather lie down, because study is *tiring* (q.166 a.2 ad 3).

Anyone who, instead of writing his literature review, has had 43 tabs open for three weeks suffers not from too little zeal but from a lack of temperance. It's oddly comforting.`}
],
theo:{h:"Curiosity killed the thesis", body:`What we praise in children the tradition counts among the vices: *curiositas*. It isn't the wish to know. Aquinas says expressly that knowing the truth is *good in itself* (ST II-II q.167 a.1). It's the *desire* that can be disordered, and he gives four ways. Each has an exact counterpart on campus.

1. **It keeps me from what I owe.** Someone studies what's less useful and neglects what's his duty. *The exam is on Monday, and I'm reading about how octopuses sleep.*
2. **From a bad teacher.** He wants to learn from those from whom one shouldn't. *'I did my own research.' On YouTube, at two in the morning.*
3. **Without its end.** He wants to know about created things without relating them to God. *Knowledge as a collection. I know what serotonin does, and have forgotten why I wanted to help people.*
4. **Beyond my powers.** He reaches for what he can't yet understand, and so falls into error. *Quantum physics and consciousness, in the second year.*

And two more that spoil good knowledge from outside: to know so as to be *admired*, and to know so as to do *harm*.

**The remedy isn't to want less.** It's to want *one thing*. St Bernard put it like this in a sermon on the Song of Songs (Sermon 36): some want to know only in order to know; that's curiosity. Some, so as to be known; that's vanity. Some, so as to sell it; that's trade. But some want to know so as to *build others up*, and that's *love*. And some so as to *be built up*, and that's prudence.

**Counsel.** Before one acts, says Aquinas, one *inquires* (*consilium*, I-II q.14), and an inquiry has a beginning and an *end*. It starts from the goal and works backwards until it comes to the *first thing that I can do now*. There it stops. It's the best advice for a research proposal that I know of. If at the end of the day you don't know what the first step is tomorrow, you haven't finished asking. If you do, stop.

**Who may ask?** There's a piety that's afraid of questions. The Bible is full of them. Job asks for chapter after chapter. Mary asks an *angel*: 'How shall this be done?' (Luke 1:34). It isn't doubt. It's the question of someone who wants to do it. And in the only story that we have of Jesus as a boy of twelve he's sitting among the teachers, 'hearing them, and asking them questions' (Luke 2:46). His *questions* astonished people as much as his answers.

**A student's prayer** can be short. Before you open the books: *What do I owe whom with this?* Afterwards: *Thank you. I'm closing the tabs now.*`,
 terms:[["Studiousness (*studiositas*)","The right measure in the desire to know (II-II q.166)."],["Curiosity (*curiositas*)","Disordered desire for knowledge (II-II q.167)."],["Counsel (*consilium*)","The inquiry that comes before choosing (I-II q.14)."],["Docility","Readiness to be taught."]],
 read:"ST II-II q.166 a.1–2; q.167 a.1; ST I-II q.14 a.1, a.5–6; CCC 2293–2294, 2500; Luke 2:41–52"},
terms:[["FINER","Feasible, interesting, novel, ethical, relevant."],["PICO","Population, intervention, comparison, outcome."],["Boolean operators","AND narrows, OR widens, NOT excludes."],["PRISMA","The reporting standard for systematic reviews."],["Snowballing","Following references backwards and citations forwards."],["Conceptualisation","Saying what one means by a term."],["Operationalisation","Saying how one will recognise or measure it."],["Conceptual research","Inquiry whose data are concepts and arguments."],["Research gap","Something that we don't know and that it matters not to know."]],
sources:`Booth, W.C. et al. (2016) *The Craft of Research*. 4th edn. Chicago: University of Chicago Press.

Hulley, S.B. et al. (2013) *Designing Clinical Research*. 4th edn. Philadelphia: Lippincott Williams & Wilkins.

Page, M.J. et al. (2021) The PRISMA 2020 statement. *BMJ*, 372, n71. doi:10.1136/bmj.n71.

Scullin, M.K. et al. (2018) The effects of bedtime writing on difficulty falling asleep. *Journal of Experimental Psychology: General*, 147(1), 139–146. doi:10.1037/xge0000374.

Aquinas, *Summa Theologiae* I-II q.14; II-II q.166 a.1–2; q.167 a.1.`,
mem:{keys:[["Because... in order to...","'I'm studying X because I want to find out Y in order to help you understand Z'"],["Start with a claim","A review argues; a shopping list starts each sentence with a name"],["43 tabs","Studiousness is a kind of temperance (II-II q.166)"]],
 cards:[["What does PICO stand for?","Population, intervention, comparison, outcome."],["How does a systematic review differ from a narrative one?","It has a fixed question, a full and repeatable search, explicit criteria and appraisal of every study."],["What is the difference between conceptualising and operationalising?","Saying what a term means, and saying how one will recognise or measure it."],["Under which virtue does Aquinas place good study, and why?","Temperance, since the desire to know needs measure, both against greed and against sloth (II-II q.166)."]]}});

L({id:"res-sampling", title:"Whom do I ask, and with what?", refs:"Hennink & Kaiser (2022) · Cohen (1988) · Flake & Fried (2020) · Foxcroft & de Kock (2023) · ST I-II q.94 a.4; II-II q.47 a.3; I q.86 a.1", mins:22,
outcomes:["Distinguish population, sampling frame and sample","Compare probability and non-probability sampling","Decide on a sample size, quantitative and qualitative","Explain levels of measurement, reliability and validity in practice","Adapt a measure for use in South Africa","Relate the general and the singular in Aquinas to sampling"],
sections:[
 {h:"A spoonful of soup", body:`To know whether the soup is salty, you needn't eat the whole pot. *One spoonful will do, if you've stirred.*

That's sampling. The size of the pot hardly matters. What matters is whether you've **stirred**.

- **Population**: everyone about whom I want to say something.
- **Sampling frame**: the list from which I draw. (Who isn't on it? People without a phone.)
- **Sample**: those whom I ask.
- **Respondents**: those who answer. (And who didn't?)

In 1936 an American magazine sent out ten million ballot cards, got back *2.4 million*, and was badly wrong about who'd win the election. People usually blame its lists, which came largely from telephone books and car registers. Later work puts much of the blame on something else: *who bothers to send a card back?* George Gallup asked some fifty thousand, chosen with more care, and got the winner right. **A big biased sample is only more certain of its mistake.**

*Where does your sample leak?* Go through the four levels and ask at each: who fell out here, and are they different from those who stayed in? In an online survey on burnout, those with the worst burnout are missing. They didn't have the strength to open the link.`},
 {h:"Ways of drawing", body:`**With chance** (*probability*): everyone has a known chance of being chosen. Only here do the formulas for the margin of error really apply.

- *Simple random*: names from a hat.
- *Systematic*: every tenth. (Beware of patterns.)
- *Stratified*: divide into groups (faculty, sex), then draw from each. More exact.
- *Cluster*: first draw schools, then classes. Practical in a large country. It needs a larger sample, since children in one class resemble one another.

**Without chance** (*non-probability*)

- *Convenience*: whoever's sitting there. Most of psychology.
- *Quota*: 50 men, 50 women, but any men and any women.
- *Snowball*: each one names others. For hidden groups. You get *one* circle of friends.
- *Purposive*: chosen on purpose because they *know something*. The rule in qualitative work, and there it's no weakness.

**Be honest.** A convenience sample isn't a sin, if one doesn't then write 'South Africans believe...'. Write: '212 psychology students at one university, mostly women, mostly urban...' And think out loud about *which way* that would shift the result.`},
 {h:"How many?", kind:"ev", body:`**Quantitative.** Four things hang together: *size of the effect*, *n*, *alpha*, and **power** (the chance of finding the effect if it's there; the goal is at least 80%). Fix three and you get the fourth.

To compare two groups with alpha .05 and power 80% you need *in each group* about

- **26** people for a *large* effect (d = 0.8),
- **64** for a *medium* one (0.5),
- **394** for a *small* one (0.2).

Read this list twice. Most real effects in psychology are small to medium. So a study with 20 per group will mostly find nothing; or it finds something by luck, and then it's *too big*. (That's why the first study is so often the most impressive.) Do the calculation *before*, with free software such as G*Power.

**Qualitative.** One goes on until nothing essentially new is being said (**saturation**). In studies that tested it, this was reached after **9 to 17** interviews or 4 to 8 focus groups, *if* the group was fairly homogeneous and the question narrow (Hennink & Kaiser, 2022). Virginia Braun and Victoria Clarke object that meaning isn't a tank that gets full. They'd rather ask how *rich* the material is for this question. Both can be defended. '12, because everyone does it' can't.`},
 {h:"The ruler", body:`**Levels**: *nominal* (names: isiZulu, Sepedi), *ordinal* (order: first, second), *interval* (equal steps, no true zero: °C, IQ), *ratio* (true zero: seconds). An answer from 'strongly disagree' to 'strongly agree' is strictly speaking ordinal. Nearly everyone works out means. For the sum of several items that's usually defensible. For *one* item it's shaky.

**Reliable?** Does it give the same answer twice? Cronbach's alpha over .70 is the usual rule. *Alpha doesn't tell you that it's only one thing.* Ask the same question in ten versions, and you'll have a splendid alpha.

**Valid?** Does it measure *that*? It's a question of evidence, never ticked off once and for all.

**Jessica Flake and Eiko Fried** (2020) speak of *questionable measurement practices*. Researchers alter a scale, drop items or make one up, and mention it in half a sentence. If the ruler is crooked, no statistics will help. **For each measure in your study, write down**: Who made it? For whom? How reliable was it in *my* sample? What did I change, and why?`},
 {h:"Made in Minnesota, used in Mamelodi", kind:"pr", body:`**Can I use this questionnaire here?**

1. **Is there the concept?** In several South African languages there's no single word for 'depression' that everyone uses. People speak of *thinking too much*, or of a *painful heart*.
2. **Is it said like that?** 'Feeling blue.' 'Butterflies in the stomach.'
3. **Translate properly**: forwards, *back again by someone else*, compare, then talk it through with a group. Literal isn't faithful.
4. **Is the *form* familiar?** Multiple-choice tests are a cultural technique. Whoever has never seen one is tested on *that* first.
5. **Try it out** with ten people. Have them *think aloud*. ('What did you have in mind when you ticked "sometimes"?') You'll learn more from it than from alpha.
6. **Check it afterwards**: does the scale hang together *here*? Do the same things go together?
7. **Norms**: may I say 'above average'? Above *whose*?

**Wording items**: short; one thing at a time (not 'I'm tired *and* sad'); no double negatives; don't lead ('Don't you agree that...'); offer 'don't know'.

And **ask no more than you need**. Someone is giving you twenty minutes of his life.`},
 {h:"The Thomistic lens", kind:"th", body:`Can one know the *individual* scientifically? Aquinas says: not directly. The intellect grasps the *universal*, human being, grief. It reaches this one, *Socrates*, only by turning back to the senses and to experience (ST I q.86 a.1).

Hence two kinds of knowing people. *Science* knows what holds of many. **Prudence** needs both: the general principle *and* the singular, since one acts in singulars (II-II q.47 a.3). A sample tells you what holds 'for the most part'. The woman in front of you is never 'the most part'. *Anyone who treats the mean instead of the person has made a mistake in logic before he's made one in ethics.*`}
],
theo:{h:"The one who was missing from the list", body:`**David's census.** King David orders the people to be counted: a full survey, 100% of the men able to bear arms. His general, Joab, is uneasy and asks *why*. When the numbers are in, David's heart strikes him: 'I have sinned very much in what I have done' (2 Kings 24:10 in the Douay Bible; 2 Samuel). What was wrong? The counting? In the Book of Numbers God himself has the people counted. The commentators say: the *purpose*. He wanted to see how strong he was. He turned people into *strength*.

It's a good story for anyone who'll be saying 'N = 312' with pride. *What do I count them for?*

**And the opposite.** A man has a hundred sheep, and one is missing (Luke 15:4). He notices! That means that *he had counted*. Out of love one counts as well. A mother on the beach counts constantly. He leaves the ninety-nine and goes. Any statistician would tell him that 1% attrition is excellent.

So there are two ways of counting: one in which the individual *vanishes* into the number, and one in which the number is there so that *no one* goes missing. **Good epidemiology is of the second kind.** The figure of nine in ten without treatment isn't meant to be admired. It's meant to send someone out looking.

**The missing** are a moral question as well as a technical one. Who isn't in my sample? Usually it's the same people who are missing everywhere: those without data, without an address, without the language of the questionnaire, in hospital, in prison, too tired. In fact *what you did it to the least of these* is also a sampling criterion.

**The name.** In the Bible God counts the *stars*, 'and calleth them all by their names' (Psalm 146:4). Both at once. The number *and* the name. We can't do that. For us it's one or the other: in the data file *Participant 17*, and on the street *Lerato*. So a researcher needs two virtues that pull in opposite directions. The *discipline* to turn Lerato into 17, so that she's protected and nothing falsifies the result. And the *memory* that 17 is Lerato.

**The measure.** 'With what measure you mete, it shall be measured to you again' (Matthew 7:2). It's meant differently, of course. But one may hang it up in the psychometrics lab.

**Tonight**: whom have I counted today, and whom have I counted *out*?`,
 terms:[["Universal and singular","What holds of many; this one here (I q.86 a.1)."],["*Ut in pluribus*","'For the most part': how rules about contingent things hold (I-II q.94 a.4)."],["Prudence","Right reason about what to do in the singular case (II-II q.47 a.3)."]],
 read:"ST I q.86 a.1; ST I-II q.94 a.4; ST II-II q.47 a.3; Luke 15:1–7; 2 Kings 24 (2 Samuel 24); CCC 1931, 2294"},
terms:[["Sampling frame","The list from which the sample is drawn."],["Probability sample","Everyone has a known chance of being chosen."],["Stratified and cluster sampling","Drawing from every group; drawing whole groups."],["Purposive sampling","Choosing people because they know what one wants to understand."],["Statistical power","The chance of finding an effect that's there."],["Saturation","The point at which new interviews add nothing essential."],["Levels of measurement","Nominal, ordinal, interval, ratio."],["Cronbach's alpha","A measure of how far items hang together."],["Back-translation","Translating back by another person in order to check."]],
sources:`Braun, V. & Clarke, V. (2021) To saturate or not to saturate? *Qualitative Research in Sport, Exercise and Health*, 13(2), 201–216.

Cohen, J. (1988) *Statistical Power Analysis for the Behavioral Sciences*. 2nd edn. Hillsdale, NJ: Erlbaum.

Flake, J.K. & Fried, E.I. (2020) Measurement schmeasurement: questionable measurement practices and how to avoid them. *Advances in Methods and Practices in Psychological Science*, 3(4), 456–465.

Foxcroft, C. & de Kock, F. (eds) (2023) *Introduction to Psychological Assessment in the South African Context*. 6th edn. Cape Town: Oxford University Press Southern Africa.

Hennink, M. & Kaiser, B.N. (2022) Sample sizes for saturation in qualitative research: a systematic review of empirical tests. *Social Science & Medicine*, 292, 114523. doi:10.1016/j.socscimed.2021.114523.

Aquinas, *Summa Theologiae* I q.86 a.1; I-II q.94 a.4; II-II q.47 a.3.`,
mem:{keys:[["Stir the soup","Bias matters more than size"],["26, 64, 394","People per group for a large, medium and small effect at 80% power"],["9 to 17","Interviews to saturation in a homogeneous group with a narrow question"]],
 cards:[["Why can a huge sample be worthless?","If it's biased, size only makes one more certain of the wrong answer."],["What four quantities are linked in a power analysis?","Effect size, sample size, alpha and power."],["Why isn't purposive sampling a weakness in qualitative research?","It chooses people who know what one wants to understand; it doesn't aim at statistical representation."],["What should you report about every measure?","Its source, for whom it was made, its reliability in your sample, and any changes with reasons."]]}});

L({id:"res-designs", title:"Designs and the four validities", refs:"Shadish, Cook & Campbell (2002) · Hill (1965) · Hopewell et al. (2025) · ST I q.115 a.4; I q.83 a.1 ad 3; I-II q.75; q.77 a.1", mins:24,
outcomes:["Explain the four validities and their threats","Compare experiments, quasi-experiments and observational designs","Read a causal diagram: confounder, mediator, collider","Judge a claim of causation with Hill's viewpoints","Improve a weak design","Explain causes in Aquinas, and why free acts aren't effects like others"],
sections:[
 {h:"What would have happened otherwise?", body:`Lindiwe was depressed. She went to therapy. Now she's better. *Did the therapy do it?*

To know that, we'd have to see the *same* Lindiwe over the same months *without* therapy. This is the **counterfactual**, and nobody can ever see it. All research designs are more or less clever ways of making a *stand-in* for the Lindiwe who isn't there.

**Six other explanations** for her getting better:

- she'd have recovered anyway (**maturation**);
- people come when they're at their worst, and after that it nearly always gets better (**regression to the mean**);
- she found a job in March (**history**);
- she filled in the same form for the fourth time (**testing**);
- the worst ones had dropped out (**attrition**);
- she wanted to please you (**demand**).

Go through this list whenever somebody says, 'I've seen that it works.' He's seen that *something* happened. He isn't lying. He's simply never met the Lindiwe who didn't come.`},
 {h:"The four validities", body:`Donald **Campbell**, Thomas **Cook** and William **Shadish** give four questions for every study.

1. **Statistical conclusion validity**: *Is there a connection at all?* Threats: too few people, crude measures, twenty tests of which one 'worked'.
2. **Internal validity**: *Is it cause and effect?* Threats: the six above, and **selection**, that the groups differed from the start.
3. **Construct validity**: *Is it what I call it?* Was it 'mindfulness' that helped, or an hour of peace with a friendly person? Does the scale measure 'resilience', or good mood?
4. **External validity**: *Does it hold elsewhere?* For other people, places, times, versions?

**They pull against each other.** The tighter the laboratory (2 up), the further away from life (4 down). No study has all four. *A whole literature can.*

**Don't confuse them with the validity of a test** (content, criterion, construct), nor with psycho-political validity. The same word, three neighbours. In an exam say at once which one you mean.

**In which order?** Campbell put internal validity first. Lee Cronbach objected: what use is a certain answer about something that occurs nowhere? Both were right about different studies.`},
 {h:"Designs from strong to weak", body:`**Experiment (RCT).** Chance decides who gets what. Chance knows no confounders, not even those of which no one has thought. That's its genius. *Limits*: often not possible or permitted; those who take part aren't like the rest. Reported according to **CONSORT 2025** (30 items; Hopewell et al., 2025).

**Quasi-experiment.** No chance, but a comparison.

- *Non-equivalent groups*: two schools, before and after.
- *Interrupted time series*: many measurements, then the new law. Is there a kink in the line?
- *Regression discontinuity*: everyone under 50% gets extra lessons. Compare the 49s with the 51s.

**Longitudinal (cohort).** The same people over the years. Shows what came *first*.

**Case–control.** Begins with those who are ill, and looks back. Good for rare things. *Memory deceives.*

**Cross-sectional.** Everyone once. Quick, cheap, and mute about direction. Are lonely people on their phones more, or people on their phones more lonely? *From this you can't tell.* And 'over time' is a word that it may not use.

**Single case (N-of-1).** One person, many measurements: without, with, without, with. In the hands of a careful therapist it's a real experiment.`},
 {h:"Drawing the causes", kind:"ev", body:`Draw arrows before you do the sums. Three patterns are enough for the beginning.

**Confounder**: A ← **C** → B. *Heat* makes people eat ice cream and drown. **Control for it.**

**Mediator**: A → **M** → B. Therapy → *less avoidance* → less fear. Control for M, and you've made the effect *vanish* that you were looking for. **Leave it alone** (unless you want to know *how* it works).

**Collider**: A → **C** ← B. This one catches professors. Suppose that talent and looks have nothing to do with each other. To be a film star it takes one or the other. *Among film stars* those with less looks will then be more talented. The connection was *made* by looking only at film stars. **Never control for it, and beware of samples that select for it.** (Studies *in hospitals* do so all the time.)

So 'we controlled for everything' isn't a boast. It's a worry.

**Austin Bradford Hill** (1965), who helped to prove that smoking kills without ever forcing anyone to smoke, asked: Is the link *strong*? Found *again* and again? Does the cause come *before*? *More* cause, more effect? Is it *plausible*? Do experiments agree? He called them *viewpoints*, not criteria. None is proof, he said, and none can be demanded. Later writers make one exception: an effect can't come *before* its cause.`},
 {h:"Mend this study", kind:"pr", body:`*'We offered a stress workshop. 24 students signed up. Stress before: 28. After: 21. p = .01. The workshop reduces stress.'*

**What's wrong?** Try it yourself before you read on.

- No comparison: maturation, regression (they came *because* they were stressed), history (before: exam week; after: holidays!).
- They signed up themselves: selection.
- 24 people, one measure, self-report, and the lecturer collected the forms.
- 'The workshop': the content, the biscuits or the company?

**Mended**

1. *60 sign up. Lots are drawn*: 30 now, 30 in six weeks (**waiting list**). Nobody goes short.
2. *Both* groups are measured at the *same* times.
3. Someone *else* collects the forms, by number.
4. A second measure that isn't self-report: sleep from a watch, or number of classes missed.
5. *Another* measurement after three months.
6. Everyone who was drawn is counted, *also those who stayed away* (**intention to treat**).
7. The plan was put on the internet *beforehand*.

It costs the same number of biscuits. That's the point: a good design is hardly ever more *expensive*. It's only *thought of earlier*.`},
 {h:"The Thomistic lens", kind:"th", body:`Psychology asks almost only about *one* kind of cause: what pushed it? Aquinas, with Aristotle, asks **four** questions. What's it *made of*? What *is* it? What *brought it about*? What's it *for*?

Why is she crying? *Material*: tear glands. *Efficient*: the phone call. *Formal*: it's grief. *Final*: she's saying goodbye. All four are true at the same time, and nobody would say that the glands *refute* the grief. Most quarrels between 'biological' and 'psychological' explanations are between people who are answering different ones of the four questions.`}
],
theo:{h:"Can one predict a free act?", body:`If psychology discovers causes of behaviour, what happens to freedom? Many students lose something at this point, often without noticing. *If my choice has causes, it wasn't mine.*

**Aquinas asks this about the stars.** In his day that was the neuroscience: the heavenly bodies act upon our bodies and so upon our moods. He doesn't deny it. The influence is *real*. It goes through the body and the passions. *Therefore*, he says, astrologers often predict correctly, above all about *crowds*, since most people follow their passions. But no one is *compelled*. A wise person can resist, and so of the *individual* nothing certain can be foretold. He sums it up with a saying: 'the wise man is stronger than the stars' (ST I q.115 a.4 ad 3).

Read that again with 'genes' or 'childhood' in place of 'stars'. It's an exact description of what psychology finds: *correlations in groups, never necessity in the individual*. A risk factor of 2.3 is a statement about many. About you it says: *here's where you'll have to be strong*.

**Causes that incline and don't compel.** Between 'nothing influences me' and 'I couldn't have done otherwise' lies the whole country of human life. Aquinas maps it with care. The senses, passion and habit *incline* (I-II q.75; q.77). They can make it so hard that the guilt is small, or none at all. But as long as reason isn't quite switched off, there remains a *little* gap. Therapy is the art of making it wider.

**And God?** Doesn't *he* cause everything? Yes, and *in such a way* that things happen in their own manner: the necessary necessarily, and the free *freely* (I q.83 a.1 ad 3; I-II q.10 a.4). A bad cause pushes. A good teacher *causes* that his pupil thinks for himself. The more he causes it, the freer the pupil is. If one may say so: that's how God does it.

**What to say, then, of the experiment?** That it's *possible*. The world isn't chaos and isn't whim. Things have natures, and act accordingly, today as yesterday. The belief that nature is *orderly* and that it *might have been otherwise*, so that one has to go and *look*, came to modern science not least from the doctrine of creation. An eternal necessary world could be worked out in one's head. An arbitrary one couldn't be studied at all. *A world made freely and wisely has to be visited.*

'Thou hast ordered all things in measure, and number, and weight' (Wisdom 11:21). The Middle Ages loved to quote it. It's quite a good motto for a statistics course.

**Casting lots.** Before Pentecost the apostles draw lots between two men who are *equally suitable* (Acts 1:26). It's the first randomisation in the history of the Church, with n = 2. They'd narrowed it down with reason as far as it would go. Then they left it. A trialist would only ask about allocation concealment.`,
 terms:[["Four causes","Material, formal, efficient and final."],["Inclining cause","One that influences without compelling."],["Secondary causes","Creatures that truly cause, moved by the first cause."],["Contingency","That something is, and might not have been, or been otherwise."]],
 read:"ST I q.83 a.1 ad 3; I q.115 a.4; ST I-II q.75 a.1–3; q.77 a.1; CCC 306–308, 1730–1735; Wisdom 11:21"},
terms:[["Counterfactual","What would have happened without the cause."],["Internal validity","Whether the cause really brought about the effect."],["External validity","Whether it holds for other people, places and times."],["Statistical conclusion validity","Whether there's a real association."],["Construct validity","Whether it is what one calls it."],["Regression to the mean","Extreme values tend to be followed by less extreme ones."],["Confounder","A common cause of both; control for it."],["Mediator","A step between cause and effect."],["Collider","A common effect; controlling for it creates false links."],["Intention to treat","Analysing everyone in the group to which he was drawn."]],
sources:`Hill, A.B. (1965) The environment and disease: association or causation? *Proceedings of the Royal Society of Medicine*, 58(5), 295–300.

Hopewell, S. et al. (2025) CONSORT 2025 statement: updated guideline for reporting randomised trials. *BMJ*, 389, e081123. doi:10.1136/bmj-2024-081123.

Rohrer, J.M. (2018) Thinking clearly about correlations and causation: graphical causal models for observational data. *Advances in Methods and Practices in Psychological Science*, 1(1), 27–42.

Shadish, W.R., Cook, T.D. & Campbell, D.T. (2002) *Experimental and Quasi-Experimental Designs for Generalized Causal Inference*. Boston: Houghton Mifflin.

Aquinas, *Summa Theologiae* I q.83 a.1; I q.115 a.4; I-II q.75; q.77 a.1.`,
mem:{keys:[["The Lindiwe who didn't come","Every design is a stand-in for the counterfactual"],["Control the fork, leave the chain, avoid the collider","Confounder, mediator, collider"],["Stronger than the stars","Causes incline; they don't compel (I q.115 a.4 ad 3)"]],
 cards:[["Name the four validities of a study.","Statistical conclusion, internal, construct and external validity."],["What is regression to the mean?","People measured at an extreme tend to be nearer the average next time, even without treatment."],["Why shouldn't one control for a collider?","It's a common effect, and conditioning on it creates a link that doesn't exist."],["What did Hill think his nine viewpoints could do?","Help one to judge. None proves causation and none can be demanded; later writers except only that the cause must come first."]]}});

L({id:"res-analysis", title:"Choosing and reading an analysis", refs:"Simmons et al. (2011) · Silberzahn et al. (2018) · Scheel et al. (2021) · Wasserstein et al. (2019) · ST II-II q.110 a.1; q.109 a.3; CCC 2464, 2483", mins:23,
outcomes:["Choose an analysis from question and data","Read t, F, chi-square, r and regression output","Check assumptions and deal with missing data","Explain moderation, mediation and nested data","Explain researcher degrees of freedom and how to bind oneself","Explain honesty with data as a matter of justice"],
sections:[
 {h:"Which test?", body:`Ask three things: *What do I want to know? What kind of variables? How many groups, or how many times?*

**Differences between means** (outcome: a number)

- two groups → **independent t-test**
- the same people twice → **paired t-test**
- three or more groups → **ANOVA** (F), then compare in pairs, with a correction
- groups *and* times → **mixed ANOVA** or a multilevel model

**Relationships**

- number and number → **correlation** (r)
- several predictors → **multiple regression**
- outcome yes/no → **logistic regression** (odds ratio)

**Counts in boxes**

- category by category → **chi-square** (χ²)

**When the data misbehave** (few people, ranks, very lopsided): **Mann–Whitney**, **Wilcoxon**, **Kruskal–Wallis**, Spearman.

**A secret.** Most of these are *the same thing*: the linear model. A t-test is a regression with one predictor that's either 0 or 1. If you understand *regression*, you've understood nearly all of it. If you've learnt fifteen tests by heart, you've learnt fifteen tests by heart.`},
 {h:"Reading the sentence", body:`**F(2, 87) = 4.62, p = .012, η²p = .10**

Three groups (2 = 3 − 1), 90 people (87 + 3). They aren't all the same. About a tenth of the (remaining) variance goes with the group. *Which* one differs isn't stated here.

**χ²(1, N = 240) = 6.1, p = .014, φ = .16**

Two by two. Connected, but weakly.

**β = .24, 95% CI [.11, .37], p < .001; R² = .19**

If the predictor goes up by one standard deviation, the outcome goes up by a quarter of one, *with the others held constant*. All of them together explain 19%. Four fifths remain unexplained. That's normal. People are like that.

**OR = 1.8 [0.9, 3.6]**

The odds are higher by four fifths. *But the interval contains 1.* So it's compatible with nothing at all, and with a good deal.

**Order of reading**: How *many* people? How *large*? How *uncertain*? Only *then* p. Most people do it the other way round, and never get as far as the first question.

**'Significant'** means: hard to explain by chance alone. It doesn't mean *important, large, proven* or *true*. **'Not significant'** doesn't mean *no effect*. It means: *I couldn't tell.*`},
 {h:"Before you press the button", body:`**Look at the data.** *With your eyes.* Histogram, scatterplot. In 1973 Francis Anscombe made up four little data sets with the same means, the same variances and the same correlation. One is a line, one a curve, one a line with a runaway point, and one is nonsense. The numbers don't tell you. The picture does, in a second.

**Assumptions**: are the observations *independent*? (The most important, and the one most often broken.) Are the *residuals* more or less normal? Is the spread similar? Is it a straight line?

**Nested data.** 600 children in 20 schools aren't 600 independent observations. Children in one school breathe the same air. Whoever ignores that finds 'effects' that aren't there. **Multilevel models** were made for this.

**Missing data.** Why are they missing? *By chance*: annoying. *Because of what one would have measured* (the most depressed don't fill in the depression scale): dangerous. Simply leaving them out assumes the first. **Multiple imputation** is usually better. *Always say how many were missing, and where.*

**Moderation and mediation.** *Moderation*: for whom, or when? (Therapy helps *more* with social support.) *Mediation*: how, by which route? People who mix up the two words have to repeat the module.`},
 {h:"The garden of forking paths", kind:"ev", body:`Joseph **Simmons** and colleagues (2011) proved with real participants that listening to a song by the Beatles made people *a year and a half younger*. Statistically significant! They'd only done what many did: measured several things, reported *one*; looked, then collected a few more; tried it with and without a control variable. They hadn't lied in any sentence. Together, such freedoms can push the rate of false alarms from 5% to above **60%**.

**Twenty-nine teams, one data set.** Do referees give dark-skinned footballers more red cards? All the teams got *the same* figures. Their answers ran from an odds ratio of **0.89** to **2.93**. Twenty found a significant effect, nine didn't (Silberzahn et al., 2018). Nobody cheated. Each made reasonable choices, and *different* ones.

**What's published.** In ordinary psychology articles the first hypothesis was confirmed in **96%** of cases. In *registered reports*, where a journal accepts the study *before* the results are known, it was **44%** (Scheel et al., 2021). So either psychologists are clairvoyant, or something is being kept in a drawer.

**The remedy is to tie oneself to the mast**, like Odysseus

- **Preregister**: hypothesis, sample, analysis, exclusions, with a date, *before* you look.
- **Say openly** what was planned and what you noticed on the way. Exploring is allowed! It just isn't testing.
- **Report everything** you measured.
- **Share** data and code, if privacy allows.`},
 {h:"Twelve lines for your results", kind:"pr", body:`**A plan that you can write today**

1. *Main question*, in one sentence.
2. *Outcome*: which scale, which score, at which time.
3. *Analysis*, and why that one.
4. *Smallest effect that would interest me*, and why.
5. *Sample size*, from the power calculation.
6. *When do I exclude someone?* (Failed attention checks, under three minutes.)
7. *What do I do with missing data?*
8. *How do I check assumptions, and what if they don't hold?*
9. *Which other analyses* will I do, marked as exploratory?
10. *What result would show me that I'm wrong?*
11. *Where is this plan deposited?* (osf.io, free.)
12. *Who checks my code?*

**Write the results section with invented numbers.** *Before* you collect. You'll notice at once whether your design can answer your question at all. It's the most useful afternoon in the whole project.

**Software**: JASP and jamovi are free and friendly. R is free and for life.

**Tell it in words first.** 'Those who'd written a to-do list fell asleep about nine minutes sooner.' *Then* the brackets.`},
 {h:"The Thomistic lens", kind:"th", body:`A lie, says Aquinas, is saying something with the intention of saying what's *false* (cf. ST II-II q.110 a.1). Is it a lie to report only the one of eight analyses that worked? Every figure is correct.

He counts truthfulness as a part of **justice** (q.109 a.3), because people can only live together if they can *rely* on one another's signs. A p-value is such a sign. It says: 'I looked once, and this is what I saw.' If I looked eight times, the *sign* is false although the *number* is right. One can lie with a true sentence. It's even the most respectable way.`}
],
theo:{h:"Just weights", body:`'A deceitful balance is an abomination before the Lord: and a just weight is his will' (Proverbs 11:1).

In the market at Jerusalem there were traders with two sets of stones in the bag, a heavier one for buying and a lighter one for selling. Neither stone was a *lie*. Each weighed what it weighed. The fraud lay in **choosing the stone afterwards**, according to the customer. 'Thou shalt not have divers weights in thy bag, a greater and a less,' says the Law (Deuteronomy 25:13).

It's the best definition of *p-hacking* there is, and it's 2,500 years old. With or without outliers? With or without the covariate? One-sided or two-sided? Each stone is *legitimate*. What's forbidden is reaching into the bag *after one has seen who's standing there*. **Preregistration means: put the stone on the table before the customer comes.**

**Who's harmed?** Aquinas's question about every sin against justice is: *to whom was something owed?* Not only the journal. The colleague who builds on it for three years. The patient who gets a treatment that doesn't work. The taxpayer. And *next year's student*, who can't repeat it and thinks that it's her fault. False results have victims. One just never gets to see them.

**Nobody begins with fraud.** It starts smaller, with *hope*. I *want* it to work: for the client, for the supervisor, for the scholarship. 'Everyone easily believes what he desires' (II-II q.60 a.3). In the first year one leaves out an outlier that *really was odd*. There was a reason. In the second one finds reasons more quickly. A Dutch professor of social psychology who'd made up the data for dozens of papers told it like this in his own book afterwards: small changes first, whole data sets at the end. *There was a slope, and it was comfortable.*

**Hence the small faithfulness.** 'He that is faithful in that which is least, is faithful also in that which is greater' (Luke 16:10). Note down every exclusion. Report the result that ruins the story. Write 'we don't know why.' It will hardly ever be praised. God reads the footnotes.

**The freedom in it.** Someone who has laid his stone on the table can *sleep*. He needn't manage the result any more. If it comes out: good. If not: *also* good, since then he's learnt something that's true, and it's *public*. A null result honestly reported saves ten others two years each. In heaven, I imagine, there's an enormous *Journal of Null Results*, and its authors have excellent seats.

**In the evening**: is there a stone in my bag that I don't mention?`,
 terms:[["Truthfulness","Giving others true signs; owed to them as a matter of justice (II-II q.109 a.3)."],["Lie","Speaking with the will to say what's false (II-II q.110 a.1)."],["Divers weights","Different standards chosen to suit the case (Deuteronomy 25:13)."],["Fidelity in small things","Honesty where no one is looking (Luke 16:10)."]],
 read:"ST II-II q.109 a.1–3; q.110 a.1; q.60 a.3; q.77 a.2; CCC 2464–2470, 2482–2487, 2409; Proverbs 11:1; Deuteronomy 25:13–16"},
terms:[["t-test, ANOVA","Compare two means; compare three or more."],["Chi-square","Tests whether categories are connected."],["Regression coefficient","Expected change in the outcome for one step in the predictor, others held constant."],["Odds ratio","How many times greater the odds are; 1 means no difference."],["Moderation","The effect differs according to a third variable."],["Mediation","The effect goes by way of a third variable."],["Nested data","Observations grouped in units, such as children in schools."],["Researcher degrees of freedom","Choices in analysis that can change the result."],["Registered report","A study accepted before its results are known."]],
sources:`Anscombe, F.J. (1973) Graphs in statistical analysis. *American Statistician*, 27(1), 17–21.

Field, A. (2018) *Discovering Statistics Using IBM SPSS Statistics*. 5th edn. London: Sage.

Scheel, A.M., Schijen, M.R.M.J. & Lakens, D. (2021) An excess of positive results: comparing the standard psychology literature with registered reports. *Advances in Methods and Practices in Psychological Science*, 4(2). doi:10.1177/25152459211007467.

Silberzahn, R. et al. (2018) Many analysts, one data set. *Advances in Methods and Practices in Psychological Science*, 1(3), 337–356. doi:10.1177/2515245917747646.

Simmons, J.P., Nelson, L.D. & Simonsohn, U. (2011) False-positive psychology. *Psychological Science*, 22(11), 1359–1366. doi:10.1177/0956797611417632.

Wasserstein, R.L., Schirm, A.L. & Lazar, N.A. (2019) Moving to a world beyond 'p < 0.05'. *American Statistician*, 73(sup1), 1–19.

Aquinas, *Summa Theologiae* II-II q.60 a.3; q.109 a.3; q.110 a.1.`,
mem:{keys:[["How many, how large, how uncertain, then p","The order in which to read a result"],["96% and 44%","Confirmed hypotheses in ordinary articles and in registered reports"],["Two stones in the bag","Choosing the analysis after seeing the data (Deut 25:13)"]],
 cards:[["What does 'not significant' mean?","That the study couldn't tell, and not that there's no effect."],["How do moderation and mediation differ?","Moderation: for whom or when the effect holds. Mediation: by what route it works."],["What did 29 teams with one data set show?","Reasonable analysts reached odds ratios from 0.89 to 2.93, so analytic choices matter greatly."],["Why is selective reporting a failure of justice, in Aquinas's terms?","A result is a sign on which others rely; a true number can still be a false sign (II-II q.109 a.3)."]]}});

L({id:"res-qual", title:"Listening as a method: qualitative research", refs:"Braun & Clarke (2006, 2022) · Smith et al. (2022) · Lincoln & Guba (1985) · Tong et al. (2007) · ST II-II q.60 a.4; I-II q.28 a.2; CCC 1776, 2477–2478", mins:24,
outcomes:["Match qualitative approaches to questions","Plan and conduct an interview and a focus group","Carry out a reflexive thematic analysis in six phases","Explain reflexivity and trustworthiness","Recognise poor qualitative work","Explain knowing by love, and the reverence owed to another's story"],
sections:[
 {h:"What numbers can't hear", body:`'On a scale of nought to ten, how bad was your father's death?' *Eight.* What have you learnt?

'Tell me about the day.' She's quiet for a while. 'The nurse ate a sandwich. I still can't eat cheese.' Now you know something.

**Qualitative research** asks for *meaning, experience, process*. It isn't quantitative research with too few people. It has other aims, and it's judged by other standards.

**Five approaches**

- **Phenomenology / IPA**: *What is it like?* A few people, in depth. (Jonathan Smith's *interpretative phenomenological analysis*.)
- **Grounded theory**: *What's going on here?* Builds a theory out of the data, going back and forth. (Glaser and Strauss.)
- **Ethnography**: *How do people live here?* Go there, stay, take part, write it down.
- **Narrative**: *How does he tell his life?* The story as a whole, not cut up.
- **Discourse analysis**: *What does the talk do?*

And **thematic analysis**: a flexible *way of working* that can serve several of these.

**In South Africa** it has a special weight. What people have lived through is often written nowhere. Whoever asks for it in their own language, and writes it down faithfully, is also doing something for the *archive*.`},
 {h:"The interview", body:`It resembles a conversation as a dance resembles walking.

**Before.** Six to ten *open* questions, from the easy to the hard and back to the easy. Try it on a friend. Two recorders. (One *will* fail.)

**Good questions**

- 'Tell me about the last time...' (*a day*, not an opinion)
- 'What happened then?'
- 'What was that like?'
- 'You said "heavy". Can you say more?'
- And: *silence*. Count to seven. Most of the best sentences come after five.

**Bad ones**

- 'Did that make you angry?' (He'll be polite and say yes.)
- 'Why?' (It sounds like a reproach. Better: 'How did that come about?')
- Two questions at once.
- 'I know what you mean!' (Then he needn't tell you any more.)

**The hardest thing for psychology students**: *it isn't therapy.* You aren't treating him. Don't interpret, comfort or advise. If he weeps, stop, stay with him, and ask whether he'd like to go on. Have a card ready with numbers to phone.

**Focus groups**: six to eight people. They're good for *how people talk with one another* and bad for secrets. One of them talks all the time. The one in the corner knows it.`},
 {h:"Thematic analysis, six phases", body:`After Virginia **Braun** and Victoria **Clarke** (2006; 2022). *Phases*, not a recipe. One goes back and forth.

1. **Get to know it.** Transcribe it yourself if you can. Read. Read again. Listen while washing up.
2. **Code.** Beside every passage that matters, a short label. Not 'work' but 'work as the place where nobody asks'. *A code with a verb or a feeling in it is nearly always better.*
3. **Try out themes.** Gather codes round a *central idea*.
4. **Test them.** Do they hold up against the extracts? Against the *whole*? Throw out your favourite if it doesn't.
5. **Name and define.** If you can't say in two sentences what a theme *is* and what it isn't, it isn't one yet.
6. **Write.** Writing is analysing.

**The commonest mistake**: 'Theme 1: Work. Theme 2: Family. Theme 3: Money.' Those are *drawers*, not themes. A **theme** says something: *'Being strong for others as a way of not being seen.'*

**The second commonest**: 'Four themes *emerged*.' As if they'd risen from the bath. *You* made them, with reasons. Say so.

**Use quotations as evidence, not as decoration.** And interpret them. 'As Participant 4 says' followed by six lines and then the next one is an *anthology*.`},
 {h:"How do I know that it isn't just you?", kind:"ev", body:`A fair question. Not answered by 'It's subjective, so everything goes'.

Yvonna **Lincoln** and Egon **Guba** (1985) speak of **trustworthiness**, with four standards that stand beside the four of the numbers people.

- **Credibility** (≈ internal validity): long enough there; several sources; going back to participants; *looking for the case that doesn't fit*.
- **Transferability** (≈ external validity): describe it so thickly that the *reader* can judge whether it holds for him.
- **Dependability** (≈ reliability): an *audit trail*. Someone else could follow how you got there.
- **Confirmability** (≈ objectivity): rooted in the data, not in your wishes.

**Reflexivity**: who am I in this room? How old, from where, with what accent, what faith? What didn't she tell me *because of it*? What did I overhear? Keep a **diary**. One page after each interview: what surprised me, what annoyed me, what did I hope to hear?

**COREQ** gives 32 points for reporting (Tong et al., 2007). It's useful as a memory aid. Braun and Clarke warn against ticking it off mechanically: a second coder who agrees makes a *reflexive* analysis no better. It would be like having two people check whether a poem has been read *correctly*.`},
 {h:"An hour's practice", kind:"pr", body:`**Take ten minutes of your grandmother.** (With her consent. Ask her: 'Tell me about a day when you were my age.')

1. *Record it.*
2. *Type out* two minutes word for word, with the pauses. (It takes a quarter of an hour. An hour's interview takes five to eight. *Plan for this.*)
3. *Code* each line. With verbs.
4. *Find one sentence* that carries it all.
5. *Write* 150 words: what's this about, and how do you know?
6. *What didn't she say?* Where did she laugh, although it wasn't funny?
7. *Read it to her.* Ask: 'Have I understood you?'

You'll have learnt more about method than from this lesson. And you'll have ten minutes of your grandmother.

**On software**: ATLAS.ti and NVivo are *filing cabinets*. They don't analyse. **On AI**: a machine can propose codes in seconds. But the interpretation is *yours*; so is the responsibility; and an interview with real people mustn't be fed into a public service without consent and ethics approval.`},
 {h:"The Thomistic lens", kind:"th", body:`Can *love* be a way of knowing? In the *Summa* it says that a lover isn't content with a superficial knowledge of the beloved, but strives to know everything about him inwardly, 'so as to penetrate into his very soul' (ST I-II q.28 a.2).

That isn't sentimental. Whoever *cares* about something looks *longer*. He notices what others miss. Indifference isn't objectivity. It's bad eyesight. But whoever loves can also *see what he wants to see*. So he needs the diary, the colleague, and the case that doesn't fit. Love gives the *patience* to look. Truthfulness gives the rest.`}
],
theo:{h:"Take off your shoes", body:`Moses sees a bush that burns and isn't consumed. He goes nearer, 'I will go and see this great sight', out of pure scientific curiosity. Then: 'Come not nigh hither, put off the shoes from thy feet: for the place whereon thou standest is holy ground' (Exodus 3:3–5).

Whoever turns on a recorder and says, 'Tell me about the day your child died,' is standing on such a spot. **Take off your shoes.** In practice that means:

- *She doesn't owe me anything.* Not a story, nor tears, nor a sentence that I can use as a title.
- *I don't interrupt.* Not even with sympathy.
- *I'm not hunting quotations.* One notices it in oneself: a small joy when somebody says something terrible *beautifully*. Everyone who does this work knows it. Confess it to your diary.
- *I keep it as one keeps something that's been lent.*

**Conscience as a sanctuary.** The Council calls conscience a person's most secret core and his sanctuary, where he's alone with God (cf. CCC 1776). An interview may go as far as the *forecourt*, if one is invited. There's a door that no method may open. If a participant says, 'I'd rather not talk about that,' it isn't a gap in the data. It *is* a datum: *here is something holy*.

**Whose words are they?** Those of the person who said them. I hold a *stewardship*. Every quotation that I cut out of a life says something else on the page than it did in the room. Aquinas's rule about doubtful matters applies: *interpret for the best* (q.60 a.4). Not prettier, but *as he meant it*. Imagine that he reads it. Imagine that his *mother* does.

**The Gospels as qualitative research.** Luke says how he worked: many had tried to tell it, eyewitnesses handed it down, and it seemed good to him, 'having diligently attained to all things from the beginning, to write to thee in order' (Luke 1:3). Sources, care, order, a named reader. *And four versions.* The early Church had the chance to have them blended into one smooth account. A man called Tatian did just that, and it was popular. In the end the Church said *no*. She kept four voices, with their seams and differences. She thought that truth about a *person* is better served by several witnesses than by one summary. Lincoln and Guba call it *triangulation*.

**God as listener.** 'I have heard their cry,' he says from the bush, before he gives any order (cf. Exodus 3:7). He'd known it all along. All the same it's written there that he *heard*. For those who cried this was the beginning of being set free. Sometimes being listened to is itself what helps, and no trial had to discover it.

**Tonight**: is there someone whose story I believe I know already?`,
 terms:[["Mutual indwelling","The lover's striving to know the beloved from within (I-II q.28 a.2)."],["Sanctuary of conscience","A person's most secret core, where he's alone with God (CCC 1776)."],["Interpreting for the best","Reading what is doubtful in the most favourable sense that is true (II-II q.60 a.4)."],["Stewardship","Holding what belongs to another faithfully."]],
 read:"ST I-II q.28 a.2; ST II-II q.60 a.4; CCC 126, 1776–1779, 2477–2478; Exodus 3:1–12; Luke 1:1–4"},
terms:[["IPA","Interpretative phenomenological analysis: how people make sense of an experience."],["Grounded theory","Building theory from data by constant comparison."],["Code","A short label for something meaningful in the data."],["Theme","A pattern of shared meaning around a central idea."],["Reflexivity","Examining how one's own person shapes the research."],["Trustworthiness","Credibility, transferability, dependability, confirmability."],["Thick description","So much context that a reader can judge transfer."],["Member checking","Asking participants whether one has understood them."],["Audit trail","The record of decisions from data to conclusions."]],
sources:`Braun, V. & Clarke, V. (2006) Using thematic analysis in psychology. *Qualitative Research in Psychology*, 3(2), 77–101. doi:10.1191/1478088706qp063oa.

Braun, V. & Clarke, V. (2021) One size fits all? What counts as quality practice in (reflexive) thematic analysis? *Qualitative Research in Psychology*, 18(3), 328–352. doi:10.1080/14780887.2020.1769238.

Braun, V. & Clarke, V. (2022) *Thematic Analysis: A Practical Guide*. London: Sage.

Lincoln, Y.S. & Guba, E.G. (1985) *Naturalistic Inquiry*. Beverly Hills, CA: Sage.

Smith, J.A., Flowers, P. & Larkin, M. (2022) *Interpretative Phenomenological Analysis*. 2nd edn. London: Sage.

Tong, A., Sainsbury, P. & Craig, J. (2007) Consolidated criteria for reporting qualitative research (COREQ). *International Journal for Quality in Health Care*, 19(6), 349–357. doi:10.1093/intqhc/mzm042.

Aquinas, *Summa Theologiae* I-II q.28 a.2; II-II q.60 a.4. *Catechism of the Catholic Church* 126, 1776.`,
mem:{keys:[["Drawers aren't themes","A theme says something; 'Work' and 'Family' are drawers"],["Count to seven","The best sentences come after the silence"],["Take off your shoes","Another's story is holy ground"]],
 cards:[["What are the six phases of reflexive thematic analysis?","Familiarise, code, generate themes, review them, define and name them, write."],["Why shouldn't one write that 'themes emerged'?","Because the researcher makes them actively and must account for how."],["What are the four criteria of trustworthiness?","Credibility, transferability, dependability and confirmability."],["How can love be a way of knowing?","It gives the patience and attention to know someone from within; it needs truthfulness as a check (I-II q.28 a.2)."]]}});

L({id:"res-appraisal", title:"Judging evidence and combining methods", refs:"Guyatt et al. (2008) · Page et al. (2021) · Creswell & Plano Clark (2018) · Borenstein et al. (2009) · ST II-II q.47 a.8; q.51; q.70 a.2; I-II q.57 a.2", mins:22,
outcomes:["Appraise any paper with ten questions","Read a forest plot and judge heterogeneity and publication bias","Explain GRADE and the limits of hierarchies","Choose and justify a mixed-methods design","Move from evidence to a decision about one person","Explain judgement (gnome, synesis) and wisdom in Aquinas"],
sections:[
 {h:"Ten questions for any paper", body:`Print it. Take a pencil. Twenty minutes.

1. **What's the question?** In your own words.
2. **Does the design fit it?**
3. **Who** took part, and who's missing?
4. **What was measured**, and would I accept it as that?
5. **What was compared with what?** (Against a waiting list, almost everything works.)
6. **How large**, and how uncertain?
7. **What else** could explain it?
8. **Was it planned beforehand?** Is it registered? Does the paper report what it announced?
9. **Who paid**, and who gains?
10. **Has anyone done it again?**

*And last: so what, for whom?*

**Three quick alarm bells**: p = .049; a sample of 19 and an enormous effect; a title with a question mark or a pun.

**Fairness.** Every study has faults. 'A limitation is the small sample' isn't yet criticism. Say *in which direction* the fault bends the result, and *how much* you therefore still believe. A critic who only collects faults is like a food critic who only writes about the cutlery.`},
 {h:"Reading a forest plot", body:`Each study is a small **square** (its size is its weight) with a **line** through it (its confidence interval). In the middle stands a vertical line: *no effect*. At the bottom lies a **diamond**: the pooled result.

**How to read it**

- Does the diamond *touch* the vertical line? Then it could be nothing.
- Do the squares stand more or less *beneath one another*? Then the studies agree. If they're scattered like birdshot, ask why before you believe the average.
- **I²** says how much of the scatter is *more than chance*: about 25% little, 50% moderate, 75% a lot. With a lot, the average is like the average temperature of a man with his head in the oven and his feet in the fridge.
- Look for the **prediction interval**: what may I expect in the *next* setting? It's nearly always sobering.

**Publication bias.** Small studies with disappointing results are missing. In the **funnel plot** the lower left corner is then empty, as if someone had taken a bite out of it.

**Garbage in, garbage out.** A meta-analysis of twenty bad studies is one *very precise* bad study.`},
 {h:"How sure may one be?", kind:"ev", body:`You know the **pyramid**: meta-analyses at the top, then trials, cohorts, case reports, opinion at the bottom. It's a good *first* guess and a bad final one. A sloppy trial is worse than a splendid cohort. And for 'What's it like?' a trial is the *wrong* tool, however high it stands.

**GRADE** (Guyatt et al., 2008) is better. It asks for each outcome: how *certain* are we? High, moderate, low, very low. Trials start high. They go **down** for risk of bias, inconsistency, indirectness, imprecision and publication bias. Observational studies start low. They go **up** if the effect is very large, follows the dose, or if every likely error would point the *other* way.

**And it separates two things** that are constantly mixed up.

- *How certain* is the evidence?
- *How strong* is the recommendation?

One can recommend strongly on weak evidence (parachutes) and weakly on strong evidence (a small benefit for a great effort). Between the two stand *values, costs, wishes*. These aren't in the data. *Someone must weigh them, and should say who.*

'Evidence-based' in David Sackett's sense was always three-legged: **best evidence, clinical expertise, and what matters to this patient**. People who saw off two legs and then invoke Sackett are sitting on the floor.`},
 {h:"Two eyes", body:`**Mixed methods** combine numbers and words *in one study* so that together they show more. The emphasis is on *combine*. A questionnaire with one open question at the end, which nobody analysed, isn't mixed. It's untidy.

**Three basic designs** (Creswell & Plano Clark, 2018)

- **Explanatory sequential** (QUAN → qual): first the survey, then interviews with those who surprise you. 'Why do students with good marks drop out?'
- **Exploratory sequential** (QUAL → quan): first listen, then build a scale from *their* words, then test it on many. Excellent where imported scales don't fit.
- **Convergent** (both at once, then compare).

**Integration is the point.** Put the two side by side in a **joint display**: on the left the number, on the right the voice, and in the middle: *what do we now know that neither would have told us by itself?*

**When they contradict each other** it gets interesting. Suppose that 82% tick 'satisfied with the clinic'. In the interviews they say, 'One can't complain. Then they send you to the back of the queue.' *Now* you've understood the 82%.

**The warning**: it's twice the work and needs two sorts of skill. For an honours project one method done *well* is nearly always better.`},
 {h:"From many to one", kind:"pr", body:`**Mrs Mokoena**, 58, has depression, diabetes, a grandson of four, and lives an hour from the clinic. You've read a meta-analysis: CBT, g = 0.7. *And now?*

1. **Is she in it?** Would she have been admitted to those trials? (Usually not. Too ill in too many ways.)
2. **Is there a reason why it should work differently with her?** Not merely *different*. Different *in what matters here*.
3. **What does g = 0.7 mean for one person?** Roughly: of ten who are treated, perhaps two or three more get well than would have otherwise. (It varies with the starting point.)
4. **What does she want?** 'I want to be able to fetch him from crèche again.'
5. **What's possible?** Not weekly. Monthly, and the phone in between? *Is there evidence for that?* There is.
6. **Agree**: 'We'll try it for six weeks and measure as we go.'
7. **Look.** If it isn't working, the meta-analysis isn't wrong. You need a new plan.

That's the *scientist-practitioner*. Not someone who can recite effect sizes. Someone who treats *every therapy as a small study with n = 1*, and is glad when he's proved wrong early.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas has names for the virtues of a good judge, and they belong to prudence. **Eubulia**: taking good counsel. **Synesis**: judging well according to the *usual* rules. And **gnome**: judging well when the usual rules *don't fit*, because one looks to higher principles (ST II-II q.51 a.1–4).

A guideline is for *synesis*. In eight cases out of ten it's right, and whoever departs from it should have a reason. For Mrs Mokoena one needs *gnome*. Without the first one becomes a quack. Without the second a machine. *And the machine is by now cheaper.*`}
],
theo:{h:"Prove all things", body:`St Paul gives the shortest instruction for critical appraisal ever written: 'But prove all things; hold fast that which is good' (1 Thessalonians 5:21).

**Prove all things.** *All*: also what I like. Also what comes from Rome or from Harvard. In Beroea there were people who, after Paul's sermon, searched the Scriptures every day to see 'whether these things were so' (Acts 17:11). They checked an *apostle*! And Luke calls them *more noble* for it. Faith and gullibility aren't neighbours. They can't bear each other.

**Hold fast.** That's the other half, and academics are poor at it. Some can test everything and hold on to nothing. They've an objection to every study, and at the end *no opinion*. It looks like rigour. It's often fear: whoever claims nothing can't be wrong. Chesterton remarked that one opens the mind, like the mouth, in order to shut it again on something solid.

**That which is good.** Not: which is new, or impressive, or useful to me.

**How certain must one be in order to act?** Aquinas, following Aristotle: one shouldn't look for the same certainty in everything. In human affairs *probable* certainty is enough, one that hits the truth in most cases though it may miss it in a few (II-II q.70 a.2). A judge must decide on the word of two or three witnesses. He knows that all three may be wrong. *He must decide nonetheless*, since not deciding is a decision too. So with the doctor, the mother and the psychologist. To demand certainty before one helps isn't conscientiousness. It's *scrupulosity with a stethoscope*.

**Counsel, judgement, command.** Prudence has three acts, and the *third* is the principal one: to give the order, to *do* it (II-II q.47 a.8). There are people who take counsel splendidly, judge finely, and then don't get up. Aquinas would say: they lack prudence *itself*, and not merely energy.

**Witnesses agree without saying the same.** Four Gospels, two eyes. In the Law, 'in the mouth of two or three witnesses every word shall stand' (cf. Deuteronomy 19:15; Matthew 18:16). It's the oldest case for replication and triangulation. A *single* study is one witness. He may be honest. *Call the second.*

**Wisdom.** Above science, which knows the causes in one field, stands wisdom, which *orders* what's been found with a view to the whole (I-II q.57 a.2). It asks not only: *does it work?* but: *what for? at what price? and is that good for a human being?* No meta-analysis answers this. It needs people who can do both: read a forest plot, and know what a human being is for. *That's why you're doing this degree.*

**Tonight**: something I tested today; something I'm holding on to; something I should now simply *do*.`,
 terms:[["*Eubulia, synesis, gnome*","Good counsel; good judgement by rule; good judgement beyond the rule (II-II q.51)."],["Probable certainty","Certainty sufficient for acting in human affairs (II-II q.70 a.2)."],["Command (*praecipere*)","The chief act of prudence: carrying out what one has judged (II-II q.47 a.8)."],["Wisdom","Knowledge of the highest causes, which orders all the rest (I-II q.57 a.2)."]],
 read:"ST II-II q.47 a.8; q.51 a.1–4; q.70 a.2; ST I-II q.57 a.2; CCC 1806, 1835; Acts 17:10–12; 1 Thessalonians 5:19–22"},
terms:[["Forest plot","A picture of all studies in a meta-analysis with their pooled result."],["Heterogeneity (I²)","How much studies differ beyond chance."],["Prediction interval","The range in which the effect in a new setting may lie."],["Funnel plot","A picture that can reveal missing small studies."],["GRADE","A system for judging how certain evidence is and how strong a recommendation."],["Mixed methods","Numbers and words integrated in one study."],["Joint display","A table that puts both kinds of findings side by side."],["Scientist-practitioner","One who uses and tests evidence with each client."]],
sources:`Borenstein, M. et al. (2009) *Introduction to Meta-Analysis*. Chichester: Wiley.

Creswell, J.W. & Plano Clark, V.L. (2018) *Designing and Conducting Mixed Methods Research*. 3rd edn. Thousand Oaks, CA: Sage.

Guyatt, G.H. et al. (2008) GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. *BMJ*, 336(7650), 924–926. doi:10.1136/bmj.39489.470347.AD.

Page, M.J. et al. (2021) The PRISMA 2020 statement. *BMJ*, 372, n71. doi:10.1136/bmj.n71.

Sackett, D.L. et al. (1996) Evidence based medicine: what it is and what it isn't. *BMJ*, 312(7023), 71–72. doi:10.1136/bmj.312.7023.71.

Aquinas, *Summa Theologiae* I-II q.57 a.2; II-II q.47 a.8; q.51; q.70 a.2.`,
mem:{keys:[["Prove all things; hold fast that which is good","Test everything, and then hold on to something"],["Oven and fridge","With a high I² the average may describe no one"],["Three legs","Evidence, expertise, and what matters to this patient"]],
 cards:[["What does it mean if the diamond in a forest plot touches the line of no effect?","The pooled result is compatible with no effect."],["What two judgements does GRADE keep apart?","How certain the evidence is, and how strong the recommendation is."],["When would you use an exploratory sequential design?","When there's no fitting measure: first interviews, then a scale built from them, then a test on many."],["What is gnome in Aquinas?","The virtue of judging well where the usual rules don't fit, from higher principles (II-II q.51 a.4)."]]}});

L({id:"res-ethics", title:"People aren't data: ethics, law and integrity", refs:"Emanuel et al. (2000) · NDoH (2024) · National Health Act 61 of 2003 s 71 · POPIA 4 of 2013 · Fanelli (2009) · ST II-II q.64 a.6; q.66 a.3, a.5; q.70 a.1; CCC 2292–2295", mins:24,
outcomes:["Judge a study by seven ethical requirements","Apply South African law and guidelines, also to children and personal information","Obtain consent that's worth the name","Recognise fabrication, falsification, plagiarism and questionable practices","Use AI honestly","Explain why a person may never be used merely as a means"],
sections:[
 {h:"A paper that had passed peer review", body:`In 2019 an international journal published a South African study. **Sixty** women had done tests of thinking and memory. The conclusion spoke of low cognitive functioning in *'Colored South African women'*. All of them.

Thousands protested. The Psychological Society's research division called the study 'fatally flawed'. The journal retracted it: there were serious faults in the method and in the reporting. The university apologised, and appointed a committee.

**What the committee found** is the real lesson. An ethics committee *had* approved a protocol. The published article *went beyond it*. The method didn't allow any statement about a whole population, and nobody had told the ethics committee that the results would be presented by race. The committee found *no ill will*. The researchers had, naïvely, done what's usual in their field.

**So ask**

- *Whom* can a result harm? Not only the sixty. Also those who never took part and now meet it in the newspaper.
- *Where does the category come from?* An apartheid law isn't a biological variable.
- *Would I read this sentence aloud to them?*

An ethics certificate is the *beginning*. You take it with you into every sentence of the discussion.`},
 {h:"Seven questions", body:`Ezekiel **Emanuel** and colleagues (2000) drew together what the great codes say. (Nuremberg 1947, after the crimes of the camp doctors. Helsinki since 1964. Belmont 1979, after Tuskegee.) A study must satisfy *all seven*.

1. **Value**: is it worth knowing? If not, *no* burden is justified, however small.
2. **Scientific validity**: *can* it answer the question? **Bad science is unethical.** It uses up people's time and trust for nothing.
3. **Fair selection**: chosen because of the question, and not because they're poor, near or obedient.
4. **Favourable balance** of risk and benefit.
5. **Independent review**.
6. **Informed consent**.
7. **Respect** for those taking part, afterwards as well: they may leave, they're told what came of it, they're looked after.

Notice where consent stands: *sixth*. Many students think that ethics means a signed form. A person may agree to something senseless or degrading. It doesn't thereby become right.

**And notice the first two.** The ethics committee asks about your sample size not because it wants to annoy you. If your study is too small to find anything, you've asked thirty people to talk about the worst day of their lives *for the exercise*.`},
 {h:"What the law asks here", body:`**The National Health Act** (61 of 2003): health research needs the approval of a registered research ethics committee (s 73) and written consent (s 71). **The national guidelines** (*South African Ethics in Health Research Guidelines*, 3rd edn, 2024) also cover the social sciences where people are involved. They rest on three principles: beneficence and non-maleficence, distributive justice, and respect for persons.

**No approval after the event.** Anyone who collects first and applies later has data that he may not use.

**Children.** Three things in writing: a parent or guardian gives permission to *approach* the child; the child *agrees* for himself; and the parent gives permission for the personal information to be processed. **If the child says no, it's no**, even if the parent has said yes. A committee may allow exceptions, mostly with older adolescents, small risk, and subjects that they'd never raise in front of their parents. It decides, not you.

**POPIA** (4 of 2013). Health, faith, race, sex life and politics are *special* personal information. There are exceptions for research, with safeguards. In practice: collect only what you need; keep names and answers *apart*; lock it with a password; say how long you'll keep it; say who sees it. Truly de-identified data no longer fall under the Act. But *'the only woman professor of physics in Limpopo'* isn't anonymous.

*The rules change. Check your own committee's current forms before you apply.*`},
 {h:"Consent that deserves the name", kind:"pr", body:`**Three conditions**: he *understands* it, he's *free*, he *can* decide.

**Understands.** One page. Language of a twelve-year-old. His *own* language. Then don't ask 'Do you understand?' (everyone nods) but: **'Could you tell me in your own words what we're going to do?'**

**Free.** Can he say no *without paying for it*? It gets difficult when the researcher is also the lecturer, the therapist, the employer or the pastor. Then *someone else* should ask. And R500 for an hour can be a kindness, or an offer that a hungry man can't refuse. The guidelines ask for fair payment for time, inconvenience and expenses.

**Consent is a conversation, not a signature.** Ask again halfway: 'Is this still all right?'

**A plan for tears.** Before the first interview you need to have written down:

1. What will I do if someone is distressed? (Stop. Stay. Ask.)
2. Whom can he see, *free of charge*, this week?
3. What will I do if he tells me that he's in danger, or that a child is?
4. Did I say *beforehand* that in that case I can't keep it secret?
5. Whom do *I* talk to afterwards?

**Deception** is allowed only if there's no other way, the risk is small, a committee has agreed, and people are told the truth *straight afterwards* and may withdraw their data.`},
 {h:"Integrity", kind:"ev", body:`**The three deadly ones**: *fabrication* (making it up), *falsification* (changing it), *plagiarism* (passing off another's as one's own).

How often? In surveys about **2%** of scientists admitted having made up or altered data at least once. Up to a **third** admitted *questionable* practices: leaving out what didn't fit, changing the design under pressure. Asked about their *colleagues*, they named much higher figures (Fanelli, 2009). It isn't only a matter of a few rotten apples. The barrel plays a part.

**Plagiarism** isn't only copying. Also: changing every third word; taking over someone's *line of argument* without saying so; citing a source that you know only from another ('cited in...' is the honest form); handing in your own essay twice.

**Authorship**: whoever contributed substantially and answers for it. Not the head of department because he's the head of department.

**AI.** In one test a language model was asked for six literature reviews on mental health. Of 176 references **a fifth didn't exist**, and nearly half of the real ones contained errors (Linardon et al., 2025). They looked perfect. So

- *Never* cite what you haven't opened yourself.
- Say what you used it for, and follow your faculty's rules.
- It can't be an author, since it can't *answer for* anything.
- Never put participants' words into a public service.
- And ask yourself: *was that the part that I was meant to learn?*`},
 {h:"The Thomistic lens", kind:"th", body:`May one harm *one* innocent person if it helps thousands? Aquinas argues in this very question from the *common good*, and yet comes to a clear end: it's 'in no way lawful to slay the innocent' (ST II-II q.64 a.6). The person isn't a mere *part* that one may spend for the whole.

All research codes stand on this sentence. They were written after people had thought otherwise, and had been *very scientific* about it. The Catechism says it of research: usefulness to some at others' expense is no principle (cf. CCC 2294). And consent doesn't make right what in itself goes against human dignity (cf. CCC 2295).`}
],
theo:{h:"The God who asks first", body:`Is there an informed consent in Scripture? There is, and everything hangs on it.

An angel comes to a girl in Nazareth. God *could* simply have done it. He's the one person in the universe who needs no ethics committee. **And he asks.** Read Luke 1 with the checklist beside it.

- *Information*: what's going to happen, who the child will be, in words that she knows.
- *A question*: 'How shall this be done, because I know not man?' (Luke 1:34). She isn't scolded for it.
- *An answer*: not everything. But truthfully as much as can be said, and a sign that she can check: go and see Elizabeth.
- *Freedom*: he waits.
- *Consent*: 'Be it done to me according to thy word' (Luke 1:38).
- *And the angel departed from her.* No pressure, no reminder by SMS.

St Bernard, in a famous sermon, has the whole world on its knees around her, Adam, Abraham, David, waiting for her answer. *Answer quickly, O Virgin!* Aquinas says that by it she gave her consent in the name of all human nature (III q.30 a.1). **If God doesn't use a human being without asking, who are you?**

**Why does he do it so?** Because a person exists *for his own sake*. One can use a hammer without asking. Whoever treats a human being like that has made a mistake about *what's there*. The philosopher Karol Wojtyła put it as a rule: a person is the kind of good towards which the only fitting attitude is *love*. That sounds large for a questionnaire. It begins quite small: with punctuality, a glass of water, and the sentence *'You can stop at any time, and I'll thank you just the same.'*

**Theft, in the seminar room.** To steal, says Aquinas, is to take *another's thing secretly* (cf. II-II q.66 a.3). It's wrong twice over: it takes from another what's his, and it does so with *guile* (a.5). This fits plagiarism better than any university policy. I take the idea (injustice), *and I hide it* (deceit). And see how easily it can be healed: one only has to drop the 'secretly'. A reference turns a theft into a *thank-you*. That's all that Harvard referencing is. A very precise way of saying thank you.

**The prophet's method.** David had taken Uriah's wife. Nathan doesn't come with a paragraph. He tells of a poor man with one little lamb (2 Kings 12; 2 Samuel). David is outraged: *who's done that?* 'Thou art the man.' Every good ethics course works like this. One is indignant about Tuskegee, about the paper with the sixty women, about the professor with the made-up data. And at some point, on the way home, a voice says: *and your footnote 14?*

**Confidentiality.** What has been entrusted to us under secrecy is held by a real bond, says Aquinas, so that not even a superior may simply demand it, unless keeping it would do serious harm to others (cf. II-II q.70 a.1 ad 2). It's exactly the limit that you'll explain on your consent form, seven hundred years later.

**Before you begin**: is there someone in this study whom I'd rather not look in the eye?`,
 terms:[["Dignity","The worth of a person for his own sake, never merely as a means."],["Theft","Taking another's thing secretly (II-II q.66 a.3)."],["*Fiat*","'Be it done': Mary's free consent (Luke 1:38; III q.30 a.1)."],["Natural secret","A confidence that binds unless keeping it does grave harm (II-II q.70 a.1 ad 2)."]],
 read:"ST II-II q.64 a.6; q.66 a.3, a.5; q.70 a.1 ad 2; ST III q.30 a.1; CCC 2292–2295, 2409, 2491; Luke 1:26–38; 2 Kings 12:1–13 (2 Samuel 12)"},
terms:[["REC","Research ethics committee; approval must come before the data."],["Group harm","Damage to people who never took part, because of what's said about their group."],["Informed consent","Understood, free, and given by someone able to decide."],["Assent","A child's own agreement; his refusal counts."],["Special personal information","Health, faith, race, sex life, politics and more; specially protected by POPIA."],["De-identified","Not traceable to a person by any reasonable means."],["Fabrication, falsification, plagiarism","Making up, altering, and passing off as one's own."],["Undue inducement","A reward so large that it's hard to refuse."],["Debriefing","Telling people afterwards what it was about, above all after deception."]],
sources:`Academy of Science of South Africa (2024) *POPIA Compliance Framework for Researchers and Research Institutions*. Pretoria: ASSAf. (Voluntary guideline.)

Emanuel, E.J., Wendler, D. & Grady, C. (2000) What makes clinical research ethical? *JAMA*, 283(20), 2701–2711. doi:10.1001/jama.283.20.2701.

Fanelli, D. (2009) How many scientists fabricate and falsify research? *PLoS ONE*, 4(5), e5738. doi:10.1371/journal.pone.0005738.

Linardon, J. et al. (2025) Influence of topic familiarity and prompt specificity on citation fabrication in mental health research using large language models. *JMIR Mental Health*, 12, e80371. doi:10.2196/80371.

National Department of Health (2024) *South African Ethics in Health Research Guidelines: Principles, Processes and Structures*. 3rd edn. Pretoria: NDoH.

South Africa (2003) *National Health Act 61 of 2003*, s 71. South Africa (2013) *Protection of Personal Information Act 4 of 2013*, ss 26–27, 34–35.

Statement of retraction (2019) *Aging, Neuropsychology, and Cognition*. doi:10.1080/13825585.2019.1614759.

Stellenbosch University (2020) *Update on outcome of formal investigation: 'The Article'*. 12 June.

Aquinas, *Summa Theologiae* II-II q.64 a.6; q.66; q.70 a.1; III q.30 a.1. *Catechism of the Catholic Church* 2292–2295.`,
mem:{keys:[["Consent stands sixth","Value and validity come first; bad science is unethical"],["Sixty women","A certificate doesn't cover a sentence that goes beyond the data"],["He asks first","If God asks (Luke 1:38), so must I"]],
 cards:[["What are Emanuel's seven requirements?","Value, scientific validity, fair selection, favourable risk and benefit, independent review, informed consent, respect for participants."],["What if a parent agrees to research and the child refuses?","The refusal stands."],["Why is bad science unethical?","It burdens people without being able to answer anything."],["How does Aquinas's idea of theft fit plagiarism?","It takes what belongs to another and does so secretly; a reference removes the secrecy (II-II q.66 a.3, a.5)."]]}});

L({id:"res-proposal", title:"From proposal to dissertation", refs:"Buehler et al. (1994) · Gollwitzer & Sheeran (2006) · Booth et al. (2016) · ST II-II q.137 a.1; q.161 a.1; q.35 a.1; I q.2 a.3", mins:22,
outcomes:["Build a proposal in which every part follows from the question","Plan a year backwards and allow for the planning fallacy","Write regularly and revise by structure","Work well with a supervisor","Reference in Harvard style","Use Aquinas's article as a model of argument, and perseverance as a virtue"],
sections:[
 {h:"A proposal is a chain", body:`A proposal isn't a small dissertation. It's an **argument that this work is worth doing, can be done, and that you can do it**. Ten pages or so, and one thread.

1. **Title**: what, with whom, how.
2. **Problem**: what don't we know, and whom does it hurt?
3. **Literature**: what do we know already? Where does it stop?
4. **Aim, question, objectives**.
5. **Theory**: with which spectacles do I look?
6. **Method**: paradigm, design, participants, instruments, procedure, analysis. For *each*: why this and not that?
7. **Quality**: how will you know that you can trust it?
8. **Ethics**.
9. **Limits**, honestly.
10. **Timeline and budget**.
11. **References**.

**The thread test.** Write title, question, method, analysis and expected result one below the other in *five lines*. Does each line follow from the one before? In most weak proposals there's a break in one place, usually between *question* and *method*: 'How do students *experience*...?' And then a scale from 1 to 5.

**For a conceptual project** the sixth point says: which texts, chosen how; which concepts; by what steps the argument goes; against which objections it must hold. The rest is the same. *The strictness is the same too.*`},
 {h:"Everything takes longer", kind:"ev", body:`Roger **Buehler**, Dale Griffin and Michael Ross (1994) asked 37 psychology students when they'd finish their honours thesis.

- *Best guess*: 34 days.
- *'If everything went as badly as it possibly could'*: 49 days.
- **It really took 56 days.**

On average, then, reality was worse than their *worst case*. Only about three in ten were done by their own best guess.

This is called the **planning fallacy**. We look at the *plan* (inside view), and not at how long such things have *always* taken (outside view). The remedy: don't ask 'How long will I need?' but **'How long did I need last time?'** Then add half again.

**Plan backwards, from the day of submission**

- 2 weeks before: *finished*. Only printing, table of contents, references.
- 6 weeks: complete draft to the supervisor.
- 3 months: analysis done.
- 5 months: data in.
- 7 months: ethics approval. (*Apply earlier than you think. It may take two months, and it's rarely right first time.*)
- 9 months: proposal approved.

**If-then plans** help more than good resolutions: 'If it's eight o'clock and I've had my coffee, then I open the file and write one sentence.' Across 94 tests the average effect was medium to large, d = 0.65 (Gollwitzer & Sheeran, 2006).`},
 {h:"Writing", body:`**You don't write because you know what you think. You write to find out.** Whoever waits until it's clear in his head will wait until November.

**Three separate jobs.** Don't do them at the same time.

1. **Pour out.** Fast, bad, without looking anything up. '[CHECK SOURCE]' and carry on. *Nobody will ever see it.*
2. **Build.** Write one sentence next to each paragraph: what does it *do*? Read only these sentences. Is it an argument? Move, cut, fill the gap. (It's called a *reverse outline*, and it's the most effective hour in the whole project.)
3. **Polish.** Sentence by sentence. Aloud.

**The paragraph**: one thought. First sentence: the claim. Then evidence. Then *so what*. If a reader reads only the first sentences of your chapter, he should be able to follow it.

**Sentences**

- A person does something. 'Participants completed' and not 'completion was undertaken'.
- *May, suggests, in this sample*: just as strong as the evidence, no stronger and no weaker.
- 'Prove' only in mathematics.
- Cut 'very', 'interestingly', 'it is important to note that'.

**Stop in the middle of a sentence** when you know how it goes on. Tomorrow you'll begin with something easy.`},
 {h:"Your supervisor", body:`Supervisors have too many students and a bad memory. They aren't your enemy, nor your mother.

**Before every meeting** (two days!): one page. *What have I done? Where am I stuck? What are my two questions? What do I suggest?* The last is the most important. Don't come with 'What should I do?' but with 'I'd do A, because of X. Or do you think B?'

**Afterwards, on the same day**: an email with five lines. 'As I understood it, we agreed that...' It protects you both.

**Feedback.** The page is red. Go for a walk first. Then sort it: *(a)* right, and quickly done; *(b)* right, and hard; *(c)* I don't understand it, ask; *(d)* I don't agree. For *(d)* you may argue back, politely and with reasons. A good supervisor is pleased.

**Rule**: if *two* people stumble over the same place, the place is wrong, even if you can explain it.

**When it goes badly**: no answer for three weeks, or hurtful remarks. Say it early and factually. After that there's a coordinator. That's what he's for.

**Find your people.** Three others, once a week, for an hour: ten minutes of telling, forty minutes of silent writing together, ten minutes of looking. It works better than any app.`},
 {h:"Harvard in ten minutes", kind:"pr", body:`Two parts: *briefly in the text, in full at the end*. Universities differ over commas. **Use your department's guide**, and be *consistent*.

**In the text**

- (Hill, 1965) or 'Hill (1965) argued'
- Exact words: add the page (Hill, 1965:295)
- Three or more authors: (Simmons et al., 2011)
- Not read yourself: (Kelly, 1955, cited in Smith, 2020)

**In the list**

- *Book*: Kuhn, T.S. (1962) *The Structure of Scientific Revolutions*. Chicago: University of Chicago Press.
- *Chapter*: Author (year) Title of chapter. In Editor (ed.) *Book*. Place: Publisher, pages.
- *Article*: Hill, A.B. (1965) The environment and disease: association or causation? *Proceedings of the Royal Society of Medicine*, 58(5), 295–300.
- *Act*: South Africa (2003) *National Health Act 61 of 2003*.
- *Web page*: add 'Available at:' and 'Accessed:' with the date.

**The special ones**

- *Summa*: by part, question, article, and never by page: (ST I-II, q.94, a.2). Name the translation in the list.
- *Catechism*: by number (CCC 1776).
- *Bible*: book, chapter, verse, and translation (Luke 14:28, Douay-Rheims).

**Zotero** is free and does it for you. *Check it nonetheless.* Save every source *the first time that you open it*. At eleven at night before the deadline, no one has ever found page 214 again.`},
 {h:"The Thomistic lens", kind:"th", body:`Open the *Summa* anywhere. Every article has the same shape.

1. **Whether...?** *A question to which one can answer yes or no.*
2. **It would seem that...** *The best objections, first, and stronger than the opponent had put them.*
3. **On the contrary...** *A voice on the other side.*
4. **I answer that...** *My own argument.*
5. **Reply to objection 1, 2, 3.** *And where was there something right in it?*

To the question of God's existence he begins with evil, and he needs three lines for it (I q.2 a.3). It couldn't be put more sharply today. Write *one page* like that about your thesis. If you can't make the objection so strong that you begin to sweat, you haven't yet understood your own claim.`}
],
theo:{h:"The virtue of finishing", body:`There's a courage for *great* moments, and a quieter one that no one films: **to go on**. Aquinas gives it a virtue of its own. Some things are hard because they're hard. Others are hard only because they *take so long*. To persist in something good until it's *accomplished* needs a special virtue: **perseverance** (ST II-II q.137 a.1).

Every dissertation belongs to the second kind. No single day is unbearable. There are only so *many* of them.

**Three enemies**

1. **Sloth** (*acedia*). Not laziness! Aquinas calls it a *sorrow* that weighs down the mind, so that one doesn't want to do anything (q.35 a.1). One can be extremely busy with it. I tidy my desk. I answer all my emails. I research the perfect app for writing. It's a *flight from the good that asks too much of me*. The desert fathers knew it as the noonday devil. It hasn't changed its working hours. The remedy, then as now: stay in the room, and do the *next small thing*.
2. **Despair**: *I can't do it.* Magnanimity helps against this, which spurs one on to great things.
3. **Presumption**: *It has to be the book that changes the subject.* Humility helps against this, which restrains.

They're *twins*, says Aquinas, and one needs both: one to push and one to hold back (q.161 a.1). **It's allowed to be small. It must be true, and it must be finished.**

**Count the cost.** 'For which of you having a mind to build a tower, doth not first sit down, and reckon the charges that are necessary' (Luke 14:28). Our Lord on the planning fallacy.

**The author's prayer.** At the end of the Second Book of Machabees the writer lays down his pen and says the most honest thing that an author has ever said about his book: 'if I have done well, and as it becometh the history, it is what I desired: but if not so perfectly, it must be pardoned me' (2 Machabees 15:39). *That's in the Bible.* It's inspired! You may write it on a card above your desk.

**And straw.** On the 6th of December 1273 Thomas Aquinas stopped writing, in the middle of the *Summa*, in the middle of the treatise on penance. His secretary, Reginald, begged him to go on. He couldn't, he answered. Everything that he'd written seemed to him like *straw* beside what he'd seen. Three months later he was dead. The greatest work of theology in the West is an *unfinished manuscript*.

People sometimes tell it to discourage: *you see, it's all straw.* I'd turn it round. Straw isn't rubbish. One beds animals on it, and once a child. He'd written it every day for eight years, carefully, article by article, objection by objection. God didn't show him what he showed him *instead* of the work. He showed it to him *at the end of it*.

So: write your straw. Bind it properly. Reference it. Hand it in on time. And then go to Mass, and leave the rest to him in whose sight it's allowed to be straw.`,
 terms:[["Perseverance","Persisting in something good until it's accomplished (II-II q.137 a.1)."],["Sloth (*acedia*)","A sorrow that weighs on the mind, so that one shrinks from the good that asks for effort (II-II q.35 a.1)."],["Magnanimity and humility","One urges us on to great things; the other restrains (II-II q.161 a.1)."],["*Sed contra*","'On the contrary': the voice on the other side before the author's own answer."]],
 read:"ST II-II q.35 a.1; q.137 a.1–2; q.161 a.1; ST I q.2 a.3; CCC 2015, 2733; Luke 14:28–30; 2 Machabees 15:38–40"},
terms:[["Proposal","An argument that a study is worth doing and can be done by you."],["Thread (golden thread)","The logical link from problem to conclusion."],["Planning fallacy","Underestimating one's own time, although such tasks have always taken longer."],["Outside view","Judging by how long similar tasks have really taken."],["Implementation intention","An if-then plan: when X, I'll do Y."],["Reverse outline","One sentence for each paragraph of a finished draft, to test its structure."],["Harvard style","Author and year in the text, full details in a list at the end."],["Secondary citation","'Cited in': honest when one hasn't read the original."],["Article (*articulus*)","The building block of the *Summa*: question, objections, contrary, answer, replies."]],
sources:`Booth, W.C. et al. (2016) *The Craft of Research*. 4th edn. Chicago: University of Chicago Press.

Buehler, R., Griffin, D. & Ross, M. (1994) Exploring the 'planning fallacy': why people underestimate their task completion times. *Journal of Personality and Social Psychology*, 67(3), 366–381.

Gollwitzer, P.M. & Sheeran, P. (2006) Implementation intentions and goal achievement: a meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119.

Mouton, J. (2001) *How to Succeed in Your Master's and Doctoral Studies: A South African Guide and Resource Book*. Pretoria: Van Schaik.

Torrell, J.-P. (2005) *Saint Thomas Aquinas, Vol. 1: The Person and His Work*. Rev. edn. Washington, DC: Catholic University of America Press.

Aquinas, *Summa Theologiae* I q.2 a.3; II-II q.35 a.1; q.137 a.1; q.161 a.1.`,
mem:{keys:[["34, 49, 56 days","Best guess, worst case, reality"],["Pour, build, polish","Three jobs, never at the same time"],["It's allowed to be straw","Small, true and finished"]],
 cards:[["What is the thread test?","Title, question, method, analysis and expected result in five lines, each following from the one before."],["How do you correct for the planning fallacy?","Take the outside view: ask how long it took last time, and add to it."],["What are the five parts of an article in the Summa?","Question, objections, on the contrary, I answer that, replies to the objections."],["Why does Aquinas make perseverance a special virtue?","Because lasting long in a difficult good is a difficulty of its own (II-II q.137 a.1)."]]}});
});
