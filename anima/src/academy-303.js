A.pack("academy", A => {
/* PSY 303 at degree depth: assessment process, psychometrics, testing in South Africa, clinical judgement, ethics (2). */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:"therapy", quiz:p.quiz || []}, o); };

L({id:"ass-interview", title:"Clinical assessment: interview, mental state and formulation", refs:"DSM-5-TR · Poston & Hanson (2010) · ST I q.57 a.4; II-II q.60 a.4", mins:22,
outcomes:["Explain what psychological assessment is and how it differs from testing","Plan and carry out a clinical interview and choose its structure","Describe the mental status examination","Write a five-P case formulation and explain how it differs from a diagnosis","Use the DSM's cultural formulation approach in South Africa","Explain what one person can and cannot know of another, according to Aquinas"],
sections:[
 {h:"Assessment is more than testing", body:`A **test** gives a score. An **assessment** answers a question about a person. It brings together several sources, weighs them, and says something useful: *Why is this boy failing? Is this memory loss dementia or depression? What would help?*

Good assessors follow the **multi-method, multi-informant** rule. Each source has its own errors, so agreement between different sources is worth more than one impressive result.

- **Interview** with the person, and with others who know them.
- **Observation**: in the room, at home, in class.
- **Records**: school reports, medical notes, earlier assessments.
- **Tests and questionnaires**.
- **Physical causes** excluded by a doctor.

The process runs in steps: clarify the **referral question**, gather information, form **hypotheses**, test them (looking for what would prove you *wrong*), integrate, give **feedback**, and review.`},
 {h:"The clinical interview", body:`Interviews differ in **structure**.

- **Unstructured**: flexible and good for rapport, but two interviewers may reach two conclusions.
- **Semi-structured**: set questions with freedom to follow up. The SCID for DSM disorders is an example.
- **Structured**: fixed wording and order, usable by trained lay interviewers, as with the MINI.

Structure buys **reliability** and costs some warmth. Many clinicians open freely and then use structure where it matters.

**What to cover**: the present problem and its history; past difficulties; medical history, medication, alcohol and drugs; family; development and schooling; relationships; work; faith and values; strengths; and **risk**.

**How to ask.** Begin open ('Tell me what brought you here') and narrow gradually. Reflect feelings. Leave silences. Ask plainly about hard things. Asking about suicide does **not** put the idea in someone's head; it tells the person that the subject can be spoken of here.`},
 {h:"The mental status examination", body:`The **mental status examination** (MSE) is psychology's version of the physical examination. It is a structured description of how the person is *now*, in observable terms.

- **Appearance and behaviour**: dress, eye contact, movement, agitation or slowing.
- **Attitude** to the interviewer.
- **Speech**: rate, volume, amount.
- **Mood** (what the person says they feel) and **affect** (what you see): its range, and whether it fits.
- **Thought form**: does one idea lead to the next?
- **Thought content**: worries, obsessions, delusions, thoughts of death or harm.
- **Perception**: hallucinations.
- **Cognition**: orientation, attention, memory.
- **Insight and judgement**.

Write what you *see*, not what you conclude. 'Looked at the floor, answered in single words, wept when speaking of his son' is worth more than 'depressed'.`},
 {h:"Formulation: the story that explains", kind:"cl", body:`A **diagnosis** says what a person's problem has in common with other people's. A **formulation** says why *this* person has *this* problem *now*, and what keeps it going. It is a hypothesis, best made together, and it changes. A common frame is the **five Ps**:

- **Presenting**: the problem in the person's words.
- **Predisposing**: what made them vulnerable.
- **Precipitating**: what set it off.
- **Perpetuating**: what maintains it. Treatment usually aims here.
- **Protective**: strengths, faith, people, skills.

**Example.** Lerato, 20, panics before tests. *Predisposing*: an anxious temperament; first in her family at university. *Precipitating*: failing a first test after her grandmother's death. *Perpetuating*: avoiding lectures, studying all night, telling no one. *Protective*: a close sister, her church choir, real ability. Notice that 'panic attacks' alone would never have told you to ask about the grandmother.`},
 {h:"Culture in the consulting room", kind:"cl", body:`DSM-5-TR includes a **Cultural Formulation Interview**. Its questions are simple and useful for anyone: *What do you call this problem? What do you think caused it? What do people close to you think? What has helped? What are you most worried about in coming here?*

In South Africa, someone may understand distress as *amafufunyana*, *ukuthwasa* (a calling to become a healer), bewitchment, a neglected duty to ancestors, or a spiritual attack. Some rules of thumb:

- **Ask before you interpret.** Hearing an ancestor's voice may be ordinary in one setting and a symptom in another. What matters is distress, loss of function, and what the person's *own community* thinks.
- **Work with a trained interpreter**, not a child or a cousin. Speak to the *client*, not to the interpreter.
- **Don't explain everything by culture either.** Psychosis occurs in every culture, and 'it's cultural' has delayed treatment for many.`},
 {h:"Feedback is part of the treatment", kind:"ev", body:`Being assessed can itself help. In 17 studies (1,496 participants), assessment with personalised, collaborative feedback had a medium effect (d = 0.42), with the largest gains in the process of therapy itself (Poston & Hanson, 2010).

So never leave people with only a number. Explain what the results mean and don't mean, in plain words. Begin with strengths, invite disagreement ('Does this fit?'), and end with what happens next.

**Practise the MSE.** Watch a two-minute interview with a public figure, sound on. Write five sentences of pure description. Then ask a friend which of your sentences are really conclusions.`},
 {h:"The Thomistic lens", kind:"th", body:`How can one know another's mind at all? Aquinas says that a secret thought is known in two ways. It may be known 'in its effect': by actions, by a changed face, by the pulse (he notes that physicians can tell some passions from the pulse). Or it may be known as it is in the mind, and in that way 'God alone can know the thoughts of hearts' (ST I q.57 a.4). That is the charter of assessment. We read *effects*, with skill, and infer. The person always remains more than our reading.`}
],
theo:{h:"The secret of the heart", body:`**Why can't a psychologist, or even an angel, read minds?** Aquinas gives a reason that matters morally. The thoughts of the heart depend on the *will*, and the will is subject to God alone (ST I q.57 a.4). Your inner life isn't hidden merely because skulls are opaque. It is *yours to disclose*. Every disclosure in a consulting room is a free gift.

**What follows for the assessor**

- **Reverence.** Each person bears God's image, and that image isn't something found by testing. 'Person', Aquinas says, 'signifies what is most perfect in all nature' (ST I q.29 a.3).
- **Interpret for the best.** 'Unless we have evident indications of a person's wickedness, we ought to deem him good, by interpreting for the best whatever is doubtful about him' (ST II-II q.60 a.4). He foresees the objection that this will sometimes fool us, and replies that it is better to err often by thinking well of a bad person than rarely by thinking ill of a good one, since the second does an injury (ad 1).
- **But judge *things* as they are.** In the same article he distinguishes judging *persons* from judging *things* (ad 2). When safety is at stake, a clinician must assess facts coolly: the bruise, the plan, the missed medication. Charity about motives and realism about risk belong together.

**'Judge not.'** Does Matthew 7:1 forbid assessment? No. It forbids **rash judgement**: assuming a moral fault without sufficient grounds (CCC 2477). A formulation is the opposite of that. It takes trouble, seeks causes, holds its conclusions loosely, and exists to help.

**And the assessor is assessed.** St Paul says that God alone will bring to light 'the counsels of the hearts' (1 Cor 4:5). That is a comfort to a client who has been misjudged, and a warning to anyone who writes reports.`,
 terms:[["Secret of the heart","Inner thought and will, known directly only by God and disclosed freely by the person."],["Rash judgement","Assuming another's moral fault without sufficient reason (CCC 2477)."],["Person","An individual of a rational nature; what is most perfect in nature (ST I q.29)."]],
 read:"ST I q.57 a.4; ST II-II q.60 a.2–4; ST I q.29 a.3; CCC 1700–1706, 2477–2478"},
terms:[["Referral question","The specific question an assessment is asked to answer."],["Multi-method assessment","Using several kinds of source so that errors don't all run the same way."],["Semi-structured interview","Set questions with freedom to follow up."],["Mental status examination","A structured description of a person's present mental state."],["Mood and affect","What the person reports feeling; what the observer sees."],["Insight","Awareness of one's own difficulties and their nature."],["Case formulation","A hypothesis about the causes and maintenance of one person's problems."],["Perpetuating factor","What keeps a problem going; often the target of treatment."],["Cultural Formulation Interview","DSM-5-TR questions about the client's own understanding of the problem."]],
sources:`American Psychiatric Association (2022) *Diagnostic and Statistical Manual of Mental Disorders*. 5th edn, text revision. Washington, DC: APA.

Foxcroft, C. & de Kock, F. (eds) (2023) *Introduction to Psychological Assessment in the South African Context*. 6th edn. Cape Town: Oxford University Press Southern Africa.

Poston, J.M. & Hanson, W.E. (2010) Meta-analysis of psychological assessment as a therapeutic intervention. *Psychological Assessment*, 22(2), 203–212. doi:10.1037/a0018679.`,
mem:{keys:[["The five Ps","Presenting, predisposing, precipitating, perpetuating, protective"],["MSE","Describe what you see now, not what you conclude"],["Aquinas","We know others' minds through effects; only God knows the heart (I q.57 a.4)"]],
 cards:[["How does a formulation differ from a diagnosis?","A diagnosis says what the problem shares with others'; a formulation explains why this person has it now and what keeps it going."],["What is the difference between mood and affect?","Mood is what the person reports; affect is what the observer sees."],["Does asking about suicide put the idea in someone's head?","No. It shows that the subject can be spoken about and is part of safe assessment."],["How may we know another's thoughts, according to Aquinas?","By their effects (acts, face, pulse); only God knows them directly in the mind (ST I q.57 a.4)."]]}});

