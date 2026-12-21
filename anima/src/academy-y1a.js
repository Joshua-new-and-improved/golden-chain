A.pack("academy", A => {
/* Year 1 at degree depth, part 1: PSY 101 history, methods and statistics.
   Benchmarked against UP SLK 110/120 (Weiten, Psychology: Themes and Variations, chs 1–2).
   Each lesson: outcomes, morning sections, midday practice, night Thomistic lens + theology explained. */
const L = o => { A.lessons[o.id] = Object.assign({track:"core"}, o); };

L({id:"psy-history", title:"What psychology is: its history and schools", refs:"Wundt (1879) · James (1890) · Watson (1913) · Engel (1977) · ST I q.75 a.1; q.76 a.1", mins:24,
outcomes:["Define psychology and explain why it is both a science and a profession","Trace psychology from philosophy of the soul to Wundt's laboratory and the early schools","Explain structuralism, functionalism, psychoanalysis, behaviourism, humanism and the cognitive revolution, with a strength and a weakness of each","Describe the seven contemporary perspectives and the biopsychosocial model","Outline the history of psychology in South Africa, including its misuse under apartheid","Explain Aquinas's definition of the soul and why it matters for psychology"],
sections:[
 {h:"Defining psychology", body:`**Psychology** is the scientific study of behaviour and mental processes, and the profession that applies that knowledge to human problems. Both halves matter. **Behaviour** means observable actions (speaking, avoiding, smiling); **mental processes** means what cannot be directly observed (perception, memory, emotion, reasoning, motivation). Modern psychology studies both, and increasingly studies how they are rooted in the brain and shaped by culture.

The word itself comes from the Greek *psyche* (soul, life, breath) and *logos* (study or account). Psychology began, quite literally, as the study of the soul. For roughly two thousand years that study belonged to philosophy and theology: Plato and Aristotle asked how we perceive, remember and desire; Augustine explored memory and the restless heart; Aquinas built a detailed account of the powers of the soul; Descartes, Locke and Hume debated innate ideas and the association of ideas. Two questions from this long prehistory still organise the field: the **mind–body problem** (how mental life relates to the body) and the **nature–nurture question** (how much we are shaped by inheritance and how much by experience).`},
 {h:"From philosophy to laboratory", body:`Psychology became a separate science in the nineteenth century when two traditions met: **philosophy**, which had asked the questions, and **physiology**, which had developed experimental methods. Physiologists such as Hermann von Helmholtz measured the speed of nerve impulses, and Gustav Fechner founded **psychophysics**, the precise measurement of how physical stimuli relate to sensations.

In **1879**, Wilhelm Wundt opened the first formal laboratory of psychology at the University of Leipzig. This date is conventionally taken as psychology's birth as an independent science, because Wundt insisted that psychology should be modelled on the natural sciences, study **consciousness** with controlled methods, and be taught as its own discipline. He trained students from across the world who founded laboratories elsewhere.

Wundt's main method was **introspection**: trained observers reported their immediate experience of carefully controlled stimuli. The weakness soon became obvious. Introspective reports could not be checked by anyone else, and different laboratories got different results. Psychology needed methods in which observations could be **public and repeatable**, a theme that would shape the next century.`},
 {h:"The early schools", body:`- **Structuralism** (Edward Titchener, Wundt's student) tried to analyse consciousness into its basic elements, such as sensations and feelings, the way chemists analyse compounds. It collapsed with the limits of introspection, but it established psychology as a laboratory science.
- **Functionalism** (William James, *The Principles of Psychology*, 1890) asked not what consciousness is made of but what it is **for**. Influenced by Darwin, James described consciousness as a continuous **stream** that helps the organism adapt. Functionalism opened psychology to applied fields: education, child development, individual differences and mental testing.
- **Psychoanalysis** (Sigmund Freud) grew out of clinical work rather than the laboratory. Freud proposed that much of mental life is **unconscious**, that childhood experience shapes adult personality, and that symptoms can express hidden conflicts, especially over sexual and aggressive drives. Many of his specific claims have not held up, but the ideas of unconscious processes, defence mechanisms and the importance of early relationships remain central, and psychodynamic therapy has a real evidence base.
- **Gestalt psychology** (Wertheimer, Köhler, Koffka) argued that 'the whole is different from the sum of its parts': we perceive organised wholes, not collections of sensations. Its principles of perceptual organisation are still taught in every introductory course.`},
 {h:"Behaviourism, humanism and the cognitive revolution", body:`In **1913** John B. Watson declared that psychology should abandon consciousness altogether and study only **observable behaviour**. **Behaviourism** held that behaviour is learned through the environment and can be predicted and controlled. B.F. Skinner later developed **operant conditioning**, showing how consequences (reinforcement and punishment) shape behaviour, and argued that free will is an illusion. Behaviourism made psychology rigorous and produced powerful techniques still used in therapy, education and parenting, but by excluding thought and feeling it could not explain language, reasoning or creativity.

**Humanistic psychology** (Carl Rogers, Abraham Maslow) arose in the 1950s as a 'third force' against both psychoanalysis and behaviourism, which it saw as pessimistic and mechanistic. It emphasised **free will, personal growth and the unique worth of each person**. Rogers's person-centred therapy and his emphasis on empathy, genuineness and unconditional positive regard shaped the whole profession, though humanistic claims were often hard to test.

From the late 1950s, the **cognitive revolution** brought the mind back. Noam Chomsky showed that behaviourism could not explain how children acquire language; computer science offered the model of information processing; and researchers found ways to study memory, attention and thinking experimentally through reaction times, errors and later brain imaging. Cognitive psychology is now one of the core areas of the discipline, and **cognitive-behavioural therapy** combines it with behavioural methods.`},
 {h:"Seven perspectives and one model", body:`Contemporary psychology is no longer a battle of schools but a set of complementary **perspectives**, each asking a different kind of question about the same behaviour:

- **Biological**: how do the brain, nervous system, hormones and genes produce behaviour?
- **Evolutionary**: how did a behaviour help our ancestors survive and reproduce?
- **Psychodynamic**: what unconscious motives and early relationships are involved?
- **Behavioural**: how has the behaviour been learned and maintained by its consequences?
- **Cognitive**: how are information, beliefs and expectations processed?
- **Humanistic**: how does the person understand themselves, and what are they striving for?
- **Sociocultural**: how do family, community, culture and social structures shape it?

George Engel's **biopsychosocial model** (1977) argued that medicine and psychiatry should explain illness through the interaction of biological, psychological and social factors rather than biology alone. It became the organising framework of clinical psychology. Consider depression: genetic vulnerability and stress hormones (biological), negative thinking and loss of rewarding activities (psychological), and poverty, isolation or discrimination (social) all contribute and interact. A good explanation integrates them.

Weiten's textbook adds seven unifying **themes** worth memorising: psychology is empirical; it is theoretically diverse; it evolves in a sociohistorical context; behaviour is determined by multiple causes; behaviour is shaped by cultural heritage; heredity and environment jointly influence behaviour; and people's experience of the world is highly subjective.`},
 {h:"Psychology in South Africa", body:`Psychology in South Africa has a complicated history. Early psychology was shaped by European, especially Dutch and German, traditions. In the 1920s and 1930s, the **Carnegie Commission** investigated the 'poor white problem', and psychological research was used in policies to uplift poor white Afrikaners. Hendrik Verwoerd, later the architect of apartheid, was himself a professor of applied psychology at Stellenbosch before entering politics.

Under apartheid, psychological testing was used to rationalise racial hierarchy, tests were standardised on white samples and applied unfairly to others, and most psychologists served a small privileged minority. The professional body split in 1962 when the South African Psychological Association refused to admit Black members, and the Psychological Institute of the Republic of South Africa was formed as a whites-only body. A unified, non-racial **Psychological Society of South Africa (PsySSA)** was founded only in 1994.

Since then, South African psychology has worked to become relevant to the whole population: community psychology, attention to culture and language, decolonial critique, the **Employment Equity Act** (1998) restricting unfair psychological testing, and the **HPCSA**'s registration of psychologists in categories (clinical, counselling, educational, industrial, research and neuropsychology) as well as registered counsellors and psychometrists. You will meet these themes again in PSY 303 and PSY 304.`},
 {h:"Applying it", kind:"pr", body:`A friend says: 'Psychology is just common sense, and anyway it's all Freud.' Using today's reading, you could answer:

- Psychology is **empirical**: claims are tested with systematic observation, and many common-sense beliefs ('opposites attract', 'venting anger helps') turn out to be false.
- Freud was one founder among many. Modern psychology includes biological, cognitive, behavioural, evolutionary and sociocultural perspectives, and psychoanalysis is now a minority approach.
- A single behaviour, such as procrastination, can be explained at several levels: executive function in the prefrontal cortex, avoidance negatively reinforced by relief, perfectionistic beliefs, and cultural pressure. The perspectives are complementary.

**Self-test:** name the school and founder for each phrase: 'stream of consciousness', 'the unconscious', 'little Albert', 'unconditional positive regard', 'the whole is different from the sum of its parts'.`},
 {h:"Psychology was always the study of the soul", kind:"th", body:`For Aquinas, the soul is 'the first principle of life' in living things (ST I q.75 a.1): not a ghost inside a machine but what makes a body a living, perceiving, thinking body. That is why Thomists never accepted the choice between a 'mind' studied by introspection and a 'body' studied by physiology. They are aspects of one living person.

The Catholic tradition engaged the new science early. In the 1890s Cardinal Désiré Mercier's institute at Louvain sent Armand Thiéry to study with Wundt and set up an experimental psychology laboratory, on the conviction that empirical findings and a sound philosophy of the person complete each other. That conviction is the premise of this whole course.`}
],
theo:{h:"The soul as the form of the body", body:`**What the Church teaches.** The Catholic Church teaches that each human being is a unity of body and soul. The *Catechism* puts it in Thomistic terms: 'the unity of soul and body is so profound that one has to consider the soul to be the *form* of the body', so that 'spirit and matter, in man, are not two natures united, but rather their union forms a single nature' (CCC 365). The Council of Vienne (1312) solemnly taught that the rational soul is of itself and essentially the form of the human body.

**How Aquinas argues it.** In ST I q.75 a.1, Aquinas asks whether the soul is a body. He begins, as every article in the *Summa* does, with **objections** that seem to show the opposite (for instance, that the soul moves the body, and only bodies move bodies). Then comes the *sed contra*, an authority on the other side, and the *respondeo*, his own answer. His argument is simple: if being a body were enough to be alive, every body would be alive. Since not every body is, something other than mere bodiliness makes a living thing alive. That 'something' is the **soul**, the first principle (source) of life, which is not itself a body but the **act** or form of a body. He then answers each objection in turn.

In ST I q.76 a.1 he goes further: the intellectual soul is the **form** of the human body, so it is the same individual who thinks and who feels: 'it is one and the same man who perceives himself both to understand and to sense'. This rules out both **Platonic dualism** (the person is a soul using a body) and **materialism** (the person is only a body).

**Why it matters for a psychologist.** Hylomorphism (from Greek *hyle*, matter, and *morphe*, form) gives a principled reason to take the brain seriously without reducing the person to it. Biological, psychological and social explanations all describe one living human being. Engel's biopsychosocial model is, in a sense, a modern rediscovery of what the tradition always assumed: that you cannot treat the body without the person, or the person without the body.`,
 terms:[["Hylomorphism","Aristotle's and Aquinas's view that physical substances are composites of matter (hyle) and form (morphe); in humans, the soul is the form of the body. Used in philosophy of mind and Thomistic anthropology."],["Form","The principle that makes something the kind of thing it is and gives it its activities; not its shape."],["Respondeo","'I answer': the part of a Summa article where Aquinas gives his own position, after the objections and the sed contra."],["Sed contra","'On the contrary': a brief authority opposing the objections, placed before Aquinas's answer."]],
 read:"ST I q.75 a.1; ST I q.76 a.1; CCC 362–368"},
terms:[["Psychology","The scientific study of behaviour and mental processes, and the profession that applies it."],["Introspection","Careful, systematic observation of one's own conscious experience; Wundt's main method."],["Structuralism","Titchener's school that analysed consciousness into basic elements."],["Functionalism","James's school that studied the adaptive purposes of consciousness and behaviour."],["Behaviourism","The view, from Watson and Skinner, that psychology should study only observable behaviour and how it is learned."],["Humanistic psychology","The 'third force' emphasising free will, growth and the worth of the person (Rogers, Maslow)."],["Cognitive revolution","The return of mental processes as legitimate scientific topics from the late 1950s."],["Biopsychosocial model","Engel's (1977) framework explaining health and illness through interacting biological, psychological and social factors."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 1. Engel, G.L. (1977) The need for a new medical model: a challenge for biomedicine. *Science*, 196(4286), 129–136. doi:10.1126/science.847460. James, W. (1890) *The Principles of Psychology*. New York: Holt. Watson, J.B. (1913) Psychology as the behaviorist views it. *Psychological Review*, 20(2), 158–177. Louw, J. (2002) Psychology, history, and society. *South African Journal of Psychology*, 32(1), 1–8. *Catechism of the Catholic Church*, 362–368. Aquinas, *Summa Theologiae* I q.75 a.1; I q.76 a.1.`,
quiz:[
 {q:"Psychology is best defined as the scientific study of:", o:["The soul only","Behaviour and mental processes","Mental illness only","The brain only"], a:1, why:"Both observable behaviour and inner processes."},
 {q:"Why is 1879 taken as psychology's birth as a science?", o:["Freud published his first book","Wundt opened the first formal psychology laboratory","Watson founded behaviourism","James wrote the Principles"], a:1, why:"Wundt's Leipzig laboratory."},
 {q:"The main weakness of introspection was that:", o:["It was too expensive","Reports could not be publicly checked and replicated","It studied only animals","It ignored consciousness"], a:1, why:"Psychology needed public, repeatable observation."},
 {q:"Which school asked what consciousness is for, influenced by Darwin?", o:["Structuralism","Functionalism","Gestalt","Behaviourism"], a:1, why:"William James's functionalism."},
 {q:"'The whole is different from the sum of its parts' is the motto of:", o:["Psychoanalysis","Gestalt psychology","Behaviourism","Structuralism"], a:1, why:"Perception of organised wholes."},
 {q:"Watson's behaviourism proposed that psychology should study:", o:["The unconscious","Observable behaviour only","Personal growth","Brain waves"], a:1, why:"Consciousness was excluded."},
 {q:"The humanistic 'third force' reacted against:", o:["Cognitive science","Psychoanalysis and behaviourism","Neuroscience","Evolutionary theory"], a:1, why:"It saw both as pessimistic or mechanistic."},
 {q:"What helped spark the cognitive revolution?", o:["Chomsky's critique of behaviourist accounts of language","The discovery of the unconscious","Wundt's laboratory","The Bobo doll studies"], a:0, why:"Plus the computer as a model of information processing."},
 {q:"Engel's biopsychosocial model explains illness through:", o:["Biology alone","Interacting biological, psychological and social factors","Social factors alone","Childhood conflict"], a:1, why:"Science, 1977."},
 {q:"For Aquinas (ST I q.75 a.1), the soul is:", o:["A very fine body","The first principle of life, the form of a living body","The brain","A separate person using a body"], a:1, why:"Not a body, but what makes a body alive."}],
mem:{keys:[["Wundt (1879)","First psychology laboratory at Leipzig; introspection; psychology as a natural science."],["The schools","Structuralism, functionalism, psychoanalysis, Gestalt, behaviourism, humanism, cognitive psychology."],["Soul as form","Aquinas and CCC 365: the soul is the form of the body; one person thinks and feels."]],
 cards:[["Name the seven contemporary perspectives.","Biological, evolutionary, psychodynamic, behavioural, cognitive, humanistic, sociocultural."],["What did the cognitive revolution restore?","The scientific study of mental processes such as memory, attention and language."],["How was psychology misused under apartheid?","Tests standardised on white samples were used unfairly and to rationalise racial hierarchy; the profession was segregated until PsySSA (1994)."],["How does Aquinas show the soul is not a body (ST I q.75 a.1)?","If being a body sufficed for life, every body would live; so life's first principle is the form of a body, not a body."]]}
});

L({id:"psy-methods", title:"Research methods: how psychologists know", refs:"Weiten ch. 2 · Open Science Collaboration (2015) · Popper · ST I q.84 a.6 · CCC 159, 2292–2295", mins:25,
outcomes:["Explain the steps of the scientific method and the role of theory, hypothesis and operational definition","Distinguish descriptive, correlational and experimental research and what each can conclude","Identify independent, dependent and extraneous variables, and threats such as confounding, sampling bias and placebo effects","Explain reliability and validity of measurement","Describe research ethics in South Africa and the lessons of the replication crisis","Explain Aquinas's account of how knowledge begins in sense experience, and the Church's teaching on faith and science"],
sections:[
 {h:"Why common sense is not enough", body:`Psychology is **empirical**: its claims must be tested against systematic observation. Common sense is not enough because it is often contradictory ('birds of a feather flock together' and 'opposites attract'), it is distorted by **hindsight bias** (after we learn a result we feel we knew it all along) and **confirmation bias** (we notice evidence that fits our beliefs), and it rests on vivid anecdotes rather than representative samples.

Science handles these problems by making claims precise, collecting data publicly, and exposing ideas to the possibility of being wrong. Karl Popper argued that a scientific theory must be **falsifiable**: it must make predictions that could, in principle, turn out false. A theory that can explain every possible outcome explains nothing.`},
 {h:"The scientific method", body:`Research usually proceeds in five steps:

1. **Formulate a testable hypothesis.** A **theory** is a system of interrelated ideas that explains a body of findings; a **hypothesis** is a specific, testable prediction derived from it. Every key concept must be given an **operational definition**, describing exactly how it will be measured. 'Stress' might be operationalised as scores on a questionnaire, cortisol levels or heart rate.
2. **Select the research method and design the study.**
3. **Collect the data**, using direct observation, questionnaires, interviews, psychological tests, physiological recording or archival records.
4. **Analyse the data and draw conclusions**, usually with statistics (see the next lesson).
5. **Report the findings**, typically in a peer-reviewed journal, where other experts evaluate the work before publication, so that it can be checked, criticised and **replicated**.

Theories gain strength when many studies, using different methods, converge on the same conclusion.`},
 {h:"Measurement: reliability and validity", body:`Any measure, from an IQ test to a depression scale, must be **reliable** and **valid**.

- **Reliability** is consistency. **Test–retest reliability**: do people get similar scores on two occasions? **Internal consistency**: do the items measure the same thing? **Inter-rater reliability**: do two observers agree?
- **Validity** is whether a measure measures what it claims to. **Content validity**: does it cover the whole construct? **Criterion-related validity**: does it predict relevant outcomes (an aptitude test predicting university marks)? **Construct validity**: does it behave as the theory says it should, correlating with related measures and not with unrelated ones?

A measure can be reliable without being valid (a scale that consistently reads 2 kg too heavy), but it cannot be valid without being reliable. In South Africa, measures standardised elsewhere must be checked for **cross-cultural fairness** and appropriate norms (PSY 303).`},
 {h:"Descriptive and correlational research", body:`**Descriptive and correlational methods** observe variables as they naturally occur.

- **Naturalistic observation**: watching behaviour in its natural setting without intervening (children's play in a schoolyard). It has high realism, but observers can bias what they record and their presence may change behaviour (**reactivity**).
- **Case studies**: in-depth investigation of one person or group, often clinical. Phineas Gage and H.M. taught neuroscience a great deal, but case studies are hard to generalise and vulnerable to the investigator's bias.
- **Surveys**: questionnaires or interviews about attitudes and behaviour. They reach many people cheaply, but depend on honest self-report (**social desirability bias**) and on representative **sampling**.

A **correlation** is the degree to which two variables are related, measured by the **correlation coefficient** (r), ranging from −1 to +1. The sign gives the direction (positive: both rise together; negative: one rises as the other falls) and the size gives the strength.

The crucial rule: **correlation does not establish causation**. If social media use correlates with depression, social media might cause depression, depression might cause more scrolling (the **directionality problem**), or a third variable, such as loneliness or poor sleep, might cause both (the **third-variable problem**). Correlational research is still invaluable: it allows prediction and the study of variables that cannot ethically be manipulated, like childhood abuse or brain injury.`},
 {h:"Experiments: the logic of cause", body:`The **experiment** is the method that can establish cause and effect. The researcher manipulates an **independent variable** (IV), observes its effect on a **dependent variable** (DV), and controls everything else.

A typical design has an **experimental group**, which receives the treatment, and a **control group**, which does not. **Random assignment**, giving every participant an equal chance of being in either group, makes the groups equivalent on average in everything except the IV. If the groups then differ on the DV, the IV is the most plausible cause.

Threats to this logic:

- **Extraneous and confounding variables**: anything other than the IV that differs between groups and could explain the result.
- **Sampling bias**: a sample that does not represent the population. Much psychology has relied on **WEIRD** samples (Western, educated, industrialised, rich, democratic), a serious problem for generalising to South Africa.
- **Placebo effects**: improvement because participants expect it. Placebo control groups receive an inert treatment.
- **Experimenter bias**: researchers unintentionally influence results. The **double-blind** procedure, in which neither participants nor experimenters know who is in which group, guards against both.

Experiments have their own weakness: tightly controlled laboratory conditions may be artificial, so findings may not generalise to real life (**external validity**). Field experiments and converging evidence help.`},
 {h:"Ethics and the replication crisis", body:`Psychological research involves human beings and animals, so it is bound by ethics. Core principles include **informed consent**, the **right to withdraw** without penalty, **confidentiality**, minimising harm, and **debriefing** after any deception. In South Africa, research must be approved by a registered **research ethics committee** under the National Health Act and the National Health Research Ethics Council's guidelines, and psychologists are bound by the HPCSA's ethical rules. The **Protection of Personal Information Act (POPIA)** governs personal data. Classic studies such as Milgram's obedience experiments and the Stanford prison study helped prompt these protections.

Science also needs honesty about its own reliability. In 2015 the **Open Science Collaboration** repeated 100 studies published in three leading psychology journals. While 97% of the original studies had reported significant results, only **36%** of the replications did, and replication effects were on average about **half** the size of the originals. Causes include small samples, **publication bias** (journals favouring positive results), and flexible analysis choices ('p-hacking'). The response has been healthy: **preregistration** of hypotheses and analysis plans, larger samples, data sharing, registered reports and multilab replications. The lesson for a student is not cynicism but calibrated trust: weigh replicated findings and meta-analyses more heavily than single striking studies.`},
 {h:"Applying it", kind:"pr", body:`A news headline reads: 'Students who eat breakfast get better marks.' Ask:

- **What design was used?** If students were simply surveyed, it is **correlational**: breakfast eaters may differ in sleep, family routine or income (third variables), so we cannot say breakfast causes better marks.
- **How would you test it experimentally?** Randomly assign students to receive a school breakfast or not (IV), measure marks or attention (DV), keep teachers blind to the condition, and use a large, representative sample.
- **Operational definitions:** what counts as 'breakfast'? Which 'marks'?
- **Ethics:** would withholding breakfast harm anyone? A waiting-list design, where the control group gets breakfast later, may be fairer.

**Self-test:** in 'Does caffeine improve memory?', name the IV, the DV and one possible confound.`},
 {h:"Experience, memory and science", kind:"th", body:`Aristotle, followed by Aquinas, described how knowledge grows: from sensation comes memory, from many memories of the same thing comes **experience**, and from experience comes art and science, the grasp of universal causes (Aquinas, *Commentary on the Metaphysics*, Book I, lecture 1). Psychology's methods are a disciplined version of that ascent: systematic observation, replicated findings, then theories about causes.

Aquinas also insisted that we must not claim more certainty than our subject allows, a principle the replication crisis has painfully re-taught.`}
],
theo:{h:"Knowledge begins in the senses: faith, reason and research", body:`**Aquinas on how we know.** In ST I q.84 a.6 Aquinas asks whether intellectual knowledge is derived from sensible things. Against Plato, who thought we know through innate Forms, and against those who thought the senses merely prompt the mind, he answers that 'our intellectual knowledge begins in sense'. The senses supply images (phantasms); the **agent intellect** abstracts from them the intelligible natures of things. Nothing is in the intellect that was not first, in some way, in the senses, yet the intellect grasps more than the senses do: natures, causes and universals. This is a philosophical foundation for empirical science: careful observation is the normal road to understanding.

**The Church on faith and science.** The First Vatican Council taught that there can never be a real disagreement between faith and reason, since the same God reveals mysteries and gives the light of reason (*Dei Filius*, ch. 4). The *Catechism* applies this directly: methodical research in all branches of knowledge, if carried out in a truly scientific manner and in keeping with moral norms, can never conflict with the faith, because the things of the world and the things of faith derive from the same God (CCC 159). St John Paul II's *Fides et Ratio* (1998) opens with the image of faith and reason as 'two wings on which the human spirit rises to the contemplation of truth'.

**The ethics of research.** The Church also teaches limits. Research on human beings is a means of serving human good, but it 'cannot legitimate acts that are in themselves contrary to the dignity of persons', and experimentation is not morally legitimate without the free and informed consent of the subject or those who legitimately speak for them (CCC 2292–2295). Informed consent and harm minimisation in modern research ethics express the same principle: the person is never merely a means.

**For a psychologist.** A Thomist should be the last to fear honest data. Findings that surprise us call for better understanding, and failures to replicate are an exercise in intellectual humility, which Aquinas would count part of the virtue of studiousness (*studiositas*), the right ordering of the desire to know (ST II-II q.166).`,
 terms:[["Agent intellect","The active power of the intellect that abstracts universal concepts from sense images."],["Phantasm","A sensory image held in the imagination, from which the intellect abstracts concepts."],["Studiousness (studiositas)","The virtue moderating the desire for knowledge, opposed to curiosity in the bad sense and to negligence (ST II-II q.166–167)."],["Dei Filius","The First Vatican Council's 1870 constitution on faith and reason."]],
 read:"ST I q.84 a.6; ST II-II q.166 a.1; CCC 159; CCC 2292–2296"},
terms:[["Hypothesis","A specific, testable prediction derived from a theory."],["Operational definition","A description of exactly how a variable will be measured or manipulated."],["Falsifiability","Popper's criterion: a scientific claim must be capable of being shown false."],["Correlation coefficient (r)","A number from −1 to +1 describing the direction and strength of the relationship between two variables."],["Independent variable","The variable an experimenter manipulates."],["Dependent variable","The variable measured to see whether it is affected by the independent variable."],["Random assignment","Allocating participants to conditions by chance, so groups are equivalent on average."],["Double-blind","A procedure in which neither participants nor experimenters know who is in which condition."],["Reliability and validity","Consistency of a measure, and whether it measures what it claims to."],["Replication","Repeating a study to see whether its findings hold."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 2. Open Science Collaboration (2015) Estimating the reproducibility of psychological science. *Science*, 349(6251), aac4716. doi:10.1126/science.aac4716. Popper, K. (1959) *The Logic of Scientific Discovery*. London: Hutchinson. Henrich, J., Heine, S.J. & Norenzayan, A. (2010) The weirdest people in the world? *Behavioral and Brain Sciences*, 33(2–3), 61–83. National Health Research Ethics Council (2015) *South African Ethics in Health Research Guidelines*, 2nd edn. Pretoria: Department of Health. John Paul II (1998) *Fides et Ratio*. *Catechism of the Catholic Church*, 159, 2292–2296. Aquinas, *Summa Theologiae* I q.84 a.6; II-II q.166.`,
quiz:[
 {q:"Popper's criterion for a scientific theory is that it must be:", o:["Popular","Falsifiable","Proven true","Based on introspection"], a:1, why:"It must make predictions that could turn out false."},
 {q:"Measuring 'anxiety' as a score on a specific questionnaire is an example of:", o:["A hypothesis","An operational definition","Random assignment","Replication"], a:1, why:"It specifies how the concept is measured."},
 {q:"A scale that reads 2 kg too heavy every time is:", o:["Valid but unreliable","Reliable but not valid","Neither","Both"], a:1, why:"Consistent, but wrong."},
 {q:"A correlation of r = −.70 indicates:", o:["A weak positive relationship","A strong negative relationship","No relationship","Causation"], a:1, why:"Sign = direction; size = strength."},
 {q:"Loneliness causing both heavy social media use and depression illustrates the:", o:["Directionality problem","Third-variable problem","Placebo effect","Sampling bias"], a:1, why:"A third variable explains the correlation."},
 {q:"Which method can establish cause and effect?", o:["Survey","Case study","Experiment","Naturalistic observation"], a:2, why:"Manipulating the IV with random assignment."},
 {q:"In 'Does sleep loss impair memory?', memory performance is the:", o:["Independent variable","Dependent variable","Confound","Control group"], a:1, why:"It is what is measured."},
 {q:"The double-blind procedure controls for:", o:["Sampling bias only","Placebo effects and experimenter bias","Low reliability","Ethical problems"], a:1, why:"Neither side knows the condition."},
 {q:"The Open Science Collaboration (2015) found significant results in about what share of replications?", o:["97%","68%","36%","5%"], a:2, why:"Versus 97% of originals."},
 {q:"For Aquinas (ST I q.84 a.6), intellectual knowledge:", o:["Is innate","Begins in sense experience","Has nothing to do with the senses","Comes only from authority"], a:1, why:"The intellect abstracts from sense images."},
 {q:"According to CCC 159, scientific research carried out properly:", o:["Threatens faith","Can never truly conflict with faith","Is irrelevant to faith","Needs Church approval for each study"], a:1, why:"Both come from the same God."}],
mem:{keys:[["Correlation ≠ causation","Directionality and third-variable problems; only experiments with random assignment show cause."],["Reliability vs validity","Consistency versus measuring what it claims; reliability is necessary but not sufficient."],["Replication crisis","OSC (2015): 36% of 100 replications significant; reforms include preregistration and larger samples."]],
 cards:[["List the five steps of the scientific method.","Hypothesis, design, collect data, analyse, report (peer review and replication)."],["What does random assignment achieve?","Groups equivalent on average, so differences in the DV can be attributed to the IV."],["What are WEIRD samples and why do they matter in SA?","Western, educated, industrialised, rich, democratic participants; findings may not generalise."],["What does the Church require of research on persons?","Respect for dignity and free, informed consent (CCC 2292–2295)."]]}
});

L({id:"psy-stats", title:"Statistics for psychologists", refs:"Cohen (1988) · Ioannidis (2005) · Button et al. (2013) · ST I-II q.94 a.4 · ST I q.86 a.3", mins:24,
outcomes:["Calculate and interpret the mean, median, mode, range and standard deviation","Describe the normal distribution, z-scores and percentiles","Interpret correlation and regression, including r², and recognise their limits","Explain hypothesis testing, the p-value, Type I and II errors and statistical power","Interpret effect sizes (d, r) and confidence intervals, and explain why a meta-analysis is stronger than a single study","Explain what Aquinas means by knowledge that holds 'for the most part'"],
sections:[
 {h:"Describing data", body:`**Descriptive statistics** summarise a set of scores.

**Central tendency** describes the typical score:

- The **mean** is the arithmetic average: add the scores and divide by how many there are.
- The **median** is the middle score when scores are put in order.
- The **mode** is the most frequent score.

Take five students' anxiety scores: 4, 5, 5, 6 and 30. The mean is 50 ÷ 5 = **10**, the median is **5**, and the mode is **5**. One extreme score (an **outlier**) has pulled the mean upwards. When a distribution is **skewed** (lopsided, with a long tail), the median usually describes the typical person better. Income is the classic case: in South Africa, one of the most unequal countries in the world, mean income is far above the median.

**Variability** describes how spread out scores are:

- The **range** is the highest minus the lowest score (30 − 4 = 26 above).
- The **standard deviation** (SD) is, roughly, the average distance of scores from the mean. A small SD means scores cluster tightly; a large SD means they are widely spread. Two classes can have the same mean mark of 60% but very different SDs.`},
 {h:"The normal distribution", body:`Many psychological characteristics, such as height, reaction time and scores on intelligence tests, approximate a **normal distribution**: a symmetrical, bell-shaped curve with the mean, median and mode in the centre. In a normal distribution:

- About **68%** of scores fall within one SD of the mean.
- About **95%** fall within two SDs.
- About **99.7%** fall within three SDs.

IQ tests are scaled to have a mean of **100** and an SD of **15**. So about 68% of people score between 85 and 115, and about 95% between 70 and 130.

A **z-score** expresses a score in SD units from the mean: z = (score − mean) ÷ SD. An IQ of 130 is z = (130 − 100) ÷ 15 = +2, which is about the 98th **percentile** (higher than roughly 98% of the norm group). Z-scores let us compare scores on different tests, and they are the basis of how psychological tests are normed and interpreted (PSY 303).`},
 {h:"Correlation and regression", body:`The **correlation coefficient** r summarises the linear relationship between two variables, from −1 through 0 to +1. A **scatterplot** shows the data: each point is one person's pair of scores.

Squaring r gives **r²**, the proportion of variance in one variable that is 'accounted for' by the other. If study hours and marks correlate at r = .50, then r² = .25: 25% of the variation in marks is associated with study hours, and 75% with everything else. Even a 'strong' correlation in psychology leaves most of the story untold.

**Regression** uses a correlation to predict one variable from another: given a person's score on X, what is our best estimate of Y? **Multiple regression** uses several predictors at once, for example predicting university success from school marks, motivation and socioeconomic status.

Correlation has limits. It captures only **linear** relationships (anxiety and performance follow an inverted U), it is sensitive to outliers, and **restriction of range** can hide real relationships (in a sample of only top students, school marks may barely predict university marks). And, as the last lesson stressed, correlation does not establish causation.`},
 {h:"Inference: hypothesis testing and p-values", body:`**Inferential statistics** help us decide whether a result in a sample is likely to reflect something real in the population or could easily have arisen by chance.

The logic runs like this. Assume the **null hypothesis** (H₀): there is no effect or no difference. Collect data and calculate the probability of getting results at least as extreme as yours **if the null hypothesis were true**. That probability is the **p-value**. By convention, if p < .05, the result is called **statistically significant** and the null is rejected.

What p does **not** mean is equally important. A p-value of .03 does not mean there is a 3% chance the null is true, or a 97% chance the result will replicate. It is a statement about data given a hypothesis, not about the hypothesis given the data.

Two errors are possible:

- **Type I error** (false positive): rejecting a true null hypothesis. With α = .05, this happens 5% of the time when there is truly no effect.
- **Type II error** (false negative): failing to reject a false null, missing a real effect.

**Statistical power** is the probability of detecting an effect that really exists. Power increases with larger samples, larger effects and less noisy measures. Button et al. (2013) showed that the average power of neuroscience studies was very low, which not only means real effects are missed, but also that significant findings are **more likely to be false** and to exaggerate effect sizes. Ioannidis (2005) famously argued that, given small samples, small effects, flexible analyses and bias, most published research findings in many fields may be false.`},
 {h:"Effect sizes, confidence intervals and meta-analysis", body:`Statistical significance tells you whether an effect is likely to be non-zero; it does not tell you whether it is **large or important**. With a huge sample, a trivial difference becomes 'significant'.

An **effect size** measures magnitude. Two are common:

- **Cohen's d**: the difference between two group means in SD units. Jacob Cohen (1988) suggested d = 0.2 as small, 0.5 as medium and 0.8 as large, though he warned these are rough guides.
- **r**, used as an effect size for relationships: about .10 small, .30 medium, .50 large.

A **confidence interval** (CI) gives a range of plausible values for the true effect. A 95% CI for d of 0.10 to 0.90 says the effect is probably positive but its size is very uncertain; 0.45 to 0.55 is far more precise. Narrow intervals come from large samples.

A **meta-analysis** statistically combines the effect sizes from many studies on the same question, weighting larger and more precise studies more heavily. It gives a better estimate than any single study and can examine **moderators** (when is the effect larger?) and **publication bias** (are small negative studies missing?). This is why this course gives priority to meta-analyses: when you meet 'g = 0.32' or 'OR = 3.9', you now know what to ask.`},
 {h:"Reading a results section", kind:"pr", body:`Practise on this sentence: 'Students in the retrieval-practice group (M = 72.4, SD = 10.1) scored higher than the rereading group (M = 64.2, SD = 11.3), t(98) = 3.82, p < .001, d = 0.76, 95% CI [0.35, 1.16].'

- **M** and **SD**: the mean and standard deviation of each group.
- **t(98) = 3.82**: the test statistic and its degrees of freedom (about the sample size minus two).
- **p < .001**: very unlikely if there were no true difference.
- **d = 0.76**: a medium-to-large effect, about three-quarters of an SD.
- **95% CI [0.35, 1.16]**: the true effect is plausibly anywhere from small-to-medium to very large; more studies would narrow it.

**Calculate:** for the scores 2, 4, 4, 6, 9, find the mean (5), the median (4) and the range (7).`},
 {h:"Certainty 'for the most part'", kind:"th", body:`Aquinas distinguishes knowledge that holds **always** (as in mathematics) from knowledge of things that hold **for the most part** (*ut in pluribus*). In practical matters, he notes, general rules hold in most cases but can fail in particular ones, and the more we descend to particulars the more exceptions appear (ST I-II q.94 a.4).

Statistics is a mathematics of 'for the most part'. An effect size describes a tendency across people, never a law binding each one. That is a safeguard for the dignity of the individual: a finding that a group tends to score lower on a test says nothing certain about the person in front of you.`}
],
theo:{h:"Contingent things, universal science and the individual person", body:`**The problem.** Aristotle held that science (*scientia*) is knowledge of the universal and necessary. Yet psychology studies contingent things: particular people who could act otherwise. How can there be a science of them?

**Aquinas's answer.** In ST I q.86 a.3, Aquinas asks whether our intellect can know contingent things. He answers that contingent things can be considered in two ways: as **contingent** in their particular instances, they are known directly by the senses and only indirectly by the intellect; but they also contain something **necessary**, because every contingent thing has a nature and causes that act in regular ways. So there can be a science of contingent things insofar as we grasp the general patterns in them, which hold 'for the most part'. Natural sciences, he notes, deal with things that happen in most cases.

In ST I-II q.94 a.4 he makes a related point about practical reason: the general principles are the same for all, but as we descend to particular conclusions, the rule that holds in most cases can fail in a particular case, because of particular circumstances. His example is returning entrusted goods: normally right, but not if they would be used to attack the country.

**Prudence and the individual.** This is why Aquinas places **prudence**, not science, at the centre of practical life: prudence applies universal knowledge to the particular case with attention to circumstances (ST II-II q.47 a.3). A psychologist uses statistical knowledge as a Thomist uses moral principles: indispensable, but applied to this person by practical wisdom. Overgeneralising from group statistics to an individual, the **ecological fallacy**, is both a statistical error and a failure of prudence.

**Freedom.** Statistical regularity does not abolish free will. Aquinas holds that human acts proceed from reason and will, so they are not necessitated, yet because most people follow their passions and habits, human behaviour shows regularities that can be studied (compare ST I q.115 a.4 ad 3, where he notes that most people follow their bodily passions, so predictions about them come true for the most part).`,
 terms:[["Scientia","Aristotelian–Thomistic 'science': certain knowledge through causes of what is universal."],["Ut in pluribus","'For the most part': what happens in most cases but admits exceptions."],["Prudence","The virtue of right reason applied to action, which applies general principles to particular circumstances."],["Ecological fallacy","Inferring something about an individual from statistics about a group."]],
 read:"ST I q.86 a.3; ST I-II q.94 a.4; ST II-II q.47 a.3; ST I q.115 a.4 ad 3"},
terms:[["Mean, median, mode","The average, the middle score, and the most frequent score."],["Standard deviation","A measure of how far scores typically lie from the mean."],["Normal distribution","A symmetrical bell curve; about 68% of scores lie within 1 SD and 95% within 2 SDs."],["Z-score","A score expressed in standard deviations from the mean."],["r²","The proportion of variance in one variable associated with another."],["Null hypothesis","The assumption of no effect or no difference, which a test tries to reject."],["p-value","The probability of results at least as extreme as those observed if the null hypothesis were true."],["Type I and Type II errors","False positive and false negative."],["Statistical power","The probability of detecting a real effect."],["Effect size","A measure of the magnitude of an effect, such as Cohen's d or r."],["Meta-analysis","A statistical synthesis of effect sizes across many studies."]],
sources:`Cohen, J. (1988) *Statistical Power Analysis for the Behavioral Sciences*, 2nd edn. Hillsdale, NJ: Erlbaum. Ioannidis, J.P.A. (2005) Why most published research findings are false. *PLoS Medicine*, 2(8), e124. doi:10.1371/journal.pmed.0020124. Button, K.S. et al. (2013) Power failure: why small sample size undermines the reliability of neuroscience. *Nature Reviews Neuroscience*, 14(5), 365–376. doi:10.1038/nrn3475. Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn, Appendix B. Aquinas, *Summa Theologiae* I q.86 a.3; I-II q.94 a.4; II-II q.47 a.3.`,
quiz:[
 {q:"For the scores 4, 5, 5, 6, 30, which best describes the typical score?", o:["The mean (10)","The median (5)","The range (26)","The SD"], a:1, why:"The outlier distorts the mean."},
 {q:"In a normal distribution, about what percentage of scores fall within one SD of the mean?", o:["50%","68%","95%","99.7%"], a:1, why:"95% within two."},
 {q:"With IQ mean 100 and SD 15, an IQ of 85 has a z-score of:", o:["+1","−1","−15","0"], a:1, why:"(85 − 100) ÷ 15."},
 {q:"If r = .40, the proportion of variance accounted for is:", o:["40%","16%","4%","60%"], a:1, why:"r² = .16."},
 {q:"A p-value of .03 means:", o:["A 3% chance the null is true","Results this extreme would occur 3% of the time if the null were true","A 97% chance of replication","The effect is large"], a:1, why:"Probability of data given H₀."},
 {q:"Concluding a therapy works when it really doesn't is a:", o:["Type I error","Type II error","Power failure","Confidence interval"], a:0, why:"False positive."},
 {q:"Which increases statistical power?", o:["Smaller samples","Larger samples","Noisier measures","Smaller effects"], a:1, why:"Also larger effects and better measures."},
 {q:"Cohen's d = 0.8 is conventionally:", o:["Small","Medium","Large","Negligible"], a:2, why:"0.2 small, 0.5 medium."},
 {q:"Why is a meta-analysis stronger than one study?", o:["It uses no statistics","It combines many studies, weighting by precision, and can test bias","It is always experimental","It avoids effect sizes"], a:1, why:"Better estimate, moderators, bias checks."},
 {q:"Button et al. (2013) argued that low power makes significant findings:", o:["More trustworthy","More likely to be false and exaggerated","Irrelevant","Always replicable"], a:1, why:"Low power undermines reliability."},
 {q:"Aquinas's 'for the most part' (ut in pluribus) means:", o:["Always and necessarily","True in most cases but admitting exceptions","Never true","Only in mathematics"], a:1, why:"ST I-II q.94 a.4; I q.86 a.3."}],
mem:{keys:[["Normal curve","68% within 1 SD, 95% within 2, 99.7% within 3; IQ mean 100, SD 15."],["p-value","P(data at least this extreme | H₀ true); not the probability H₀ is true."],["Effect size","Cohen's d: 0.2 small, 0.5 medium, 0.8 large; report with a CI."]],
 cards:[["When is the median better than the mean?","When the distribution is skewed or has outliers, e.g. income."],["Distinguish Type I and Type II errors.","False positive (rejecting a true null) vs false negative (missing a real effect)."],["What does a 95% confidence interval show?","A range of plausible values for the true effect; narrower means more precise."],["Why does statistics not abolish free will for Aquinas?","Human acts are not necessitated, but most people follow passions and habits, so regularities hold for the most part."]]}
});

});
