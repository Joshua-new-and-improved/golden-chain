A.pack("academy", A => {
/* PSY 301 at degree depth, part 2: bipolar, psychosis, personality, eating, somatic, and three new lessons. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "clinical", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"bp-what", title:"Bipolar disorders: nature and causes", refs:"Merikangas et al. (2011) · McGuffin et al. (2003) · Mullins et al. (2021) · Johnson et al. (2008) · ST I-II q.40 a.5–6", mins:22,
outcomes:["Describe mania, hypomania and mixed states","Distinguish bipolar I, bipolar II and cyclothymic disorder","Explain why the diagnosis is often missed","Summarise prevalence, genetics and triggers","Explain the circadian and reward theories","Relate hope and daring in Aquinas to elevated mood, and responsibility to episodes"],
sections:[
 S("bp-what", "More than mood swings"),
 {h:"What mania is like", body:`At first it can be wonderful. Colours are brighter, ideas arrive faster than you can write them, you need three hours' sleep and wake up ready. Everyone is fascinating. You're fascinating. Then it tips. Friends can't keep up and look worried, which is irritating. You spend, sign, resign, propose, preach. You're chosen, or watched. By the time someone takes you to hospital you may believe that *they* are ill.

Afterwards come the bills, the messages you sent, and often depression.

- **Mania**: at least a week of elevated or irritable mood *and* increased energy, with other changes (less need for sleep, pressure of speech, racing thoughts, distractibility, grand plans, reckless acts), severe enough to break up life or need hospital. Psychosis may occur.
- **Hypomania**: the same picture, milder, for at least four days: noticeable to others, without marked impairment or psychosis.
- **Mixed features**: depression and agitation together: miserable *and* driven. This is a time of high suicide risk.

*Needing* less sleep is the tell-tale. The anxious person lies awake and is exhausted. The manic one sleeps three hours and isn't tired.`},
 S("bp-what", "Types"),
 S("bp-what", "Why it is often missed"),
 {h:"How common, and why?", kind:"ev", body:`In surveys of 61,392 adults in 11 countries, lifetime prevalence was **0.6%** for bipolar I, **0.4%** for bipolar II, and 2.4% for the whole spectrum. Three-quarters had another disorder too, most often anxiety. In low-income countries only a quarter had been in contact with mental health services (Merikangas et al., 2011). Men and women are affected about equally. It usually starts between the mid-teens and mid-twenties, which means at school or university.

**Genes** matter more here than in almost any other mental disorder: heritability about **85%** in a British twin study (McGuffin et al., 2003). Most of the genetic liability to mania isn't shared with depression. A study of 41,917 people with bipolar disorder found 64 places in the genome, each of small effect, and rich in genes for signalling between nerve cells (Mullins et al., 2021). A close relative's risk is raised, but *most children of a bipolar parent don't develop it*.

**What sets off an episode?** 125 people with bipolar I were interviewed every month for over two years. **Reaching a goal** (a new job, a romance, a success) predicted rising *manic* symptoms (Johnson et al., 2008).`},
 {h:"Two theories that help in practice", body:`**The body clock.** Jet lag, night shifts, a new baby, an all-night essay: lost sleep can set off mania in a vulnerable person. The **social rhythm** theory says that life events work partly by breaking daily routines, which unsettle the clock, which unsettles mood. Regular waking, meals, light and company are protective.

**The reward system.** Some people's 'go' system (the **behavioural activation system**) is highly sensitive. Success makes them reach for more; failure makes them crash. This is why a graduation can be as risky as a bereavement.

**Kindling**: later episodes may need less provocation than the first. The evidence is mixed, but it is one more reason to treat early and keep it up.

**Creativity?** Bipolar disorder is somewhat commoner among artists and writers. But most people who have it aren't artists, and most artists don't have it. The romance has cost lives.

**Try it.** For seven days, write down when you woke, first saw another person, ate and slept. How regular is your rhythm? It matters for anyone's mood.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas asks what causes hope, and gives two answers. One is real power and *experience* (ST I-II q.40 a.5). The other is youth and drink, which make people hopeful because they know neither the obstacles nor their own shortcomings. They 'think that they will steadily obtain' what they hope for (q.40 a.6). It is a good description of mania: hope and daring without experience to anchor them. And because 'any disturbance in the body hinders even the judgment of reason' (q.48 a.3), the person isn't simply being foolish.`}
],
theo:{h:"What I did when I was ill", body:`After an episode people often face a question that no clinic asks: *Was that me? Am I guilty?* Someone was unfaithful, spent her mother's savings, shouted blasphemies in the street. Two answers are cruel: 'Of course, you did it' and 'Forget it, that was only the illness.'

**Aquinas's distinctions help.** He separates cases where passion or bodily disorder *wholly binds* reason, so that there is neither movement of reason nor, consequently, of will, from cases in which reason 'retains, to a certain extent, its freedom' (ST I-II q.10 a.3). In the first there is no sin. In the second there is less.

**So a person can ask, with help:**

1. **In the full episode**, could I judge at all? If not, I didn't *sin*, though harm was done.
2. **On the way up**, was there a point at which I knew, and chose to stop my tablets because I liked the feeling? Then there may be some real fault, *there*. Name that, and only that.
3. **Now**, what can I repair? One may owe an apology for harm that wasn't a sin. 'I was ill, and I'm sorry for what it did to you' is true, and heals.

**The Church says the same.** Ignorance, fear, habit and 'other psychological or social factors' can diminish, or even remove, responsibility for an act (CCC 1735). In confession, say what you can: 'I was ill at the time and I'm not sure how responsible I was.' You don't need to work it out. God knows it exactly.

**What about religious experiences during mania?** Some feel that God spoke to them. Not everything felt in an episode is worthless, and not everything is true. St Ignatius's rule is good: judge by the *fruits* and by whether it stands in calm weather. Nothing from God requires you to stop sleeping, stop your medicine or act tonight.

**Taking the tablets.** For someone with this illness, a dull pill every evening may be the most concrete act of **prudence** and of charity to his family that he does all day.`,
 terms:[["Imputability","How far an act can be charged to a person's free responsibility."],["Discernment of spirits","Judging where inner movements come from by their fruits and direction."],["Reparation","Making good, as far as one can, a harm done."],["Prudence","Right reason about what to do."]],
 read:"ST I-II q.10 a.3; ST I-II q.40 a.5–6; ST I-II q.77 a.7; CCC 1734–1735, 1459"},
terms:[["Mania","A week or more of elevated or irritable mood and energy with marked impairment."],["Hypomania","A milder form of at least four days without marked impairment."],["Mixed features","Symptoms of both poles at once."],["Cyclothymic disorder","Two years or more of fluctuating mild symptoms."],["Rapid cycling","Four or more episodes in a year."],["Social rhythm theory","Broken routines upset the body clock and mood."],["Behavioural activation system","The brain system that drives pursuit of reward."],["Prodrome","Early signs that an episode is coming."]],
sources:`Johnson, S.L. et al. (2008) Life events as predictors of mania and depression in bipolar I disorder. *Journal of Abnormal Psychology*, 117(2), 268–277. doi:10.1037/0021-843X.117.2.268.

McGuffin, P. et al. (2003) The heritability of bipolar affective disorder and the genetic relationship to unipolar depression. *Archives of General Psychiatry*, 60(5), 497–502. doi:10.1001/archpsyc.60.5.497.

Merikangas, K.R. et al. (2011) Prevalence and correlates of bipolar spectrum disorder in the World Mental Health Survey Initiative. *Archives of General Psychiatry*, 68(3), 241–251. doi:10.1001/archgenpsychiatry.2011.12.

Mullins, N. et al. (2021) Genome-wide association study of more than 40,000 bipolar disorder cases. *Nature Genetics*, 53(6), 817–829. doi:10.1038/s41588-021-00857-4.

American Psychiatric Association (2022) *DSM-5-TR*. World Health Organization (2022) *ICD-11*.`,
mem:{keys:[["The tell-tale","Needing little sleep and not being tired"],["Genes","Heritability about 85%, among the highest"],["Triggers","Lost sleep, broken routine, and success as well as failure"]],
 cards:[["How do mania and hypomania differ?","Mania lasts a week or more with marked impairment, hospital or psychosis; hypomania lasts at least four days without these."],["Why is bipolar disorder often missed?","People seek help when depressed, and don't mention, or don't recognise, past highs."],["What did Johnson et al. (2008) find to predict rising manic symptoms?","Reaching a goal, that is, successes rather than losses."],["How does Aquinas divide acts done under a disordered mind?","If reason is wholly bound there's no voluntary act; if partly free, responsibility is lessened (I-II q.10 a.3)."]]}});

L({id:"path-schizophrenia", title:"Schizophrenia and other psychotic disorders", refs:"Trubetskoy et al. (2022) · Howes & Kapur (2009) · Leucht et al. (2012) · Correll et al. (2018) · ST I q.84 a.7; III q.80 a.9", mins:26,
outcomes:["Describe positive, negative, disorganised and cognitive symptoms","Distinguish the disorders of the schizophrenia spectrum","Explain genetic, developmental, social and dopamine accounts","Evaluate medical and psychological treatment and early intervention","Distinguish psychosis from culturally sanctioned experience","Explain the dignity and sacramental life of a person with psychosis"],
sections:[
 S("path-schizophrenia", "The symptoms"),
 {h:"From the inside", body:`Imagine that a door bangs and you *know* it was meant for you. A newsreader touches his tie: a signal. The world becomes thick with meanings, all of them about you. It's exhausting and frightening. Then an explanation comes, that it is the neighbours, or the police, or God, and with it, relief. *Now it makes sense.* The relief is one reason why a delusion is so hard to argue away. It is an answer to something.

**Voices** are usually heard as real, often as more than one, commonly critical. Brain imaging suggests that inner speech is being produced without the usual tag that says 'mine'.

**Negative symptoms** look like laziness and aren't. They are often harder on families, and on work and friendship, than the voices.

**Three myths**

- It isn't a *split personality*. The 'schism' in the name is between thought, feeling and reality.
- It isn't *untreatable*. Many people recover well; many more live good lives with some symptoms.
- Most people with schizophrenia are *not violent*. They're far more likely to be victims. The risk that does exist is concentrated in untreated illness combined with drugs or alcohol.`},
 S("path-schizophrenia", "Diagnosis and the spectrum"),
 S("path-schizophrenia", "Causes: from genes", {h:"Causes: from genes to dopamine", kind:"ev", body:`**Genes.** Heritability is 60–80%. A study of up to 76,755 people with schizophrenia found common variants at **287** places in the genome, concentrated in genes used by nerve cells at their synapses (Trubetskoy et al., 2022). There's no 'gene for schizophrenia'. An identical twin of someone affected is *unaffected* more often than not.

**Early development.** Complications in pregnancy and birth, and subtle delays in childhood long before the illness, suggest that the brain's wiring differs early and shows itself after adolescence, as connections are pruned.

**Adversity.** Childhood trauma raised the odds nearly three times (OR **2.78**) across 36 studies (Varese et al., 2012). Migration, city life and being visibly in the minority also raise risk: *exclusion* seems to matter.

**Cannabis.** In eleven European sites daily users had about **3 times** the odds of a psychotic disorder, and daily users of high-potency types nearly **5 times** (Di Forti et al., 2019). Most users never become psychotic, and shared causes may explain part of the link. For someone with a family history, the advice is simple: don't.

**Dopamine.** These paths meet. Too much dopamine is made and released in the striatum, and dopamine marks things as *important*. So trivial things feel momentous (**aberrant salience**), and the mind explains them (Howes & Kapur, 2009). Medicines turn down the salience. They don't remove the explanation, and that is where psychology comes in. **Glutamate** is probably involved in the negative and cognitive symptoms.`}),
 {h:"Treatment", kind:"cl", body:`**Medication prevents relapse.** In 65 trials with 6,493 patients, 27% relapsed within a year on antipsychotics, and **64%** on placebo: one relapse prevented for every three people treated. More of those treated gained weight or had movement problems (Leucht et al., 2012). **Clozapine** helps when others have failed, and needs blood tests.

**Come early.** Teams that offer medication, family work, therapy, and help with study and jobs in the first years did better than usual care on all 13 outcomes measured in ten trials, including symptoms, hospital admissions, and work or study (Correll et al., 2018).

**Talk and family.** Family programmes that teach about the illness and lower criticism reduce relapse. **CBT for psychosis** has small effects, smaller still in blinded trials (Jauhar et al., 2014).

**The body.** People with schizophrenia die many years early, mostly of ordinary physical illness. A blood pressure cuff is mental health care.

**How to talk with someone in psychosis.** Don't argue and don't agree. Speak to the *feeling*: 'That sounds terrifying. I don't see it myself, but I can see how frightened you are. What would help you to feel safer?'`},
 {h:"Ukuthwasa, prophecy and psychosis", kind:"pr", body:`In South Africa a person may dream of ancestors, hear them and fall ill, and be recognised by a traditional healer as *called* (**ukuthwasa**). A Pentecostal may hear God's voice. Are these psychosis? *Not as such.* Ask:

- **Do people of the same community recognise it**, or are they worried too?
- **Can the person do ordinary things**, and does it have a beginning and an end?
- **Are there other signs**: muddled speech, withdrawal, neglect, fear?
- **What are its fruits** over time?

Both errors harm. One calls a culture an illness; the other calls an illness a calling, while the person goes untreated. The two can also occur together. Work *with* the family and, where they wish it, the healer or pastor.

**If you're worried about a friend** who has become suspicious, withdrawn, odd or sleepless over weeks: go *with* them to Student Counselling or a clinic. Early help changes the whole course.`}
],
theo:{h:"Is he still himself? The soul in psychosis", body:`A mother says: *'My son has gone. I don't know who this is.'* What can a Thomist tell her?

**He hasn't gone.** The rational soul is the form of the body, and it can't be ill in itself, since understanding is not the act of a bodily organ. But in this life, to think *anything*, we need images supplied by the brain. So when the act of the imagination is hindered 'by a lesion of the corporeal organ, for instance in a case of frenzy', a person is 'hindered from actually understanding things of which he had a previous knowledge' (ST I q.84 a.7). A great musician at a broken piano is still a musician. The music isn't lost. It can't get out.

That is no mere comfort. It means that he's a person, an image of God, wholly and *now*, not when he recovers. The image rests first in the very nature of the mind, 'which is common to all men' (I q.93 a.4).

**The sacraments.** Aquinas asks whether those who lack the use of reason should receive Communion. His answer is careful. Those with *weak* use of reason, who can have some devotion, aren't to be refused. To those who once had devotion and have lost the use of reason, it is to be given at the hour of death (III q.80 a.9). Today the Church gives it more freely still to the sick. It's worth knowing that in the 13th century the question was asked with such tenderness.

**Saints.** The town of **Geel** in Belgium has taken mentally ill pilgrims to St Dymphna *into family homes* since the Middle Ages, and still does. They're called boarders, not patients. It began as an overflow from a shrine, and psychiatry has been studying it for two centuries.

**A word against a cruelty.** People with voices are sometimes told that they lack faith or have a demon. Remember the rule: rule out illness first (CCC 1673). And remember Mark 5: when Jesus had healed the man who lived among the tombs, crying out and hurting himself, the townsfolk found him 'sitting, clothed, and well in his wits', and *they* were afraid. The one whom everyone had chained, Jesus sent home to his friends.

**Life Esidimeni.** 'As long as you did it to one of these my least brethren, you did it to me' (Matthew 25:40). It's also a verdict.`,
 terms:[["Phantasm","An image in the imagination, needed for all human thinking in this life."],["Image of God","The soul's natural capacity to know and love God, never lost."],["St Dymphna","Patron saint of people with mental illness; her shrine is at Geel."],["Stigma","A mark of shame placed on a person because of a condition."]],
 read:"ST I q.84 a.7; ST I q.93 a.4; ST III q.80 a.9; CCC 1673, 1700, 2276; Mark 5:1–20"},
terms:[["Delusion","A fixed belief, not shared by one's culture, held despite clear evidence."],["Hallucination","A perception without an outside stimulus."],["Negative symptoms","Losses: flat expression, little speech, lack of drive, pleasure or sociability."],["Aberrant salience","Ordinary things feeling loaded with meaning."],["Prodrome","The period of subtle change before psychosis."],["Duration of untreated psychosis","Time from first symptoms to treatment; shorter is better."],["Schizoaffective disorder","Psychosis together with, and also apart from, major mood episodes."],["Expressed emotion","Criticism, hostility or over-involvement in the family; predicts relapse."],["Clozapine","The most effective antipsychotic when others fail."],["Ukuthwasa","The calling and training of a traditional healer."]],
sources:A.lessons["path-schizophrenia"].sources + `

Correll, C.U. et al. (2018) Comparison of early intervention services vs treatment as usual for early-phase psychosis. *JAMA Psychiatry*, 75(6), 555–565. doi:10.1001/jamapsychiatry.2018.0623.

Di Forti, M. et al. (2019) The contribution of cannabis use to variation in the incidence of psychotic disorder across Europe. *Lancet Psychiatry*, 6(5), 427–436. doi:10.1016/S2215-0366(19)30048-3.

Leucht, S. et al. (2012) Antipsychotic drugs versus placebo for relapse prevention in schizophrenia. *Lancet*, 379(9831), 2063–2071. doi:10.1016/S0140-6736(12)60239-6.

Trubetskoy, V. et al. (2022) Mapping genomic loci implicates genes and synaptic biology in schizophrenia. *Nature*, 604, 502–508. doi:10.1038/s41586-022-04434-5.

Varese, F. et al. (2012) Childhood adversities increase the risk of psychosis. *Schizophrenia Bulletin*, 38(4), 661–671. doi:10.1093/schbul/sbs050.`,
mem:{keys:[["Four groups","Positive, negative, disorganised, cognitive"],["Relapse in a year","27% on medication, 64% on placebo; treat one relapse for every three"],["Still himself","A great musician at a broken piano (I q.84 a.7)"]],
 cards:[["What is aberrant salience?","Ordinary things feel charged with meaning because dopamine marks them as important; delusions explain it."],["How should one answer a delusion?","Neither argue nor agree; speak to the feeling and to safety."],["How can ukuthwasa be told apart from psychosis?","By whether the community recognises it, whether life goes on, whether other signs of illness are present, and its fruits."],["Why, for Aquinas, is thinking disturbed in 'frenzy' though the intellect has no organ?","The intellect needs images from the bodily imagination, and that organ is injured (I q.84 a.7)."]]}});

L({id:"path-personality", title:"Personality disorders and psychopathy", refs:"Winsper et al. (2020) · Zanarini et al. (2012) · Leichsenring et al. (2023) · Blair (2013) · ST I-II q.94 a.6; II-II q.156", mins:25,
outcomes:["Define personality disorder and describe the clusters","Compare categorical and dimensional systems","Explain the causes, treatment and hopeful course of borderline personality disorder","Distinguish antisocial personality disorder from psychopathy","Discuss the neurobiology and legal responsibility of psychopathy","Explain habit, second nature and the natural law, and apply them"],
sections:[
 S("path-personality", "What a personality disorder is"),
 S("path-personality", "From categories to dimensions"),
 {h:"Borderline personality disorder", kind:"cl", body:`Think of a person born without emotional skin. A late reply feels like abandonment. Someone is an angel on Monday and a traitor on Thursday. Who *I* am seems to change with whom I'm with. Emptiness is so unbearable that hurting oneself can seem preferable to it.

It affects roughly **0.7 to 2.7%** of adults (Leichsenring et al., 2023). Both genes and early adversity contribute. **Linehan's biosocial theory**: an emotionally sensitive child grows up in an **invalidating environment**, where feelings are ignored, mocked or punished, and so never learns to name or steer them. **Fonagy** puts weight on **mentalising**: under stress, the ability to imagine what is in one's own or another's mind collapses.

**The good news**, long unknown even to clinicians: it gets better. In a 16-year follow-up, **78 to 99%** had a lasting remission of symptoms, depending on how long a remission was required. Full recovery, *including* steady work and relationships, was rarer: 40 to 60% (Zanarini et al., 2012). So treatment must aim at a life, not only at fewer crises.

**Treatment** is psychotherapy: DBT, mentalisation-based, transference-focused. No medicine consistently helps the core problem.

**Beware the label.** 'Borderline' has been used for *patients we find difficult*. Self-harm isn't 'attention-seeking'. It's a sign of pain that hasn't found words. If you struggle with it, SADAG (0800 567 567) and Student Counselling will take it seriously.`},
 S("path-personality", "Antisocial personality versus psychopathy"),
 {h:"The psychopathic brain", kind:"ev", body:`Two impairments stand out in young people with psychopathic traits (Blair, 2013).

- **Reduced response to others' distress**, linked to a less responsive **amygdala**. For most of us a frightened face is a brake. Here it isn't.
- **Poor learning from punishment and reward**, linked to the striatum and the ventromedial prefrontal cortex.

Genes contribute to these. Whether they turn into *crime* depends a good deal on upbringing, poverty and opportunity.

**A caution about brains.** A difference in a scan shows that something is *different*, not that a person *couldn't help it*. Every act has a brain state behind it, including the generous ones. And group averages say little about the man in the dock.

**The rules-and-reasons debate.** Psychopathic people can usually say what is wrong. Do they grasp *why*? Some philosophers hold that without empathy moral words are like colours to the colour-blind: used correctly, not seen. Others reply that one can respect others from reason alone. The Honours project on psychopathy and moral responsibility stands exactly here.`},
 S("path-personality", "In criminology and court"),
 S("path-personality", "Can the natural law be erased")
],
theo:{h:"Second nature, and whether a hardened heart can change", body:`**How character sets.** Aquinas likes Cicero's phrase: virtue is 'a habit like a second nature in accord with reason' (ST I-II q.56 a.5). A habit inclines us as nature does, easily and with pleasure. Vice does so as well. Habits come from *many* acts, not one (q.51 a.3). They also come from what we're *trained into* before we can choose. Aquinas would find nothing strange in the finding that a child who was never comforted struggles to comfort.

**Two kinds of wrongdoer.** He distinguishes them sharply (II-II q.156 a.3).

- The **incontinent** person (*incontinens*, weak-willed) knows what is right, is swept away by passion, and 'repents at once, as soon as the passion has passed'.
- The **intemperate** one has the vice as a *habit*. His very judgement of what is good has been bent. He 'rejoices in having sinned', since the act has become 'connatural' to him.

The first is easier to heal. The second is harder, because the *starting point* of his reasoning is corrupt. Most violent offenders belong to the first group. The psychopathic one resembles the second.

**What if he never had a chance?** Here one must go beyond the text with care. A vice in the strict sense is *acquired by one's own acts*. If the affective capacity was missing from childhood, through genes or neglect, that part isn't a vice but a **privation he suffered**. Responsibility is measured by what was in his power. He can still know the general principles of the natural law, which 'can nowise be blotted out from men's hearts' (I-II q.94 a.6). He can still choose. But we don't know how heavy his burden was. 'Judge not' (Matthew 7:1) forbids just this: claiming to know a soul's guilt. It doesn't forbid a court to judge *acts* and to protect people.

**Can he change?** No one in this life is beyond grace. Aquinas insists that even the intemperate man can be cured, by the same means as the other, grace within and correction without; it is simply harder (II-II q.156 a.3 ad 2). Protect others, be hard to fool, and *don't give up on him before God*. Those aren't opposites. St John Paul II went into a prison cell to speak with the man who had shot him.

**For all of us.** You're becoming someone today. Every small act of truthfulness, patience or cruelty lays down a thread. This is a warning, and also the best news in ethics.`,
 terms:[["Second nature","A habit so settled that acting from it feels natural."],["Incontinence","Weakness of will: knowing the good, overcome by passion."],["Intemperance","Settled vice in which judgement itself is bent."],["Connatural","Fitting one's nature, so that it is done with ease and pleasure."],["Hardness of heart","Resistance to truth and to grace."]],
 read:"ST I-II q.51 a.3; ST I-II q.94 a.6; ST II-II q.156 a.3; CCC 1735, 1865, 1954–1960"},
terms:[["Personality disorder","An enduring, inflexible pattern that harms self or relationships."],["Clusters A, B, C","Odd; dramatic; anxious."],["Trait domains (ICD-11)","Negative affectivity, detachment, dissociality, disinhibition, anankastia."],["Invalidating environment","One that ignores, mocks or punishes feelings."],["Mentalising","Understanding behaviour in terms of inner states."],["Splitting","Seeing people as all good or all bad."],["Psychopathy","Callous, manipulative traits with an impulsive, antisocial life."],["PCL-R","Hare's 20-item checklist, scored by trained raters."],["Criminal capacity","The ability to know wrongfulness and act on that knowledge."]],
sources:A.lessons["path-personality"].sources + `

Blair, R.J.R. (2013) The neurobiology of psychopathic traits in youths. *Nature Reviews Neuroscience*, 14(11), 786–799. doi:10.1038/nrn3577.

Leichsenring, F. et al. (2023) Borderline personality disorder: a review. *JAMA*, 329(8), 670–679. doi:10.1001/jama.2023.0589.

Zanarini, M.C. et al. (2012) Attainment and stability of sustained symptomatic remission and recovery among patients with borderline personality disorder. *American Journal of Psychiatry*, 169(5), 476–483. doi:10.1176/appi.ajp.2011.11101550.`,
mem:{keys:[["Borderline","78–99% remit over 16 years; full recovery 40–60%"],["ASPD and psychopathy","Behaviour; behaviour plus callous, manipulative traits"],["Weak or bent","The incontinent repents at once; the intemperate rejoices (II-II q.156)"]],
 cards:[["What is Linehan's biosocial theory?","An emotionally sensitive child meets an invalidating environment and never learns to regulate feelings."],["What two impairments does Blair describe in psychopathic traits?","Reduced response to others' distress (amygdala) and poor reward and punishment learning (striatum, vmPFC)."],["Do most people with ASPD have psychopathy?","No; most psychopathic offenders meet ASPD criteria, but most people with ASPD aren't psychopathic."],["How do incontinent and intemperate persons differ, for Aquinas?","The first knows the good and is overcome by passion, then repents; in the second a habit has bent judgement itself."]]}});

L({id:"path-eating", title:"Feeding and eating disorders", refs:"Arcelus et al. (2011) · Fairburn et al. (2003) · Lock et al. (2010) · le Grange et al. (1998) · ST II-II q.141 a.6; q.142 a.1; q.147", mins:22,
outcomes:["Describe the main feeding and eating disorders","Explain why they are dangerous and who is affected in South Africa","Explain the transdiagnostic model and other causes","Outline effective treatment","Respond helpfully to someone who is struggling","Distinguish Christian fasting from an eating disorder"],
sections:[
 S("path-eating", "A note on this lesson"),
 S("path-eating", "The main disorders"),
 S("path-eating", "Why they are serious", {body:`Eating disorders are among the most dangerous mental disorders. A meta-analysis of 36 studies found that people with anorexia nervosa died at nearly **six times** the expected rate, and those with bulimia at about twice (Arcelus et al., 2011). The causes are medical complications and suicide. Someone may look well and be in danger. Appearance is not a measure of severity.

**Not a 'white girls' illness'.** In a study of 1,435 South African college students, Black students scored *higher* than others on measures of disordered eating, and equal proportions of Black and white women were in the clinical range (le Grange et al., 1998). Yet clinicians still miss it, because they don't expect it. The same happens with men, whose version is often a drive to be muscular, and with people in larger bodies.

**Two harms of stereotype**: people who don't fit the picture aren't asked, and they conclude that they aren't 'ill enough' to deserve help. *There's no such threshold.* If food and body take up your mind, that's enough.`}),
 S("path-eating", "A transdiagnostic model"),
 {h:"Where do they come from?", kind:"ev", body:`No one *chooses* an eating disorder, and families don't cause it.

- **Genes**: twin studies show substantial heritability, partly shared with anxiety and obsessive traits.
- **Temperament**: perfectionism, anxiety, sensitivity to criticism.
- **Culture**: ideals of thinness or muscularity, sport and dance that prize a certain body, and phones that measure faces all day.
- **Events**: teasing about weight, trauma, loss, change of school.
- **The illness feeds itself.** Going without food changes the brain and mood of *anyone*. In the 1940s healthy volunteers in Minnesota who were underfed became obsessed with food, irritable, sad and withdrawn. Much of what looks like the person's character is the effect of starvation, and lifts with nourishment. That's why feeding comes first and insight second.

**Treatment.** For adolescents, **family-based treatment** (parents take charge of meals for a time, without blame) produced more full remissions at 6 and 12 months than individual therapy (Lock et al., 2010). For adults, **CBT-E** and others. For everyone: a doctor as well as a psychologist. Recovery is common, sometimes slow, and always possible.`},
 S("path-eating", "Recognising and responding"),
 S("path-eating", "Body and soul")
],
theo:{h:"Fasting and starving are not the same thing", body:`The Church fasts, and has done so since the apostles. So a Christian with an eating disorder can hide it, even from herself, behind a holy word. It's worth being very clear.

**What fasting is for.** Aquinas gives three purposes: to bridle desire, to free the mind for God, and to make satisfaction for sin (ST II-II q.147 a.1). It is an act of *love*, under *reason*. When it no longer serves love, it's no longer the virtue.

**Its limit.** It must never take from nature what nature needs. Aquinas repeats a saying then credited to St Jerome: to afflict the body beyond measure, by too little food or too little sleep, is 'to offer a sacrifice of stolen goods' (q.147 a.1 ad 2). The body is God's, and it isn't ours to spend. Refusing pleasure 'to the extent of omitting things that are necessary for nature's preservation' is itself a *vice* (q.142 a.1). He called it insensibility. The Church has always set the mean on *both* sides.

**How they differ**

- Fasting looks *at God*. An eating disorder looks at *me*.
- Fasting is *free*, and can be stopped for charity's sake, for a guest or a birthday. The disorder can't be stopped, and panics at the birthday.
- Fasting ends in a *feast*. The disorder has no Easter.
- Fasting makes one gentler. The disorder makes one hidden.

**The rule.** The Church *excuses the sick* from fasting. If you have or have had an eating disorder, you're excused, including on Ash Wednesday and Good Friday. For you, *eating the meal* is the obedience and the penance. Offer that. Give up something that has nothing to do with food, and tell your confessor why.

**The body in the Creed.** Christians believe in the *resurrection of the body*. The body isn't a project or an enemy but 'a temple of the Spirit' (cf. CCC 364), and God will want it back. The Catechism even warns against a **cult of the body** that idolises physical perfection (CCC 2289). Such a cult asks for human sacrifice, and mostly gets it from the young.

**The Eucharist** is, strangely, a meal. God chose to come to us as *food*. For someone at war with eating, that may be hard to receive, and it may be where the peace begins: a table at which no one is weighed.`,
 terms:[["Fasting","Freely going without food for love of God, ruled by reason and health."],["Insensibility","The vice of refusing even what nature needs (ST II-II q.142 a.1)."],["Cult of the body","Idolising physical perfection (CCC 2289)."],["Dispensation or excuse","Release from a Church law, as for the sick."]],
 read:"ST II-II q.147 a.1; ST II-II q.142 a.1; ST II-II q.141 a.6; CCC 364, 2043, 2288–2290"},
terms:[["Anorexia nervosa","Restriction with intense fear of weight gain and disturbed body experience."],["Bulimia nervosa","Binges followed by attempts to compensate."],["Binge-eating disorder","Binges with distress, without regular compensation."],["ARFID","Restricted eating not driven by weight or shape."],["Overvaluation","Judging one's worth mainly by shape, weight and control."],["Family-based treatment","Parents temporarily take charge of their child's nourishment."],["CBT-E","Enhanced CBT for all eating disorders."],["Muscle dysmorphia","Preoccupation with not being muscular enough."]],
sources:A.lessons["path-eating"].sources + `

le Grange, D., Telch, C.F. & Tibbs, J. (1998) Eating attitudes and behaviors in 1,435 South African Caucasian and non-Caucasian college students. *American Journal of Psychiatry*, 155(2), 250–254. doi:10.1176/ajp.155.2.250.

Lock, J. et al. (2010) Randomized clinical trial comparing family-based treatment with adolescent-focused individual therapy for adolescents with anorexia nervosa. *Archives of General Psychiatry*, 67(10), 1025–1032. doi:10.1001/archgenpsychiatry.2010.128.`,
mem:{keys:[["No threshold","You needn't look ill to be ill or to deserve help"],["The core","Worth judged by shape, weight and control"],["Fasting","Free, for God, ends in a feast; the sick are excused"]],
 cards:[["Why does nourishment come before insight in treatment?","Going without food itself causes obsession, low mood and rigid thinking, which lift with nourishment."],["What did le Grange et al. (1998) find among South African students?","Disordered eating attitudes were at least as common among Black students as among white students."],["What distinguishes fasting from an eating disorder?","Fasting is free, directed to God, limited by health and ends in a feast; the disorder is compelled and turned on the self."],["What does Aquinas call refusing what nature needs?","The vice of insensibility (II-II q.142 a.1)."]]}});

L({id:"path-somatic", title:"Somatic symptom and functional disorders", refs:"Stone et al. (2010) · Espay et al. (2018) · van Dessel et al. (2014) · ST I-II q.22 a.1; q.37 a.4; I q.76 a.1", mins:21,
outcomes:["Describe the somatic symptom and related disorders","Explain functional neurological disorder and its positive signs","Explain how symptoms are maintained","Evaluate the evidence for treatment","Work with bodily distress in South African settings","Explain the unity of soul and body and what it means for pain"],
sections:[
 S("path-somatic", "A changed approach"),
 S("path-somatic", "The disorders"),
 {h:"Functional neurological disorder", kind:"ev", body:`A student's legs give way the week before exams. The scans are clear. She's told, 'There's nothing wrong with you.' She goes home on crutches, humiliated.

There *is* something wrong: not in the wiring but in how it is *running*. A favourite comparison is a computer with a software fault and sound hardware. **Functional** disorders are common. Among 3,781 new patients at Scottish neurology clinics, functional and psychological symptoms made up **16%**, second only to headache (Stone et al., 2010).

**It's diagnosed by what's there**, not by what isn't. In **Hoover's sign** a 'paralysed' leg pushes down normally while the *other* leg is lifted: the strength exists, and is locked out when attention turns to it. DSM-5 dropped the requirement of a psychological cause, since many people have none that they can name (Espay et al., 2018).

**The old story.** Hysteria was once blamed on a wandering womb, then by Freud on a forbidden wish *converted* into a symptom. Today's model speaks of **prediction**: the brain expects weakness or a seizure so strongly, after an injury, an illness or a fright, that the expectation overrides the signals from the body.

**It isn't faking.** Faking is *deliberate*. This isn't.`},
 S("path-somatic", "Maintaining cycles"),
 {h:"What helps, and how much?", kind:"cl", body:`A Cochrane review of 21 trials (2,658 people) with long-lasting unexplained symptoms found that psychological therapies, mostly CBT, reduced symptoms *a little* compared with usual care or waiting: a standardised difference of **0.34**, from evidence of low quality (van Dessel et al., 2014). So: honest hope, no miracles.

**What seems to matter most is the first conversation.** Say

1. 'Your symptoms are real, and I've seen them before.'
2. 'They have a name.'
3. 'Here's the sign that shows it, and it shows that the pathway *works*.'
4. 'It can improve, and this is how.'

Then: physiotherapy that distracts from the affected part, a gradual return to activity, sleep, treatment of depression or anxiety where they're present, one regular doctor.

**Two dangers to hold together.** Doctors sometimes miss a disease and call it stress; keep an open mind and re-examine when something changes. They also go on testing for years and never say what it is. Both do harm.`},
 {h:"The body speaks our languages", kind:"pr", body:`In many South African communities a sore body is the *proper* way to say that life is too heavy. 'My heart is painful', 'my blood is high', 'something moves inside me'. A nurse who hears only a body orders tests. One who hears only 'stress' insults. Ask both: *'Tell me about the pain. And tell me what's been happening at home.'*

**Work and class.** A domestic worker with an aching back may have a damaged back, a hard floor, no money and a dead brother. All of it is true at once.

**Try it.** Sit still for one minute and attend only to your left foot. Most people begin to feel tingling, warmth or an itch that they hadn't noticed. Nothing in the foot has changed. Imagine attending to your heart like that all day.`},
 S("path-somatic", "Passion and the body")
],
theo:{h:"One thing, not two: pain and the whole person", body:`**'Is it in my body or in my mind?'** For Descartes that question makes sense: body and mind are two things. For Aquinas it's like asking whether a smile is in the mouth or in the friendliness. The soul is the *form* of the body, one substance with it (ST I q.76 a.1). The Church teaches the same: spirit and matter in man are not two natures united, but 'their union forms a single nature' (CCC 365).

**What follows**

- **Every feeling is bodily.** A passion, by definition, involves a bodily change (I-II q.22 a.1). Grief *is* the tightness in the chest, seen from another side.
- **Sorrow injures.** 'Of all the soul's passions, sorrow is most harmful to the body' (q.37 a.4). He says why: it runs against the very movement of life.
- **So bodily remedies help the soul**: tears, sleep, baths (q.38). And joy, friendship and prayer are good for the body.
- **No pain is 'only' anything.**

**Christ healed bodies.** He didn't tell the lame to rise above it. He touched, used spittle and mud, fed people, wept at a grave. After the resurrection he ate fish. A faith whose God has a body can't despise anyone's back pain.

**When healing doesn't come.** Paul asked three times for his 'sting of the flesh' to be taken away. The answer was: 'My grace is sufficient for thee; for power is made perfect in infirmity' (2 Corinthians 12:9). We don't know what the sting was. Perhaps we aren't told so that everyone with a long illness may put her own there. Illness can lead to anguish and self-absorption, even to despair; it can also make a person more mature, and very often it sets off a search for God (CCC 1501). Neither is guaranteed. It is a place where grace is *offered*.

**Anointing of the Sick** isn't only for the dying. It's for anyone who begins to be in danger from sickness or old age, and it can be repeated (CCC 1514–1515). Serious mental illness can be a reason to ask a priest about it.

**Offering it up.** The old phrase can be a way of silencing people. Said by someone *to herself*, freely, while she also goes to the physiotherapist, it can mean something true: *Lord, I don't waste this. Use it for someone.*`,
 terms:[["Hylomorphism","Aquinas's teaching that a human being is one substance of form (soul) and matter."],["Dualism","The view that mind and body are two separate things."],["Anointing of the Sick","The sacrament that strengthens those who are seriously ill."],["Redemptive suffering","Suffering united freely with Christ's, for others."]],
 read:"ST I q.76 a.1; ST I-II q.22 a.1; ST I-II q.37 a.4; ST I-II q.38 a.1–5; CCC 362–368, 1500–1515"},
terms:[["Somatic symptom disorder","Distressing symptoms with excessive thoughts, feelings or behaviour about them."],["Illness anxiety disorder","Fear of serious illness with few or no symptoms."],["Functional neurological disorder","Real symptoms from altered functioning, not structural damage."],["Hoover's sign","A positive sign of functional leg weakness."],["Factitious disorder","Deliberately falsified illness without outward reward."],["Malingering","Pretending illness for gain; not a mental disorder."],["Somatosensory amplification","Attention making bodily sensations stronger."],["Iatrogenic harm","Harm caused by medical care."]],
sources:A.lessons["path-somatic"].sources + `

Espay, A.J. et al. (2018) Current concepts in diagnosis and treatment of functional neurological disorders. *JAMA Neurology*, 75(9), 1132–1141. doi:10.1001/jamaneurol.2018.1264.

Stone, J. et al. (2010) Who is referred to neurology clinics? *Clinical Neurology and Neurosurgery*, 112(9), 747–751. doi:10.1016/j.clineuro.2010.05.011.

van Dessel, N. et al. (2014) Non-pharmacological interventions for somatoform disorders and medically unexplained physical symptoms in adults. *Cochrane Database of Systematic Reviews*, CD011142. doi:10.1002/14651858.CD011142.pub2.`,
mem:{keys:[["Software, not hardware","Functional disorders are real problems of running, not wiring"],["Diagnosed by what's there","Positive signs such as Hoover's"],["One nature","Soul and body are not two natures united but one (CCC 365)"]],
 cards:[["How is functional neurological disorder diagnosed?","By positive signs, such as Hoover's sign, not merely by normal tests."],["How large was the benefit of psychological therapies in the Cochrane review?","Small: a standardised difference of 0.34, with low-quality evidence."],["How do factitious disorder and malingering differ from functional disorders?","They're deliberate: factitious without outward gain, malingering for gain; functional symptoms aren't deliberate."],["Which passion does Aquinas say harms the body most?","Sorrow, because it runs against the vital movement itself (I-II q.37 a.4)."]]}});

L({id:"path-substance", track:"clinical", title:"Substance use and addiction", refs:"Stein et al. (2008) · Volkow et al. (2016) · Heyman (2013) · Kelly et al. (2020) · ST II-II q.150; q.156 a.3; CCC 2290–2291", mins:25,
outcomes:["Describe substance use disorder and its severity","Explain the cycle of addiction in brain and behaviour","Evaluate the brain disease model and its critics","Describe alcohol and drug problems in South Africa","Explain effective treatment, including mutual help","Use Aquinas on weakness of will and drunkenness to discuss freedom and responsibility"],
sections:[
 {h:"When use becomes a disorder", body:`DSM-5-TR speaks of **substance use disorder**, from mild to severe, by the number of signs present over a year. They fall into four groups:

- **loss of control**: more than intended, failed attempts to cut down, much time spent, craving;
- **social cost**: work, study or home neglected, conflicts, other pleasures given up;
- **risky use**: in dangerous situations, or despite known harm;
- **bodily adaptation**: **tolerance** (needing more) and **withdrawal** (illness on stopping).

ICD-11 distinguishes **harmful use** from **dependence**. *Dependence of the body* alone isn't addiction: a cancer patient on morphine has tolerance and withdrawal but no compulsion.

**Gambling disorder** sits in the same chapter, since it behaves in the same way without any chemical. The phone has put a casino in every pocket, and betting has spread fast among young South African men.

**Most who try don't become dependent.** In a large American survey the lifetime chance of passing from first use to dependence was about 68% for nicotine, 23% for alcohol, 21% for cocaine and 9% for cannabis (Lopez-Quintero et al., 2011). The legal ones aren't the mild ones.`},
 {h:"The circle in the brain", body:`George Koob and Nora Volkow describe three stages, each with its own circuit.

1. **Binge and intoxication** (basal ganglia). Dopamine surges and teaches the brain: *this matters, remember how you got it*. Cues such as a street, a friend or a ringtone take on the pull of the drug itself.
2. **Withdrawal and low mood** (extended amygdala). The system adapts. Ordinary pleasures pale, and stress circuits wake up. Now one uses not to feel good but *to stop feeling bad*. This is **negative reinforcement**.
3. **Preoccupation and anticipation** (prefrontal cortex). Craving rises just as planning and restraint weaken.

**Wanting isn't liking.** Kent Berridge showed that these are different systems. In addiction *wanting* grows as *liking* fades. That's the strangest and saddest thing about it: people long for something that they no longer enjoy.

**Learning explains the rest**: classical conditioning (cues), operant conditioning (relief), and habit, which runs without a decision.`},
 {h:"Disease, choice, or something between?", kind:"ev", body:`**The brain disease model** (Volkow et al., 2016) points to lasting brain changes and high heritability. It has reduced blame and opened clinics.

**Its critics** point to recovery. Gene Heyman (2013) showed from national surveys that most people who were once dependent *stopped*, many without treatment, often when they had jobs, children or other reasons. After the Vietnam war most soldiers who had been addicted to heroin there didn't go back to it at home (Robins et al., 1974). A change of *place* did what no clinic had.

**The defenders reply** (Heilig et al., 2021) that some of these criticisms have merit, but that people in clinics are the most severely ill, and that a disease can remit and be shaped by circumstances. So can diabetes.

A fair summary: addiction is a disorder of **choice**. It doesn't abolish the will, and it bends the scales on which the will weighs. What restores it is a mix of medicine, meaning, company and a reason to get up.

**Why some?** Genes account for perhaps half. Add early use, trauma, ADHD, depression, friends who use, and a neighbourhood with a tavern on each corner and no library.`},
 {h:"Alcohol and drugs in South Africa", body:`Substance use disorders affected **13.4%** of South African adults at some time, *high by world standards*, beginning at a median age of 21 (Stein et al., 2008).

**Alcohol** does the most harm. It was linked with about 62,300 adult deaths in 2015, and 60% of them were among the poorest, who were *less* likely to drink at all but drank more heavily when they did (Probst et al., 2018). The pattern has a history. Farmworkers in the Cape were for generations paid partly in wine, the **dop system**. Townships were given beer halls where they might have had schools.

**Others**: cannabis; methamphetamine (*tik*), especially in the Cape; and low-grade heroin mixtures (*nyaope*, *whoonga*), with withdrawal that is painful and drives crime. Heroin and similar drugs carry a high risk of fatal overdose, especially after a break, when tolerance has fallen.

**Warning.** *Suddenly stopping heavy daily drinking, or sedatives, can cause fits and can kill.* It needs medical care.

**Help**: SADAG Substance Abuse Helpline 0800 12 13 14 (24 hours); Alcoholics Anonymous South Africa; SANCA; for students, Student Counselling.`},
 {h:"What works", kind:"cl", body:`- **Motivational interviewing.** Asking, not arguing: 'What do you like about it? What don't you like?' People believe what they hear *themselves* say.
- **Brief advice** in a clinic, for risky drinking.
- **CBT** and **relapse prevention**: learn the triggers, plan for them. A **lapse** isn't a relapse. 'I've failed, so I may as well' (the *abstinence violation effect*) does more damage than the drink.
- **Contingency management**: small, certain rewards for clean tests. Among the best supported for stimulants, and too seldom used.
- **Medicines**: naltrexone or acamprosate for alcohol; methadone or buprenorphine for opioids, which save lives and are hard to get in the public sector.
- **Alcoholics Anonymous.** For years scientists smiled at it. Then a Cochrane review of 27 studies (10,565 people) found that well-delivered AA and twelve-step programmes led to *more* continuous abstinence at a year than treatments such as CBT (risk ratio **1.21**), and did about as well on other outcomes (Kelly et al., 2020). It works largely by changing who one's friends are. It's also free.
- **Harm reduction**: keep people alive (clean needles, safer use) while they aren't yet ready to stop. The dead don't recover.

**For families.** You didn't cause it, you can't control it, you can't cure it. You can stop *cushioning* it, look after yourself and keep the door open.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas's **incontinent** man fits many addicts better than any modern label. He knows what's right, wills it in calm hours, is overcome, and 'repents at once, as soon as the passion has passed' (ST II-II q.156 a.3). He isn't a bad man who likes what he does. He is a divided one. Aquinas adds that knowledge alone won't cure him: he needs grace within, and from outside *admonishment and correction*, so that he can begin to resist and desire can weaken (ad 2). A sponsor, a meeting, a Higher Power. It's hard not to smile.`}
],
theo:{h:"Bound and free: drink, guilt and the Twelve Steps", body:`**Wine is good.** Christ's first sign was to make a great deal of it. No food or drink is evil in itself; evil comes from use without measure (ST II-II q.149 a.3). The virtue is **sobriety**, from a word for *measure* (q.149 a.1). It protects what's most precious in us, the use of reason.

**When is drunkenness a sin?** Aquinas gives three cases (q.150 a.2). Someone who doesn't know how strong the drink is: *no sin*. Someone who knows that it's a lot, but not that it will make him drunk: a *lesser* fault. Someone who knows well, and 'would rather be drunk than abstain from drink': this is grave, because he knowingly throws away his reason. The Catechism adds those who endanger others on the road (CCC 2290), and drug use outside treatment (CCC 2291).

**What about what one does while drunk?** If the drinking wasn't blameworthy, neither is what followed. If it was, the later sin is *lessened but not removed*, since he put himself there (q.150 a.4). Many legal systems reason in the same way.

**And in addiction?** Habit and passion have cut into freedom. The Catechism names habit among the things that lessen responsibility (CCC 1735). So the *tenth* drink of a dependent man may be hardly free at all. Where is he free? Usually *earlier* and *smaller*: in ringing a friend at four o'clock, in the route he takes home, in going to the meeting. Moral effort belongs where freedom still is. It's a great relief to be told where to push.

**Grace and the Twelve Steps.** Step one: *we are powerless*. Steps two and three: a Power greater than ourselves can restore us; we hand ourselves over. Then examination of conscience, confession to another person, amends, prayer, service. A Catholic will recognise nearly every one. AA grew out of a Christian movement and was much helped by a Jesuit, Fr Edward Dowling. Aquinas would have agreed with the first step: without grace, wounded nature can avoid this or that sin but can't stay long without falling (I-II q.109 a.8). To admit it isn't defeat. It is where help gets in.

**Relapse.** Peter asked whether seven times was enough. 'I say not to thee, till seven times; but till seventy times seven times' (Matthew 18:22). Confession has no quota.

**Venerable Matt Talbot** (1856–1925), a Dublin labourer and an alcoholic from his early teens, one day waited outside a pub with no money, and not one friend offered him a drink. He went home, took the pledge and kept it for forty-one years, with daily Mass and hidden generosity. He is a patron of everyone who begins with nothing.`,
 terms:[["Sobriety","The virtue of measure in what affects the use of reason."],["Incontinence","Being overcome by passion against one's better judgement."],["Indirectly voluntary","An effect one didn't aim at but is answerable for, having caused it knowingly."],["The pledge","A promise to abstain from alcohol, taken for love of God and neighbour."]],
 read:"ST II-II q.149 a.1–3; ST II-II q.150 a.1–4; ST II-II q.156 a.3; CCC 1735, 1809, 2290–2291"},
terms:[["Substance use disorder","Continued use despite harm, with loss of control; mild to severe."],["Tolerance","Needing more for the same effect."],["Withdrawal","Illness when a substance is stopped."],["Craving","Strong urge set off by cues or states."],["Incentive salience","Cues acquiring a 'must have' pull; wanting without liking."],["Dop system","Part-payment of farmworkers in wine."],["Motivational interviewing","Drawing out a person's own reasons to change."],["Abstinence violation effect","Giving up entirely after a single lapse."],["Contingency management","Rewards for verified abstinence."],["Harm reduction","Lowering the damage of continued use."]],
sources:`Heilig, M. et al. (2021) Addiction as a brain disease revised. *Neuropsychopharmacology*, 46(10), 1715–1723. doi:10.1038/s41386-020-00950-y.

Heyman, G.M. (2013) Quitting drugs: quantitative and qualitative features. *Annual Review of Clinical Psychology*, 9, 29–59. doi:10.1146/annurev-clinpsy-032511-143041.

Kelly, J.F., Humphreys, K. & Ferri, M. (2020) Alcoholics Anonymous and other 12-step programs for alcohol use disorder. *Cochrane Database of Systematic Reviews*, CD012880. doi:10.1002/14651858.CD012880.pub2.

Lopez-Quintero, C. et al. (2011) Probability and predictors of transition from first use to dependence. *Drug and Alcohol Dependence*, 115(1–2), 120–130. doi:10.1016/j.drugalcdep.2010.11.004.

Probst, C. et al. (2018) The socioeconomic profile of alcohol-attributable mortality in South Africa. *BMC Medicine*, 16, 97. doi:10.1186/s12916-018-1080-0.

Robins, L.N., Davis, D.H. & Goodwin, D.W. (1974) Drug use by U.S. Army enlisted men in Vietnam: a follow-up on their return home. *American Journal of Epidemiology*, 99(4), 235–249.

Stein, D.J. et al. (2008) *British Journal of Psychiatry*, 192(2), 112–117. doi:10.1192/bjp.bp.106.029280.

Volkow, N.D., Koob, G.F. & McLellan, A.T. (2016) Neurobiologic advances from the brain disease model of addiction. *New England Journal of Medicine*, 374(4), 363–371. doi:10.1056/NEJMra1511480.`,
mem:{keys:[["Three stages","Binge, withdrawal, preoccupation; wanting grows as liking fades"],["AA","More continuous abstinence at a year than CBT-type treatment (RR 1.21)"],["Where freedom is","Earlier and smaller: the route home, the phone call"]],
 cards:[["What are the four groups of signs of substance use disorder?","Loss of control, social cost, risky use, bodily adaptation."],["What do Heyman's data and the Vietnam study suggest?","Most people who were once dependent stop, and circumstances matter greatly."],["Why is suddenly stopping heavy drinking dangerous?","Withdrawal from alcohol (and sedatives) can cause fits and death; it needs medical care."],["How does Aquinas judge what someone does while drunk?","If the drinking was blameless, so is what follows; if not, the later fault is lessened but not removed (II-II q.150 a.4)."]]}});

L({id:"path-dissociative", track:"clinical", title:"Dissociation, memory and the self", refs:"Dalenberg et al. (2012) · Loftus (1993) · ST I q.29 a.1; I q.78 a.4", mins:20,
outcomes:["Describe the dissociative disorders","Compare the trauma and sociocognitive models","Explain how memory can be lost and how it can be made","Interview without leading a witness","Explain what a person is, and why identity is more than memory"],
sections:[
 {h:"Coming apart", body:`You drive home and can't remember the last five kilometres. That is everyday **absorption**. **Dissociation** in the clinical sense goes further: things that normally belong together, such as awareness, memory, feeling, body and sense of self, come apart.

- **Depersonalisation**: 'I watched myself from outside.' **Derealisation**: 'The world was behind glass.' Brief episodes are common with exhaustion, panic or cannabis. When they persist, and the person *knows* that they aren't real, it is **depersonalisation/derealisation disorder**.
- **Dissociative amnesia**: forgetting important personal events, usually traumatic ones, beyond ordinary forgetting. Rarely with **fugue**, travelling away with no memory of who one is.
- **Dissociative identity disorder** (once 'multiple personality'): two or more distinct identity states, with gaps in memory. In some cultures it appears as **possession**; it counts as a disorder only when it is unwanted, distressing and *not* an accepted part of the culture or religion.

Many people with PTSD have dissociative symptoms too.`},
 {h:"Two explanations", kind:"ev", body:`**The trauma model.** A child who can't escape physically escapes *mentally*. Repeated often, it becomes the mind's way of dealing with pain, and the self doesn't knit together.

**The sociocognitive** (or fantasy) **model.** Suggestible people, encouraged by certain therapists, films and forums, come to *understand* their confusion as several persons, and behave accordingly. The number of cases rose after famous books and films, which needs explaining.

**The evidence.** A large review tested the two against each other. Trauma and dissociation were moderately and consistently linked, also where the trauma was *objectively documented*; dissociation wasn't reliably linked with suggestibility (Dalenberg et al., 2012). Critics reply that much of the evidence rests on memory, and that suggestion plainly shapes how the disorder *looks*.

A careful student can hold this much: severe dissociation is real, usually linked to trauma, and *its form* is shaped by culture and by the questions people are asked. 'Real' and 'shaped' aren't opposites.`},
 {h:"The memory wars", body:`In the 1980s and 90s many adults, some in therapy, reported newly recovered memories of childhood abuse. Families broke up. Some abusers were rightly exposed, and some innocent people went to prison.

**Elizabeth Loftus** (1993) asked how authentic such memories are. Her experiments showed that memory isn't a recording. It is *rebuilt* at each telling, and a trusted person's suggestions can be built in. In one well-known study about a quarter of adults came to 'remember' being lost in a shopping mall as a child, though it had been invented.

**What we can say**

- Most abused children *remember*, often too well.
- Some don't think of it for years, and then a reminder brings it back. Such memories can be *true*.
- *False* memories can be created, especially by hypnosis, guided imagery and repeated leading questions.
- **Vividness and confidence don't prove accuracy.** Without outside evidence no one, including the therapist, can tell them apart by listening.

**South African courts** treat such evidence with caution, while the law protects children's right to be heard. Child abuse is common here and false denial is much commoner than false accusation. *Take every report seriously* and *don't put words into anyone's mouth*. Those are the same rule.`},
 {h:"Asking without leading", kind:"cl", body:`- **Open first**: 'Tell me everything you remember about that day.'
- **Then widen**: 'And then?' 'Tell me more about the part with the car.'
- **Not**: 'Did he touch you?' to someone who has said nothing of the kind.
- **Accept 'I don't know'** as a good answer.
- **Don't interpret symptoms as proof.** Nightmares and low mood have many causes.
- **Write down the exact words**, yours included.
- If a child discloses abuse, **stop investigating**. Say 'You were right to tell me', and *report* (Children's Act 38 of 2005, s 110). The rest belongs to trained people.

**In a session when someone dissociates**: speak calmly, use their name, invite them to open their eyes, feel their feet, name five things in the room. Don't touch without asking. Go slower next time.`},
 {h:"Grounding, for anyone", kind:"pr", body:`If the world goes far away or unreal, it's frightening but not dangerous, and it doesn't mean that you're going mad.

- Name **five** things you see, **four** you can feel, **three** you hear, **two** you smell, **one** you taste.
- Press your feet into the floor. Say the date, and where you are.
- Hold something with texture: a key, a rosary.
- Then *rest*. It is often a sign of exhaustion or anxiety.

If it keeps happening, tell a doctor or psychologist. Fits, head injury, migraine and drugs can cause it too, and should be checked.`},
 {h:"The Thomistic lens", kind:"th", body:`For Aquinas, sense memory keeps not only images but their *significance*, that something 'is harmful or otherwise', together with 'the very formality of the past' (ST I q.78 a.4). In people it also works by *reminiscence*: we search for the past, reasoning from one clue to the next. A memory that is searched for with reasoning can be reasoned into error. That's Loftus's finding, seen from the other side.`}
],
theo:{h:"One person, however broken the story", body:`If someone has several 'selves', is she several *persons*? If I forget everything, am I still I?

**Locke's answer** has shaped the modern world: a person is a *consciousness* that remembers itself. Same memory, same person. It follows that a deep amnesia makes someone new, and that a baby, or a woman with dementia, isn't quite a person. Some philosophers today draw precisely that conclusion.

**Aquinas's answer** uses Boethius's definition: a person is 'an individual substance of a rational nature' (ST I q.29 a.1). Personhood isn't something that I *do*, or feel, or remember. It's what I *am*. Memory and awareness are *acts* of the person, and they presuppose someone who has them. *There must be someone there to forget.*

**So**

- However divided her experience, a woman with dissociative identity disorder is **one person**, whose one mind copes with the unbearable by partition. Good therapy treats the 'parts' with respect *and* works towards wholeness, not towards ever more parts.
- She has one soul, one baptism, one name by which God knows her.
- Responsibility is a real question here. It needs patience: what was in her power, in that state?

**Possession and dissociation.** They can look alike, and the Church requires illness to be excluded first (CCC 1673). A distressed person who's told 'It's a demon' may come to act accordingly; suggestion works here as well. Prayer *with* someone, gentle, short and without drama, harms no one. A spectacle does.

**Your story is kept.** 'Can a woman forget her infant, so as not to have pity on the son of her womb? and if she should forget, yet will not I forget thee' (Isaias 49:15). We're held in existence not by *our* memory but by *God's* knowledge. Those who've lost parts of their life, through trauma, illness or age, have lost nothing that he can't give back. Christian hope is, among other things, the hope of being told one's whole story, truthfully, by someone who loves us.`,
 terms:[["Person","An individual substance of a rational nature (Boethius; ST I q.29 a.1)."],["Substance","That which exists in itself, and has its qualities and acts."],["Reminiscence","Searching for a memory by a kind of reasoning."],["Personal identity","What makes someone the same person over time."]],
 read:"ST I q.29 a.1; ST I q.78 a.4; ST I q.79 a.6; CCC 357, 1673, 1700"},
terms:[["Dissociation","Loss of the normal joining of awareness, memory, identity, feeling and body."],["Depersonalisation","Feeling detached from oneself."],["Derealisation","Feeling that the world is unreal."],["Dissociative amnesia","Inability to recall important personal, usually traumatic, information."],["Dissociative identity disorder","Two or more distinct identity states with memory gaps."],["Sociocognitive model","The view that suggestion and role-taking produce the disorder."],["False memory","A sincere memory of something that didn't happen."],["Leading question","A question that suggests its answer."],["Grounding","Using the senses to return to the present."]],
sources:`Dalenberg, C.J. et al. (2012) Evaluation of the evidence for the trauma and fantasy models of dissociation. *Psychological Bulletin*, 138(3), 550–588. doi:10.1037/a0027447.

Loftus, E.F. (1993) The reality of repressed memories. *American Psychologist*, 48(5), 518–537. doi:10.1037/0003-066X.48.5.518.

Loftus, E.F. & Pickrell, J.E. (1995) The formation of false memories. *Psychiatric Annals*, 25(12), 720–725.

American Psychiatric Association (2022) *DSM-5-TR*. Children's Act 38 of 2005 (South Africa), s 110.`,
mem:{keys:[["Real and shaped","Dissociation is linked to trauma; its form is shaped by culture and questions"],["Memory","Rebuilt at each telling; vividness doesn't prove accuracy"],["Person","What I am, not what I remember (I q.29 a.1)"]],
 cards:[["How do depersonalisation and derealisation differ?","In the first the self feels unreal or distant; in the second the world does."],["What did Dalenberg et al. (2012) conclude?","The link between trauma and dissociation is moderate and consistent, and not explained by suggestibility."],["What should you do if a child discloses abuse?","Listen, don't question further, say they were right to tell, record the exact words and report."],["Why does losing one's memory not make one a different person, for Aquinas?","A person is an individual substance of a rational nature; memory is an act of that person, not what makes one."]]}});

L({id:"path-neurocog", track:"clinical", title:"Delirium, dementia and brain injury", refs:"Livingston et al. (2024) · de Jager et al. (2017) · Hshieh et al. (2015) · ST I q.77 a.8; I q.89 a.6; II-II q.101", mins:23,
outcomes:["Distinguish delirium, dementia and depression in older people","Describe the main causes of dementia","Explain what lowers the risk of dementia","Summarise what is known in South Africa","Care for a person with dementia and their family","Explain the Church's teaching on dignity when the mind fails"],
sections:[
 {h:"Three Ds", body:`An old man is confused. Which is it?

- **Delirium**: sudden, over hours or days. Attention comes and goes; worse at night; perhaps seeing things. It is a *medical emergency*: infection, dehydration, a new medicine, pain, withdrawal from alcohol. It's often reversible, and often missed, especially the quiet kind, where he only seems sleepy.
- **Dementia** (major neurocognitive disorder): slow, over months and years. A decline in memory, language, planning or recognition that takes away independence. He is awake and attentive, at least early on.
- **Depression**: weeks. 'I can't remember' and 'I don't know', with little effort to try; low mood; a clear beginning. Treatable.

**They overlap.** Dementia is the greatest risk factor for delirium. So the rule: *any sudden change is delirium until proven otherwise.*

**Preventing delirium** needs no drugs: glasses and hearing aids on, a clock and a calendar, water, walking, sleep, familiar faces. Such programmes **halved** its odds (OR 0.47) and reduced falls (Hshieh et al., 2015). Every grandchild visiting a hospital can do half of it.`},
 {h:"Kinds of dementia", body:`Dementia is the *syndrome*. These are the common causes, and mixtures are the rule in old age.

- **Alzheimer's disease**, the commonest. New memories fail first ('Did you eat?' 'No', an hour after lunch), then words, then recognition. The brain shows **amyloid plaques** between nerve cells and **tau tangles** within them, beginning perhaps twenty years before symptoms.
- **Vascular dementia**: from strokes and damaged small vessels, often in steps.
- **Lewy body dementia**: fluctuating alertness, vivid visual hallucinations, stiffness. Ordinary antipsychotics can be dangerous.
- **Frontotemporal dementia**: earlier, often in the fifties. *Personality* changes first: tactlessness, apathy, loss of empathy. Families think of a midlife crisis.
- **HIV-associated neurocognitive disorder**: mostly mild since antiretroviral treatment, and important in South Africa.
- **Traumatic brain injury**: from road accidents, violence and sport. Two people with the same scan may recover very differently.

**Mild neurocognitive disorder**: measurable decline, life still managed. Many never progress.

**Ordinary ageing** makes names slower to come. Forgetting where you put the keys is normal. Forgetting what keys are *for* isn't.`},
 {h:"Can it be prevented?", kind:"ev", body:`Partly. The *Lancet* Commission (Livingston et al., 2024) estimates that about **45%** of dementia worldwide is linked to **14 risk factors** that could in principle be changed. By stage of life:

- **Early**: too little education.
- **Midlife**: hearing loss, high LDL cholesterol, depression, head injury, physical inactivity, diabetes, smoking, high blood pressure, obesity, too much alcohol.
- **Later**: loneliness, polluted air, untreated loss of sight.

**Read it critically.** This is a figure for *populations*, and it assumes that the links are causal. It doesn't mean that anyone with dementia brought it upon himself. Many who did everything right have it.

**Cognitive reserve.** People with more education, and more demanding work and friendships, can carry more damage before it shows. You're building yours tonight.

**South Africa.** In rural, isiXhosa-speaking communities, roughly **one in ten** of those over 65 screened positive for dementia, *higher than expected* (de Jager et al., 2017). Most had had less than seven years of schooling, which also makes tests less fair. There's little diagnosis and less support. Families carry it, mostly women, and memory loss is sometimes taken for witchcraft, with terrible results for old women.`},
 {h:"Caring for the person", kind:"cl", body:`**Tom Kitwood** changed the field with one phrase: see the *PERSON* with dementia, not the person with *DEMENTIA*. Much 'difficult behaviour' is an unmet need. Shouting may be pain. Wandering may be looking for someone. Hitting may be the fear of a woman being undressed by a stranger.

- **Don't quiz.** 'Do you know who I am?' is an exam that she'll fail. Say 'Hello, Ouma, it's Thabo.'
- **Don't correct what doesn't matter.** She asks for her husband, dead ten years. Don't kill him again every day. 'You're missing him. Tell me about him.'
- **One thing at a time.** Short sentences. Wait.
- **Use what lasts**: music, prayers, touch, hands that remember how to knead.
- **Avoid sedating drugs** where you can.

**The carer** is the second patient. Depression is common; so are guilt and anger. Respite isn't a luxury. The question to ask isn't 'How is your mother?' but *'Who's looking after you?'*

**The law.** Speak early about wishes and money. In South Africa an ordinary power of attorney *lapses* when the person loses capacity, which surprises many families; a court may then have to appoint a curator, or the Master an administrator under the Mental Health Care Act. Get legal advice in good time.`},
 {h:"A visit", kind:"pr", body:`Take one hour this month for someone old. Bring a photograph from their youth, a song from when they were eighteen, or a prayer that they learned as a child. Sit on the side of the good ear. Don't hurry. Note what wakes up.

**And your own brain?** Of the fourteen, which three could you do something about now? For most students they're sleep's friends: movement, company, not smoking, protecting hearing (turn the earphones down) and a helmet.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas distinguishes powers that belong to the *soul alone* (intellect and will) from those that belong to soul and body *together* (sense, imagination, sense memory). When the body fails, the second kind can't act, though they remain in the soul 'virtually', 'as in their principle or root' (ST I q.77 a.8). It is a striking thing to say about dementia: the powers aren't destroyed but *disarmed*. The root is alive. And he holds that what was understood here remains in the soul after death (I q.89 a.6).`}
],
theo:{h:"When the mind goes: who is left?", body:`Some modern thinkers say that a person consists of self-awareness, planning and preferences, so that a woman with late dementia is a former person. The view is rarely said aloud at the bedside. It is often *acted* on.

**The Christian answer.** Her dignity never rested on her abilities. It rests on *what she is*: a creature with a rational soul, made in God's image, loved into being and called to live with him for ever (CCC 1700, 1703). The abilities come and go. A sleeping mathematician isn't a non-mathematician. 'Those whose lives are diminished or weakened deserve special respect' (CCC 2276). The word is *special*, not *the same*.

**Honour thy father and thy mother.** Aquinas sets out **piety** (*pietas*), the virtue by which we give our parents reverence and service, because they, after God, are the source of our being (ST II-II q.101 a.1). He asks whether we must *support* them, and answers that when a parent is ill we are to visit and help, and when poor to provide (a.2). Sirach is nearly clinical: 'Son, support the old age of thy father, and grieve him not in his life; and if his understanding fail, have patience with him' (Ecclesiasticus 3:14–15). The Bible knew dementia.

**Duty and limits.** Honouring isn't the same as doing it all yourself until you break. To choose a good home, and to visit, can be full obedience to the commandment. Guilt isn't always a sign that you've done wrong. It is often a sign of love with nothing left to do.

**Faith when faith is forgotten.** She may no longer know what Easter is. Then the Church believes *for* her, as she once did for the infant. Many who can't follow a sentence can still say the Our Father, since prayers learned early and said daily lie deep. Pray slowly, with her hands in yours. Give the Anointing. Bring Communion as long as she can receive it.

**At the end of life.** The Church doesn't ask for everything possible. One may refuse treatment that is burdensome or out of proportion to its result; that isn't killing, but accepting that one can't prevent death (CCC 2278). It *never* permits deliberately ending a life (CCC 2277). Between those two lies a wide and gentle country called **palliative care** (CCC 2279).

**Hope.** 'It is sown in weakness, it shall rise in power' (1 Corinthians 15:43). Dementia looks like a long goodbye. For a Christian it's also a long *au revoir*. What was understood remains, what was loved remains, and the body itself will be given back, with every name in it.`,
 terms:[["Piety (pietas)","The virtue of reverence and service to parents and country."],["Dignity","The worth of a person, which rests on what they are and not on what they can do."],["Disproportionate treatment","Treatment whose burden outweighs its benefit; it may be refused (CCC 2278)."],["Palliative care","Care that relieves suffering without aiming to shorten life."],["Viaticum","Communion given to the dying, 'food for the journey'."]],
 read:"ST I q.77 a.8; ST I q.89 a.6; ST II-II q.101 a.1–2; CCC 1700–1703, 2214–2218, 2276–2279"},
terms:[["Delirium","Sudden, fluctuating disturbance of attention with a medical cause."],["Dementia","Acquired decline in thinking that takes away independence."],["Alzheimer's disease","The commonest cause; amyloid plaques and tau tangles, early memory loss."],["Vascular dementia","Dementia from strokes or damaged small vessels."],["Lewy body dementia","Fluctuation, visual hallucinations and stiffness."],["Frontotemporal dementia","Early change of personality or language."],["Cognitive reserve","The capacity to bear brain damage before it shows."],["Person-centred care","Kitwood's approach: the person before the disease."],["Mild neurocognitive disorder","Measurable decline with independence kept."]],
sources:`de Jager, C.A. et al. (2017) Dementia prevalence in a rural region of South Africa: a cross-sectional community study. *Journal of Alzheimer's Disease*, 60(3), 1087–1096. doi:10.3233/JAD-170325.

Hshieh, T.T. et al. (2015) Effectiveness of multicomponent nonpharmacological delirium interventions: a meta-analysis. *JAMA Internal Medicine*, 175(4), 512–520. doi:10.1001/jamainternmed.2014.7779.

Inouye, S.K., Westendorp, R.G.J. & Saczynski, J.S. (2014) Delirium in elderly people. *Lancet*, 383(9920), 911–922. doi:10.1016/S0140-6736(13)60688-1.

Kitwood, T. (1997) *Dementia Reconsidered: The Person Comes First*. Buckingham: Open University Press.

Livingston, G. et al. (2024) Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. *Lancet*, 404(10452), 572–628. doi:10.1016/S0140-6736(24)01296-0.

American Psychiatric Association (2022) *DSM-5-TR*.`,
mem:{keys:[["Three Ds","Delirium in hours, depression in weeks, dementia in years"],["45%","Share of dementia linked to 14 changeable risk factors (2024)"],["The root remains","The powers are in the soul 'as in their principle or root' (I q.77 a.8)"]],
 cards:[["What is the safest assumption about a sudden change in an old person's mind?","Delirium, a medical emergency, until proven otherwise."],["Which dementia often starts with a change of personality in the fifties?","Frontotemporal dementia."],["What is cognitive reserve?","The capacity, built by education and an active life, to carry brain damage before it shows."],["May a Catholic refuse burdensome treatment at the end of life?","Yes, when it's out of proportion to its result (CCC 2278); deliberately ending life is never permitted (2277)."]]}});
});