L({id:"tx-psychometrics", title:"Psychometrics: reliability, validity and norms", refs:"Cronbach & Meehl (1955) · Cholera et al. (2014) · ST I q.87 a.1", mins:23,
outcomes:["Explain classical test theory and the standard error of measurement","Describe the kinds of reliability and what each controls","Explain validity as evidence for the use of a score","Interpret norms, standard scores and percentiles","Explain sensitivity, specificity and predictive value with South African data","Explain Aquinas's principle that powers are known through acts"],
sections:[
 {h:"Every score contains error", body:`**Classical test theory** starts from one line: **observed score = true score + error**. Weigh yourself three times and you'll get three slightly different numbers. A person's test score also moves with tiredness, luck, mood, noise and the particular items chosen.

**Reliability** is the share of the differences between people's scores that is *not* error. It runs from 0 to 1. Tests used to make decisions about individuals should usually reach .90; for group research .70 is often accepted.

Reliability lets us say how far to trust one score. The **standard error of measurement** (SEM) for an IQ-type scale (SD 15) with a reliability of .95 is about 3.4 points. So an observed 100 is best reported as 'about 93 to 107' (95% confidence). With a reliability of .90 the band widens to roughly 91 to 109. A report that gives a bare number is hiding something.`},
 {h:"Kinds of reliability", body:`- **Test–retest**: the same people, twice. It controls error from *time*. Expect it for stable traits, not for mood.
- **Parallel forms**: two equivalent versions. It controls error from the *items chosen*.
- **Internal consistency**: do items that should measure one thing hang together? Usually reported as **Cronbach's alpha**, or increasingly **omega**. Beware: alpha rises simply with more items, and a very high value may mean that you asked the same question ten times.
- **Inter-rater**: do two judges agree? **Cohen's kappa** corrects for agreement by chance.

Reliability is **necessary but not sufficient**. A scale that always reads 5 kg too heavy is perfectly reliable and wrong.`},
 {h:"Validity: what does the score mean?", body:`We say loosely that 'this test is valid'. Strictly, **validity** belongs to an *interpretation* or *use* of a score, for certain people, for a certain purpose. A maths test in English may be valid for maths among English speakers and largely a test of English for others.

Evidence comes from several directions.

- **Content**: do the items cover the whole field? Experts judge.
- **Criterion**: does the score relate to something that matters, now (**concurrent**) or later (**predictive**)?
- **Construct** (Lee Cronbach and Paul Meehl, 1955): does it behave as theory says it should? It should correlate with measures of the same thing (**convergent**) and not with measures of different things (**discriminant**). Construct validity is never 'finished'. It is a programme of research.
- **Factor structure**: do the items group as they should?
- **Consequences**: what happens to people because the test is used? Samuel Messick argued that this belongs to validity too. **Contested**, and hard to dismiss in South Africa.

**Face validity**, merely *looking* right, isn't evidence at all, though it affects cooperation.`},
 {h:"Norms and scores", body:`A raw score of 34 means nothing until it's compared.

- **Norm-referenced**: compared with other people. **Criterion-referenced**: compared with a standard ('can do long division').
- A **z-score** says how many standard deviations you are from the mean. **T-scores** have a mean of 50 and SD of 10. **IQ-type scores** have a mean of 100 and SD of 15. **Stanines** run from 1 to 9.
- A **percentile rank** of 84 means that you scored as well as or better than 84% of the norm group. It isn't 84%.

The crucial question is always *which people?* Norms get old: average IQ scores rose through the twentieth century (the **Flynn effect**), so an old test flatters. And norms from Minneapolis may mislead in Mamelodi. The next lesson is about that.`},
 {h:"Screening: why most positives can be wrong", kind:"ev", body:`**Sensitivity** is the proportion of people *with* the condition whom a test detects. **Specificity** is the proportion *without* it whom the test correctly clears.

In a Johannesburg clinic, 397 patients completed the **PHQ-9** and a full diagnostic interview. At the usual cut-off of 10, sensitivity was 78.7% and specificity 83.4%, and 11.8% of patients really had depression (Cholera et al., 2014). It sounds good. Now work it through for 1,000 such patients:

- 118 are depressed; the test finds about **93** and misses 25.
- 882 are not; the test wrongly flags about **146**.
- So of 239 who screen positive, only 93, or **39%**, are depressed (**positive predictive value**).
- Of those who screen negative, about **97%** are truly well (**negative predictive value**).

A positive screen therefore means 'look more closely', never 'diagnosed'. And the rarer the condition, the more false alarms. This is the **base-rate** effect. Forgetting it is one of the commonest errors in all of health care.`},
 {h:"Read a test like a critic", kind:"pr", body:`Before trusting any questionnaire, including the ones on Instagram, ask:

- What exactly is it for, and for *whom*?
- How large and how similar to this person was the norm group? When was it collected?
- What is its reliability, and so its band of error?
- What evidence links the score to real life?
- Who gains from my believing it?

Try these five on the Myers-Briggs type indicator, or on any 'What is your attachment style?' quiz.`},
 {h:"The Thomistic lens", kind:"th", body:`Psychometrics rests on an old principle. We can't see a person's intelligence or courage. We see what they *do*, and reason back. Aquinas says that everything is knowable 'so far as it is in act'. Powers are known by their acts, and acts by their objects (ST I q.87 a.1; q.77 a.3). A test item is a small, standard occasion for an act. The principle also sets a limit. A few acts, on one morning, in one language, are thin evidence for a power, and no evidence of its *absence*.`}
],
theo:{h:"Measure, number and the worth of a person", body:`**A God of measure.** 'Thou hast ordered all things in measure, and number, and weight' (Wisdom 11:21, Douay-Rheims). Medieval Christians loved this verse. Because the world comes from a wise Creator, it is orderly, and counting it isn't irreverent. A Catholic has no quarrel with statistics.

**Quantity of what?** Aquinas distinguishes the *quantity* of a body from the 'quantity' of a perfection, how fully a power or virtue is possessed (ST I q.42 a.1 ad 1). We may speak of 'more' or 'less' understanding or patience without imagining that these are stuff in a jar. That is a useful warning against **reification**, the mistake of thinking that because we have a number, 'IQ' must be a *thing* in the head.

**What can never be measured.** People differ greatly in talents, and Aquinas doesn't pretend otherwise. They don't differ in **dignity**. That rests on what a human being *is*: a creature with a rational soul, made in God's image and called to friendship with him (CCC 1700, 1934). The image is present, he says, in everyone, 'inasmuch as man possesses a natural aptitude for understanding and loving God' (ST I q.93 a.4). It is there in the person with profound intellectual disability, the infant, and the old man who no longer knows his daughter. No score subtracts from it.

**The talents.** In the parable (Matthew 25:14–30) servants get five, two and one 'according to his proper ability'. The master doesn't ask why the second didn't earn five more. He praises the first two in *identical words*. What is judged is faithfulness with what was given. An assessment is good when it helps a person find out what they've been given, and what stands in the way of using it.`,
 terms:[["Known through its act","Powers are known by what they do, and acts by their objects."],["Reification","Treating an abstraction or a score as if it were a thing."],["Image of God","The human aptitude to know and love God; the ground of dignity."],["Dignity","The unearned worth every person has by nature and calling."]],
 read:"ST I q.87 a.1; ST I q.77 a.3; ST I q.93 a.4; CCC 356–357, 1700, 1934–1937"},
terms:[["True score","The score a person would average over endless testings."],["Standard error of measurement","The typical spread of observed scores around the true score."],["Cronbach's alpha","An index of internal consistency; it rises with test length."],["Cohen's kappa","Agreement between raters, corrected for chance."],["Construct validity","Evidence that scores behave as the theory of the construct predicts."],["Convergent and discriminant evidence","Relates to similar measures; doesn't relate to different ones."],["Percentile rank","Percentage of the norm group at or below a score."],["Sensitivity and specificity","Proportion of true cases detected; proportion of non-cases cleared."],["Positive predictive value","The chance that a positive result is correct; it depends on the base rate."],["Base rate","How common a condition is in the group being tested."]],
sources:`Cholera, R. et al. (2014) Validity of the Patient Health Questionnaire-9 to screen for depression in a high-HIV burden primary healthcare clinic in Johannesburg, South Africa. *Journal of Affective Disorders*, 167, 160–166. doi:10.1016/j.jad.2014.06.003. (Predictive values are Anima's calculation from the published figures.)

Cronbach, L.J. & Meehl, P.E. (1955) Construct validity in psychological tests. *Psychological Bulletin*, 52(4), 281–302.

Foxcroft, C. & de Kock, F. (eds) (2023) *Introduction to Psychological Assessment in the South African Context*. 6th edn. Cape Town: Oxford University Press Southern Africa.

Kroenke, K., Spitzer, R.L. & Williams, J.B.W. (2001) The PHQ-9. *Journal of General Internal Medicine*, 16(9), 606–613. doi:10.1046/j.1525-1497.2001.016009606.x.`,
mem:{keys:[["Test theory","Observed = true + error; report a band, not a bare number"],["Validity","Belongs to the use of a score, not to the test"],["Johannesburg PHQ-9","Only about 39% of positive screens were truly depressed"]],
 cards:[["Can a test be reliable but not valid?","Yes. A scale that always reads 5 kg too heavy is consistent and wrong."],["What does positive predictive value depend on besides accuracy?","The base rate: the rarer the condition, the more positives are false alarms."],["What does a percentile rank of 84 mean?","The person scored as well as or better than 84% of the norm group."],["On what does a person's dignity rest?","On human nature and its calling, the aptitude to know and love God; never on a score (ST I q.93 a.4)."]]}});

