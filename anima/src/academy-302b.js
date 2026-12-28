A.pack("academy", A => {
/* PSY 302 at degree depth, part 2: psychodynamic and person-centred therapy, third-wave therapies, relational therapies, outcome research. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "therapy", quiz:p.quiz || []}, o); };

L({id:"tx-dynamic", title:"Psychodynamic and person-centred therapy", refs:"Freud · Rogers (1957) · Leichsenring et al. (2023) · Barkham et al. (2021) · ST II-II q.23 a.1; q.25 a.6", mins:24,
outcomes:["Explain the aims and methods of psychoanalytic and modern psychodynamic therapy","Define resistance, transference, countertransference and interpretation","Explain Rogers's necessary and sufficient conditions and his theory of change","Evaluate the evidence for both approaches against CBT","Distinguish Freud's and Rogers's methods from their philosophies, following Pius XII's four principles"],
sections:[
 {h:"Psychoanalysis: the talking cure", body:`Sigmund Freud's therapy rests on one idea: symptoms have **meaning**. They are compromises between a wish and the forces that keep it out of awareness. Make the conflict conscious, and the symptom loses its job. The classical tools were:

- **Free association**: say whatever comes to mind, however trivial or shameful.
- **Dream analysis**: move from the dream as remembered (**manifest content**) to its hidden meaning (**latent content**).
- **Attention to resistance**: forgetting sessions, arriving late, changing the subject. What a person avoids shows where it hurts.
- **Interpretation**: the analyst's carefully timed suggestion of a hidden meaning.
- **Working through**: meeting the same conflict again and again, in new forms, until insight becomes change.

The heart of the method is **transference**: the client responds to the therapist with feelings and expectations that belong to earlier relationships. A woman raised by a critical father hears criticism in her therapist's silence. Because the pattern is happening *in the room*, it can be seen and understood. **Countertransference** is the therapist's own emotional reaction. Freud saw it as an obstacle; many now treat it as information, provided the therapist knows what is their own.`},
 {h:"Psychodynamic therapy today", body:`Few people now lie on a couch four times a week. Modern **psychodynamic therapy** is usually once weekly, face to face, sometimes limited to 16–30 sessions. It keeps the core and drops much of the theory. Jonathan Shedler (2010) lists features that set it apart:

- a focus on **emotion** and its expression;
- exploring attempts to **avoid** distressing thoughts and feelings;
- noticing **recurring themes** and patterns;
- discussing **past experience** and development;
- a focus on **relationships**, including the one with the therapist;
- exploring wishes and **fantasies**.

Several schools have shaped it. **Object relations** (Klein, Winnicott) asks how early relationships become internal templates. **Self psychology** (Kohut) asks what a child needs to form a stable sense of self. **Attachment theory** gave these ideas a research base. **Mentalisation-based treatment** (Fonagy, Bateman) teaches people, especially those with borderline personality disorder, to see behaviour in terms of minds: 'What might she have been feeling?'`},
 {h:"Rogers: person-centred therapy", body:`Carl Rogers turned the model around. The expert on the client's life is the client. Every person has an **actualising tendency**, a drive to grow, and distress comes from **conditions of worth**: a child learns 'I am loved *if* I'm clever, quiet, strong', and hides whatever doesn't fit. The gap between the self as lived and the self as presented is **incongruence**.

In 1957 Rogers made a bold claim: a few conditions are both *necessary and sufficient* for change. Three belong to the therapist.

- **Congruence** (genuineness): the therapist is real, not hiding behind a role.
- **Unconditional positive regard**: warm acceptance of the person that doesn't depend on what they say or do.
- **Accurate empathy**: sensing the client's world as if it were your own, without losing the 'as if', and *conveying* it.

The method is listening. The therapist reflects feeling and meaning, and doesn't advise, diagnose or steer. Related approaches add more: **Gestalt therapy** (Perls) works with present awareness; **emotion-focused therapy** (Greenberg) helps clients transform painful emotions with new ones; **existential therapy** (Yalom, Frankl) faces death, freedom, isolation and meaning.`},
 {h:"What does the evidence say?", kind:"ev", body:`**Psychodynamic therapy.** For a long time it was said to have no evidence. That is out of date.

- For depression, 54 studies (3,946 participants) found short-term psychodynamic therapy better than controls (d = 0.49 to 0.69) and not different from other therapies (Driessen et al., 2015).
- An umbrella review of recent meta-analyses found high-quality evidence for depressive and somatic symptom disorders and moderate-quality evidence for anxiety and personality disorders (Leichsenring et al., 2023). Several authors practise the therapy, which is worth knowing: see 'allegiance' in the outcome lesson.

**Person-centred therapy.**

- Therapist **empathy** predicts outcome: r = .28 across 82 samples and 6,138 clients (Elliott et al., 2018).
- The **PRaCTICED** trial randomised 510 people with moderate or severe depression in the English health service to person-centred experiential therapy or CBT. At six months it was not inferior. At twelve months CBT was ahead (Barkham et al., 2021).

**Fair conclusion.** Both help many people, especially with depression. Neither is the first choice where a specific technique is known to matter, such as exposure for phobias or ERP for OCD. And Rogers's strong claim, that the relationship is *sufficient* for everyone, isn't supported.`},
 {h:"Listening the Rogerian way", kind:"pr", body:`You don't need to be a therapist to practise this. In your next real conversation:

- Give your whole attention. Put the phone out of sight.
- Before replying, **say back** what you heard, with the feeling: 'So you'd worked hard on it, and it stung that no one noticed.'
- Check: 'Have I got that right?'
- Resist three urges: to fix, to compare ('the same happened to me') and to console too soon.
- Notice what happens after you reflect. People usually go deeper.

**And notice transference in ordinary life.** Whom do you react to more strongly than the facts deserve? Whom do they remind you of?`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas would accept Freud's finding that much in us moves without our leave. He taught that the passions have something of their own, that we can be ignorant of our own motives, and that self-knowledge needs 'a careful and subtle inquiry' (ST I q.87 a.1). He wouldn't accept that hidden forces are the *whole* story, for they incline the will and don't replace it. With Rogers he would agree that a person is good by nature and heals by an inner principle that the helper only assists. He would ask what Rogers leaves out: a true good that the growing person must *discover*, not merely choose.`}
],
theo:{h:"Loving the person, naming the truth", body:`**Four things to remember about every patient.** In 1953 Pope Pius XII spoke to an international congress of psychotherapists. He encouraged their work, and gave them a formula. Psychology must always consider the human being as

- a **psychic unity and totality** (no drive is the 'real you' behind the rest);
- a **structured unity in itself** (with a nature that isn't ours to invent);
- a **social unity** (made for others);
- a **transcendent unity**, tending towards God.

Test any theory against these. Freud's *method*, attention to unconscious conflict, can be used by people who reject his *philosophy*, in which religion is illusion and conscience only the father's voice. Jacques Maritain and other Thomists drew exactly this line. The first principle rules out making instinct the pilot; the fourth rules out calling the desire for God a symptom.

**Is unconditional positive regard Christian?** Partly, and it helps to see where.

- Aquinas says to love is to will good to another; [[charity]] loves each person *in respect of their nature*, which 'has a capacity for happiness' (ST II-II q.25 a.6). This love isn't earned and can't be forfeited. It is close to what Rogers meant, and deeper, since it rests on what the person *is*: one made and loved by God.
- But charity wills the person's *true* good. So we love in the sinner 'his being a man capable of bliss' and hate what harms him. Acceptance of the person isn't approval of every act. Jesus says both 'neither will I condemn thee' and 'sin no more' (John 8:11).

**Real guilt.** Pius XII also made a distinction that clinicians need. There is a morbid sense of guilt, which therapy can treat. There is also guilt for something one has really done, which no purely psychological treatment can remove, since the fault is real. That calls for contrition and forgiveness. A good therapist doesn't explain away the second, and a good priest doesn't absolve the first over and over.`,
 terms:[["Benevolence","Willing good to another; the root of friendship and charity."],["Charity","Friendship with God, and love of neighbour for God's sake (ST II-II q.23 a.1)."],["Reductionism","Explaining a higher reality entirely by a lower one, as when conscience is 'only' a drive."],["Morbid guilt","Guilt without real fault, or out of all proportion to it."]],
 read:"ST II-II q.25 a.6; ST II-II q.23 a.1; ST I q.87 a.1; CCC 1700–1709; Pius XII, Address of 13 April 1953"},
terms:[["Free association","Saying whatever comes to mind without censoring it."],["Resistance","Whatever a client does, often unknowingly, to avoid painful material."],["Transference","Responding to the therapist with feelings from earlier relationships."],["Countertransference","The therapist's emotional reactions to the client."],["Interpretation","A suggestion of the hidden meaning of what the client says or does."],["Mentalising","Understanding behaviour in terms of underlying thoughts and feelings."],["Actualising tendency","Rogers's inborn drive toward growth."],["Conditions of worth","Learned terms on which one feels acceptable."],["Congruence","Genuineness; agreement between experience, awareness and expression."],["Unconditional positive regard","Acceptance of the person that doesn't depend on their behaviour."]],
sources:`Barkham, M. et al. (2021) Person-centred experiential therapy versus cognitive behavioural therapy... (PRaCTICED). *The Lancet Psychiatry*, 8(6), 487–499. doi:10.1016/S2215-0366(21)00083-3.

Driessen, E. et al. (2015) The efficacy of short-term psychodynamic psychotherapy for depression: a meta-analysis update. *Clinical Psychology Review*, 42, 1–15. doi:10.1016/j.cpr.2015.07.004.

Elliott, R. et al. (2018) Therapist empathy and client outcome: an updated meta-analysis. *Psychotherapy*, 55(4), 399–410. doi:10.1037/pst0000175.

Leichsenring, F. et al. (2023) The status of psychodynamic psychotherapy as an empirically supported treatment. *World Psychiatry*, 22(2), 286–304. doi:10.1002/wps.21104.

Pius XII (1953) *Address to the Fifth International Congress on Psychotherapy and Clinical Psychology*, 13 April.

Rogers, C.R. (1957) The necessary and sufficient conditions of therapeutic personality change. *Journal of Consulting Psychology*, 21(2), 95–103.

Shedler, J. (2010) The efficacy of psychodynamic psychotherapy. *American Psychologist*, 65(2), 98–109. doi:10.1037/a0018378.`,
mem:{keys:[["Transference","Old relationships replayed with the therapist, where they can be seen"],["Rogers's three","Congruence, unconditional positive regard, accurate empathy"],["Pius XII's four unities","Psychic, structured, social, transcendent"]],
 cards:[["What is transference?","The client's response to the therapist with feelings and expectations from earlier relationships."],["Name Rogers's three therapist conditions.","Congruence, unconditional positive regard and accurate empathy."],["What did the PRaCTICED trial find?","Person-centred experiential therapy was not inferior to CBT at 6 months, but CBT was ahead at 12 months."],["How does charity both resemble and exceed unconditional positive regard?","It loves the person whatever they do, on the basis of what they are; but it wills their true good, so it doesn't approve every act."]]}});

L({id:"tx-third", title:"The third wave: ACT, DBT and mindfulness", refs:"Hayes · Linehan et al. (2006) · Kuyken et al. (2016) · ST II-II q.180 a.3; CCC 2707–2711", mins:23,
outcomes:["Explain what distinguishes third-wave therapies from classical CBT","Describe the six processes of acceptance and commitment therapy","Explain Linehan's biosocial theory and the structure and skills of DBT","Describe mindfulness-based cognitive therapy and its role in preventing relapse","Evaluate the evidence, including adverse effects of meditation","Compare clinical mindfulness with Christian recollection, meditation and contemplation"],
sections:[
 {h:"Changing the relationship, not the thought", body:`Classical CBT asks, 'Is this thought accurate?' The **third wave** asks, 'What happens when you treat this thought as something you *have* rather than something you must obey?'

The reason is a common experience: struggling with a thought can strengthen it. Try hard not to think of a white bear and it keeps returning. Daniel Wegner called this the **ironic process** of thought suppression. Third-wave therapies therefore teach **acceptance**, **mindfulness** (paying attention, on purpose, to the present moment without judging) and **values-guided action**.

Acceptance here doesn't mean approval or giving up. It means letting an inner experience be there without spending your life fighting it.`},
 {h:"Acceptance and commitment therapy", body:`**ACT**, said as one word, was developed by Steven Hayes and colleagues. Its target isn't symptoms but **psychological inflexibility**: being so governed by thoughts and by avoiding feelings (**experiential avoidance**) that you stop living by what matters. It trains six processes:

- **Acceptance**: making room for unwanted feelings.
- **Cognitive defusion**: seeing thoughts *as* thoughts. Not 'I'm a failure' but 'I'm having the thought that I'm a failure'.
- **Contact with the present moment**.
- **Self-as-context**: the 'you' that notices is more than any thought it notices.
- **Values**: what you want your life to stand for.
- **Committed action**: steps in that direction, discomfort included.

A favourite image is the bus. You're the driver; your fears are rowdy passengers shouting directions. You can stop the bus to argue, or drive where they say, or keep driving your route with them aboard.

**Evidence.** In 39 trials (1,821 patients) ACT beat controls (g = 0.57), and did not differ significantly from established treatments such as CBT (A-Tjak et al., 2015).`},
 {h:"Dialectical behaviour therapy", body:`**Marsha Linehan** developed **DBT** for people who were chronically suicidal, many of them with **borderline personality disorder**. Standard behaviour therapy, all change, felt to them like blame. Pure acceptance felt like being left in hell. DBT holds both. That is the **dialectic**: 'You are doing the best you can, *and* you need to do better.'

**Biosocial theory.** Severe **emotion dysregulation** grows from an exchange between a biologically sensitive temperament and an **invalidating environment**, one that dismisses, punishes or trivialises a child's inner experience. The child learns neither to name feelings nor to trust them, and only extreme displays get a response.

**The full programme** lasts about a year and has four parts: individual therapy, a weekly skills group, telephone coaching, and a **consultation team** for the therapists. Its four sets of skills are:

- **Mindfulness**: finding **wise mind**, where reason and emotion meet.
- **Distress tolerance**: getting through a crisis without making it worse.
- **Emotion regulation**: understanding, naming and changing emotions, partly by **opposite action**.
- **Interpersonal effectiveness**: asking, refusing, and keeping one's self-respect.

**Validation** is central: finding and saying what makes sense in a person's response, given their history.`},
 {h:"Mindfulness-based cognitive therapy", body:`**MBCT** (Segal, Williams and Teasdale) is an eight-week group course designed not to treat an episode of depression but to **prevent the next one**. After several episodes, an ordinary sad mood can set off the whole old pattern of self-critical thinking. MBCT teaches people to notice the pattern starting and to step back, a skill called **decentring**: 'Thoughts are not facts.' It builds on Jon Kabat-Zinn's mindfulness-based stress reduction, which adapted Buddhist practice for a hospital.`},
 {h:"The evidence, weighed", kind:"ev", body:`- **MBCT and relapse.** Pooling the individual data of 1,258 patients from nine trials, MBCT cut the risk of relapse within 60 weeks (hazard ratio 0.69), including against active treatments (0.79) (Kuyken et al., 2016).
- **DBT.** In a trial of 101 women, those who received DBT were half as likely to attempt suicide as those treated by experts in other therapies (Linehan et al., 2006). A meta-analysis of 18 controlled trials found reduced self-directed violence (d = −0.32) but no significant effect on suicidal *ideation* (DeCou et al., 2019).
- **Mindfulness in general.** Across 142 samples (12,005 participants) it beat no treatment (d = 0.55) and equalled established treatments (d = −0.004) (Goldberg et al., 2018).
- **It isn't harmless for everyone.** In a review of 83 studies, 65% of studies recorded some adverse effect, most often anxiety or depression; overall prevalence was 8.3%, with large variation between studies (Farias et al., 2020). People with trauma or psychosis need care.

**Is there really a third wave?** Critics say most of it is good CBT with new names. The outcome data, similar effects by different routes, don't refute them. **Contested.**`},
 {h:"Three skills to try", kind:"pr", body:`- **Defusion.** Take a thought that bothers you. Say it as 'I'm having the thought that…', then 'I notice I'm having the thought that…'. What changes?
- **Opposite action.** When an emotion doesn't fit the facts, act against its urge, fully: if groundless shame says 'hide', lift your head and join the group.
- **Name, allow, return.** For two minutes, attend to your breathing. Each time the mind wanders, name it ('planning', 'worrying') without scolding, and return. Wandering isn't failure; *returning* is the exercise.

**When not to.** If sitting still with your thoughts makes you feel panicky, unreal or worse, stop. Walk, look around, talk to someone. That isn't weakness.`},
 {h:"The Thomistic lens", kind:"th", body:`'I am more than this thought' would not have puzzled Aquinas. The intellect can reflect on its own acts, which is why it isn't identical with any one of them (ST I q.87 a.3). Linehan's **wise mind** echoes his picture of virtue: neither cold reason nor raw feeling but passion that shares in reason. And ACT's values come near to the question that opens his whole treatment of human action: *what is it all for?* (ST I-II q.1). The difference is that for ACT values are *chosen*, while for Aquinas the last end is *given with our nature* and discovered.`}
],
theo:{h:"Mindfulness and Christian prayer", body:`Catholics often ask whether mindfulness is allowed. The answer depends on what is meant.

**Three things that look alike from outside**

- **Clinical mindfulness** is a skill of attention. It makes no claims about God or the self, and it aims at health.
- **Buddhist meditation** is part of a path to liberation from suffering, bound up with teachings about the impermanence of the self and all things.
- **Christian prayer** is a relationship. The Church calls it a personal and profound dialogue between a human being and God (*Orationis formas*, 1989, no. 3).

**What the Church has said.** The letter *Orationis formas*, from the Congregation for the Doctrine of the Faith, is balanced. One can take what is useful from other methods, as long as the Christian idea of prayer isn't obscured (no. 16). Practices that bring calm can help a person who prays to be at peace (no. 28). But the same paragraph warns that taking pleasant sensations of quiet for the consolations of the Holy Spirit is a serious mistake. Relaxation is good. It just isn't *grace*.

**The Christian ladder**

- **Recollection**: gathering the scattered self to be present to God. The Catechism says we 'gather up' the heart (CCC 2711). As a human act this is closest to mindfulness; its object is different.
- **Meditation**: *thinking* prayer, which engages thought, imagination, emotion and desire on the mysteries of Christ, as in *lectio divina* or the rosary (CCC 2708).
- **Contemplation**: a simple loving gaze. Aquinas says we climb to it by many acts, but it is completed in one, 'the contemplation of truth' (ST II-II q.180 a.3), and its delight comes from love, since one delights in seeing whom one loves (a.7). It is finally a gift, not a technique.

**A sensible rule.** Use mindfulness as you'd use physiotherapy: a natural means to a natural good, with thanks. Don't let it replace prayer, and don't use prayer merely to calm down. The examen adds what mindfulness lacks, for it asks not only 'What am I feeling?' but 'Where was God, and how did I answer?'`,
 terms:[["Recollection","Gathering one's attention inward to be present to God."],["Lectio divina","Prayerful reading of Scripture: reading, meditation, prayer, contemplation."],["Contemplation","A simple, loving gaze on truth, above all on God."],["Orationis formas","The 1989 letter to bishops on some aspects of Christian meditation."]],
 read:"ST II-II q.180 a.3, a.7; CCC 2705–2719; Orationis formas 3, 16, 28"},
terms:[["Third wave","Therapies that change one's relationship to thoughts and feelings more than their content."],["Experiential avoidance","Trying to escape unwanted inner experiences, at a cost."],["Psychological flexibility","Being present, open and acting on values."],["Cognitive defusion","Seeing a thought as a thought rather than as a fact or an order."],["Dialectic","Holding two opposite truths together, such as acceptance and change."],["Biosocial theory","Emotion dysregulation arises from sensitivity plus an invalidating environment."],["Validation","Communicating what makes sense in a person's response."],["Wise mind","DBT's meeting point of reason and emotion."],["Opposite action","Acting against the urge of an emotion that doesn't fit the facts."],["Decentring","Stepping back to observe thoughts as passing events."]],
sources:`A-Tjak, J.G.L. et al. (2015) A meta-analysis of the efficacy of acceptance and commitment therapy. *Psychotherapy and Psychosomatics*, 84(1), 30–36. doi:10.1159/000365764.

Congregation for the Doctrine of the Faith (1989) *Orationis formas: Letter on Some Aspects of Christian Meditation*.

DeCou, C.R., Comtois, K.A. & Landes, S.J. (2019) Dialectical behavior therapy is effective for the treatment of suicidal behavior: a meta-analysis. *Behavior Therapy*, 50(1), 60–72. doi:10.1016/j.beth.2018.03.009.

Farias, M. et al. (2020) Adverse events in meditation practices and meditation-based therapies: a systematic review. *Acta Psychiatrica Scandinavica*, 142(5), 374–393. doi:10.1111/acps.13225.

Goldberg, S.B. et al. (2018) Mindfulness-based interventions for psychiatric disorders. *Clinical Psychology Review*, 59, 52–60. doi:10.1016/j.cpr.2017.10.011.

Kuyken, W. et al. (2016) Efficacy of mindfulness-based cognitive therapy in prevention of depressive relapse. *JAMA Psychiatry*, 73(6), 565–574. doi:10.1001/jamapsychiatry.2016.0076.

Linehan, M.M. et al. (2006) Two-year randomized controlled trial and follow-up of dialectical behavior therapy. *Archives of General Psychiatry*, 63(7), 757–766. doi:10.1001/archpsyc.63.7.757.`,
mem:{keys:[["ACT","Six processes toward psychological flexibility: have the thought, do what matters"],["DBT","Acceptance and change held together; mindfulness, distress tolerance, emotion regulation, interpersonal effectiveness"],["Prayer","A dialogue with God, not a technique of calm (Orationis formas 3, 28)"]],
 cards:[["What is cognitive defusion?","Seeing a thought as a passing thought ('I'm having the thought that…') rather than as a fact or an order."],["What two things interact in Linehan's biosocial theory?","A biologically sensitive temperament and an invalidating environment."],["What is MBCT designed to do?","Prevent relapse in people with recurrent depression (hazard ratio 0.69 in Kuyken et al., 2016)."],["How does Christian meditation differ from clinical mindfulness?","Meditation engages thought, imagination and desire on the mysteries of Christ, in dialogue with God; mindfulness trains attention for health."]]}});

L({id:"tx-systems", title:"Interpersonal, group, couple and family therapy", refs:"Bolton et al. (2003) · Burlingame et al. (2016) · Pharoah et al. (2010) · CCC 2205–2206; ST I-II q.28 a.1", mins:22,
outcomes:["Explain the four problem areas of interpersonal psychotherapy","Describe the therapeutic factors of groups and compare group with individual therapy","Explain systems concepts: circular causality, homeostasis, boundaries, triangles","Describe the main schools of family therapy and the evidence for couple and family work","Relate ubuntu and the Catholic view of the family to relational therapy, including its limits"],
sections:[
 {h:"Why treat relationships?", body:`Most therapies treat an individual. But people fall ill *between* people. Bereavement, divorce, isolation and conflict are among the commonest triggers of depression, and a client who improves in the consulting room goes home to the same kitchen. Relational therapies take the relationship itself as the thing to be treated.

This suits South Africa well. *Umuntu ngumuntu ngabantu*, 'a person is a person through other persons', states as wisdom what family therapists worked out as theory.`},
 {h:"Interpersonal psychotherapy", body:`**Interpersonal psychotherapy** (IPT) was developed by Gerald Klerman and Myrna Weissman in the 1970s as a treatment for depression, usually of 12 to 16 sessions. It makes a simple link: mood affects relationships, and relationships affect mood. The therapist gives the client permission to be ill for a time (the **sick role**), draws up an **interpersonal inventory** of who matters and how, and picks one of four focus areas:

- **Grief**: a death that hasn't been mourned.
- **Role disputes**: a stuck conflict with a partner, parent or employer.
- **Role transitions**: a change of life, even a welcome one, such as marriage, parenthood, university or retirement.
- **Interpersonal sensitivity** (or deficits): long-standing isolation.

IPT doesn't dig into childhood or dispute beliefs. It asks: *What has changed between you and others since this began, and what could be said or done differently this week?*`},
 {h:"Groups", body:`A therapy group isn't a cheap substitute for the real thing. It offers what no individual therapist can: other sufferers. Irvin Yalom described **therapeutic factors**, among them:

- **Universality**: 'I'm not the only one.'
- **Instillation of hope**: seeing others further along.
- **Altruism**: discovering that you can help.
- **Cohesion**: belonging, the group's version of the alliance.
- **Interpersonal learning**: finding out, safely, how you come across.
- **Catharsis**, **information** and **modelling**.

Groups develop. Bruce Tuckman's well-known sequence is **forming, storming, norming, performing** and, later, **adjourning**. The leader protects safety: rules about confidentiality, turn-taking and respect, and careful selection. A person in acute crisis or actively psychotic usually needs something else first.`},
 {h:"Families as systems", body:`**Systems theory** changed the question from 'What's wrong with this child?' to 'What part does this problem play in this family?' Its main ideas:

- **Circular causality**: he withdraws because she nags; she nags because he withdraws. Asking who started it goes nowhere.
- **Homeostasis**: families resist change, even good change. When one member improves, another may worsen.
- **Boundaries**: too loose is **enmeshed**, too rigid is **disengaged**.
- **Triangulation**: two people in tension pull in a third, often a child.
- **The identified patient**: the member who carries the symptom for the whole.

**The schools**

- **Structural** (Salvador Minuchin): rebuild clear hierarchy and boundaries. Parents lead together; children are children.
- **Bowen's intergenerational**: grow in **differentiation**, staying connected without being swallowed. The **genogram** maps patterns over three generations.
- **Strategic** (Haley): design tasks that interrupt the pattern.
- **Narrative** (Michael White, David Epston): the person isn't the problem; *the problem is the problem*. The family joins forces against 'the Anger'.

**A caution.** Early theorists blamed mothers for schizophrenia and autism. They were wrong, and they did great harm. 'The family is part of the pattern' never means 'the family caused the illness'.`},
 {h:"The evidence", kind:"ev", body:`- **IPT.** In 90 studies (11,434 participants) IPT had a moderate-to-large effect on acute depression (g = 0.60) and didn't differ from other therapies (Cuijpers et al., 2016).
- **IPT in Africa.** In rural **Uganda**, 30 villages were randomised. Local, non-specialist leaders ran 16 weekly IPT groups. Before the trial about nine in ten participants met criteria for major depression. Afterwards it was **6.5%** in the IPT groups against **54.7%** in the control villages (Bolton et al., 2003).
- **Group v. individual.** When the *same* treatment was given in both formats, in 46 studies, there was no difference (g = −0.01) (Burlingame et al., 2016).
- **Couple therapy.** Large gains in relationship satisfaction (within-group g = 1.12), while waiting couples hardly changed (Roddy et al., 2020).
- **Family intervention in schizophrenia.** It may cut relapse nearly by half (risk ratio 0.55, 32 trials), though the authors warn that weak methods may inflate this (Pharoah et al., 2010). It works mainly by education, problem-solving and lowering **expressed emotion**: criticism, hostility and over-involvement.`},
 {h:"Working safely with families", kind:"cl", body:`- **Violence first.** Ask each partner *separately* about safety before any couple work. Joint therapy with ongoing abuse can put the victim in more danger, and 'circular causality' never makes a victim responsible for being hit.
- **Children's safety** comes before family unity. The duty to report abuse under the Children's Act 38 of 2005 (section 110) applies.
- **Secrets.** Agree at the start what will happen if one member tells you something privately.
- **Who is the family?** In South Africa it may be a grandmother-headed household, siblings, or relatives in two provinces. Draw the genogram of the family that exists, not the one in the textbook.
- **Respect elders and faith leaders** as possible allies, with consent.

**Try it.** Draw your own genogram over three generations: names, marriages, deaths, closeness and conflict. What pattern do you see? Which one do you hope to pass on, and which will stop with you?`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas follows Aristotle in calling the human being by nature a social animal: we need one another to live, to know and to be good. A friend is 'other self', and love is itself a **bond** that makes two in some way one (ST I-II q.28 a.1). So a wound to a relationship is a wound to the person, and healing one can heal the other. But Aquinas keeps something that a strict systems theory loses. The person is a *substance*, never just a position in a network. Each member can choose, and one free act of forgiveness can change the system.`}
],
theo:{h:"The family: a communion of persons", body:`**Where relationship comes from.** For Christians, relationship isn't an accident of evolution or a useful arrangement. God *is* a communion: Father, Son and Holy Spirit, one God. The Catechism calls the family 'a sign and image' of that communion (CCC 2205) and a **privileged community** marked by shared thought and cooperation (CCC 2206). The Second Vatican Council puts the general law this way: we find ourselves fully only through a sincere gift of self (*Gaudium et Spes* 24).

**The order of love.** Must I love everyone equally? Aquinas is realistic. We should wish every person eternal life. But we rightly love *more intensely* those joined to us, and owe them more, because the bonds are different (ST II-II q.26 a.7–8). Family is the first school of love, not its limit. **Piety**, the virtue that honours parents and country (ST II-II q.101 a.1), belongs here too, and it is close to African respect for elders and ancestors, whom Christians commend to God in prayer.

**What if my family is the wound?** Take care here.

- Honouring one's parents doesn't mean obeying them in what is wrong, pretending that abuse didn't happen, or staying in danger.
- Christ himself puts the kingdom of God above family claims (Matthew 10:37). The Church is meant to be family for those who have none.
- Bowen's *differentiation* has a Christian shape: a man 'shall leave father and mother, and shall cleave to his wife' (Genesis 2:24, Douay-Rheims). Leaving comes before cleaving.

**Forgiveness in families.** The home is where one learns 'generous, even repeated, forgiveness' (CCC 1657). Forgiveness can be given by one; reconciliation needs two, and needs truth and changed behaviour. No one should be hurried from the first to the second.`,
 terms:[["Communion of persons","A unity of love in which each remains fully a person."],["Piety","The virtue of honour due to parents, kin and country."],["Order of charity","The right ordering of love: God first, then neighbour according to different bonds."],["Domestic church","The Christian home as a small community of faith and love (CCC 1656)."]],
 read:"ST I-II q.28 a.1; ST II-II q.26 a.7–8; ST II-II q.101 a.1; CCC 1655–1658, 2201–2206; Gaudium et Spes 24"},
terms:[["Interpersonal inventory","A review of the client's important relationships in IPT."],["Role transition","A life change that requires a new social role."],["Universality","The relief of finding that one isn't alone in a problem."],["Cohesion","Members' sense of belonging to a group; the group's alliance."],["Circular causality","Mutual influence in which each action is both cause and effect."],["Homeostasis","A system's tendency to resist change."],["Enmeshment and disengagement","Boundaries that are too loose or too rigid."],["Triangulation","Drawing a third person into a two-person tension."],["Differentiation of self","Staying connected to others while remaining oneself (Bowen)."],["Expressed emotion","Criticism, hostility and over-involvement in a family; it predicts relapse."]],
sources:`Bolton, P. et al. (2003) Group interpersonal psychotherapy for depression in rural Uganda. *JAMA*, 289(23), 3117–3124. doi:10.1001/jama.289.23.3117.

Burlingame, G.M. et al. (2016) Outcome differences between individual and group formats. *Psychotherapy*, 53(4), 446–461. doi:10.1037/pst0000090.

Cuijpers, P. et al. (2016) Interpersonal psychotherapy for mental health problems. *American Journal of Psychiatry*, 173(7), 680–687. doi:10.1176/appi.ajp.2015.15091141.

Minuchin, S. (1974) *Families and Family Therapy*. Cambridge, MA: Harvard University Press.

Pharoah, F. et al. (2010) Family intervention for schizophrenia. *Cochrane Database of Systematic Reviews*, 12, CD000088. doi:10.1002/14651858.CD000088.pub2.

Roddy, M.K. et al. (2020) Meta-analysis of couple therapy. *Journal of Consulting and Clinical Psychology*, 88(7), 583–596. doi:10.1037/ccp0000514.

Yalom, I.D. & Leszcz, M. (2020) *The Theory and Practice of Group Psychotherapy*. 6th edn. New York: Basic Books.`,
mem:{keys:[["IPT's four areas","Grief, role disputes, role transitions, interpersonal sensitivity"],["Systems idea","Circular causality: each action is both cause and effect"],["Uganda, 2003","Major depression 6.5% after group IPT v. 54.7% in control villages"]],
 cards:[["What are the four problem areas in IPT?","Grief, role disputes, role transitions and interpersonal sensitivity (deficits)."],["Is group therapy weaker than individual therapy?","Not when the same treatment is compared: g = −0.01 across 46 studies (Burlingame et al., 2016)."],["Why must couple therapists ask about violence separately?","Joint sessions can endanger a victim, who may not be able to speak; safety comes first."],["What does Aquinas add to systems theory?","The person is a substance and a free agent, not only a position in a network."]]}});

L({id:"tx-outcome", title:"What makes therapy work? Outcome research", refs:"Smith & Glass (1977) · Flückiger et al. (2018) · Delgadillo et al. (2018) · ST I q.117 a.1", mins:23,
outcomes:["Trace the history of psychotherapy research from Eysenck to today","Explain the common factors and specific factors positions and weigh the evidence","Define the alliance, its three parts, and how ruptures are repaired","Explain researcher allegiance, drop-out and deterioration","Describe evidence-based practice and routine outcome monitoring","Explain Aquinas's principle that the physician assists nature, and apply it to therapy"],
sections:[
 {h:"From 'does it work?' to 'how?'", body:`In 1952 **Hans Eysenck** claimed that about two-thirds of neurotic patients improve within two years whether or not they have psychotherapy. His evidence was weak, but the challenge founded a field.

The reply came in 1977. **Mary Lee Smith and Gene Glass** gathered some 375 controlled studies and combined them with a new method, **meta-analysis**. The average treated person ended up better off than about 75% of those untreated. Therapy works. Later research has confirmed it, with somewhat smaller effects as methods improved.

But Smith and Glass also found that the *type* of therapy seemed to matter little. As early as 1936 **Saul Rosenzweig** had suspected as much, quoting the Dodo in *Alice in Wonderland*: everybody has won, and all must have prizes. The **Dodo bird verdict** has been argued over ever since.`},
 {h:"Common factors or specific ingredients?", body:`**The common factors view** (Jerome Frank, Bruce Wampold) holds that all good therapies work mainly through what they share: a confiding relationship, a healing setting, a believable explanation of the trouble, and a set of tasks that both people trust. The technique is the vehicle.

**The specific factors view** holds that particular techniques cure particular problems, as particular medicines do.

**The evidence supports parts of both.**

- For **depression**, established therapies perform much alike. CBT's advantage over other therapies was g = 0.06.
- For **OCD and phobias**, exposure-based treatment is clearly better than general supportive talk. In South African adolescents with **PTSD**, prolonged exposure beat supportive counselling given by the same nurses for the same time (d = 1.22). A good relationship alone was not enough.

**A sound synthesis**: the relationship is needed almost everywhere; for some problems a specific technique is needed too. The two aren't rivals. Someone must trust you before they'll touch the thing they fear.`},
 {h:"The alliance", kind:"ev", body:`**Edward Bordin** (1979) defined the [[therapeutic alliance|working alliance]] as three things: agreement on **goals**, agreement on **tasks**, and a **bond** of trust.

- Across 295 studies and more than 30,000 patients, the alliance correlated with outcome at r = .278 (d = .579), whatever the type of therapy, measure or country (Flückiger et al., 2018).
- That is about 8% of the variation in outcome: modest, yet larger than most other single factors.
- It is a **correlation**. Clients who are already improving may like their therapist more. Studies that measure the alliance before change occurs suggest that influence runs both ways.

**Ruptures.** Every alliance is strained at times. In a **withdrawal** rupture the client goes quiet, agrees too fast, misses sessions. In a **confrontation** rupture they complain or attack. Successful **repair** is linked with better outcome (r = .29; Eubanks et al., 2018). The way to repair is to notice, invite and own your part: 'I think I pushed you too fast just now. How was that for you?'`},
 {h:"When therapy fails", kind:"ev", body:`**Drop-out.** About one client in five leaves early (19.7% across 669 studies), most often those who are younger, have a personality or eating disorder, or see a trainee (Swift & Greenberg, 2012).

**Getting worse.** In trials for adult depression a median of 4% of treated patients deteriorated. That was *less* than in control groups (risk ratio 0.39), but only 6% of trials reported it at all (Cuijpers et al., 2018).

**Researcher allegiance.** Studies tend to favour the therapy the researchers believe in: r = .26 across 30 meta-analyses (Munder et al., 2013). So always ask who ran the trial, and whether the comparison therapy was delivered by people who believed in *it*.

**Harmful treatments exist.** Single-session debriefing after trauma didn't prevent PTSD, and one trial found *more* PTSD a year later (Rose et al., 2002). Good intentions don't test themselves.`},
 {h:"Evidence-based practice", kind:"cl", body:`The American Psychological Association (2006) defines **evidence-based practice** as the integration of three things: the best available **research**, **clinical expertise**, and the **client's characteristics, culture and preferences**. Evidence-based doesn't mean manual-bound, and it doesn't mean 'whatever I feel works'.

**Measure as you go.** Therapists are poor at predicting who will deteriorate. In **routine outcome monitoring** clients fill in a brief measure every session, and a computer flags those not on track. In a trial with 2,233 patients in England, those who were not on track ended with fewer symptoms when their therapist got the alert (d ≈ 0.2) (Delgadillo et al., 2018). It is a small gain at almost no cost.

**In South Africa**, check that a measure is translated and tested for the people you're using it with, and remember that most effect sizes come from Europe and North America. **External validity**, whether a finding applies *here*, is always an open question.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas asks whether one person can teach another, and answers by comparing the teacher to the physician. In healing there are two causes: an inner principle, nature, and an outer one, art. Art acts 'not as principal agent, but as helping the principal agent'. So 'the physician strengthens nature, and employs food and medicine, of which nature makes use for the intended end' (ST I q.117 a.1). Change the words, and you have the best summary of outcome research yet written. The client's own powers do the healing, and the therapist strengthens them and supplies what they can use.`}
],
theo:{h:"Who heals?", body:`**Three agents in every healing**

- **Nature.** Wounds close, grief softens, minds learn. Aquinas calls this inner principle the *principal* created cause (ST I q.117 a.1). It explains the common factors: many different aids can help one and the same nature.
- **Art.** The clinician's skill, which imitates and assists nature. It explains the specific factors: some obstacles need the right tool.
- **God**, the first cause of both. In the same article Aquinas quotes the Psalm: 'Who healeth all thy diseases' (Ps 102:3, Douay numbering). God doesn't compete with doctors. He gives them their powers and works *in* them, as an author works in every character without being one more character.

**This removes a false choice.** 'Did God heal you, or did therapy?' is like asking whether the poem was written by the poet or the pen. Scripture says to honour the physician, 'for the most High hath created him' (Ecclesiasticus 38:1, Douay-Rheims), and in the same chapter to pray.

**Christ the physician.** The Catechism says that he came to heal the whole person, soul and body, and that he is the physician the sick need (CCC 1503). Notice how he treats people: he asks ('What wilt thou that I should do to thee?'), he looks, he touches, he calls the person by name, and he often gives them something to do. Alliance and technique together.

**Humility for helpers.** If you are not the principal cause, then you needn't carry the outcome alone. You can't take all the credit or all the blame. You owe skill, honesty and care. That thought protects against both pride and burnout. The care itself is a **work of mercy**: to counsel the doubtful and comfort the sorrowful are among the spiritual alms (ST II-II q.32 a.2).`,
 terms:[["Principal cause","The agent that acts by its own power."],["Instrumental or assisting cause","What helps the principal cause to reach its effect."],["Primary and secondary causes","God as first cause, and creatures as real causes under him."],["Spiritual works of mercy","Seven ways of helping another's spirit, including counsel and comfort."]],
 read:"ST I q.117 a.1; ST II-II q.32 a.2; ST I q.105 a.5; CCC 306–308, 1503–1510; Sirach 38:1–15"},
terms:[["Dodo bird verdict","The claim that all established therapies work about equally well."],["Common factors","Features shared by effective therapies, such as alliance, hope and rationale."],["Specific factors","Techniques that act on particular problems."],["Working alliance","Agreement on goals and tasks, plus a bond (Bordin)."],["Rupture","A strain or breakdown in the alliance; it may be withdrawal or confrontation."],["Researcher allegiance","Investigators' belief in a therapy, which predicts results in its favour."],["Deterioration","Clinically meaningful worsening during treatment."],["Evidence-based practice","Integrating research, expertise and the client's characteristics and preferences."],["Routine outcome monitoring","Regular measurement of progress, fed back to therapist and client."],["External validity","Whether results apply to other people and settings."]],
sources:`APA Presidential Task Force on Evidence-Based Practice (2006) Evidence-based practice in psychology. *American Psychologist*, 61(4), 271–285. doi:10.1037/0003-066X.61.4.271.

Cuijpers, P. et al. (2018) Negative effects of psychotherapies for adult depression. *Journal of Affective Disorders*, 239, 138–145. doi:10.1016/j.jad.2018.05.050.

Delgadillo, J. et al. (2018) Feedback-informed treatment versus usual psychological treatment. *The Lancet Psychiatry*, 5(7), 564–572. doi:10.1016/S2215-0366(18)30162-7.

Eubanks, C.F., Muran, J.C. & Safran, J.D. (2018) Alliance rupture repair: a meta-analysis. *Psychotherapy*, 55(4), 508–519. doi:10.1037/pst0000185.

Flückiger, C. et al. (2018) The alliance in adult psychotherapy. *Psychotherapy*, 55(4), 316–340. doi:10.1037/pst0000172.

Munder, T. et al. (2013) Researcher allegiance in psychotherapy outcome research. *Clinical Psychology Review*, 33(4), 501–511. doi:10.1016/j.cpr.2013.02.002.

Rose, S. et al. (2002) Psychological debriefing for preventing PTSD. *Cochrane Database of Systematic Reviews*, 2, CD000560. doi:10.1002/14651858.CD000560.

Smith, M.L. & Glass, G.V. (1977) Meta-analysis of psychotherapy outcome studies. *American Psychologist*, 32(9), 752–760. doi:10.1037/0003-066X.32.9.752.

Swift, J.K. & Greenberg, R.P. (2012) *Journal of Consulting and Clinical Psychology*, 80(4), 547–559. doi:10.1037/a0028226.`,
mem:{keys:[["Alliance","Goals, tasks, bond; r = .278 with outcome"],["Synthesis","The relationship is needed almost everywhere; for some problems a specific technique is needed too"],["Aquinas","The physician assists nature, which is the principal cause of healing (ST I q.117 a.1)"]],
 cards:[["What three things make up Bordin's alliance?","Agreement on goals, agreement on tasks, and a bond."],["What is researcher allegiance, and why does it matter?","Investigators' belief in a therapy; it correlates with results in that therapy's favour (r = .26)."],["What are the three parts of evidence-based practice?","Best research evidence, clinical expertise, and the client's characteristics, culture and preferences."],["Why is 'Did God or therapy heal you?' a false choice?","God is the first cause who works in and through nature and human skill; he doesn't compete with them."]]}});
});
