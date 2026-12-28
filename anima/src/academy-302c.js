A.pack("academy", A => {
/* PSY 302 at degree depth, part 3: treatment evidence by condition. General education, no doses. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "clinical", quiz:p.quiz || []}, o); };

L({id:"anx-treat", title:"Treating anxiety disorders", refs:"Carpenter et al. (2018) · Papola et al. (2024) · NICE CG113 · ST I-II q.42 a.5; II-II q.55 a.7", mins:22,
outcomes:["Describe the CBT model and treatment for panic, social anxiety, generalised anxiety and specific phobia","Summarise the evidence for psychological and drug treatment","Explain stepped care and the place and risks of medication","Discuss treatment of anxious children","Explain Aquinas on solicitude and Christ's teaching on worry, and recognise faith used as a safety behaviour"],
sections:[
 {h:"One principle, several treatments", body:`All effective psychological treatments for anxiety share a principle: *approach what you avoid, without your usual protections, and find out what happens*. But each disorder has its own engine, and treatment must aim at it.

- **Panic disorder.** The engine is the **catastrophic misinterpretation** of bodily sensations (David Clark): 'My heart is racing, so I'm dying.' That thought causes more anxiety, which causes more sensations. Treatment: explain the vicious circle, bring on the sensations deliberately, drop safety behaviours.
- **Social anxiety disorder.** Attention turns *inward*. The person builds a picture of how terrible they must look and takes it for fact (Clark and Wells). Treatment: shift attention outward, use video feedback, drop safety behaviours such as rehearsing, run experiments.
- **Generalised anxiety disorder** (GAD). The engine is **worry**: chains of 'what if' in words. It feels useful ('worrying shows I care'; 'it keeps me prepared') and it keeps vivid, frightening images at a distance. Treatment: test beliefs *about* worry, learn to tolerate uncertainty, separate solvable problems from hypothetical ones, exposure to the feared image.
- **Specific phobia.** Graded real-life exposure, sometimes in one long session. In **blood-injection-injury phobia** blood pressure can fall suddenly, so people learn **applied tension**: tensing the large muscles to avoid fainting.
- **OCD** is now classed separately. Its treatment is exposure and response prevention.`},
 {h:"The evidence for psychological treatment", kind:"ev", body:`- **Against placebo**, the hardest fair test, CBT had a moderate effect on target symptoms across anxiety and related disorders (g = 0.56; 41 trials, N = 2,843) (Carpenter et al., 2018).
- **GAD.** In 65 trials (5,048 participants), CBT (SMD −0.74) and third-wave CBT (−0.76) beat usual care. At 3 to 12 months only CBT was still ahead (−0.60). Relaxation helped, but not once the weakest studies were removed (Papola et al., 2024).
- **Social anxiety.** In 101 trials (13,164 participants), individual CBT had the largest effect of any psychological treatment against waiting list (−1.19). Only individual CBT and SSRI/SNRI medicines beat their proper placebos (Mayo-Wilson et al., 2014).
- **Children and adolescents.** 49.4% recovered from their main anxiety disorder with CBT against 17.8% on a waiting list (Cochrane, 87 studies; James et al., 2020). Against ordinary treatment the evidence was much weaker.

Notice how effects shrink as the comparison gets tougher. *Against what?* is always the first question to ask of an effect size.`},
 {h:"Medication", kind:"cl", body:`**First-line medicines** are SSRIs and SNRIs. In 89 trials for GAD (25,441 patients), duloxetine, pregabalin, venlafaxine and escitalopram were effective and reasonably well tolerated (Slee et al., 2019). They take weeks to work, and anxiety may rise at first, so people need warning. About one person in six or seven has discontinuation symptoms that are due to stopping the drug itself, so stopping should be gradual and supervised (Henssler et al., 2024).

**Benzodiazepines** calm quickly. That's the trouble. They bring tolerance, dependence, falls and accidents, and they can work as a chemical safety behaviour, so that the person learns 'I survived because of the pill'. NICE advises against them for panic disorder, and for GAD except briefly in a crisis.

**Stepped care** (NICE CG113) offers the least intensive treatment likely to work, then steps up: information and active monitoring; guided self-help or groups; individual CBT, applied relaxation or medication; then specialist care. In South Africa medication is prescribed by a doctor. A psychologist's part is assessment, therapy and coordination.`},
 {h:"Anxiety care in South Africa", kind:"cl", body:`In a national survey, only 25.2% of South Africans with a common mental disorder had sought any treatment in the past year, and 5.7% had used a formal mental health service (Seedat et al., 2009). Practical consequences:

- **Bodily presentations** are common. People arrive with chest pain, headaches or 'nerves'. Rule out medical causes, then explain anxiety in terms that make sense to them.
- **Some danger is real.** If a client fears crime on a route where there *is* crime, the aim is realistic caution, not exposure.
- **Low-cost formats** (groups, guided self-help, university counselling services, SADAG's lines) reach people whom weekly private therapy never will.

**A tool for worry.** When you notice worry, ask: 'Is this a problem I can act on now?' If yes, choose the next step and do it or schedule it. If no, write it down for a fixed fifteen-minute **worry time** this evening, and return to what you were doing. Most worries, met at their appointed hour, turn out to have lost their force.`},
 {h:"When faith becomes a safety behaviour", kind:"cl", body:`Faith is usually a strength in anxiety. It can also be drafted into the disorder:

- repeating a prayer until it 'feels right';
- going to confession again and again for reassurance;
- asking for sign after sign before a decision;
- avoiding Mass for fear of an irreverent thought.

The test isn't *what* is done but its **function**. Does it open the person to God and life, or lower anxiety for ten minutes and then demand to be repeated? Work with the client and, with consent, their priest. The aim is not less faith but free faith.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas asked why sudden things frighten us most and gave two reasons. An evil seems greater when we haven't had time to consider it, and we are weaker, being unprepared. So 'fear of a future evil is diminished by thinking about it beforehand' (ST I-II q.42 a.5). That isn't an invitation to worry. Worry *circles* an evil without looking at it. What helps is to look steadily and to find one's remedies, which is what therapy asks for.`}
],
theo:{h:"'Sufficient for the day': solicitude and providence", body:`**What is forbidden?** Jesus says, 'Be not solicitous for your life' (Matthew 6:25, Douay-Rheims). Many anxious Christians read this as one more thing to feel guilty about. Aquinas shows that it isn't a ban on planning or on having a feeling.

**Solicitude** (from the Latin for being stirred up) is earnest effort to obtain something. It is good when it is directed well: prudence *includes* foresight. It goes wrong in three ways (ST II-II q.55 a.6):

- by its **object**, when we make temporal things our final goal;
- by its **measure**, when care for them pulls us away from spiritual goods;
- by **needless fear**, as though God would fail those who do what they ought.

**And by its timing.** Each season has its own care, he says: the harvest in summer, the vintage in autumn. To fret over the vintage in summer is 'needlessly forestalling the solicitude belonging to a future time' (ST II-II q.55 a.7). 'Sufficient for the day is the evil thereof.' *Worry time* is a clinical version of the same advice.

**Providence.** The Christian answer to 'what if?' isn't 'it won't happen'. It is 'whatever happens, God will be there, and will give what is needed *then*'. We aren't given today the grace for imagined troubles, only for real ones. The Catechism says that Jesus isn't inviting us to idleness but wants to free us from 'nagging worry and preoccupation' (CCC 2830).

**Hope is the opposite of worry.** As a passion, hope reaches for a good that is hard but possible (ST I-II q.40 a.1). As a theological virtue, it leans on God's help (ST II-II q.17 a.1). Both can live alongside a pounding heart.

**A pastoral warning.** An anxiety *disorder* isn't a lack of trust in God. Telling a person with panic to 'just have faith' adds guilt to fear. Better to say: 'This is an illness, it is treatable, and God is not ashamed of you.'`,
 terms:[["Solicitude","Earnest care about obtaining or keeping something; good or bad by its object, measure and time."],["Providence","God's wise care, leading all things to their end (CCC 302)."],["Hope (virtue)","Trusting desire for eternal life, leaning on God's help."],["Presumption","A false hope that expects God's help without conversion, or success without God."]],
 read:"ST II-II q.55 a.6–7; ST I-II q.42 a.5; ST II-II q.17 a.1; CCC 302–305, 2830"},
terms:[["Catastrophic misinterpretation","Reading normal bodily sensations as signs of disaster."],["Self-focused attention","Monitoring oneself instead of the situation; central in social anxiety."],["Intolerance of uncertainty","Finding the merely possible unbearable; central in GAD."],["Applied tension","Tensing muscles to prevent fainting in blood-injury phobia."],["Stepped care","Starting with the least intensive effective treatment and stepping up as needed."],["Tolerance","Needing more of a drug for the same effect."],["Discontinuation symptoms","Effects of stopping or reducing a medicine, especially suddenly."],["Worry time","A fixed daily period to which worries are postponed."],["Network meta-analysis","A synthesis comparing many treatments using direct and indirect evidence."]],
sources:`Carpenter, J.K. et al. (2018) Cognitive behavioral therapy for anxiety and related disorders. *Depression and Anxiety*, 35(6), 502–514. doi:10.1002/da.22728.

Henssler, J. et al. (2024) Incidence of antidepressant discontinuation symptoms. *The Lancet Psychiatry*, 11(7), 526–535. doi:10.1016/S2215-0366(24)00133-0.

James, A.C. et al. (2020) Cognitive behavioural therapy for anxiety disorders in children and adolescents. *Cochrane Database of Systematic Reviews*, 11, CD013162. doi:10.1002/14651858.CD013162.pub2.

Mayo-Wilson, E. et al. (2014) Psychological and pharmacological interventions for social anxiety disorder in adults. *The Lancet Psychiatry*, 1(5), 368–376. doi:10.1016/S2215-0366(14)70329-3.

National Institute for Health and Care Excellence (2011, updated) *Generalised anxiety disorder and panic disorder in adults* (CG113).

Papola, D. et al. (2024) Psychotherapies for generalized anxiety disorder in adults. *JAMA Psychiatry*, 81(3), 250–259. doi:10.1001/jamapsychiatry.2023.3971.

Seedat, S. et al. (2009) Mental health service use among South Africans for mood, anxiety and substance use disorders. *South African Medical Journal*, 99(5 Pt 2), 346–352.

Slee, A. et al. (2019) Pharmacological treatments for generalised anxiety disorder. *The Lancet*, 393(10173), 768–777. doi:10.1016/S0140-6736(18)31793-8.`,
mem:{keys:[["Panic / social / GAD","Misread body / inward attention / worry as false protection"],["Ask first","An effect size against what? Placebo-controlled CBT: g = 0.56"],["Aquinas on worry","Each time has its own care; don't forestall tomorrow's (II-II q.55 a.7)"]],
 cards:[["What keeps panic disorder going, according to Clark?","Catastrophic misinterpretation of bodily sensations, which raises anxiety and so produces more sensations."],["Why are benzodiazepines a poor long-term treatment?","Tolerance, dependence and accidents; and they can act as a safety behaviour that blocks learning."],["How can you tell when a religious practice has become a safety behaviour?","By its function: it lowers anxiety briefly and must be repeated, rather than opening the person to God and life."],["In what three ways does solicitude go wrong, according to Aquinas?","By its object, by its measure, and by needless fear; and also by its timing."]]}});

L({id:"dep-treat", title:"Treating depression", refs:"Cuijpers et al. (2020, 2023) · Cipriani et al. (2018) · NICE NG222 · ST I-II q.38; I q.1 a.8", mins:24,
outcomes:["Match treatment to the severity of depression and the person's preference","Summarise the evidence for therapy, medication, their combination, exercise and diet","Explain relapse prevention and treatment-resistant depression","Discuss treatment of adolescents and safety when starting medication","Evaluate task-sharing in Africa, including trials that failed","Explain how grace, sacrament and treatment work together"],
sections:[
 {h:"Choosing a treatment", body:`Several treatments work for depression, and on average they work about equally well. So the right question is rarely 'Which is best?' but 'Which will *this* person accept, afford and stay with, at *this* severity?'

- **Less severe depression.** NICE (NG222, 2022) advises starting with guided self-help or a psychological treatment (group or individual CBT or behavioural activation, group exercise, mindfulness, interpersonal therapy, counselling, short-term psychodynamic therapy). Antidepressants shouldn't be the *routine* first step unless the person prefers them.
- **More severe depression.** Offer CBT with an antidepressant, or either alone, or another of the established therapies.
- **With psychotic symptoms, high suicide risk, or not eating or drinking.** Urgent specialist care. **Electroconvulsive therapy** (ECT), given under anaesthetic, remains one of the most effective treatments for severe, life-threatening depression. Its image comes from films, though it can cause memory loss, which must be discussed.

Before any treatment, check for **bipolar disorder** (antidepressants alone may be unsafe), thyroid disease, anaemia, substance use and medicines that lower mood.`},
 {h:"What the trials show", kind:"ev", body:`- **Psychotherapy.** CBT against controls: g = 0.79 in 409 trials. Behavioural activation, interpersonal and short-term psychodynamic therapy do about as well.
- **Antidepressants.** All 21 drugs studied beat placebo in 522 trials with 116,477 participants (odds ratios for response from 1.37 to 2.13) (Cipriani et al., 2018). The average difference is modest, because placebo response is large, and most trials lasted about eight weeks.
- **Therapy v. medication.** No difference in the short term (RR 0.99). **Combining** them beat therapy alone (RR 1.27) and medication alone (RR 1.25) in 101 studies with 11,910 patients. People were also less likely to drop out of therapy, alone or combined, than out of medication (Cuijpers et al., 2020).
- **Exercise.** In 218 trials (14,170 participants) walking or jogging (g = −0.62), yoga (−0.55) and strength training (−0.49) helped, more so at higher intensity. Only one trial was at low risk of bias (Noetel et al., 2024).
- **Diet.** In the small SMILES trial (N = 67), dietary support led to more remission than social support (32.3% v. 8.0%) (Jacka et al., 2017). It is promising, not settled.`},
 {h:"Medication in practice", kind:"cl", body:`**SSRIs** are the usual first choice because they are safer and better tolerated than older drugs. Things every student should know:

- They take **two to six weeks**. Side effects come first, benefits later, so people stop too soon.
- **The first weeks need watching.** In 372 trials (99,231 adults), antidepressants raised suicidal behaviour in people under 25 (OR 2.30), had no clear effect from 25 to 64, and lowered it over 65 (Stone et al., 2009). So young people need closer follow-up, not silence.
- After recovery, continue for **at least six months**; longer after several episodes.
- **Stop slowly**, with the prescriber. Discontinuation symptoms affect roughly one in six or seven beyond the placebo rate, and are severe in about 3% (Henssler et al., 2024).
- **Don't promise that depression is 'a chemical imbalance'**. The drugs help, but an umbrella review found no consistent evidence that low serotonin *causes* depression (Moncrieff et al., 2023). Critics of that review say serotonin may still matter in some people. **Contested.**

**Adolescents.** Fluoxetine, alone or with CBT, has the best evidence among medicines in this age group, though confidence in most comparisons is low (Zhou et al., 2020).`},
 {h:"Staying well", body:`Depression tends to return, and each episode makes the next more likely. **Relapse prevention** is therefore part of treatment:

- continue medication for the agreed time;
- **mindfulness-based cognitive therapy** for people with recurrent depression (relapse hazard ratio 0.69);
- CBT's effects tend to last longer than those of drugs that have been stopped;
- a written plan: my early signs, what helps, whom I'll call.

**Treatment-resistant depression** usually means no adequate response to two antidepressants at a proper dose and duration. Before accepting the label, check the diagnosis, whether the medicine is actually being taken, alcohol, thyroid function, trauma, and whether the person's *life* is what is resistant.`},
 {h:"Africa: a success, and a failure worth studying", kind:"ev", body:`**The Friendship Bench.** In Harare, Zimbabwe, trained and supervised lay health workers, many of them older women, offered six sessions of **problem-solving therapy** on benches outside clinics. In a trial of 573 people, at six months 13.7% still had depressive symptoms, against 49.9% in the control group (Chibanda et al., 2016).

**Khayelitsha.** In Cape Town 425 pregnant women with depression were randomised to six sessions with community health workers or to routine care with phone calls. There was **no difference** in response three months after the birth (Lund et al., 2020).

Why might it work in one place and not another? The authors ask us to reflect rather than to give up. Consider: how much training and supervision did the workers have? Was the help wanted, or offered after screening? Did phone calls help the control group? Can six sessions touch hunger, violence and abandonment? A careful trial that finds nothing teaches more than ten careless ones that find something.

**The need.** Only about 7% of uninsured South Africans who needed mental health care got public outpatient care in 2016/17, and 86% of spending went to inpatient care (Docrat et al., 2019).`},
 {h:"The Thomistic lens", kind:"th", body:`Asked how sorrow is relieved, Aquinas gives five remedies in five articles: pleasure, tears, the sympathy of friends, the contemplation of truth, and sleep and baths (ST I-II q.38). Read them beside a modern care plan and the likeness is striking: behavioural activation, emotional expression, the alliance and social support, meaning, and care of the body. He doesn't rank the spiritual above the bodily and dismiss the rest. Sorrow is a passion of a being who is *body and soul*, so help may enter by either door.`}
],
theo:{h:"Grace does not replace nature", body:`**The principle.** 'Grace does not destroy nature but perfects it' (ST I q.1 a.8 ad 2). God doesn't usually heal *around* the created order. He made sleep, friendship, medicine and reason, and works through them. To refuse treatment 'because God will heal me' isn't stronger faith. It refuses the gift because of its wrapping.

**Elijah under the broom tree** (1 Kings 19; 3 Kings in older Catholic Bibles). After his greatest triumph the prophet runs away, sits down and asks to die. What does God do? He doesn't rebuke him. He lets him **sleep**. He sends an angel with **food**, twice, saying in effect, 'the journey is too much for you'. Only later, after rest, comes a **question** ('What are you doing here?'), a still, small voice, a **task**, and a **companion**, Elisha. It is a care plan, in the right order.

**What the sacraments give**

- The **Eucharist** is communion with Christ whether or not one *feels* anything. In depression, feeling is what is ill. Faith then lives as fidelity, not as warmth.
- **Penance** forgives real sins. Depression manufactures false guilt, which no absolution can settle because nothing is there to absolve. A wise confessor will notice, and gently say so.
- **Anointing of the Sick** is for the seriously ill. Its first grace is 'strengthening, peace and courage' (CCC 1520). Serious mental illness can be serious illness; ask a priest.

None of these is a treatment competing with treatment. The Church receives from Christ the charge to heal the sick, and carries it out *both* by caring for them and by praying for them (CCC 1509).

**Is despair a sin?** Theological **despair** is a choice: refusing to hope for God's mercy (CCC 2091). **Hopelessness** in depression is a symptom. The same words, 'there's no hope for me', can express either. In a depressed person assume the symptom, stay close, ask about safety, and lend your hope until theirs returns. If someone speaks of ending their life, take it seriously and get help the same day.`,
 terms:[["Grace perfects nature","God's gift heals and raises what he created, and doesn't bypass it."],["Anointing of the Sick","The sacrament that strengthens those who are seriously ill."],["Despair (sin)","The will's refusal to hope for God's mercy."],["Desolation","In Ignatius's sense, a felt loss of faith, hope and love; it may or may not go with illness."]],
 read:"ST I-II q.38 a.1–5; ST I q.1 a.8; CCC 1499–1523, 2091"},
terms:[["Response","Usually a fall of at least half in symptom score."],["Remission","Few or no remaining symptoms."],["Relapse and recurrence","Return of the same episode, or a new one after recovery."],["SSRI","Selective serotonin reuptake inhibitor, a common class of antidepressant."],["Number needed to treat","How many people must be treated for one extra to benefit."],["Electroconvulsive therapy","A brief, controlled seizure under anaesthetic for severe depression."],["Treatment-resistant depression","Inadequate response to two proper antidepressant trials."],["Problem-solving therapy","Brief structured help to define problems and work through solutions."],["Treatment gap","The proportion of people who need care and don't receive it."],["Null result","A finding of no reliable difference; informative when the study is sound."]],
sources:`Chibanda, D. et al. (2016) Effect of a primary care-based psychological intervention... in Zimbabwe. *JAMA*, 316(24), 2618–2626. doi:10.1001/jama.2016.19102.

Cipriani, A. et al. (2018) Comparative efficacy and acceptability of 21 antidepressant drugs. *The Lancet*, 391(10128), 1357–1366. doi:10.1016/S0140-6736(17)32802-7.

Cuijpers, P. et al. (2020) A network meta-analysis of the effects of psychotherapies, pharmacotherapies and their combination. *World Psychiatry*, 19(1), 92–107. doi:10.1002/wps.20701.

Docrat, S. et al. (2019) Mental health system costs, resources and constraints in South Africa. *Health Policy and Planning*, 34(9), 706–719. doi:10.1093/heapol/czz085.

Henssler, J. et al. (2024) *The Lancet Psychiatry*, 11(7), 526–535. doi:10.1016/S2215-0366(24)00133-0.

Jacka, F.N. et al. (2017) The 'SMILES' trial. *BMC Medicine*, 15, 23. doi:10.1186/s12916-017-0791-y.

Lund, C. et al. (2020) Task-sharing of psychological treatment for antenatal depression in Khayelitsha. *Behaviour Research and Therapy*, 130, 103466. doi:10.1016/j.brat.2019.103466.

National Institute for Health and Care Excellence (2022) *Depression in adults* (NG222).

Moncrieff, J. et al. (2023) The serotonin theory of depression: a systematic umbrella review of the evidence. *Molecular Psychiatry*, 28(8), 3243–3256. doi:10.1038/s41380-022-01661-0.

Noetel, M. et al. (2024) Effect of exercise for depression. *BMJ*, 384, e075847. doi:10.1136/bmj-2023-075847.

Stone, M. et al. (2009) Risk of suicidality in clinical trials of antidepressants in adults. *BMJ*, 339, b2880. doi:10.1136/bmj.b2880.

Zhou, X. et al. (2020) Comparative efficacy and acceptability of antidepressants, psychotherapies, and their combination... in children and adolescents. *The Lancet Psychiatry*, 7(7), 581–601. doi:10.1016/S2215-0366(20)30137-1.`,
mem:{keys:[["Combination","Therapy plus medication beats either alone (RR about 1.25)"],["Two African trials","Friendship Bench 13.7% v. 49.9%; Khayelitsha no difference"],["Elijah","Sleep, food, a question, a task, a companion, in that order"]],
 cards:[["How do therapy and medication compare for depression?","Equal in the short term (RR 0.99); combining them is better than either alone."],["Why are the first weeks of an antidepressant monitored closely in young people?","Trials show more suicidal behaviour on antidepressants in people under 25 (OR 2.30; Stone et al., 2009)."],["What can be learned from the Khayelitsha trial?","Task-sharing doesn't automatically work; training, need, comparison care and living conditions all matter."],["How does theological despair differ from depressive hopelessness?","Despair is the will's refusal to hope in God's mercy; hopelessness in depression is a symptom."]]}});

L({id:"ptsd-treat", title:"Treating trauma and PTSD", refs:"Cusack et al. (2016) · Rose et al. (2002) · Rossouw et al. (2018) · ST II-II q.108 a.1; q.123 a.6", mins:23,
outcomes:["Explain what helps in the first days after trauma, and what doesn't","Describe prolonged exposure, cognitive processing therapy and Ehlers and Clark's cognitive therapy","Compare the evidence for psychological treatments and medication","Discuss phased treatment and complex PTSD as a contested issue","Apply safety, consent and reporting duties in South Africa","Explain the Christian meaning of forgiveness and its relation to justice"],
sections:[
 {h:"The first days", body:`Most people who live through a terrible event recover without treatment. So the first task is not therapy.

**Don't debrief everyone.** Single-session **psychological debriefing**, making people retell the event soon afterwards, seemed obviously helpful. Trials showed it didn't prevent PTSD, and in one trial more people had PTSD a year later (OR 2.88) (Rose et al., 2002). It may interfere with natural recovery, or press on a wound that needs quiet.

**Do offer psychological first aid**, a humane and practical approach endorsed by the WHO. Its three verbs are **look, listen, link**:

- look for safety and urgent needs;
- listen, without pressing for the story;
- link to family, information and services.

**After about a month**, if symptoms are severe or not settling, offer trauma-focused therapy. After sexual assault, *medical* care is urgent: HIV prevention must begin within 72 hours, and injuries and evidence can be attended to at a Thuthuzela Care Centre whether or not the person decides to lay a charge.`},
 {h:"Three trauma-focused therapies", body:`**Prolonged exposure** (Edna Foa). Avoidance keeps the memory raw. The client tells the memory aloud, in the present tense, again and again, records it and listens to it at home, and gradually returns to safe situations they've been avoiding. The memory becomes a story with an end.

**Cognitive processing therapy** (Patricia Resick), developed with rape survivors. Trauma leaves **stuck points**: 'It was my fault', 'No one can be trusted'. Some people bend the event to fit old beliefs (**assimilation**: 'Good things happen to good people, so I must have deserved it'). Others change all their beliefs to fit the event (**over-accommodation**: 'Nowhere is safe'). Twelve sessions work through safety, trust, power, esteem and intimacy.

**Cognitive therapy for PTSD** (Anke Ehlers and David Clark, 2000). PTSD persists when the person processes the past as a **current threat**. The memory is poorly placed in time, its meaning is catastrophic, and safety behaviours block change. Treatment **updates** the worst moments: while recalling 'I'm going to die', the client brings in what they know now, 'I lived; I'm at my sister's; that was years ago.'

**EMDR** has its own lesson. **Narrative exposure therapy** was designed for survivors of repeated trauma, such as refugees. The person lays out their whole life as a line, with stones for the terrible events and flowers for the good ones.`},
 {h:"The evidence", kind:"ev", body:`- A review of 64 trials found large effects for several of these, with high strength of evidence for exposure therapy, moderate for cognitive processing therapy and cognitive therapy, and low to moderate for EMDR and narrative exposure. Fewer than four people needed treatment for one more to lose the diagnosis (Cusack et al., 2016).
- **Medication** helps less. SSRIs beat placebo, but the effect was small (SMD −0.28) (Hoskins et al., 2021). It is useful when therapy isn't available, isn't wanted, or when depression is severe.
- **It still fails many.** Only about two-thirds of patients respond adequately to trauma-focused CBT, and most people with PTSD never get it, above all in poorer countries (Bryant, 2019).
- **Adolescents and non-specialists.** In a community trial in the United States, 61 girls with PTSD after sexual abuse did better with prolonged exposure than with supportive counselling, though their counsellors were new to the method (Foa et al., 2013). In South Africa, nurses obtained the same result with 63 adolescents (d = 1.22) (Rossouw et al., 2018).`},
 {h:"Complex trauma: stabilise first?", body:`ICD-11 recognises **complex PTSD**: the core symptoms of PTSD plus lasting trouble with emotion, self-worth and relationships, usually after repeated trauma from which escape was hard, such as childhood abuse, captivity or domestic violence.

Many clinicians use **phased treatment**, following Judith Herman: **safety and stabilisation**, then **remembrance and mourning**, then **reconnection**. Others argue that long stabilisation delays what works, and that most people can begin trauma-focused therapy without it. **Contested.** Both sides agree about two things. Nobody should be pushed into memory work while in danger or without support. And nobody should be *denied* it because a therapist finds the story hard to hear.`},
 {h:"Working in South Africa", kind:"cl", body:`- **Is it over?** Much trauma here is **continuous**. A child who hears gunfire every weekend doesn't have a *post*-traumatic problem yet. Vigilance may be sensible. Work first on real safety, then on what the fear has spread to beyond the danger.
- **Know the law.** Reasonable belief that a child is being abused must be reported (Children's Act 38 of 2005, s 110). Knowledge of a sexual offence against a child must be reported to the police (Act 32 of 2007, s 54). Tell clients about these limits *before* they confide.
- **Know the doors.** Thuthuzela Care Centres, Rape Crisis, Lifeline, FAMSA, SADAG, and the social worker at the clinic.
- **Look after yourself.** **Vicarious trauma** is the slow change that comes from hearing terrible things. Supervision, limits on caseload, prayer, friends and rest are professional duties, not luxuries.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas says that 'a hurtful thing hurts yet more if we keep it shut up, because the soul is more intent on it', while speech and tears let the soul's attention spread outward (ST I-II q.38 a.2). This is his reason why weeping relieves sorrow, and it also explains why telling the story, to someone safe, at the right time, helps. And to go back, freely, to what one has fled, for the sake of life, is **endurance**, the chief act of fortitude (ST II-II q.123 a.6). Survivors who do this aren't weak people being repaired. They are practising courage.`}
],
theo:{h:"Forgiveness without pretending", body:`Few Christian words have been used more carelessly with survivors than *forgiveness*. Precision protects people.

**What forgiveness is not**

- *Not excusing*: 'He couldn't help it.' If it can be excused, there's nothing to forgive.
- *Not forgetting*. The Catechism is frank: 'It is not in our power not to feel or to forget an offense' (CCC 2843).
- *Not trusting again*. Trust must be earned.
- *Not reconciliation*. That takes two, and needs truth, repentance and safety.
- *Not dropping the charge*.

**What it is.** An act of the will, helped by grace, that gives up hatred and the wish for the offender's ruin, and wills even that person's true good, which includes repentance and may include prison. Feelings follow slowly or not at all. The heart that offers itself to the Holy Spirit can turn 'injury into compassion' (CCC 2843).

**Justice isn't revenge.** Aquinas asks whether punishing wrongdoers can be virtuous. It depends on the intention. To take pleasure in the other's suffering is hatred, and forbidden. To seek the offender's amendment, the safety of others and the upholding of justice can be right (ST II-II q.108 a.1). So a survivor may forgive *and* testify in court. The two aren't opposed. Both refuse to call evil good.

**When?** Not on demand, and never as a condition of care. Christ asks for it, and gives what he asks for. A person may honestly pray for now, 'Lord, I am not able to forgive; you do it in me,' and that is already a beginning.

**Lament comes first.** A third of the Psalms are complaints: 'Why, O Lord, hast thou retired afar off?' Scripture gives sufferers words for anger *to* God. Christ prayed one on the cross. Telling God the truth isn't a failure of faith. It is faith, still speaking.

**And false guilt.** Survivors often feel guilty for having survived, frozen or not told. Where there was no free consent there was no sin. St Augustine said this plainly of women raped in the sack of Rome: purity is a virtue of the will, and another's lust cannot take it away.`,
 terms:[["Forgiveness","Giving up hatred and willing the offender's true good; an act of the will aided by grace."],["Reconciliation","The restoring of a relationship; requires truth and change on the offender's side."],["Vindication","Just punishment sought for amendment, protection and justice (ST II-II q.108)."],["Lament","Prayer that brings complaint and grief before God."]],
 read:"ST II-II q.108 a.1; ST I-II q.38 a.2; CCC 2839–2845; Psalms 12, 21 and 87 (Douay numbering); Augustine, City of God I.16–19"},
terms:[["Psychological first aid","Humane early support: look, listen, link."],["Debriefing","A single early session retelling the trauma; not recommended."],["Stuck points","Beliefs that block recovery in cognitive processing therapy."],["Assimilation / over-accommodation","Bending the event to fit beliefs, or beliefs to fit the event."],["Sense of current threat","Ehlers and Clark's core of persistent PTSD."],["Complex PTSD","PTSD plus lasting disturbance in emotion, self-concept and relationships (ICD-11)."],["Phased treatment","Safety, then memory work, then reconnection (Herman)."],["Continuous traumatic stress","Living under ongoing, realistic threat."],["Vicarious trauma","Lasting change in helpers from exposure to others' trauma."]],
sources:`Bryant, R.A. (2019) Post-traumatic stress disorder: a state-of-the-art review. *World Psychiatry*, 18(3), 259–269. doi:10.1002/wps.20656.

Cusack, K. et al. (2016) Psychological treatments for adults with posttraumatic stress disorder. *Clinical Psychology Review*, 43, 128–141. doi:10.1016/j.cpr.2015.10.003.

Ehlers, A. & Clark, D.M. (2000) A cognitive model of posttraumatic stress disorder. *Behaviour Research and Therapy*, 38(4), 319–345. doi:10.1016/S0005-7967(99)00123-0.

Foa, E.B. et al. (2013) Prolonged exposure vs supportive counseling for sexual abuse-related PTSD in adolescent girls. *JAMA*, 310(24), 2650–2657. doi:10.1001/jama.2013.282829.

Hoskins, M.D. et al. (2021) Pharmacological therapy for post-traumatic stress disorder. *European Journal of Psychotraumatology*, 12(1), 1802920. doi:10.1080/20008198.2020.1802920.

Rose, S. et al. (2002) *Cochrane Database of Systematic Reviews*, 2, CD000560. doi:10.1002/14651858.CD000560.

Rossouw, J. et al. (2018) *British Journal of Psychiatry*, 213(4), 587–594. doi:10.1192/bjp.2018.130.

World Health Organization (2011) *Psychological First Aid: Guide for Field Workers*. Geneva: WHO.`,
mem:{keys:[["Early help","Look, listen, link; don't debrief"],["Three therapies","Prolonged exposure (avoidance), CPT (stuck points), CT-PTSD (current threat)"],["Forgiveness","Gives up hatred; doesn't excuse, forget, trust or drop justice"]],
 cards:[["Why is single-session debriefing not recommended?","It didn't prevent PTSD, and one trial found more PTSD at one year (OR 2.88)."],["What is a 'stuck point' in cognitive processing therapy?","A trauma-related belief, such as 'it was my fault', that blocks recovery."],["What keeps PTSD going, according to Ehlers and Clark?","A sense of current threat, from a poorly contextualised memory, catastrophic meanings and safety behaviours."],["Can a Christian survivor forgive and still press charges?","Yes. Forgiveness gives up hatred; justice may seek amendment, protection and right order (ST II-II q.108 a.1)."]]}});

L({id:"bp-treat", title:"Treating bipolar disorder", refs:"Cipriani et al. (2011, 2013) · BALANCE (2010) · Miklowitz et al. (2021) · ST I-II q.77 a.7", mins:21,
outcomes:["Distinguish treatment of acute mania, bipolar depression and maintenance","Explain the role and monitoring of lithium and the problem with antidepressants","Describe psychoeducation, family-focused therapy and interpersonal and social rhythm therapy","Draw up an early-warning and relapse plan","Explain responsibility in mania and the discernment of extraordinary religious experience"],
sections:[
 {h:"Three phases, three aims", body:`Treating bipolar disorder means treating a *course*, not only an episode.

- **Acute mania**: bring the person down safely. This often needs hospital care, sometimes without the person's consent under the **Mental Health Care Act 17 of 2002**, because insight is lost and danger is real.
- **Bipolar depression**: where people spend most of their ill time, and where most suicides happen. It is the hardest phase to treat.
- **Maintenance**: preventing the next episode. This is the work of years.

**Medication is the foundation.** Unlike in mild depression or many anxiety disorders, psychotherapy alone isn't an adequate treatment for bipolar I disorder. It is an *addition*, and a valuable one.`},
 {h:"What the medicines do", kind:"ev", body:`- **Mania.** In a comparison of many drugs, antipsychotics such as haloperidol (SMD −0.56), risperidone and olanzapine worked best and fastest; lithium (−0.37) and valproate (−0.20) also beat placebo (Cipriani et al., 2011).
- **Prevention.** The **BALANCE** trial followed 330 people with bipolar I disorder. New episodes occurred in 54% on lithium plus valproate, 59% on lithium, and 69% on valproate alone (Geddes et al., 2010). Lithium, alone or combined, beat valproate alone.
- **Suicide.** Lithium has a benefit no other drug has shown so clearly. In 48 trials (6,674 participants) it reduced suicide compared with placebo (OR 0.13; 95% CI 0.03–0.66) and death from any cause (OR 0.38) (Cipriani et al., 2013). The number of events was small, so the exact size is uncertain.
- **Antidepressants.** In a trial with 366 people with bipolar depression, adding an antidepressant to a mood stabiliser didn't help: durable recovery was 23.5% with it and 27.3% with placebo (Sachs et al., 2007). An antidepressant *without* a mood stabiliser may also trigger mania.

**Lithium needs respect.** The gap between a helpful and a harmful level is narrow. It needs regular blood tests for level, kidney and thyroid function. Dehydration, vomiting, some painkillers (such as ibuprofen) and some blood-pressure drugs can raise it dangerously. **Valproate** shouldn't be used in women who could become pregnant unless nothing else works, because of serious risks to the unborn child.`},
 {h:"What therapy adds", kind:"ev", body:`In 39 trials (3,863 participants), manual-based therapy added to medication was linked with fewer recurrences (OR 0.56). Psychoeducation with skills practice worked best in *family or group* form (Miklowitz et al., 2021). In the American STEP-BD trial, 293 people with bipolar depression had either intensive therapy for nine months or a three-session control. More recovered with intensive therapy (64.4% v. 51.5%), and sooner. The three therapies compared did equally well (Miklowitz et al., 2007).

- **Group psychoeducation.** In Barcelona, 21 sessions gave benefits that were still visible *five years* later: 3.86 recurrences on average against 8.37, and 154 days acutely ill against 586 (Colom et al., 2009).
- **Family-focused therapy** (Miklowitz): education, communication and problem-solving, with the family as allies.
- **Interpersonal and social rhythm therapy** (Ellen Frank): bipolar disorder is partly a disorder of **rhythm**. Events that disturb daily routines (travel, exams, a new baby) disturb body clocks, and may set off an episode. The client records when they wake, eat, meet people and sleep, and steadies those times.
- **CBT**: for depressive symptoms, unhelpful beliefs about medication, and all-or-nothing striving.`},
 {h:"Living well: a practical plan", kind:"pr", body:`**An early-warning list**, made when well and shared with someone trusted:

- *Going up*: sleeping less without being tired, fast talk, new projects, spending, irritability, 'I've never felt so clear'.
- *Going down*: sleeping more, cancelling, slow thinking, guilt, early waking.

**A plan for each**: 'If I sleep under five hours two nights running, I'll phone my doctor, hand my card to my sister and cancel the weekend.' It is an agreement with one's future self, written in calm for use in storm.

**The basics**: the same waking time every day, seven days a week; no all-night study; caution with alcohol and cannabis; medicine when *well*, which is when people stop it.

**Why do people stop?** Side effects, and also grief. They miss the highs, the energy and the self they were. A good clinician doesn't scold. Ask: 'What does the medicine take from you? What does the illness take?'`},
 {h:"In the clinic", kind:"cl", body:`- **Screen every depressed person for past highs**, and ask a relative as well. Hypomania is rarely reported as a problem.
- **Assess suicide risk** at every contact, especially in mixed states, after discharge from hospital, and when insight returns and the person sees what was lost.
- **Physical health**: weight, blood pressure, glucose. People with bipolar disorder die younger, and mostly from ordinary diseases.
- **Hope with honesty.** This is usually a lifelong condition, and many people with it study, marry, lead and create.`},
 {h:"The Thomistic lens", kind:"th", body:`Why should *times of waking and eating* affect the mind? For a dualist it's a puzzle. For Aquinas it isn't. The passions belong to the composite of soul and body, and their movement 'depends not only on the appetitive power, but also on the disposition of the body' (ST I-II q.17 a.7). A steady body steadies feeling. The monastic day, with its fixed hours, was built on the same insight. And a relapse plan is a work of **prudence**, which provides now for what one can't trust oneself to see later.`}
],
theo:{h:"Mania, responsibility and the voice of God", body:`**'I did terrible things when I was ill. Am I guilty?'** People recovering from mania ask this with real anguish: the debts, the affair, the words said. Aquinas gives a clear answer. If a passion is 'so strong as to take away the use of reason altogether', and its cause wasn't voluntary but natural, 'if anyone through sickness or some such cause fall into such a passion as deprives him of the use of reason, his act is rendered wholly involuntary, and he is entirely excused from sin' (ST I-II q.77 a.7).

Three distinctions make this usable.

- **Degrees.** Reason may be clouded, not lost. Then responsibility is lessened, not absent. The Catechism agrees that psychological factors can diminish or even nullify it (CCC 1735).
- **Causes.** If someone, while well and understanding the risk, freely threw away treatment, some responsibility may attach to *that* choice. But illness itself undermines the judgement that treatment is needed, so be slow to say it.
- **Repair.** Even where there is no sin there can be harm, and it is right to apologise and repay what one can. That is justice and love, not guilt.

**'God spoke to me.'** In mania people often feel chosen, commissioned or flooded with meaning. How can one tell illness from grace? The Church has always been slow to accept extraordinary claims. 'Prove all things; hold fast that which is good' (1 Thess 5:21). Aquinas adds that sound judgement needs the senses in good order (ST I q.84 a.8). Useful questions are:

- **Sleep and speech**: did the message come with three nights awake and racing thoughts?
- **Content**: does it make the person humbler and more loving, or uniquely important?
- **Obedience**: is the person willing to wait, and to be tested by others? Real mystics were. St Teresa of Ávila told her sisters to consider bodily causes and temperament first.
- **Fruits over time**: charity, joy, peace, patience (Gal 5:22); or debts, quarrels and exhaustion?

**Don't mock.** A person may have a manic episode *and* a genuine faith. When well, the faith remains, and it often turns out quieter and stronger. Treat the illness, and honour the person's search for God.`,
 terms:[["Voluntary in its cause","An act not free in itself but arising from an earlier free choice."],["Discernment of spirits","Judging whether an inner movement comes from God, oneself or evil."],["Fruits of the Spirit","The signs of the Spirit's work (Gal 5:22–23; CCC 1832)."],["Reparation","Making good the harm one has done, even when one wasn't fully responsible."]],
 read:"ST I-II q.77 a.7; ST I-II q.17 a.7; ST I q.84 a.8; CCC 1734–1737, 1832"},
terms:[["Mood stabiliser","A medicine that prevents mood episodes; lithium is the classic example."],["Maintenance treatment","Long-term treatment to prevent recurrence."],["Therapeutic window","The range between an effective and a harmful drug level."],["Affective switch","A change from depression into mania or hypomania."],["Psychoeducation","Structured teaching about an illness and how to live with it."],["Social rhythm therapy","Steadying daily routines to protect body clocks and mood."],["Prodrome","Early signs that an episode is starting."],["Mixed features","Manic and depressive symptoms together; a high-risk state."],["Insight","Awareness that one is ill; often lost in mania."]],
sources:`Cipriani, A. et al. (2011) Comparative efficacy and acceptability of antimanic drugs in acute mania. *The Lancet*, 378(9799), 1306–1315. doi:10.1016/S0140-6736(11)60873-8.

Cipriani, A. et al. (2013) Lithium in the prevention of suicide in mood disorders. *BMJ*, 346, f3646. doi:10.1136/bmj.f3646.

Colom, F. et al. (2009) Group psychoeducation for stabilised bipolar disorders: 5-year outcome. *British Journal of Psychiatry*, 194(3), 260–265. doi:10.1192/bjp.bp.107.040485.

Geddes, J.R. et al. (2010) Lithium plus valproate combination therapy versus monotherapy (BALANCE). *The Lancet*, 375(9712), 385–395. doi:10.1016/S0140-6736(09)61828-6.

Miklowitz, D.J. et al. (2007) Psychosocial treatments for bipolar depression. *Archives of General Psychiatry*, 64(4), 419–426. doi:10.1001/archpsyc.64.4.419.

Miklowitz, D.J. et al. (2021) Adjunctive psychotherapy for bipolar disorder. *JAMA Psychiatry*, 78(2), 141–150. doi:10.1001/jamapsychiatry.2020.2993.

National Institute for Health and Care Excellence (2014, updated) *Bipolar disorder: assessment and management* (CG185).

Sachs, G.S. et al. (2007) Effectiveness of adjunctive antidepressant treatment for bipolar depression. *New England Journal of Medicine*, 356(17), 1711–1722. doi:10.1056/NEJMoa064135.`,
mem:{keys:[["Foundation","Medication, with therapy added; lithium also lowers suicide"],["Rhythm","Steady waking, meals and sleep protect mood"],["Responsibility","Acts done without use of reason through illness are excused (I-II q.77 a.7)"]],
 cards:[["What did the BALANCE trial show?","Lithium, alone or with valproate, prevented relapse better than valproate alone in bipolar I disorder."],["Why avoid an antidepressant alone in bipolar disorder?","It may trigger mania, and even when added to a mood stabiliser it didn't improve recovery (Sachs et al., 2007)."],["What is the idea behind social rhythm therapy?","Disrupted routines disturb body clocks and can set off episodes, so steadying daily times protects mood."],["What does Aquinas say about acts done when illness removes the use of reason?","They are wholly involuntary, and the person is entirely excused from sin (ST I-II q.77 a.7)."]]}});

L({id:"adhd-treat", title:"Treating ADHD", refs:"MTA (1999, 2009) · Cortese et al. (2018) · Daley et al. (2014) · NICE NG87 · ST I-II q.17 a.7; q.63 a.1", mins:22,
outcomes:["Compare medication, behavioural treatment and their combination using the MTA study and its follow-ups","Summarise the benefits, harms and limits of ADHD medication","Describe parent training, classroom strategies and CBT for adults","Plan support for a student with ADHD in South Africa","Explain how Aquinas relates bodily disposition, habit and responsibility"],
sections:[
 {h:"The MTA study: a lesson in reading evidence", kind:"ev", body:`The **Multimodal Treatment Study of Children with ADHD** (MTA) is the most important trial in the field. In the 1990s, 579 children aged 7 to 9 were randomised for 14 months to carefully managed **medication**, intensive **behavioural treatment**, the **combination**, or ordinary **community care**.

**At 14 months** (MTA Cooperative Group, 1999): for core ADHD symptoms, managed medication and the combination were better than behavioural treatment or community care. The combination didn't beat medication for core symptoms, but it had modest advantages for other things: aggression, anxiety, social skills, reading and relations with parents.

**At 6 to 8 years** (Molina et al., 2009): the original groups no longer differed in nearly every analysis. Medication use had fallen by 62%. What predicted later functioning was the child's *early course*, whichever treatment they'd had. As a group they still did worse than classmates on 91% of measures.

**Into adulthood** (Sibley et al., 2022): only 9.1% had *recovered* for good, and just 10.8% had stable, unchanging ADHD. Most (63.8%) moved in and out of remission.

**What to conclude?** Not 'medication doesn't work'. It works *while it is taken*, like spectacles. And ADHD is a long-term condition that fluctuates, so care should be long-term and flexible too.`},
 {h:"Medication", kind:"ev", body:`**Stimulants** (methylphenidate; amphetamines such as lisdexamfetamine) raise dopamine and noradrenaline activity in networks for attention and control. **Non-stimulants** (atomoxetine, guanfacine) are alternatives.

- In 133 trials, at about 12 weeks, all the medicines studied beat placebo in children: amphetamines (SMD −1.02), methylphenidate (−0.78), atomoxetine (−0.56). Weighing benefit against tolerability, the authors preferred methylphenidate for children and amphetamines for adults (Cortese et al., 2018). These are among the largest drug effects in psychiatry.
- **Common harms**: loss of appetite, trouble sleeping, raised pulse and blood pressure, irritability, slightly slower growth. Height, weight, pulse and blood pressure are monitored.
- **Longer-term safety.** Among 148,578 people with ADHD in Sweden, starting medication was linked with lower mortality over two years (39 v. 48 per 10,000), mainly from *unnatural* causes such as accidents (Li et al., 2024). It is an observational study: it can't fully rule out that people who start treatment differ in other ways.
- **Limits.** Most trials last about three months. Medication improves focus. It doesn't teach organisation, repair a friendship or fill three years of missed mathematics.

**Misuse.** Stimulants are scheduled medicines. Giving them to a friend before exams is illegal and can be dangerous for someone with a heart condition or bipolar disorder.`},
 {h:"Behavioural and psychological help", body:`**Parent training** teaches parents of young children to notice and reward what goes well, give short clear instructions, use consistent consequences and keep routines. For children under five it comes *before* medication (NICE NG87).

**Does it reduce ADHD?** Here is a subtle finding. When ratings came from people who *knew* the child was being treated, ADHD symptoms improved (SMD 0.35). When raters were probably **blind**, that effect vanished. But better parenting (0.63) and fewer conduct problems (0.31) held up even under blinded rating (Daley et al., 2014). So behavioural help is worth having, for the right reasons.

**In the classroom**: a seat near the teacher, one instruction at a time, tasks in short pieces with movement between, immediate feedback, a visible timetable, a daily report card home.

**CBT for adults** teaches external systems: one calendar, one task list, breaking work down, managing distractions, and changing 'I'm lazy' into 'I need a system'. In 86 medicated adults with remaining symptoms, 67% responded to CBT against 33% to relaxation with support (Safren et al., 2010).`},
 {h:"Strategies that work with the brain you have", kind:"pr", body:`- **Make time visible**: a clock you can see running down, and alarms named after the *action* ('stand up, shoes on').
- **Shrink the start.** The hard part is beginning. Work for five minutes with permission to stop.
- **If–then plans**: 'If I sit down at my desk, then I open the textbook before my laptop.'
- **Body doubling**: work in the same room as someone else who is working.
- **Externalise everything.** Working memory is the weak link, so use paper, whiteboards and reminders. Don't 'try to remember'.
- **Protect sleep and exercise.** Both affect attention directly.
- **Bring rewards close.** A distant deadline has no pull; a coffee after this paragraph does.`},
 {h:"South African practice", kind:"cl", body:`- Medication is prescribed by doctors. Psychologists assess, teach skills, support families and link with schools. The South African Society of Psychiatrists has guidelines for adults, and they say frankly that many people in the public sector can't get the recommended medicines (Schoeman & Liebenberg, 2017).
- **School support** runs through the policy on Screening, Identification, Assessment and Support (**SIAS**) and the School-Based Support Team. Concessions such as extra time, a separate venue or a prompter are applied for *early*, with supporting reports.
- **At university**: register with the disability unit in first semester, not the week before exams.
- **Beware both errors**: medicating a child whose real trouble is hunger, trauma or a class of sixty; and refusing help to a bright girl who is quietly failing because she isn't disruptive.`},
 {h:"The Thomistic lens", kind:"th", body:`Is medication a crutch that weakens character? Aquinas helps. Every power that works through a bodily organ depends 'not only on a power of the soul, but also on the disposition of that corporeal organ'. Just as sight depends on the condition of the eye, so sense appetite and inner attention depend on the body, and that condition 'is not subject to the command of reason' (ST I-II q.17 a.7). One can't *decide* to have a different brain, any more than different eyes. Treating the organ gives freedom something to work with.`}
],
theo:{h:"Temperament, virtue and patience with oneself", body:`**We don't start level.** Aquinas asks whether virtue is in us by nature. All of us have its seeds. But as individuals 'some are disposed either well or ill to certain virtues' by the condition of the body (ST I-II q.63 a.1): one is naturally gentle, another naturally temperate. By the same rule some people start further back with order, punctuality and self-control.

**Two consequences**

- **Don't judge.** The orderly person may have climbed no hill at all. The disorganised one may have fought harder this morning, to arrive ten minutes late, than you have all week. God sees the climb.
- **Don't despair.** A disposition isn't a destiny. Virtue is a **habit**, built by repeated acts (ST I-II q.51 a.2–3), and acts can be made possible by means: a timetable, a pill, a friend, a rule of life. To choose fitting means *is* prudence (ST II-II q.47).

**Is inattention at prayer a sin?** Aquinas asks whether attention is necessary for prayer. He answers that the mind can't stay long on high things because of our weakness, that wandering *against one's will* isn't a sin and doesn't take away the fruit of prayer, and that the first intention carries the prayer forward (ST II-II q.83 a.13). St Francis de Sales gave the same counsel: bring the heart back gently, and if you did nothing the whole hour but bring it back, the hour was well spent. For someone with ADHD this isn't second-class prayer. It may be a hundred acts of love.

**Ways to pray that suit a restless body**: walking the rosary, praying aloud, short prayers often, the Hours in small pieces, writing to God, serving at the altar. The Church has always prayed with the body.

**Responsibility remains, scaled to reality.** ADHD explains lateness. It doesn't remove the duty to apologise and to build a better system. Self-mastery is 'a long and exacting work' for everyone (CCC 2342). Be as patient with yourself as God is.`,
 terms:[["Natural disposition","A bodily leaning, from birth, toward or away from certain virtues."],["Seeds of virtue","The natural beginnings of virtue present in every rational nature."],["Virtual intention","An intention made at the start that carries an act on even when attention lapses."],["Habit","A stable disposition, built by acts, that makes acting well easier."]],
 read:"ST I-II q.63 a.1; ST I-II q.17 a.7; ST I-II q.51 a.2–3; ST II-II q.83 a.13; CCC 2342, 2729"},
terms:[["Stimulant","A medicine that raises dopamine and noradrenaline activity and improves attention in ADHD."],["Multimodal treatment","Combining medication, behavioural and educational help."],["Blinded rating","Outcome judged by someone who doesn't know who was treated."],["Parent training","Teaching parents behavioural skills for managing a child's behaviour."],["Remission and recovery","Symptoms below threshold now; or lastingly so."],["Executive function","Planning, inhibition, working memory and flexible control."],["If–then plan","A link between a cue and an action (implementation intention)."],["Concession / accommodation","An adjustment that gives fair access without lowering the standard."],["SIAS","South Africa's policy for identifying and supporting learners who need help."]],
sources:`Cortese, S. et al. (2018) Comparative efficacy and tolerability of medications for ADHD. *The Lancet Psychiatry*, 5(9), 727–738. doi:10.1016/S2215-0366(18)30269-4.

Daley, D. et al. (2014) Behavioral interventions in ADHD: a meta-analysis. *Journal of the American Academy of Child & Adolescent Psychiatry*, 53(8), 835–847. doi:10.1016/j.jaac.2014.05.013.

Li, L. et al. (2024) ADHD pharmacotherapy and mortality. *JAMA*, 331(10), 850–860. doi:10.1001/jama.2024.0851.

Molina, B.S.G. et al. (2009) The MTA at 8 years. *Journal of the American Academy of Child & Adolescent Psychiatry*, 48(5), 484–500. doi:10.1097/CHI.0b013e31819c23d0.

MTA Cooperative Group (1999) A 14-month randomized clinical trial of treatment strategies for ADHD. *Archives of General Psychiatry*, 56(12), 1073–1086. doi:10.1001/archpsyc.56.12.1073.

National Institute for Health and Care Excellence (2018) *Attention deficit hyperactivity disorder* (NG87).

Safren, S.A. et al. (2010) Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD. *JAMA*, 304(8), 875–880. doi:10.1001/jama.2010.1192.

Schoeman, R. & Liebenberg, R. (2017) SASOP/PsychMg management guidelines for adult ADHD. *South African Journal of Psychiatry*, 23, 1060. doi:10.4102/sajpsychiatry.v23i0.1060.

Sibley, M.H. et al. (2022) Variable patterns of remission from ADHD in the MTA. *American Journal of Psychiatry*, 179(2), 142–151. doi:10.1176/appi.ajp.2021.21010032.`,
mem:{keys:[["MTA","Medication best for core symptoms at 14 months; group differences gone by 6–8 years"],["Blinded finding","Behavioural help improves parenting and conduct more than core ADHD"],["Prayer","Unwilled wandering isn't sin; the first intention carries it (II-II q.83 a.13)"]],
 cards:[["What did the MTA find at 14 months and at 6–8 years?","At 14 months managed medication was better for core symptoms; by 6–8 years the original groups no longer differed."],["What happens to behavioural treatment's effect on ADHD symptoms when raters are blind?","It disappears, but gains in parenting and conduct problems remain (Daley et al., 2014)."],["How does Aquinas justify treating the body to help attention?","Acts of powers with bodily organs depend on the organ's condition, which reason can't command directly (ST I-II q.17 a.7)."],["Is a wandering mind in prayer a sin?","Not when it is against one's will; the first intention still gives the prayer its fruit (ST II-II q.83 a.13)."]]}});
});