L({id:"ass-testing", title:"Testing in South Africa: intelligence, personality and fairness", refs:"Shuttleworth-Edwards et al. (2004) · Employment Equity Act s 8 · Laher et al. (2024) · ST II-II q.58 a.1; q.63", mins:23,
outcomes:["Describe the main theories and tests of intelligence and their uses","Compare objective and projective personality measures","Recount how tests were misused in South Africa","Distinguish bias, fairness and equivalence, and explain the role of quality of education","State the current law, including the change of January 2025","Apply Aquinas's account of justice and respect of persons to testing"],
sections:[
 {h:"Intelligence and its tests", body:`**What is it?** Charles Spearman (1904) noticed that people who do well on one mental test tend to do well on others, and proposed a **general factor, g**. Raymond Cattell separated **fluid intelligence** (reasoning about something new) from **crystallised intelligence** (knowledge built up through learning). The **Cattell–Horn–Carroll** (CHC) model, now the standard, places *g* above a handful of broad abilities: reasoning, comprehension-knowledge, visual processing, working memory, processing speed and others.

**Individual tests.** The **Wechsler scales** (WAIS for adults, WISC for children) give a full-scale score and index scores such as verbal comprehension, working memory and processing speed. They are used to identify intellectual disability and giftedness, to clarify learning problems and to assess brain injury. The *pattern*, and how a person works, often says more than the total.

**Non-verbal tests** such as Raven's Matrices were meant to be 'culture-free'. They aren't. Reasoning about abstract patterns on paper is itself a schooled skill. The honest aim is **culture-reduced**.`},
 {h:"Personality and other measures", body:`**Self-report ('objective') inventories** have fixed questions and scoring.

- The **MMPI** family screens for psychopathology and has **validity scales** that detect careless, defensive or exaggerated answering.
- **Big Five** measures (such as the NEO) describe normal personality.
- The **South African Personality Inventory (SAPI)** project worked the other way round. It began from how people describe one another in all eleven official spoken languages, and found a structure in which **social-relational** traits have much more weight than in Western models.

**Projective tests** ask for a response to something ambiguous: an inkblot (**Rorschach**), a picture (**TAT**), a drawing. The hope is to get past conscious control. The problems are weak reliability and validity for many of the traditional interpretations. Some Rorschach scores have support; most drawing 'signs' don't. They can open a conversation. They shouldn't close a case.

**Neuropsychological tests** examine attention, memory, language and executive function after injury or in dementia.`},
 {h:"A history to know", body:`Testing in South Africa was never innocent. In the 1920s and 1930s tests made and normed on white, schooled, English- or Afrikaans-speaking people were given to Black children with little schooling, and low scores were read as inborn inferiority. **M.L. Fick** drew that conclusion. **Simon Biesheuvel**, in *African Intelligence* (1943), answered that the environments weren't comparable, so neither were the scores. The conclusion had political uses, though, and it survived. Under apartheid tests were used to sort people for jobs reserved by race.

By the early 1990s some trade unions wanted psychological testing banned. The new democracy chose to *regulate* it instead.

Remember this history when a test result seems to confirm what powerful people already believe. The numbers weren't lies. The *inference* was false.`},
 {h:"Bias, fairness and the schooling effect", kind:"ev", body:`Three words are often confused.

- **Bias** is a technical fault: a score means different things for people from different groups who have the same ability. It can be tested statistically.
- **Equivalence** (or invariance) is evidence that a test measures the *same thing, on the same scale*, across groups or languages. Translation alone doesn't secure it.
- **Fairness** is a judgement about *use*: are people treated justly by the decisions made with it?

**A landmark South African finding.** Ann Shuttleworth-Edwards and colleagues (2004) gave the WAIS-III in English to young adults grouped by first language and by *quality of education*. Black African first-language speakers with **advantaged** schooling scored on a par with white English speakers and with American norms. Those from **disadvantaged** schools scored significantly lower. What looked like a racial difference was largely a difference in *schooling*. Without norms that take account of this, a healthy graduate of a poor school may be diagnosed with brain damage.`},
 {h:"The law now", kind:"cl", body:`**Employment Equity Act 55 of 1998, section 8.** Psychological testing and similar assessment of an employee (or applicant) is prohibited unless the test

- has been scientifically shown to be **valid and reliable**;
- can be applied **fairly** to all employees; and
- is **not biased** against any employee or group.

**This changed recently.** A fourth requirement, certification by the HPCSA, was **deleted with effect from 1 January 2025** by the Employment Equity Amendment Act 4 of 2022. Older textbooks and notes still list it. The duty of fairness hasn't gone. The burden of showing it now rests even more squarely on whoever uses the test.

**The HPCSA** still *classifies* instruments as psychological tests or not, and only registered practitioners may use classified tests, within their scope. Judging a test's *quality* is a different matter. Since 2022 **Assessment Standards South Africa (ASSA)**, an independent body, has reviewed tests against published standards (Laher et al., 2024).

**In practice**: choose the least biased tool available; test in the language the person thinks in; use local or stratified norms; report limitations plainly; and never let a score alone decide someone's schooling or job.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas defines justice as the habit by which one 'renders to each one his due by a constant and perpetual will' (ST II-II q.58 a.1). Notice *constant*: one careless report is one too many. Distributive justice gives shares in proportion to a *relevant* ground. To give a post to the person able to do it is just. To let an irrelevant feature decide is the vice he calls **respect of persons** (ST II-II q.63 a.1). A biased test commits that vice by machinery, whatever its user intends.`}
],
theo:{h:"Respect of persons: an ancient word for discrimination", body:`**The vice.** In older English 'respect of persons' doesn't mean respecting people. It means *favouritism*: looking at the *who* where only the *what* should count. Aquinas gives an example. To promote someone to a teaching post because he has the knowledge is to consider the due cause. To promote him because he is rich, or is Peter or Martin, is respect of persons (ST II-II q.63 a.1). It is a sin **against justice**, since it takes from someone what was owed.

**Scripture is blunt.** St James describes a church where the man with the gold ring gets a good seat and the poor man is told to stand, and says: 'if you have respect to persons, you commit sin' (James 2:9, Douay-Rheims). St Peter had to learn it: 'God is not a respecter of persons' (Acts 10:34).

**The Church on race.** The Catechism teaches that every form of social or cultural discrimination in fundamental personal rights, on grounds of sex, race, colour, social condition, language or religion, must be curbed as incompatible with God's design (CCC 1935). In 1957 South Africa's Catholic bishops called apartheid intrinsically evil. That is a judgement about the *thing itself*, not merely its excesses.

**Equality and difference.** The Catechism holds two truths together (CCC 1934–1937). All have the same nature, origin and dignity. And talents are distributed unequally, so that we need one another and share. *Sinful* inequalities, those made by injustice, are something else, and must be fought. An assessor has to ask of every low score: is this a different gift, or a debt that society owes?

**Restitution.** Justice doesn't end at being sorry. What was taken must be restored as far as possible (ST II-II q.62). For psychology that means building local norms, developing tests in African languages, and training psychologists who can use them.`,
 terms:[["Justice","The constant will to give each person what is due."],["Distributive justice","Fair sharing of common goods and burdens, in proportion to relevant grounds."],["Respect of persons","Deciding by who someone is rather than by the relevant cause; favouritism."],["Restitution","Restoring what was unjustly taken or withheld."]],
 read:"ST II-II q.58 a.1; ST II-II q.61 a.1; ST II-II q.63 a.1; ST II-II q.62 a.1–2; CCC 1934–1938"},
terms:[["General factor (g)","What different mental tests have in common (Spearman)."],["Fluid and crystallised intelligence","Reasoning with the new; knowledge gained through learning."],["CHC model","The leading hierarchical model of cognitive abilities."],["Validity scales","Scales that detect careless or distorted responding."],["Projective test","A test inviting a response to ambiguous material."],["Test bias","A score that systematically misrepresents a group's standing."],["Measurement equivalence","Evidence that a test works the same way across groups."],["Quality of education effect","Differences in schooling that produce differences in scores."],["Test classification","The HPCSA's decision that an instrument is a psychological test and who may use it."]],
sources:`Employment Equity Act 55 of 1998, s 8, as amended by the Employment Equity Amendment Act 4 of 2022 (in force 1 January 2025).

Foxcroft, C. & de Kock, F. (eds) (2023) *Introduction to Psychological Assessment in the South African Context*. 6th edn. Cape Town: Oxford University Press Southern Africa.

Fetvadjiev, V.H. et al. (2015) The South African Personality Inventory (SAPI). *Psychological Assessment*, 27(3), 827–837.

Laher, S. et al. (2024) Ensuring ethical test use in South Africa: the role of Assessment Standards South Africa. *African Journal of Psychological Assessment*, 7, a167. doi:10.4102/ajopa.v7i0.167.

Shuttleworth-Edwards, A.B. et al. (2004) Cross-cultural effects on IQ test performance. *Journal of Clinical and Experimental Neuropsychology*, 26(7), 903–920. doi:10.1080/13803390490510824.

Southern African Catholic Bishops' Conference (1957) *Statement on Apartheid*. Pretoria: SACBC.`,
mem:{keys:[["2004 finding","With advantaged schooling, Black and white South Africans scored alike on the WAIS-III"],["The law since 2025","Valid, reliable, fair, unbiased; HPCSA certification no longer required"],["Respect of persons","Deciding by who, not by the relevant cause (II-II q.63)"]],
 cards:[["What did Shuttleworth-Edwards et al. (2004) show?","Quality of education, not race, accounted for much of the difference in WAIS-III scores in South Africa."],["What changed in section 8 of the Employment Equity Act on 1 January 2025?","The requirement that tests be certified by the HPCSA was deleted; validity, reliability, fairness and absence of bias remain."],["How do bias and fairness differ?","Bias is a technical fault in what a score means; fairness is a judgement about how it is used."],["What is 'respect of persons' in Aquinas?","Deciding by an irrelevant fact about who someone is rather than by the due cause; a sin against justice."]]}});

