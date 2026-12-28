A.pack("academy", A => {
/* PSY 302 at degree depth, part 1: CBT and REBT, behavioural activation, exposure, EMDR.
   Trial figures are from the published abstracts; Summa wording from the Benziger translation. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "therapy", quiz:p.quiz || []}, o); };

L({id:"tx-cbt", title:"Cognitive behavioural therapy and REBT", refs:"Beck (1979) · Ellis (1962) · Cuijpers et al. (2023) · ST I q.81 a.3; I-II q.44 a.2", mins:24,
outcomes:["Trace CBT from behaviourism through Ellis and Beck to today","Explain the levels of cognition, the negative triad and the main thinking errors","Describe the course and the main techniques of CBT","Explain Ellis's ABCDE model and the four irrational beliefs","Weigh the evidence, including what is still disputed about how CBT works","Explain Aquinas's 'politic' rule of reason over the passions and relate it to cognitive therapy"],
sections:[
 {h:"Where CBT came from", body:`**Cognitive behavioural therapy** ([[cbt|CBT]]) is a family of treatments built on one claim: how we interpret events shapes how we feel and act, and interpretations can be examined and changed. It grew in three waves.

- **First wave, behaviour therapy (1950s).** Therapists such as Joseph Wolpe, a South African psychiatrist, turned the laws of conditioning into treatments. Wolpe's **systematic desensitisation** paired relaxation with graded exposure to feared images.
- **Second wave, cognitive therapy (1960s).** Albert Ellis and Aaron Beck, both trained in psychoanalysis, noticed that what their patients *told themselves* seemed to drive their distress. Beck had set out to test Freud's idea that depression is anger turned inward. In his patients' dreams and thoughts he found themes of loss and failure instead.
- **Third wave (1990s on).** Acceptance and commitment therapy, dialectical behaviour therapy and mindfulness-based therapies aim less at changing the content of thoughts than at changing one's *relationship* to them. They have their own lesson.`},
 {h:"Beck's cognitive model", body:`Beck described three levels of thinking.

- **Automatic thoughts**: quick, brief evaluations that pop up in a situation ('She didn't greet me; she's angry'). We usually notice the feeling, not the thought.
- **Intermediate beliefs**: rules, attitudes and assumptions ('If I'm not liked by everyone, I've failed').
- **Core beliefs**, held in **schemas**: deep, global ideas about oneself, others and the world, often formed early ('I am unlovable').

In depression the content forms the **negative cognitive triad**: a negative view of oneself, the world and the future. In anxiety the theme is danger, overestimated, with one's ability to cope underestimated. This idea, that each disorder has its own typical content, is called **cognitive content specificity**.

Biased processing keeps beliefs alive. Common **cognitive distortions** (thinking errors) include:

- **All-or-nothing thinking**: 'If it isn't perfect, it's worthless.'
- **Catastrophising**: jumping to the worst outcome.
- **Mind reading**: assuming you know what others think.
- **Overgeneralisation**: one event becomes 'always' or 'never'.
- **Emotional reasoning**: 'I feel guilty, so I must be guilty.'
- **Personalisation**: taking the blame for what isn't yours.
- **Mental filter** and **discounting the positive**: only the bad counts.
- **'Should' statements**: rigid demands on oneself or others.

The model does **not** say that thoughts are the sole cause of disorder. Situation, thoughts, emotions, body and behaviour affect one another in a loop, and therapy can enter at any point.`},
 {h:"Ellis: rational emotive behaviour therapy", body:`Albert Ellis's [[rebt|rational emotive behaviour therapy]] (REBT), developed from the mid-1950s, is the more philosophical cousin. Ellis drew on the Stoic Epictetus, who taught that people are disturbed not by things but by their views of things. His model runs from A to E:

- **A, activating event**: you fail a test.
- **B, belief** about it: 'I *must* succeed, and failing proves I'm worthless.'
- **C, consequence**: despair, giving up.
- **D, disputing** the belief: 'Where is it written that I must? Does one test measure a person?'
- **E, effective new belief**: 'I badly wanted to pass. It's disappointing, not the end, and I can prepare differently.'

Ellis held that disturbance comes from rigid demands ('**must**urbation', he joked), which spawn three further beliefs: **awfulising** ('it's terrible'), **low frustration tolerance** ('I can't stand it') and **global rating** ('I'm a failure'). The healthy alternative is a flexible *preference*. Notice that REBT does not aim at calm at any price: sadness, concern and remorse are **healthy negative emotions**; depression, anxiety and self-damnation are the unhealthy versions.

**How it differs from Beck.** Beck's therapist is a fellow investigator who asks 'What is the evidence?' Ellis's is a more forceful teacher who goes straight to the underlying demand: 'Suppose she *is* angry with you. Why must she not be?'`},
 {h:"What happens in CBT", kind:"pr", body:`A typical course is 8 to 20 weekly sessions, structured and time-limited.

- **Assessment and formulation.** Therapist and client draw a map of the problem: what started it, what triggers it, and above all what **keeps it going**.
- **A shared structure.** Each session has a mood check, an agenda, review of homework, work on one or two problems, new homework and feedback.
- **Collaborative empiricism.** Beliefs are treated as hypotheses the two of you test together.
- **Socratic questioning** (guided discovery): What is the evidence for and against? Is there another explanation? What would you tell a friend? If it were true, what then?
- **Thought records**: situation, feeling, automatic thought, evidence for, evidence against, a more balanced thought, feeling afterwards.
- **Behavioural experiments**: predict, test, compare. 'If I ask a question in class people will laugh' is best answered by asking one.
- **The downward arrow**: 'If that were true, what would it mean about you?' until a core belief appears.
- **Homework.** In 17 studies (N = 2,312), more homework done was linked with better outcome at the end of treatment (g = 0.79; Kazantzis et al., 2016). Better clients may also do more homework, so this isn't proof of cause.
- **Relapse prevention**: the client leaves as their own therapist, with a written plan.

**Try it tonight.** Take one moment today when your mood dropped. Write the situation, the feeling (0–100), and the sentence that went through your mind. Then ask only one question: 'What would a wise friend say to that sentence?'`},
 {h:"Does it work, and how?", kind:"ev", body:`CBT is the most studied psychotherapy. The largest meta-analysis for depression pooled **409 trials with 52,702 patients** (Cuijpers et al., 2023):

- Against usual care or waiting lists the effect was moderate to large (g = 0.79).
- Against **other psychotherapies** the advantage was tiny (g = 0.06) and disappeared in most sensitivity analyses.
- Against **medication** it was equal in the short term and better at 6–12 months (g = 0.34), though from few trials.

For REBT, a meta-analysis of 50 years of research found medium effects on outcomes (d = 0.58) and on irrational beliefs (d = 0.70) compared with other interventions (David et al., 2018).

**The puzzle of mechanism.** In a famous **dismantling study**, 150 depressed adults received only the behavioural part of cognitive therapy, the behavioural part plus work on automatic thoughts, or the full package. All three did equally well, and the behavioural part changed negative thinking just as much (Jacobson et al., 1996). So CBT works, but it isn't settled that it works *by* changing beliefs directly. **Contested.**`},
 {h:"Limits and critics", body:`- **Not everyone benefits**, and about one in five clients leaves therapy early (19.7% across 669 studies; Swift & Greenberg, 2012).
- **Real troubles are not distortions.** Poverty, violence, racism and bereavement are often accurately perceived. A thought can be negative and true; then the work is problem-solving, support, protest or grief, not 'balancing'.
- **Culture.** CBT was built on an individualist picture of the self. Adapting it means working with family and community, idiom, faith and language, not merely translating handouts. In South Africa the usual barrier is access: too few therapists, at too high a cost, in too few languages.
- **Religion.** A therapist may question a distorted application ('God is punishing me with this panic attack') but has no brief to dispute the client's faith.`},
 {h:"The Thomistic lens", kind:"th", body:`When a cognitive therapist asks a frightened student 'What is the evidence?', she assumes that a passion follows an *appraisal* and that reason can speak to it. Aquinas assumes the same. He even names the distortion: to the fearful person 'what he fears seems more dreadful' (ST I-II q.44 a.2). And he offers an experiment: 'Anyone can experience this in himself: for by applying certain universal considerations, anger or fear or the like may be modified or excited' (ST I q.81 a.3). A thought record is a way of applying universal considerations to a particular fear.`}
],
theo:{h:"The politic rule of reason", body:`**The problem.** Why can't I simply decide not to be anxious? My hand obeys me at once; my fear does not.

**Aquinas's answer** borrows a distinction from Aristotle's *Politics*. The soul rules the body's limbs with a **despotic** rule: like a slave, the hand cannot refuse. But reason rules the passions with a **politic and royal** rule, like a government of *free citizens*, who 'have nevertheless something of their own, by reason of which they can resist the orders of him who commands' (ST I q.81 a.3 ad 2).

**What do the passions have 'of their own'?** They respond not only to reason but to the senses, the imagination and the [[cogitative power]], the inner sense that sizes up this particular thing as harmful or helpful. You may know that the spider is harmless while your cogitative power still shouts 'danger'. So passions must be *persuaded*, by better images, better particular judgements and repeated experience, not simply ordered.

**What follows for the Christian life.**

- Feelings that rebel are not in themselves sins. The Catechism teaches that strong feelings are not decisive for a person's morality or holiness (CCC 1768). What matters is what the will does with them.
- The goal is not the Stoic's *absence* of passion. For Aquinas 'it belongs to the perfection of man's good that his passions be moderated by reason' (ST I-II q.24 a.3): the good person feels rightly.
- The desert monks practised something like this. Evagrius of Pontus (4th century) sorted troubling thoughts into eight kinds and answered them with words of Scripture. St Paul's 'be reformed in the newness of your mind' (Rom 12:2, Douay-Rheims) is the charter.

**Where the two part company.** Classical CBT asks whether a belief is *useful* or *supported by evidence*. Aquinas asks the further question: is it *true*, and does it order me to my real good? And he would add that grace can heal what argument can't reach.`,
 terms:[["Despotic rule","The soul's command of the limbs, which can't resist."],["Politic rule","Reason's rule of the passions, which can resist and must be won over."],["Cogitative power","The inner sense that judges particular things as helpful or harmful; also 'particular reason'."],["Universal considerations","General truths which, when applied to a particular case, can calm or stir a passion."]],
 read:"ST I q.81 a.3; ST I-II q.24 a.3; ST I-II q.44 a.2; CCC 1762–1770"},
terms:[["Automatic thought","A quick evaluation that arises in a situation, often unnoticed."],["Core belief","A deep, global belief about oneself, others or the world."],["Schema","The mental structure that holds core beliefs and filters new information."],["Negative cognitive triad","Negative views of self, world and future in depression."],["Cognitive distortion","A habitual error in reasoning, such as catastrophising."],["Collaborative empiricism","Therapist and client testing beliefs together as hypotheses."],["Socratic questioning","Questions that lead a client to discover and weigh evidence."],["Behavioural experiment","A planned test of a prediction in real life."],["ABCDE model","Ellis's sequence: activating event, belief, consequence, disputing, effective belief."],["Dismantling study","A trial comparing a full treatment with its separate parts."]],
sources:`Beck, A.T., Rush, A.J., Shaw, B.F. & Emery, G. (1979) *Cognitive Therapy of Depression*. New York: Guilford.

Cuijpers, P. et al. (2023) Cognitive behavior therapy vs. control conditions, other psychotherapies, pharmacotherapies and combined treatment for depression. *World Psychiatry*, 22(1), 105–115. doi:10.1002/wps.21069.

David, D. et al. (2018) 50 years of rational-emotive and cognitive-behavioral therapy. *Journal of Clinical Psychology*, 74(3), 304–318. doi:10.1002/jclp.22514.

Ellis, A. (1962) *Reason and Emotion in Psychotherapy*. New York: Lyle Stuart.

Jacobson, N.S. et al. (1996) A component analysis of cognitive-behavioral treatment for depression. *Journal of Consulting and Clinical Psychology*, 64(2), 295–304. doi:10.1037/0022-006X.64.2.295.

Kazantzis, N. et al. (2016) Quantity and quality of homework compliance. *Behavior Therapy*, 47(5), 755–772. doi:10.1016/j.beth.2016.05.002.

Swift, J.K. & Greenberg, R.P. (2012) Premature discontinuation in adult psychotherapy. *Journal of Consulting and Clinical Psychology*, 80(4), 547–559. doi:10.1037/a0028226.`,
mem:{keys:[["Three levels","Automatic thoughts → intermediate beliefs → core beliefs"],["Ellis","A, B, C, then D (dispute) and E (effective belief); demands become preferences"],["Aquinas","Reason rules the passions politically: they must be persuaded"]],
 cards:[["What is the negative cognitive triad?","Negative views of oneself, the world and the future."],["What did Jacobson's 1996 dismantling study find?","Behavioural activation alone did as well as full cognitive therapy, and changed negative thinking just as much."],["Why does Aquinas call reason's rule over the passions 'politic'?","Because, like free citizens, the passions have something of their own by which they can resist; they must be persuaded (ST I q.81 a.3 ad 2)."],["How does REBT's emphasis differ from Beck's?","Beck asks for evidence about the thought; Ellis disputes the underlying demand ('must')."]]}});

L({id:"tx-ba", title:"Behavioural activation: from the outside in", refs:"Ekers et al. (2014) · Richards et al. (2016) · Patel et al. (2017) · ST I-II q.32 a.1; q.38", mins:21,
outcomes:["Explain the behavioural theory of depression of Ferster, Lewinsohn and Martell","Describe the steps and techniques of behavioural activation","Analyse avoidance with the TRAP and TRAC patterns","Evaluate the trial evidence, including delivery by lay counsellors","Explain Aquinas on pleasure, sorrow and acedia, and distinguish acedia from depression"],
sections:[
 {h:"Depression as a shrinking life", body:`[[behavioural activation|Behavioural activation]] (BA) begins with an observation. When people become depressed they do less. They cancel, stay in bed, stop answering messages. Each withdrawal brings a little relief, so it is repeated. But it also cuts them off from whatever used to give pleasure, meaning and a sense of competence. The world shrinks, mood sinks, and there is still less reason to act.

The theory was built in steps.

- **Charles Ferster** (1973) described depression as a pattern of behaviour: much avoidance, little that is positively reinforced.
- **Peter Lewinsohn** (1974) proposed that depression follows a low rate of **response-contingent positive reinforcement**: good things that come *because of what you do*. That rate depends on how many events you find rewarding, how available they are, and whether you have the skills to obtain them. Losing a job, a spouse or one's health can remove reinforcement overnight.
- **Neil Jacobson, Christopher Martell and Sona Dimidjian** turned this into a stand-alone treatment after the 1996 dismantling study showed that the behavioural part of cognitive therapy worked as well as the whole.

Note the reversal of common sense. We think: 'When I feel better, I'll do things.' BA says: act **according to a plan, not a mood**, and feeling follows.`},
 {h:"The role of avoidance", body:`BA pays special attention to **negative reinforcement**, the strengthening of a behaviour because it removes something unpleasant. Staying in bed removes the dread of facing the day. It works, for an hour. So it is learned.

Martell teaches clients to spot their **TRAPs** and get back on **TRAC**:

- **TRAP**: **T**rigger (an unanswered email), **R**esponse (shame, tension), **A**voidance **P**attern (close the laptop, scroll the phone).
- **TRAC**: **T**rigger, **R**esponse, **A**lternative **C**oping (open the email and write one line).

**Rumination** counts as avoidance too. Turning the problem over for hours feels like work, but it takes the place of doing something. BA doesn't argue with the content of ruminative thoughts. It asks: *What is this thinking doing for you? What would you be doing if you weren't thinking about it?*`},
 {h:"How BA is done", kind:"pr", body:`- **Monitor.** For a week, write down hour by hour what you did and rate your mood from 0 to 10. Patterns appear: mood is rarely as flat as it feels, and it moves with activity.
- **Clarify values.** What matters to you in relationships, work and study, health, faith, community? Values are directions, not goals: 'being a loving son' is never finished.
- **Build a hierarchy.** List activities from easy to hard that point in those directions. Include some for **pleasure** and some for **mastery**.
- **Schedule.** Put them in a diary: what, when, where, with whom.
- **Grade.** Break tasks until the first step is almost too easy: not 'clean the flat' but 'wash three cups'.
- **Anticipate barriers** and plan for them: 'If I wake and want to stay in bed, then I'll put my feet on the floor and open the curtain.'
- **Review.** What happened to mood? A failed task is information, not a verdict.

**Try it.** Choose one small thing you've been avoiding. Do the first five minutes of it at a set time tomorrow. Rate your mood before and after.`},
 {h:"The evidence", kind:"ev", body:`- **Against control conditions.** In 26 trials (1,524 participants) BA was superior (SMD −0.74) and, in four trials, superior to antidepressants (SMD −0.42). Most studies were of low quality with short follow-up (Ekers et al., 2014).
- **Against CBT.** The **COBRA** trial randomised 440 depressed adults in England to BA from *junior mental health workers* or CBT from *experienced therapists*. At 12 months both groups had the same average PHQ-9 score, 8.4 (Richards et al., 2016). BA was **non-inferior**, and cheaper.
- **In severe depression.** In a trial of 241 adults, BA matched antidepressant medication among the more severely depressed, and both beat cognitive therapy (Dimidjian et al., 2006).
- **By lay counsellors.** In Goa, India, 495 primary-care patients with moderately severe to severe depression got enhanced usual care, with or without the **Healthy Activity Program**, a brief treatment based on BA and delivered by trained lay counsellors. Remission at three months was 64% against 39% (Patel et al., 2017).

**Why this matters for South Africa.** Most people here who need psychological help never see a psychologist. A treatment simple enough for a supervised lay counsellor to deliver well is not second best; it may be the only way to reach most people. **Task-sharing** is the term for moving defined tasks to trained non-specialists.`},
 {h:"Strengths and limits", body:`**Strengths.** BA is simple to teach, needs no debate about what is true, respects the client's own values, and suits people who find abstract talk hard.

**Limits.** Told badly, it becomes 'just get out more', which a depressed person has heard often enough. Activity without *meaning* does little. Scheduling does not fix poverty or danger: if the environment offers little reinforcement, the environment is part of the problem. And in severe depression with suicidal thoughts, psychotic symptoms or inability to eat or drink, BA is part of care, not a substitute for medical assessment.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas would find BA's central claim obvious. 'Every pleasure must needs be the result of some operation' (ST I-II q.32 a.1): delight is not a substance to be poured into us but what it is like to *do* something good and to know it. Withdraw from all operation and pleasure must fail. His remedies for sorrow (ST I-II q.38) are mostly things one does or receives: pleasure, weeping, the company of friends, contemplating truth, and sleep and baths. And habit is built by repeated acts, not by waiting for inclination (ST I-II q.51 a.2).`}
],
theo:{h:"Acedia: the noonday devil", body:`**What it is.** The desert monks knew a temptation that struck around midday. The sun seems to stand still. The monk hates his cell, remembers how much easier life was elsewhere, thinks about visiting someone sick (a *good* reason to leave), and sinks into sleep or flight. Evagrius called it **acedia** and John Cassian brought the word to the West.

**Aquinas's definition.** Following St John Damascene he calls it 'an oppressive sorrow' that so weighs on the mind that one wants to do nothing (ST II-II q.35 a.1). But sorrow about *what*? About a **spiritual good**, above all friendship with God, seen as a burden. That is why it opposes charity: charity *rejoices* in the good of God; acedia is saddened by it (a.2). Its offspring include sluggishness, wandering of the mind and despair (a.4 ad 2). The word 'sloth' misleads. A frantically busy person can be full of acedia.

**The remedy.** Some temptations are beaten by running away, others by staying. With acedia you stay: 'the more we think about spiritual goods, the more pleasing they become to us, and forthwith sloth dies away' (ST II-II q.35 a.1 ad 4). The monks added manual work, a fixed rule and perseverance in the cell. St Benedict's rhythm of prayer and work is behavioural activation for the soul: act by the bell, not by the mood.

**Acedia is not depression.** This distinction protects people.

- Depression is an *illness* affecting sleep, appetite, energy and thought. It is not a sin, and it calls for treatment.
- Acedia is a *spiritual* condition in which the will consents to its distaste for God. It calls for repentance, patience and grace.
- They can look alike and can occur together. A depressed person who can't feel anything at Mass is **not** thereby guilty of acedia: responsibility can be lessened or removed by psychological factors (CCC 1735).

When in doubt, treat the person as ill rather than lazy. A good confessor and a good clinician will both ask about sleep.`,
 terms:[["Acedia","Sorrow at a spiritual good because of the effort it asks; often translated 'sloth'."],["Operation","A power's proper activity; pleasure accompanies it when it is unhindered and good."],["Imputability","The degree to which an act can be charged to a person's responsibility (CCC 1735)."]],
 read:"ST II-II q.35 a.1–4; ST I-II q.38; ST I-II q.32 a.1; CCC 1735, 2733"},
terms:[["Behavioural activation","Treatment that increases valued, rewarding activity and reduces avoidance."],["Response-contingent positive reinforcement","Reward that follows from one's own actions."],["Negative reinforcement","Strengthening behaviour by removing something unpleasant."],["Rumination","Repetitive, passive thinking about distress and its causes."],["Mastery and pleasure","Two kinds of reward tracked in activity scheduling."],["TRAP / TRAC","Trigger, response, avoidance pattern; and its alternative-coping counterpart."],["Non-inferiority trial","A trial testing that a new treatment is not meaningfully worse than an established one."],["Task-sharing","Moving defined clinical tasks to trained, supervised non-specialists."],["Values","Chosen directions for living that can guide action but are never completed."]],
sources:`Dimidjian, S. et al. (2006) Randomized trial of behavioral activation, cognitive therapy, and antidepressant medication. *Journal of Consulting and Clinical Psychology*, 74(4), 658–670. doi:10.1037/0022-006X.74.4.658.

Ekers, D. et al. (2014) Behavioural activation for depression; an update of meta-analysis. *PLoS ONE*, 9(6), e100100. doi:10.1371/journal.pone.0100100.

Jacobson, N.S. et al. (1996) *Journal of Consulting and Clinical Psychology*, 64(2), 295–304. doi:10.1037/0022-006X.64.2.295.

Martell, C.R., Dimidjian, S. & Herman-Dunn, R. (2010) *Behavioral Activation for Depression: A Clinician's Guide*. New York: Guilford.

Patel, V. et al. (2017) The Healthy Activity Program (HAP). *The Lancet*, 389(10065), 176–185. doi:10.1016/S0140-6736(16)31589-6.

Richards, D.A. et al. (2016) Cost and Outcome of Behavioural Activation versus Cognitive Behavioural Therapy for Depression (COBRA). *The Lancet*, 388(10047), 871–880. doi:10.1016/S0140-6736(16)31140-0.`,
mem:{keys:[["The cycle","Withdrawal → less reward → lower mood → more withdrawal"],["The rule","Act according to a plan, not a mood"],["COBRA","BA by junior workers matched CBT by therapists (both 8.4 on the PHQ-9 at 12 months)"]],
 cards:[["What is response-contingent positive reinforcement?","Reward that comes because of what you do; Lewinsohn held that depression follows when its rate falls."],["What do TRAP and TRAC stand for?","Trigger, Response, Avoidance Pattern; Trigger, Response, Alternative Coping."],["What did the COBRA trial show?","BA delivered by junior workers was not inferior to CBT by therapists at 12 months, and cost less."],["How does acedia differ from depression?","Acedia is the will's consent to sorrow at a spiritual good; depression is an illness and not a sin."]]}});

L({id:"tx-exposure", title:"Exposure therapy: learning safety", refs:"Foa & Kozak (1986) · Craske et al. (2014) · Rossouw et al. (2018) · ST II-II q.123 a.6; q.126", mins:23,
outcomes:["Explain how avoidance keeps fear alive, using Mowrer's two-factor theory","Compare habituation, emotional processing and inhibitory learning accounts of exposure","Describe the forms of exposure and how to plan and carry one out","Evaluate the evidence, including South African research","Discuss safety, consent and why exposure is underused","Explain Aquinas's account of fear, fearlessness and fortitude"],
sections:[
 {h:"How fear is learned and kept", body:`**Learning a fear.** A dog bites a child. The dog, once neutral, now signals pain, and the sight of any dog brings fear. This is classical conditioning. Fears are also learned by *watching* others and by being *told* that something is dangerous, and some, such as heights and snakes, are learned more easily than others (Seligman's **preparedness**).

**Keeping it.** If the child met friendly dogs every day, the fear would fade. It lasts because the child crosses the road. Orval Hobart Mowrer's **two-factor theory** (1947) explains this: fear is *acquired* by classical conditioning and *maintained* by operant conditioning. Each escape is negatively reinforced by relief, and the child never finds out what would have happened.

[[safety behaviours|Safety behaviours]] do the same more quietly. A person with panic goes to the shop but only with a water bottle, near the exit, on the phone. Nothing bad happens, and she credits the bottle.

[[exposure|Exposure]] reverses this. The person approaches what is feared, deliberately, repeatedly and without escaping or using safety behaviours, long enough to learn something new.`},
 {h:"Three explanations of why it works", body:`**1. Habituation.** Fear wears off with time, as you stop hearing a clock. This was the early view, and it gave therapists a rule: stay until fear drops by half. But fear falling *during* a session turns out to be a poor predictor of long-term benefit.

**2. Emotional processing.** Edna Foa and Michael Kozak (1986) proposed that fear is stored in a **fear structure**: a network linking the stimulus, the response and their *meaning* ('racing heart means heart attack'). To change it, therapy must **activate** the structure and supply **corrective information** that doesn't fit it.

**3. [[inhibitory learning|Inhibitory learning]].** Michelle Craske and colleagues (2014) built on laboratory work on extinction. The old association is not erased. A second one ('this is safe') is learned and *competes* with it. That explains why fear comes back:

- **Spontaneous recovery**: after time has passed.
- **Renewal**: in a new place.
- **Reinstatement**: after a fresh fright.

If the new learning must win a competition, exposure should make it as strong and as easy to recall as possible.`},
 {h:"Making exposure work better", kind:"pr", body:`From the inhibitory learning account come practical rules:

- **Violate expectations.** Before starting, ask: 'What exactly do you expect to happen, and how sure are you, out of 100?' Design the exposure to test that. Afterwards: 'What happened? What did you learn?'
- **Drop safety signals and behaviours**, gradually if necessary.
- **Combine** feared cues once each has been faced alone (**deepened extinction**).
- **Vary** the place, time, company and intensity. Learning in one room stays in that room.
- **Label the feeling** aloud: 'I'm scared the spider will jump on me.'
- **Space** the sessions out over time.
- **Use reminders** of what was learned.

**The kinds of exposure**

- **In vivo**: the real thing, such as lifts, dogs, parties.
- **Imaginal**: a feared scenario or traumatic memory, vividly described.
- [[interoceptive exposure|**Interoceptive**]]: feared bodily sensations, brought on by spinning, running on the spot or breathing through a straw.
- **Exposure and response prevention (ERP)**: in OCD, meeting the trigger without the ritual.
- **Virtual reality**: useful where the real thing is hard to arrange.

**A worked example.** Thabo avoids speaking in tutorials: 'I'll go blank and everyone will laugh' (90% sure). He plans to ask one question on Tuesday, without rehearsing it. He stumbles; two people nod; the lecturer answers. What did he learn? 'I stumbled, and nobody cared.' Next week he pauses *on purpose*.`},
 {h:"The evidence", kind:"ev", body:`- **Specific phobia.** In 33 randomised studies, exposure produced large effects against no treatment and beat both placebo and other active therapies (Wolitzky-Taylor et al., 2008).
- **OCD.** In 37 trials, CBT (including ERP) had very large effects against waiting list (d = 1.31) and placebo (d = 1.33) and beat antidepressants (d = 0.55). ERP and cognitive therapy did not differ (d = 0.07) (Öst et al., 2015).
- **PTSD.** Prolonged exposure is among the best-supported treatments; the PTSD lesson gives the figures.
- **In South Africa.** Rossouw and colleagues (2018) randomised 63 adolescents with PTSD to **prolonged exposure** or supportive counselling, delivered in the community by *nurses* who weren't mental-health specialists. Exposure brought a much greater improvement (d = 1.22 after treatment, d = 1.02 at six months).

That last study answers two common doubts at once: that exposure is too harsh for young people who have been hurt, and that only specialists can give it.`},
 {h:"Safety, consent and why it is underused", kind:"cl", body:`**Consent comes first.** Exposure is done *with* a person, never *to* them. Explain the rationale, agree each step, and respect a refusal. Surprise exposure is a betrayal of trust, not therapy.

**Check safety.** Is the feared thing truly low-risk? No one should be 'exposed' to an abusive partner or a dangerous street. Check for medical problems before interoceptive exercises (heart disease, epilepsy, pregnancy, asthma).

**Expect distress**, and say so. Discomfort isn't harm.

**Why is it underused?** Often because of the *therapist's* fear: that the client will get worse, drop out or be damaged. Then the therapist avoids, feels relief, and never finds out. The clinician has the same disorder of learning as the client. The remedy is the same too: supervised practice.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas asks which is harder, to attack or to endure, and answers that the principal act of fortitude is *endurance*, 'to stand immovable in the midst of dangers rather than to attack them' (ST II-II q.123 a.6). One of his reasons fits a therapy session exactly: the one who endures 'already feels the presence of danger', and must go on feeling it for a length of time. Exposure is endurance in small doses. And because habits are formed by acts, the client is not only losing a fear but gaining a strength.`}
],
theo:{h:"Fortitude: fearing well", body:`**Fear is not the enemy.** For Aquinas, fear is a passion that shrinks from a future evil that is hard to avoid (ST I-II q.41 a.2). It is *born of love*: we fear to lose what we love. So a person who feared nothing would be a person who loved nothing enough. Aquinas lists **fearlessness as a vice**, whether from 'lack of love, pride of soul, or dullness of understanding' (ST II-II q.126 a.1).

**Christ was afraid.** Aquinas teaches that there was true fear in Christ, since his human nature shrank from bodily harm (ST III q.15 a.7). It did not sway his reason, and so it was not a sin or a weakness. In Gethsemane he feared, prayed, and went. No Christian needs to be ashamed of being afraid.

**What fortitude is.** The virtue that holds the will firm in the good against the greatest fears, above all the fear of death (ST II-II q.123 a.4). It stands *between* cowardice and recklessness. Three things follow.

- **Fortitude needs a good to stand for.** Bravery for its own sake is not a virtue; without justice it is dangerous. In therapy too, the question 'What would you do if fear didn't decide?' gives exposure its point.
- **It is compatible with trembling.** The brave person feels fear and is not ruled by it.
- **Its allies are patience and perseverance** (ST II-II qq.136–137).

**The gift.** Beyond the acquired virtue, the Holy Spirit gives a *gift* of fortitude: a confidence of reaching the end that no human strength could supply (ST II-II q.139 a.1). The martyrs had it. So, in a smaller way, does the person who asks for help to walk through a door.

**A caution.** Fortitude does not mean putting up with abuse, staying in danger or refusing treatment. Endurance is for the sake of the good, and one's own life and safety are goods.`,
 terms:[["Fortitude","The cardinal virtue that keeps the will firm in the good amid fear and danger."],["Endurance","Fortitude's principal act: holding fast to the good while feeling the evil."],["Propassion","Aquinas's word for a passion, as in Christ, that begins in the senses but doesn't sway reason."],["Gift of fortitude","The Holy Spirit's strengthening beyond the measure of human virtue."]],
 read:"ST II-II q.123 a.3–6; ST II-II q.126 a.1; ST I-II q.41–42; ST III q.15 a.7; CCC 1808, 612"},
terms:[["Two-factor theory","Fear is acquired by classical and maintained by operant conditioning (Mowrer)."],["Safety behaviour","An act that prevents feared outcomes in the short term and learning in the long term."],["Extinction","Weakening of a conditioned response when the signal comes without the outcome."],["Fear structure","A memory network of stimulus, response and meaning (Foa & Kozak)."],["Inhibitory learning","New safety learning that competes with, and doesn't erase, the fear memory."],["Expectancy violation","A mismatch between what is feared and what happens; the engine of new learning."],["Renewal","Return of fear in a new context after extinction."],["Interoceptive exposure","Deliberately bringing on feared bodily sensations."],["Exposure and response prevention","Facing triggers without performing the compulsion."],["Prolonged exposure","A PTSD treatment combining imaginal and in vivo exposure."]],
sources:`Craske, M.G. et al. (2014) Maximizing exposure therapy: an inhibitory learning approach. *Behaviour Research and Therapy*, 58, 10–23. doi:10.1016/j.brat.2014.04.006.

Foa, E.B. & Kozak, M.J. (1986) Emotional processing of fear: exposure to corrective information. *Psychological Bulletin*, 99(1), 20–35.

Öst, L.-G. et al. (2015) Cognitive behavioral treatments of obsessive-compulsive disorder. *Clinical Psychology Review*, 40, 156–169. doi:10.1016/j.cpr.2015.06.003.

Rossouw, J. et al. (2018) Prolonged exposure therapy and supportive counselling for post-traumatic stress disorder in adolescents: task-shifting randomised controlled trial. *British Journal of Psychiatry*, 213(4), 587–594. doi:10.1192/bjp.2018.130.

Wolitzky-Taylor, K.B. et al. (2008) Psychological approaches in the treatment of specific phobias. *Clinical Psychology Review*, 28(6), 1021–1037. doi:10.1016/j.cpr.2008.02.007.`,
mem:{keys:[["Why fear lasts","Acquired by association, kept by avoidance (Mowrer)"],["Why exposure works","New safety learning competes with the old fear; it isn't erased"],["Aquinas","The chief act of fortitude is to endure; fearlessness is a vice"]],
 cards:[["What are the two factors in Mowrer's theory?","Classical conditioning acquires the fear; operant conditioning (relief from avoidance) maintains it."],["Name three ways fear can return after exposure.","Spontaneous recovery, renewal and reinstatement."],["What question should you ask before an exposure?","'What exactly do you expect to happen, and how sure are you?', so that the exposure can violate the expectation."],["What did Rossouw et al. (2018) show in South Africa?","Nurse-delivered prolonged exposure beat supportive counselling for adolescents with PTSD (d = 1.22)."]]}});

L({id:"tx-emdr", title:"EMDR: evidence and controversy", refs:"Shapiro · Lee & Cuijpers (2013) · Cuijpers et al. (2020) · ST I-II q.37 a.1; III q.54 a.4", mins:20,
outcomes:["Describe the eight phases of EMDR and Shapiro's adaptive information processing model","Summarise the evidence for EMDR in PTSD and its quality","Explain the dispute over eye movements and the working-memory hypothesis","Apply the criteria that separate science from pseudoscience to a real case","Explain what Christian healing of memory does and does not mean"],
sections:[
 {h:"What EMDR is", body:`**Eye movement desensitisation and reprocessing** (EMDR) was developed by the American psychologist **Francine Shapiro**. She reported that in 1987, while walking in a park, she noticed that disturbing thoughts lost their force as her eyes moved from side to side. She published a first controlled study in 1989.

In EMDR the client holds a distressing memory in mind, with its image, its negative belief and its bodily feeling, while following the therapist's fingers from side to side. Taps or tones can be used instead. After about half a minute the therapist asks, 'What do you notice now?' and continues from whatever has come up. The client isn't asked to describe the event in detail, which some prefer.

**The eight phases**

- **1. History** and treatment planning.
- **2. Preparation**: explaining the method, building trust and calming skills.
- **3. Assessment**: choosing the target image, the negative belief ('I'm powerless'), the wished-for belief ('I have choices now') and rating distress from 0 to 10.
- **4. Desensitisation**: sets of eye movements until distress falls.
- **5. Installation**: strengthening the positive belief.
- **6. Body scan**: checking for leftover tension.
- **7. Closure**: returning to calm.
- **8. Re-evaluation** at the next session.`},
 {h:"Shapiro's theory", body:`Shapiro's **adaptive information processing** (AIP) model says the brain has a natural system for digesting experience. Ordinary bad events are processed: we learn, and the feeling fades. Trauma can overwhelm the system, so that the memory is stored 'raw', with its original images, sensations and beliefs, cut off from everything else we know. Symptoms are that memory being triggered. EMDR is said to restart the processing.

As *description* this fits what survivors often report. As *explanation* it is hard to test: 'the memory was unprocessed' and 'now it is processed' can be said after any outcome. A theory that can't be wrong isn't yet doing scientific work. EMDR's success would not prove AIP, just as aspirin worked long before anyone knew why.`},
 {h:"Does it work?", kind:"ev", body:`**For PTSD, yes, with caution about how much we know.**

- A Cochrane review of 70 studies (4,761 participants) found EMDR (SMD −1.17) and trauma-focused CBT (SMD −1.62) better than waiting list or usual care, but rated the evidence *very low* in quality (Bisson et al., 2013).
- A meta-analysis of 76 EMDR trials found a large effect against controls (g = 0.93). But only **4 of 27** of those studies were at low risk of bias, publication bias was likely, and EMDR's apparent edge over other therapies vanished in the better studies (Cuijpers et al., 2020).
- WHO (2013) and NICE (2018) both recommend EMDR for adults with PTSD, NICE with conditions on the type and timing of trauma.

**For other problems**, the same review concluded that there is not enough evidence to advise it. You'll see EMDR advertised for depression, addiction, performance and much else. Ask for the trials.`},
 {h:"Do the eyes matter?", body:`Critics replied that whatever works in EMDR is old, and whatever is new in it does nothing. On this view it is exposure and cognitive work with a finger added.

**The test.** Compare the full method with the same method, eyes still. A meta-analysis of 15 clinical and 11 laboratory studies (N = 849) found that eye movements *did* add something: a moderate effect in therapy studies (d = 0.41) and a large one in the laboratory (d = 0.74) (Lee & Cuijpers, 2013). Some researchers dispute the quality of these studies. **Contested.**

**The best current explanation** is **working-memory taxation**. Holding a vivid memory in mind uses limited working memory. So does tracking a moving finger. Do both, and the memory can't be held as vividly; it is then stored again in a slightly fainter form. If so, there is nothing special about *left–right* or about 'connecting the hemispheres'. Any demanding task should do, and laboratory studies have found similar effects for other demanding tasks.`},
 {h:"A case study in thinking scientifically", kind:"pr", body:`EMDR is a good exercise in avoiding two opposite mistakes.

- **Gullibility**: 'It works, so the theory must be true, so it will work for everything.'
- **Cynicism**: 'The theory is odd and the marketing was loud, so it can't work.'

Ask four separate questions of *any* therapy:

- **Efficacy**: does it beat no treatment, and an active treatment, in good trials?
- **Mechanism**: does it work for the reason its founder gives?
- **Specific ingredient**: does the distinctive part add anything?
- **Scope**: for which problems is there evidence?

For EMDR today: *yes for PTSD, on weak evidence; doubtful; probably something; PTSD only*. Practise by putting the same four questions to a therapy you like.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas would not be surprised that attention is a limited supply. Since all the soul's powers are rooted in one essence, when attention is strongly drawn to one thing it is withdrawn from another (ST I-II q.37 a.1). He uses this to explain why pain stops us studying. Working-memory taxation turns the same principle to good use: draw some attention away and the memory loses some of its grip. The memory itself, an image kept in the inner senses, isn't destroyed. How it is held is what changes.`}
],
theo:{h:"The healing of memory", body:`**Does healing mean forgetting?** When Christ rose, his glorified body was beyond all suffering, yet he kept his wounds. Aquinas asks why (ST III q.54 a.4). Quoting St Bede, he answers that Christ kept them 'not from inability to heal them, but to wear them as an everlasting trophy of His victory'. St Augustine adds that the marks on the martyrs' bodies 'will not be a deformity, but a dignity in them'.

This gives a Christian picture of recovery. The wound isn't erased and isn't denied. It stops bleeding, and it is taken up into a larger story. That is close to what good trauma therapy achieves: the memory becomes *past*.

**What memory is.** Aquinas distinguishes the **sense memory**, which keeps particular experiences *as past* and works through a bodily organ, from the intellect's hold on truths (ST I q.78 a.4; q.79 a.6). Since sense memory is bodily, it can be hurt and helped by bodily means. There is nothing unspiritual about treating it with a clinical method.

**What prayer adds, and doesn't.** The Church prays for the sick and knows healings, but the Catechism is sober: 'even the most intense prayers do not always obtain the healing of all illnesses' (CCC 1508).

- 'Prayer for healing of memories' can be a real comfort. It is **not** a substitute for treatment of PTSD, and it should never press a person to relive events, or suggest memories the person doesn't have. Human memory is open to suggestion.
- Persisting symptoms are not a sign of weak faith.
- What grace can do, and therapy cannot, is unite suffering to Christ, so that it is no longer *merely* suffered.

**Hope for the past.** The past can't be changed, but its meaning is not finished. The Easter liturgy even dares to call Adam's sin a 'happy fault'. God doesn't cause evil in order to bring good from it, but no evil is beyond his power to draw good out of.`,
 terms:[["Sense memory","The inner sense that keeps experiences as past; a power of a bodily organ."],["Glorified wounds","The scars Christ kept after the Resurrection, signs of victory rather than defect."],["Happy fault","From the Easter Exsultet: the fall that won so great a Redeemer."]],
 read:"ST III q.54 a.4; ST I-II q.37 a.1; ST I q.78 a.4; CCC 645, 1508, 412"},
terms:[["Bilateral stimulation","Alternating left–right eye movements, taps or tones used in EMDR."],["Adaptive information processing","Shapiro's model: symptoms come from inadequately processed memories."],["SUD scale","Subjective units of disturbance, from 0 to 10."],["Working-memory taxation","A demanding task done during recall makes the memory less vivid."],["Additive design","A trial that adds or removes one ingredient to test its contribution."],["Risk of bias","Features of a study's design that could distort its result."],["Publication bias","The tendency for positive results to be published more often."],["Falsifiability","The property of a claim that some possible observation could show it to be wrong."]],
sources:`Bisson, J.I. et al. (2013) Psychological therapies for chronic post-traumatic stress disorder (PTSD) in adults. *Cochrane Database of Systematic Reviews*, 12, CD003388. doi:10.1002/14651858.CD003388.pub4.

Cuijpers, P. et al. (2020) Eye movement desensitization and reprocessing for mental health problems: a systematic review and meta-analysis. *Cognitive Behaviour Therapy*, 49(3), 165–180. doi:10.1080/16506073.2019.1703801.

Lee, C.W. & Cuijpers, P. (2013) A meta-analysis of the contribution of eye movements in processing emotional memories. *Journal of Behavior Therapy and Experimental Psychiatry*, 44(2), 231–239. doi:10.1016/j.jbtep.2012.11.001.

National Institute for Health and Care Excellence (2018) *Post-traumatic stress disorder* (NG116).

Shapiro, F. (2018) *Eye Movement Desensitization and Reprocessing (EMDR) Therapy*. 3rd edn. New York: Guilford.

World Health Organization (2013) *Guidelines for the Management of Conditions Specifically Related to Stress*. Geneva: WHO.`,
mem:{keys:[["Four questions","Efficacy? Mechanism? Specific ingredient? Scope?"],["Evidence","g = 0.93 for PTSD, but only 4 of 27 studies at low risk of bias"],["Christ's wounds","Kept as a trophy, not from inability to heal (ST III q.54 a.4)"]],
 cards:[["What is the working-memory explanation of EMDR?","Tracking a moving target uses the limited working memory needed to hold the memory, so it becomes less vivid and is stored again in that form."],["For which problem is there adequate evidence for EMDR?","PTSD; Cuijpers et al. (2020) found too little evidence to advise it for other problems."],["What does the AIP model claim, and what is its weakness?","That symptoms come from unprocessed memories; it's hard to test, because it can explain any outcome."],["Why did the risen Christ keep his wounds, according to Aquinas?","As a trophy of victory and to strengthen the disciples' faith, not from inability to heal them (ST III q.54 a.4)."]]}});
});