L({id:"ass-judgement", title:"Clinical judgement and its errors", refs:"Meehl · Grove et al. (2000) · Regier et al. (2013) · ST II-II q.49; q.60 a.2–3", mins:21,
outcomes:["Explain why clinical judgement goes wrong, using heuristics and biases","Compare clinical with statistical prediction","Evaluate the reliability and validity of psychiatric diagnosis","Discuss categorical and dimensional models","Apply practical safeguards to judgement","Use Aquinas's parts of prudence as a checklist for good judgement"],
sections:[
 {h:"Experts are human", body:`Clinicians decide under uncertainty, quickly, about people they want to help. The mind copes by using **heuristics**, mental shortcuts that usually work and sometimes mislead.

- **Confirmation bias**: having guessed 'borderline' in ten minutes, we notice everything that fits.
- **Anchoring**: the referral letter's word sticks.
- **Availability**: after one tragic suicide, risk seems to be everywhere; after a quiet year, nowhere.
- **Representativeness**: she *seems* like a typical case, so we forget how rare the condition is (**base-rate neglect**).
- **Overshadowing**: once someone has a diagnosis of schizophrenia or intellectual disability, new symptoms, even a broken bone, are put down to it.
- **Hindsight bias**: afterwards it all looks obvious.
- **Fundamental attribution error**: we explain the late client by his character and our own lateness by the traffic.

Experience helps less than we'd hope, because feedback is poor. A surgeon sees the bleeding. A psychologist rarely learns what became of the person who didn't come back. **Confidence grows with experience faster than accuracy does.**`},
 {h:"Clinical or statistical prediction?", kind:"ev", body:`In 1954 **Paul Meehl** asked an uncomfortable question. When we must predict something (relapse, violence, success in training), who does better: an expert combining the information in the head, or a simple formula combining the *same* information?

A later meta-analysis of studies of human health and behaviour found that formulas were on average about **10% more accurate**. They were clearly better in 33–47% of studies, and clinicians were clearly better in only 6–16% (Grove et al., 2000). Oddly, clinicians did relatively *worse* when they had interview data.

**Why?** Formulas are consistent. They weigh the same facts the same way on Friday afternoon as on Monday morning.

**What it doesn't mean.** Formulas can't build trust, notice what nobody thought to measure, or decide what is *worth* predicting. They're only as fair as the data behind them: an algorithm trained on an unjust past will repeat it, at speed. The lesson is to use structured tools *in* judgement, not in place of it.`},
 {h:"Diagnosis under the microscope", body:`Diagnosis has real uses: communication, research, access to treatment, and often relief ('It has a name'). It also has real weaknesses.

**Reliability.** In the DSM-5 field trials two clinicians separately interviewed the same patients. Of 23 diagnoses studied, 5 had very good agreement, 9 good, 6 questionable and 3 unacceptable (Regier et al., 2013). Post-traumatic stress disorder did well. Major depressive disorder, surprisingly, fell in the *questionable* range.

**Validity.** Two people can both have major depression and share only one symptom. Many people meet criteria for several disorders at once (**comorbidity**), which may mean that the borders are drawn in the wrong places. **Dimensional** models describe *how much* rather than *whether*. The ICD-11's approach to personality disorder now works mainly by severity.

**Labels stick.** In 1973 **David Rosenhan** reported that sane volunteers who claimed to hear voices were admitted to hospital and kept there for weeks. The study became a legend. A later investigation by the journalist Susannah Cahalan raised serious doubts about whether parts of it were true. The lesson about labels is reasonable on other grounds. The lesson about *famous studies* is just as useful.`},
 {h:"Safeguards that work", kind:"pr", body:`- **Write your hypothesis down, then list what would prove it wrong.** Go and look for that first.
- **Consider the opposite.** Force yourself to argue for one other explanation.
- **Ask the base rate**: how common is this, here, among people like this?
- **Use a checklist** or a structured tool for things that must not be missed: suicide, violence, abuse, substance use, medical causes.
- **Delay the label.** 'Provisional' is an honourable word.
- **Get another pair of eyes**: supervision, peer consultation, a second rater.
- **Measure outcomes**, so that you learn whether you were right.

**Try it.** Think of someone you've recently judged. What did you see, and what did you *infer*? Write down two other explanations that fit what you saw.`},
 {h:"The limits of prediction", kind:"cl", body:`Families and courts ask, 'Is he dangerous?' 'Will she try again?' For *individuals* and *rare events*, no method predicts well. Suicide risk scales miss many people who later die, and flag many who don't. So good practice has moved from *predicting* to **understanding and planning**: what drives the danger, what lessens it, what we will do together this week.

Say what you don't know. 'I can't predict this with certainty; here is what I'm concerned about, and here is the plan' is more honest, and safer, than 'low risk' in a box.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas lists three ways in which judgement goes wrong (ST II-II q.60 a.2): when it lacks **justice** (we want it to be true), when it lacks **authority** (it isn't ours to make), and when 'the reason lacks certainty', as when someone judges 'without any solid motive' about what is doubtful or hidden. This last he calls **rash judgement**. Asked where suspicion comes from, he answers that when we dislike someone 'slight indications' are enough, 'because everyone easily believes what he desires' (q.60 a.3). It is as neat a description of confirmation bias as one could wish.`}
],
theo:{h:"Prudence: the virtue of good judgement", body:`Rules can't decide particular cases, because particular cases are endless. What decides well is a *person* formed to see truly and choose rightly. Aquinas calls this virtue **prudence**, 'right reason applied to action' (ST II-II q.47 a.2). It isn't caution, and it isn't cunning.

**Its three acts** (q.47 a.8): **take counsel** (inquire), **judge** what you have found, and **command** (act on it). A clinician can fail at any of them: by asking too little, concluding badly, or knowing what to do and not doing it. The third is the chief act.

**Its eight parts** (qq.48–49) make a checklist for every case conference:

- **Memory**: an honest record of what has happened before.
- **Understanding**: a true grasp of the facts of *this* case.
- **Docility**: readiness to be taught. 'In matters of prudence man stands in very great need of being taught by others' (q.49 a.3). That is the charter of supervision.
- **Shrewdness**: a quick, sound guess when there's no time.
- **Reasoning**: moving well from what is known to what isn't.
- **Foresight**: where will this lead?
- **Circumspection**: does a good plan suit *these* circumstances?
- **Caution**: what evil could come mixed with this good?

**The exceptional case.** Aquinas adds a small virtue called **gnome**: the ability to judge what the ordinary rules didn't foresee, by higher principles (q.51 a.4). It isn't permission to ignore rules. It belongs to people who know them so well that they can see the reason behind them.

**Grace.** The Holy Spirit's gift of **counsel** perfects prudence (q.52). Hence an old custom that costs nothing: before a hard decision, stop, and ask for light.`,
 terms:[["Prudence","Right reason applied to action; the virtue that directs the others."],["Docility","Willingness to learn from others; a part of prudence."],["Circumspection","Attention to the circumstances of the particular case."],["Gnome","Sound judgement in cases the ordinary rules don't cover."],["Gift of counsel","The Holy Spirit's help in deciding what to do."]],
 read:"ST II-II q.47 a.2, a.8; ST II-II q.48–49; ST II-II q.51 a.4; ST II-II q.60 a.2–3; CCC 1806"},
terms:[["Heuristic","A mental shortcut that is usually useful and sometimes misleading."],["Confirmation bias","Seeking and noticing what supports one's belief."],["Diagnostic overshadowing","Attributing new symptoms to an existing diagnosis."],["Base-rate neglect","Ignoring how common something is."],["Actuarial (statistical) prediction","Prediction by a fixed rule derived from data."],["Comorbidity","Having two or more disorders together."],["Categorical and dimensional models","Disorder as present or absent; or as a matter of degree."],["Kappa","Agreement between raters beyond chance."],["Structured professional judgement","Expert judgement guided by an evidence-based checklist."]],
sources:`Cahalan, S. (2019) *The Great Pretender*. New York: Grand Central.

Dawes, R.M., Faust, D. & Meehl, P.E. (1989) Clinical versus actuarial judgment. *Science*, 243(4899), 1668–1674. doi:10.1126/science.2648573.

Grove, W.M. et al. (2000) Clinical versus mechanical prediction: a meta-analysis. *Psychological Assessment*, 12(1), 19–30.

Regier, D.A. et al. (2013) DSM-5 field trials in the United States and Canada, Part II. *American Journal of Psychiatry*, 170(1), 59–70. doi:10.1176/appi.ajp.2012.12070999.

Rosenhan, D.L. (1973) On being sane in insane places. *Science*, 179(4070), 250–258.`,
mem:{keys:[["Meehl's question","Formulas match or beat clinicians; about 10% more accurate on average"],["Best safeguard","Write what would prove you wrong, and look for it first"],["Prudence","Take counsel, judge, command; docility is one of its parts"]],
 cards:[["What is diagnostic overshadowing?","Putting new symptoms down to an existing diagnosis instead of investigating them."],["What did Grove et al. (2000) find about clinical and mechanical prediction?","Mechanical prediction was about 10% more accurate on average and rarely worse."],["What are the three acts of prudence?","To take counsel, to judge, and to command, which is the chief act (ST II-II q.47 a.8)."],["Which part of prudence supports the practice of supervision?","Docility, readiness to be taught by the experienced (ST II-II q.49 a.3)."]]}});

L({id:"tx-ethics", title:"Professional ethics and the law in South Africa", refs:"Health Professions Act 56 of 1974 · HPCSA ethical rules · POPIA · ST II-II q.58; q.110", mins:24,
outcomes:["Explain how psychology is regulated and what 'scope of practice' means now","State the main ethical duties of psychologists under the HPCSA rules","Explain valid informed consent and its elements","Explain the rules on multiple relationships and sexual contact","Relate professional ethics to principles, virtue and natural law"],
sections:[
 {h:"Who regulates psychology", body:`The [[hpcsa|Health Professions Council of South Africa]] (HPCSA) works under the **Health Professions Act 56 of 1974**. Its **Professional Board for Psychology** sets standards for training, keeps the register, publishes rules, and investigates complaints. No one may practise psychology for gain without being registered.

**The register** includes **psychologists** (in categories such as clinical, counselling, educational, industrial, research, neuropsychology and forensic), **registered counsellors**, **psychometrists**, interns and students. The usual route to clinical psychology is an accredited master's degree, an internship, a year of community service and the board examination.

**Scope of practice: a cautionary tale.** Detailed regulations of 2011 set out what each category may do. In 2016 a court order, agreed between the parties, declared them invalid because the *process* of making them was flawed, and gave 24 months to correct it. Draft replacements appeared in 2018 and were dropped in 2019. The Minister stated then that the **2008 regulations (R.993)** remain in force. The question matters for medical-scheme payments and careers. Check the Board's current notices before relying on any summary, including this one.`},
 {h:"The rules", kind:"cl", body:`The **Ethical Rules of Conduct** (2006, amended since) apply to all registered professions, and an annexure sets out rules for psychology. In summary:

- **Competence.** Work only within the limits of your education, training and supervised experience. Keep learning; in emergencies help, then hand over.
- **Informed consent** before assessment, therapy or research, in writing, in language the person understands.
- **Confidentiality**, with explained limits.
- **Assessment.** Use suitable, current instruments; explain results; keep test materials secure; don't give raw data to people unqualified to read it.
- **Avoiding harm and exploitation**, including over fees.
- **Records** that are accurate, secure and kept long enough. HPCSA guidance is at least six years after the file goes dormant and, for children, until they turn 21.
- **Ending well.** Stop when therapy isn't helping. Don't abandon people. Prepare, and refer.
- **Research**: ethics approval, no deception about serious risks, debriefing.
- **Honesty in public**: no false claims, no testimonials from clients.`},
 {h:"Informed consent", body:`Consent isn't a signature. It is a *process*, and it is valid only if four things are true:

- **Capacity**: the person can understand, weigh and decide.
- **Information**: the nature, purpose, risks, benefits, alternatives, costs and limits of confidentiality, in plain words.
- **Voluntariness**: no pressure, open or hidden. Think of the student 'volunteering' for her own lecturer's study.
- **Expression**: agreement is given, and can be withdrawn.

**Children** give **assent**: they're told in their own terms and asked, while a parent or guardian gives permission. The Children's Act 38 of 2005 gives older children more say in some matters. Know the rule for *your* setting.

**In a language they understand.** An isiZulu-speaking grandmother nodding at an English form hasn't consented. Ask her to tell you, in her words, what she has agreed to.`},
 {h:"Boundaries", kind:"cl", body:`A **multiple relationship** is one in which you are, or soon will be, something else to the client as well: friend, employer, relative, business partner, fellow parishioner. It isn't always wrong. It is wrong when it could cloud your judgement or exploit the person. In a small town or parish it may be unavoidable. Then talk about it openly, set clear limits, and consult.

**Sexual contact** with a current client is prohibited absolutely. So is contact with a client's close relatives or partner. With a former client it is forbidden for at least **24 months** after the professional relationship ends, and even then the psychologist must be able to show that there was no exploitation. Nor may a psychologist take a former sexual partner as a client. Why so strict? Because consent given inside such an imbalance of power, need and trust isn't free.

**Boundary crossings and violations.** Accepting a small gift of home-made jam may respect the person and the culture. Accepting money isn't the same. Ask: *Whose need is this serving? Would I be content to tell my supervisor?*`},
 {h:"Questions students ask", kind:"pr", body:`- *Can I counsel friends?* Be a friend. Listen, stay, help them to find help. Don't be their therapist, and don't present yourself as one.
- *Can I post about a client if I change the name?* No. Details identify people, and South Africa is smaller than it looks.
- *Can I use a psychological test in my research?* Only within the rules for classified tests, with ethics approval and a registered supervisor.
- *May I pray with a client?* Only at the client's wish, within your competence, serving *their* need, and discussed with your supervisor. Never as pressure.
- *I saw a colleague do wrong. What now?* If safe, speak to them first. If it is serious or continues, report it.

**Write your own code.** In five sentences, say what kind of professional you intend to be. Keep it. Read it again in ten years.`},
 {h:"The Thomistic lens", kind:"th", body:`Codes tell us the least we may do. Aquinas asks what makes the *doer* good. **Justice** is a constant will to give each one what is due (ST II-II q.58 a.1), and a client is due competence, truth and freedom. **Truthfulness** is owed too. For Aquinas every lie is wrong, since words are 'naturally signs of intellectual acts' (ST II-II q.110 a.3), though he allows that one may prudently keep silent about the truth. **Temperance** guards boundaries before temptation arrives. A person who has these virtues seldom needs the rule book, and is glad it exists for the bad days.`}
],
theo:{h:"Why should I be good? Four answers and one foundation", body:`Ethics courses offer several theories. Each sees something true.

- **Duty** (Kant): treat persons as ends, never merely as means. *It protects the one from the many.*
- **Consequences** (Mill): do what brings the most good. *It reminds us that results matter.*
- **Four principles** (Beauchamp and Childress): autonomy, beneficence, non-maleficence, justice. *They are practical and widely shared, but they don't say what to do when they conflict.*
- **Ubuntu**: I am through others; do what builds community. *It corrects a lonely individualism.*

**Natural law and virtue** give these a foundation. Aquinas holds that reason can grasp what human beings *are for*. The first precept is that 'good is to be done and pursued, and evil is to be avoided' (ST I-II q.94 a.2), and particular goods follow from our nature: life, family, truth, society. So:

- **Autonomy** is precious because freedom is how a rational creature reaches the good. It isn't the *source* of the good.
- Some acts are always wrong, whatever the benefit, because they contradict the good of the person (I-II q.18; CCC 1756). Sexual exploitation of a client is one.
- Rules serve persons. Virtue makes them second nature.

**Conscience** is reason judging a particular act (ST I q.79 a.13). It must be followed, *and* it must be formed (CCC 1783, 1790). That matters in a pluralist profession. A Catholic psychologist may not be asked to act against conscience. But conscience doesn't license contempt, abandonment or deceit. One explains early, courteously, and helps the client to find care. The laws and guidelines on conscientious refusal differ by issue, so know them.

**The oldest summary**: 'All things therefore whatsoever you would that men should do to you, do you also to them' (Matthew 7:12). Imagine yourself on the other chair.`,
 terms:[["Natural law","The rational creature's share in God's wise ordering, known by reason."],["Intrinsically evil act","An act wrong by its object, whatever the intention or result."],["Conscience","Reason's judgement about the goodness of a particular act."],["Truthfulness","The virtue of showing oneself truly in word and deed."]],
 read:"ST I-II q.94 a.2; ST II-II q.58 a.1; ST II-II q.110 a.3; ST I q.79 a.13; CCC 1750–1761, 1776–1794"},
terms:[["Scope of practice","What a category of practitioner is trained and permitted to do."],["Informed consent","Voluntary, informed agreement by someone able to give it."],["Assent","A child's own agreement, alongside a guardian's permission."],["Multiple relationship","Holding a second role with a client."],["Boundary crossing / violation","A departure from usual limits that may be harmless; one that harms or exploits."],["Beneficence and non-maleficence","Doing good; not doing harm."],["Fiduciary relationship","One of trust, in which the stronger party must serve the weaker's interest."],["Unprofessional conduct","Behaviour that breaches the profession's standards and may be disciplined."]],
sources:`Children's Act 38 of 2005.

Department of Health (2019) Government Notice 1169, *Government Gazette* 42702, 13 September [decision not to proceed with the 2018 scope regulations].

Health Professions Act 56 of 1974; Regulations Defining the Scope of the Profession of Psychology, GN R.993 of 16 September 2008.

Health Professions Council of South Africa (2006, as amended) *Ethical Rules of Conduct for Practitioners Registered under the Health Professions Act, 1974* (GN R.717), including the annexure for psychology.

Health Professions Council of South Africa (2022) *Booklet 9: Guidelines on the Keeping of Patient Records*. Pretoria: HPCSA.`,
mem:{keys:[["Valid consent","Capacity, information, voluntariness, expression"],["Former clients","No sexual contact for at least 24 months, and never if exploitative"],["Foundation","Good is to be done and evil avoided (I-II q.94 a.2)"]],
 cards:[["What four things make consent valid?","Capacity, information, voluntariness and expression (which can be withdrawn)."],["Why can't a client validly consent to a sexual relationship with a therapist?","The imbalance of power, need and trust means that consent isn't free; the rules prohibit it absolutely."],["Which scope regulations did the Minister say remained in force in 2019?","The 2008 regulations, R.993, after the 2011 rules were set aside and the 2018 draft was dropped."],["What is the difference between a boundary crossing and a violation?","A crossing departs from usual limits and may be harmless or helpful; a violation harms or exploits."]]}});

L({id:"eth-dilemmas", title:"Confidentiality and ethical dilemmas", refs:"Jansen van Vuuren v Kruger (1993) · Children's Act s 110 · ST II-II q.70 a.1; CCC 2491", mins:21,
outcomes:["Explain why confidentiality matters and where it comes from in South African law","State its main exceptions, including reporting duties","Explain Tarasoff and the unsettled position in South Africa","Use a step-by-step model to reason through a dilemma","Distinguish professional confidentiality from the seal of confession","Apply Aquinas's teaching on secrets and on double effect"],
sections:[
 {h:"Why keep secrets?", body:`Without confidentiality there is no therapy. People tell a psychologist what they haven't told their spouse, on one condition.

In South Africa the duty has several roots:

- the **Constitution** (section 14): the right to privacy;
- the **common law**. In **Jansen van Vuuren v Kruger** (1993) a doctor told two colleagues, during a game of golf, that his patient had HIV. The Appellate Division, then the highest court, held that he had wrongfully breached the patient's confidence. That the listeners were themselves health professionals was no excuse;
- the **National Health Act 61 of 2003** (section 14);
- the **Protection of Personal Information Act 4 of 2013** (POPIA), which treats health information as *special* personal information;
- the **HPCSA rules**.

Confidentiality covers more than the session: whether someone *is* a client, what is on your screen, the voice note, the corridor, the case you tell at supper 'without names'.`},
 {h:"The exceptions", kind:"cl", body:`Confidentiality is strong, not absolute. Information may, and sometimes must, be disclosed:

- **With consent**, in writing and to a named person for a stated purpose.
- **When a law requires it.** Under the **Children's Act 38 of 2005, section 110**, certain professionals, psychologists among them, who conclude on reasonable grounds that a child has been abused or deliberately neglected **must report**. Under the **Sexual Offences Amendment Act 32 of 2007, section 54**, *anyone* who knows of a sexual offence against a child must report it to the police. Older persons and people with mental disability have protections too.
- **When a court orders it.** South African law gives *lawyers* privilege. Psychologists don't have it. One may respectfully object and ask that disclosure be limited, but must obey a final order.
- **To protect someone from serious harm**: the client or others.

**The rule of the minimum.** Disclose only what is needed, only to those who need it. Tell the client first where that is safe. Write down what you did and why.

**Say it at the start.** 'What you tell me stays here, except…' No client should discover the exceptions after having spoken.`},
 {h:"Tarasoff, and the unsettled question", body:`In 1969 Prosenjit Poddar told his psychologist at the University of California that he intended to kill a young woman. The campus police were told, and let him go. *She* wasn't warned. He killed her. Her name was **Tatiana Tarasoff**. In 1976 the Supreme Court of California held that when a therapist knows, or should know, that a patient presents a serious danger to another, there is a **duty to take reasonable care to protect** the intended victim.

**In South Africa** no court has laid down exactly the same duty. The HPCSA rules *permit* disclosure to protect others from harm, and general principles of negligence could make a silent practitioner liable. Lawyers describe it as walking a tightrope: disclose too much and you may breach confidence; too little, and you may have failed to prevent a death. So in practice: assess carefully, consult *at once* with a senior colleague and a legal adviser, act to protect life, and document.`},
 {h:"A way through a dilemma", kind:"pr", body:`A **dilemma** is a conflict between real duties, not a temptation. When you're in one, go step by step:

- **1. Facts.** What do I know, and what am I assuming? Who is affected?
- **2. Name the conflict**, for example privacy against a child's safety.
- **3. Rules.** What do the law and the HPCSA rules say? If they settle it, act.
- **4. Consult** a supervisor, a colleague, an ethics or legal helpline. Never decide alone at eleven at night.
- **5. Options**, at least three. List likely effects on each person.
- **6. Test.** Could I defend this openly? Would I want it done to me? Does any option use an evil means?
- **7. Act**, and write it down.
- **8. Review.** What did I learn, and what should change so that this doesn't happen again?

**Practise on this.** A 16-year-old tells you she's in a relationship with her 24-year-old teacher and begs you to tell no one. Work through the steps. (Step 3 matters. Who has authority over whom, what counts as an offence, and what must be reported?)`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas discusses secrets with a clinician's precision (ST II-II q.70 a.1 ad 2). What is told in **confession** may never be revealed, 'because he knows such things, not as man but as God's minister'. Other secrets are different. Some are such that one is *bound* to make them known, for instance when they threaten the spiritual or bodily harm of a community or a person. Others must be kept, and to betray them would be a breach of faith that not even a superior's command can justify. Two poles, and between them prudence: it is recognisably our modern law.`}
],
theo:{h:"The seal, the secret and the lesser evil", body:`**The seal of confession is absolute.** A priest may not reveal a penitent's sins in words, by hints or by any use of what he learned, 'under very severe penalties', with no exception (CCC 1467). Not to save a life, not to save his own. St John Nepomuk is venerated as a martyr for this silence.

**Why is the psychologist's rule different?** Not because the sacrament is a stricter profession. It is a different *kind* of thing. The penitent speaks to **God**, and the priest hears as God's instrument. The client speaks to a skilled human being who also owes duties to others. So the Catechism teaches that professional secrets must be kept, 'save in exceptional cases' where silence would cause very grave harm that can be avoided only by telling (CCC 2491). A priest who is also a psychologist must make plain which chair he is sitting in.

**May I do evil to prevent a greater evil?** No. St Paul rejects doing evil that good may come (Rom 3:8). What we may sometimes do is act rightly while *foreseeing* harm we don't want. Aquinas treats the classic case, self-defence, by noticing that one act may have two effects, only one of which is intended (ST II-II q.64 a.7). Later writers framed the **principle of double effect**:

- the act itself must be good or neutral;
- the good effect is what is intended;
- the bad effect isn't the *means* to the good;
- there is a proportionately serious reason.

**Applied.** Reporting a child's abuser breaks a confidence, distresses the client and may end the therapy. The act (protecting a child, as the law requires) is good. The distress is foreseen, not wanted. The reason is grave. You may do it, and you must, with sorrow and without guilt.

**Lying to protect?** Aquinas holds that no lie is permitted, though the truth may be prudently hidden (ST II-II q.110 a.3 ad 4). 'I can't discuss who is or isn't a client' is no lie. It's the professional's daily bread.`,
 terms:[["Sacramental seal","The absolute secrecy of confession (CCC 1467)."],["Entrusted secret","A secret received on condition of silence; it binds, but not without limit."],["Double effect","Reasoning about acts with a good intended effect and a foreseen bad one."],["Formal and material cooperation","Sharing another's wrong intention; or assisting without sharing it."]],
 read:"ST II-II q.70 a.1; ST II-II q.64 a.7; ST II-II q.110 a.3; CCC 1467, 1753–1756, 2488–2492"},
terms:[["Confidentiality","The duty not to disclose what is learned in a professional relationship."],["Privilege","A legal right to refuse disclosure even in court; in South Africa it belongs to legal advice."],["Special personal information","POPIA's protected class of data, including health information."],["Mandatory reporting","A legal duty to report certain harms, such as child abuse."],["Duty to protect","The Tarasoff duty to take reasonable care for an identifiable victim."],["Minimum disclosure","Revealing only what is needed, to those who need it."],["Ethical dilemma","A conflict between genuine duties, in which something of value is lost either way."],["Documentation","A contemporaneous record of reasons and actions."]],
sources:`Children's Act 38 of 2005, s 110. Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007, s 54.

Health Professions Council of South Africa (2006, as amended) *Ethical Rules of Conduct* (GN R.717), annexure for psychology.

*Jansen van Vuuren and Another NNO v Kruger* 1993 (4) SA 842 (A); [1993] ZASCA 145.

National Health Act 61 of 2003, s 14. Protection of Personal Information Act 4 of 2013.

Steyn, C.R. Breach of confidentiality and the duty to warn in medical law: examples from clinical psychiatry. *Journal for Juridical Science* (University of the Free State).

*Tarasoff v. Regents of the University of California*, 551 P.2d 334 (Cal. 1976).`,
mem:{keys:[["Exceptions","Consent, law, court order, serious harm; always the minimum"],["Must report","Child abuse (s 110) and sexual offences against children (s 54)"],["Seal and secret","The seal has no exceptions; professional secrets have grave ones (CCC 1467, 2491)"]],
 cards:[["What did Jansen van Vuuren v Kruger decide?","A doctor who disclosed a patient's HIV status to colleagues had wrongfully breached confidence, although they were health professionals too."],["What did Tarasoff establish in California?","A duty to take reasonable care to protect an identifiable person from a patient's serious danger."],["Do South African psychologists have legal privilege?","No. Only lawyers do; a psychologist may object but must obey a final court order."],["What are the four conditions of double effect?","A good or neutral act; the good effect intended; the bad effect not the means; a proportionate reason."]]}});
});
