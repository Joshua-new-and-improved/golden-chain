A.pack("academy", A => {
/* Year 1 at degree depth, part 5: PSY 103 motivation, emotion, stress and health (Weiten chs 10, 13). */
const L = o => { A.lessons[o.id] = Object.assign({track:"core"}, o); };

L({id:"core-motivation", title:"Motivation: needs, drives, hunger and achievement", refs:"Weiten ch. 10 · Maslow (1943) · Deci & Ryan (2000) · McClelland · ST I-II q.1 a.6; q.2; q.3 a.8", mins:25,
outcomes:["Define motivation and compare drive, incentive, arousal, evolutionary and humanistic theories","Explain self-determination theory and intrinsic versus extrinsic motivation","Describe the biological, environmental and cultural regulation of hunger, and the causes of obesity","Describe sexual motivation and the human sexual response at an introductory level","Explain achievement motivation and goal-setting","Explain Aquinas's account of the last end and why happiness is not found in created goods"],
sections:[
 {h:"What motivation is", body:`**Motivation** refers to goal-directed behaviour: the processes that energise, direct and sustain action. Psychologists explain it in several ways:

- **Drive theories** (Clark Hull): biological needs create internal tension (drives) that push us to restore **homeostasis**, a state of physiological balance. Hunger drives eating; thirst drives drinking. Drive theory struggles to explain why we eat when not hungry or seek out excitement.
- **Incentive theories**: external goals **pull** us. Expectancy-value models say motivation depends on how much we value a goal and how likely we think we are to reach it.
- **Arousal theory**: people seek an **optimal level of arousal**. The **Yerkes-Dodson law** describes an inverted-U relationship between arousal and performance: too little and too much arousal impair performance, and the optimal level is lower for complex tasks.
- **Evolutionary theories**: motives such as affiliation, dominance and sexual desire exist because they increased reproductive fitness.

Psychologists distinguish **biological motives** (hunger, thirst, sex, temperature) from **social motives** (achievement, affiliation, autonomy, power), which are largely learned.`},
 {h:"Maslow and self-determination", body:`**Abraham Maslow**'s **hierarchy of needs** (1943) proposed that needs are arranged in levels: **physiological**, **safety**, **belongingness and love**, **esteem**, and at the top **self-actualisation**, the realisation of one's potential. Lower needs must be largely met before higher needs become prominent. The hierarchy is intuitive and widely taught, but research has found little support for a strict order: people pursue belonging and meaning even in deprivation, and the ordering varies across cultures.

**Self-determination theory** (Edward Deci and Richard Ryan, 2000) has much stronger empirical support. It proposes three basic psychological needs:

- **Autonomy**: experiencing one's actions as self-endorsed.
- **Competence**: feeling effective.
- **Relatedness**: feeling connected to others.

When these needs are supported, people show more **intrinsic motivation** (doing something for its own sake), well-being and persistence. **Extrinsic motivation** (doing something for rewards or to avoid punishment) can be internalised when people understand and endorse the value of an activity. A controversial finding, the **overjustification effect**, is that tangible rewards for an activity people already enjoy can reduce intrinsic motivation, especially when the rewards feel controlling.`},
 {h:"Hunger", body:`Hunger is regulated by an interplay of biological, environmental and cultural factors.

**Biological factors**:

- **The brain**: the **hypothalamus** integrates signals about energy needs. Early lesion studies pointed to a 'hunger centre' (lateral hypothalamus) and a 'satiety centre' (ventromedial hypothalamus); the modern view emphasises circuits including the **arcuate nucleus** and paraventricular nucleus.
- **Glucose**: blood sugar levels are monitored, and drops are associated with hunger.
- **Hormones**: **ghrelin**, released by the empty stomach, stimulates hunger; **leptin**, released by fat cells, signals the body's energy stores and reduces appetite over the long term; **insulin** regulates glucose uptake. Many people with obesity become resistant to leptin's effects.
- **Digestive signals**: stomach distension and hormones such as CCK signal fullness.

**Environmental and cultural factors**: we eat by habit, time of day and social occasion; the sight and smell of food, portion size and variety increase intake; stress and boredom trigger eating; culture teaches what is food and how much is appropriate. **Learned preferences** develop through repeated exposure and association.

**Obesity** has risen worldwide. In South Africa, adult obesity is high, especially among women. Contributors include **genetic predisposition** (heritability of weight is substantial), an environment of cheap, energy-dense processed foods, reduced physical activity, and poverty. The concept of a **set point** (a weight the body defends) or the more flexible **settling point** helps explain why lost weight is often regained. Obesity is not simply a failure of willpower, though behaviour matters.`},
 {h:"Sexual motivation", body:`Sexual motivation has biological, psychological and social dimensions. William Masters and Virginia Johnson described a **human sexual response cycle** with phases of **excitement**, **plateau**, **orgasm** and **resolution**; later models emphasise desire and the role of emotional intimacy, especially in women's sexuality.

Evolutionary psychologists propose that men and women evolved somewhat different mating strategies because of differences in parental investment (Trivers): women, investing more in each child, would be choosier. David Buss's cross-cultural survey of 37 cultures (1989) found that men tended to rate physical attractiveness and youth more highly, and women financial prospects and ambition, though both sexes valued kindness and intelligence most. Critics argue that social roles and economic inequality explain much of the difference; where gender equality is greater, the differences shrink.

**Sexual orientation** refers to a person's enduring pattern of attraction. Research suggests it arises from a combination of genetic, prenatal hormonal and other factors not yet well understood, and that it is not chosen in the ordinary sense. You will meet sexuality again in developmental and social psychology, and the Church's teaching on sexual morality in PHI 201.`},
 {h:"Achievement motivation", body:`**Achievement motivation** is the need to master difficult challenges, outperform others and meet high standards. David McClelland measured it with the **Thematic Apperception Test**, asking people to tell stories about ambiguous pictures and scoring achievement themes. People high in achievement motivation tend to choose **moderately difficult** tasks (where success is uncertain but possible), persist longer and work harder.

John Atkinson added that behaviour depends also on the **fear of failure**, the **probability of success** and the **incentive value** of success.

Two further ideas are widely used:

- **Goal-setting theory** (Locke and Latham): specific, challenging goals with feedback produce better performance than vague 'do your best' goals, as long as people are committed and have the ability.
- **Achievement goals**: **mastery goals** (aiming to learn and improve) are associated with deeper learning and persistence; **performance goals** (aiming to look competent or outperform others) can motivate but also increase anxiety and avoidance of challenge.

Carol Dweck's claims about 'growth mindset' interventions have attracted attention, but large studies have found the effects on achievement to be small on average, larger for some struggling students.`},
 {h:"Applying it", kind:"pr", body:`A first-year student says, 'I'm only studying for the marks; I don't care about the subject.' Using today's lesson:

- **Self-determination theory**: support autonomy (choose topics that connect to her own interests), competence (achievable steps and feedback) and relatedness (a study group).
- **Goal-setting**: replace 'study more' with 'complete three retrieval sessions on chapter 4 this week'.
- **Mastery goals**: focus on understanding rather than comparing marks.
- **Yerkes-Dodson**: high exam anxiety may be pushing her past the optimal level of arousal for complex tasks.

**Self-test:** which hormone signals hunger from the stomach, and which signals long-term energy stores?`},
 {h:"What all motivation seeks", kind:"th", body:`Aquinas begins his treatment of human action not with drives but with **ends**. Every agent acts for an end, and every human desire is, in the end, a desire for **happiness**, the complete good that satisfies (ST I-II q.1 a.6). Maslow's 'self-actualisation' is a modern echo, but Aquinas asks a further question: what could actually fulfil a rational being?

His answer, argued step by step, is that no created good can, only God (ST I-II q.2–3).`}
],
theo:{h:"The last end: why only God fulfils the human heart", body:`**Everything is desired for the sake of happiness (ST I-II q.1 a.6).** Aquinas argues that whatever a person desires, they desire it as good, and either as their complete good or as leading to it. There must be a **last end**, otherwise desire would go on infinitely and nothing would ever be chosen. In this sense, all human motivation is ordered, consciously or not, to happiness (*beatitudo*).

**Where happiness is not (ST I-II q.2).** In eight articles, Aquinas examines candidates for happiness and rejects each:

- **Wealth** (a.1): it is only a means, sought for something else.
- **Honours** (a.2) and **fame** (a.3): they depend on others and follow excellence rather than constituting it.
- **Power** (a.4): it can be used for good or evil, so it is not the highest good.
- **Bodily goods** such as health (a.5): the soul is greater than the body.
- **Pleasure** (a.6): pleasure follows the possession of a good; it is not the good itself.
- **Goods of the soul** such as virtue and knowledge (a.7): they are themselves participations, not the infinite good.
- **Any created good** (a.8): the will's object is **universal good**, so only an infinite good can satisfy it.

**Where happiness is (ST I-II q.3 a.8).** Perfect happiness consists in the vision of the divine essence: knowing God as he is. Imperfect happiness is possible in this life through virtue, but the restless longing of the heart is a sign that we are made for more. Augustine's line, 'You have made us for yourself, O Lord, and our heart is restless until it rests in you' (*Confessions* I.1), is the theme. The *Catechism* opens with the same truth: 'The desire for God is written in the human heart' (CCC 27), and the Beatitudes 'respond to the natural desire for happiness' (CCC 1718).

**Natural and non-natural desires (ST I-II q.30 a.3).** Aquinas distinguishes **natural** desires (for food, drink, rest, shared by all) from **non-natural** desires that arise from reason's apprehension, and notes that natural desires are limited, while desires for things apprehended as good can become **infinite**, as with the desire for wealth. This explains why consumer culture never satisfies.

**Why it matters for a psychologist.** Self-determination theory's needs for autonomy, competence and relatedness map onto goods Aquinas recognised: freedom, virtue and friendship. But Aquinas adds a horizon: these goods are fulfilling because they are partial participations in the Good. A client chasing achievement, wealth or approval to fill an emptiness is living out Aquinas's analysis. Therapy can help reorder means and ends; faith names the end itself.`,
 terms:[["Last end (finis ultimus)","The final goal for which everything else is desired: happiness."],["Beatitudo","Happiness in the full sense: perfect in the vision of God, imperfect in this life through virtue."],["Natural and non-natural desire","Desires rooted in bodily nature, versus desires arising from reason's apprehension, which can become unlimited (ST I-II q.30 a.3)."],["Universal good","The good as such, the object of the will, which no finite good fully satisfies."]],
 read:"ST I-II q.1 a.6; q.2 a.1–8; q.3 a.8; q.30 a.3; CCC 27, 1718–1724"},
terms:[["Motivation","Processes that energise, direct and sustain goal-directed behaviour."],["Homeostasis","Physiological equilibrium that drives restore."],["Yerkes-Dodson law","Performance is best at moderate arousal; optimal arousal is lower for complex tasks."],["Hierarchy of needs","Maslow's ordering from physiological needs to self-actualisation."],["Self-determination theory","Autonomy, competence and relatedness as basic needs supporting intrinsic motivation."],["Overjustification effect","External rewards reducing intrinsic interest."],["Ghrelin and leptin","Stomach hormone that stimulates hunger; fat-cell hormone signalling energy stores."],["Set point / settling point","The weight the body tends to defend."],["Achievement motivation","The need to master challenges and meet high standards."],["Mastery and performance goals","Aiming to learn versus aiming to look competent."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 10. Maslow, A.H. (1943) A theory of human motivation. *Psychological Review*, 50(4), 370–396. Ryan, R.M. & Deci, E.L. (2000) Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist*, 55(1), 68–78. Buss, D.M. (1989) Sex differences in human mate preferences. *Behavioral and Brain Sciences*, 12(1), 1–49. Locke, E.A. & Latham, G.P. (2002) Building a practically useful theory of goal setting and task motivation. *American Psychologist*, 57(9), 705–717. Augustine, *Confessions* I.1. *Catechism of the Catholic Church*, 27, 1718–1724. Aquinas, *Summa Theologiae* I-II q.1–3, q.30.`,
quiz:[
 {q:"Drive theories explain motivation in terms of:", o:["External incentives","Restoring homeostasis","Self-actualisation","Social comparison"], a:1, why:"Hull's drive reduction."},
 {q:"The Yerkes-Dodson law states that performance is best at:", o:["Very low arousal","Moderate arousal, lower for complex tasks","Maximum arousal","No arousal"], a:1, why:"An inverted U."},
 {q:"At the top of Maslow's hierarchy is:", o:["Esteem","Safety","Self-actualisation","Belonging"], a:2, why:"Realising one's potential."},
 {q:"Self-determination theory's three basic needs are:", o:["Food, safety, love","Autonomy, competence, relatedness","Power, achievement, affiliation","Pleasure, wealth, honour"], a:1, why:"Deci and Ryan."},
 {q:"Rewarding children for drawing they already enjoy may reduce their interest. This is:", o:["Drive reduction","The overjustification effect","Homeostasis","Mastery orientation"], a:1, why:"Controlling rewards undermine intrinsic motivation."},
 {q:"Which hormone, released by the empty stomach, stimulates hunger?", o:["Leptin","Ghrelin","Insulin","Melatonin"], a:1, why:"Leptin signals energy stores."},
 {q:"People high in achievement motivation tend to choose:", o:["Very easy tasks","Moderately difficult tasks","Impossible tasks","No tasks"], a:1, why:"Success uncertain but possible."},
 {q:"Goal-setting theory recommends goals that are:", o:["Vague","Specific and challenging, with feedback","Easy","Set by others only"], a:1, why:"Locke and Latham."},
 {q:"For Aquinas (ST I-II q.1 a.6), all human desire is ultimately for:", o:["Pleasure","Happiness, the last end","Wealth","Survival only"], a:1, why:"There must be a last end."},
 {q:"Aquinas rejects pleasure as happiness because:", o:["Pleasure is evil","Pleasure follows the possession of a good rather than being the good itself","Pleasure is bodily only","Animals feel pleasure"], a:1, why:"ST I-II q.2 a.6."},
 {q:"For Aquinas, perfect happiness consists in:", o:["Self-actualisation","The vision of God","Virtue alone","Honour"], a:1, why:"ST I-II q.3 a.8."}],
mem:{keys:[["Theories of motivation","Drive (homeostasis), incentive, arousal (Yerkes-Dodson), evolutionary, humanistic (Maslow), SDT (autonomy, competence, relatedness)."],["Hunger","Hypothalamus, glucose, ghrelin (hunger), leptin (stores), plus environment and culture."],["Last end","All desire seeks happiness (ST I-II q.1); no created good satisfies (q.2); only God (q.3 a.8)."]],
 cards:[["Why is Maslow's hierarchy questioned?","Little evidence for a strict order; people seek higher needs in deprivation; varies by culture."],["Why is weight regain common after dieting?","The body defends a set or settling point, through hormones and metabolism."],["Distinguish mastery and performance goals.","Learning and improving, versus appearing competent or outperforming others."],["What are natural and non-natural desires?","Bodily desires that are limited, versus reason-driven desires that can become infinite (ST I-II q.30 a.3)."]]}
});

L({id:"core-emotion", title:"Emotion: components, theories and regulation", refs:"Weiten ch. 10 · James–Lange · Schachter & Singer (1962) · Lazarus · Wagenmakers et al. (2016) · Webb et al. (2012) · ST I-II q.22–25", mins:25,
outcomes:["Describe the cognitive, physiological and behavioural components of emotion","Explain the role of the autonomic nervous system and the amygdala, and the limits of the polygraph","Compare the James-Lange, Cannon-Bard, Schachter-Singer two-factor and appraisal theories","Evaluate evidence on facial expression, universality and the facial feedback hypothesis","Explain the process model of emotion regulation and what meta-analysis shows about strategies","Describe research on happiness","Explain Aquinas's account of the passions and their moral value"],
sections:[
 {h:"The components of emotion", body:`An **emotion** is a subjective conscious experience (the **cognitive** component) accompanied by bodily arousal (the **physiological** component) and characteristic overt expressions (the **behavioural** component).

- **Cognitive**: emotions involve **appraisals**, evaluations of what an event means for us. Whether you feel fear or excitement before a presentation depends partly on how you interpret your racing heart.
- **Physiological**: the **autonomic nervous system** (sympathetic arousal in fear and anger), hormones such as adrenaline, and brain circuits. The **amygdala** plays a central role in detecting threat and in fear learning; Joseph LeDoux described a fast 'low road' from the thalamus to the amygdala, which triggers fear before full cortical analysis, and a slower 'high road' through the cortex.
- **Behavioural**: facial expressions, posture and tone of voice. Paul Ekman's research suggested that a small set of **basic emotions** (happiness, sadness, anger, fear, surprise, disgust) have facial expressions recognised across cultures, though recognition is better within one's own culture, and cultures have different **display rules** about when it is appropriate to show emotion.

The **polygraph** ('lie detector') records autonomic arousal, not lying. Because innocent people can be anxious and guilty people calm, error rates are substantial, which is why polygraph results are generally not accepted as proof in courts.`},
 {h:"Classic theories", body:`- **James-Lange theory** (1880s): emotion **follows** bodily changes. We perceive a bear, our body reacts (heart pounding, running), and our awareness of these changes **is** the emotion. 'We feel afraid because we tremble.'
- **Cannon-Bard theory** (1920s): Walter Cannon objected that bodily changes are too slow and too similar across emotions to explain them. He proposed that the thalamus sends signals **simultaneously** to the cortex (producing the feeling) and to the body (producing arousal).
- **Schachter-Singer two-factor theory** (1962): emotion depends on **physiological arousal plus a cognitive label**. In their famous experiment, participants injected with adrenaline who were not told its effects seemed to take on the mood (euphoria or anger) of a confederate, while informed participants did not. The study has replication and methodological problems, but its idea, that we interpret arousal in context, has been influential: **misattribution of arousal**.
- **Appraisal theories** (Magda Arnold, Richard Lazarus): emotions arise from appraisals of an event's significance for our goals and well-being. **Primary appraisal** asks: is this relevant, harmful or beneficial? **Secondary appraisal** asks: can I cope? Different appraisal patterns produce different emotions (anger when someone is blamed for a harm; sadness when a loss is irrevocable).

Modern research partly vindicates James: bodily signals do contribute to emotional experience (**interoception**), and people with spinal cord injuries sometimes report changes in emotional intensity. But appraisal is now seen as central, and theories increasingly integrate body, brain and meaning.`},
 {h:"Faces, feedback and universality", body:`The **facial feedback hypothesis** proposes that facial expressions influence emotional experience. In Strack, Martin and Stepper's (1988) study, people holding a pen in their teeth (forcing a smile) rated cartoons funnier than those holding it with their lips. But a **registered replication** across 17 laboratories found essentially no effect: a difference of 0.03 units on a 10-point scale, compared with 0.82 in the original (Wagenmakers et al., 2016). A later meta-analysis of 286 effect sizes from 138 studies found that facial feedback effects are **small and variable** overall (Coles et al., 2019). The lesson: popular 'smile to feel happy' claims are much weaker than once thought.

**Universality** is debated too. **Basic emotion theory** (Ekman) holds that some emotions are biologically hard-wired with universal expressions. **Constructionist** theories (Lisa Feldman Barrett) argue that emotions are constructed by the brain from core affect (pleasantness and arousal) and culturally learned concepts, and that facial expressions vary much more across contexts and cultures than basic emotion theory allows. Most researchers accept some universal foundations and substantial cultural shaping.`},
 {h:"Regulating emotion", body:`**Emotion regulation** refers to the processes by which we influence which emotions we have, when, and how we experience and express them. James Gross's **process model** identifies points at which regulation can occur:

1. **Situation selection** (avoiding or approaching situations).
2. **Situation modification** (changing the situation).
3. **Attentional deployment** (distraction, concentration).
4. **Cognitive change** (reappraisal: changing the meaning of a situation).
5. **Response modulation** (suppressing or changing expression).

A meta-analysis of 306 experimental comparisons (Webb, Miles and Sheeran, 2012) found:

- **Cognitive change** had the largest effect overall (d = 0.36), with **reappraising the stimulus** and **perspective-taking** especially effective.
- **Attentional deployment** had no overall effect (d = 0.00): **distraction** helped (d = 0.27), but **concentrating** on one's feelings made things worse (d = −0.26).
- **Suppressing the expression** of emotion had some effect on outcomes (d = 0.32), but **suppressing the experience** or thoughts of the event did not (d = −0.04 and −0.12).

Habitual reliance on suppression is associated with poorer relationships and well-being, while reappraisal is associated with better outcomes. Difficulty regulating emotion is a **transdiagnostic** factor in many disorders, from anxiety and depression to borderline personality disorder.`},
 {h:"Happiness", body:`Research on **subjective well-being** (life satisfaction plus positive and low negative feelings) finds:

- **Weak predictors**: money (beyond meeting basic needs, income has diminishing effects on happiness), age, gender, parenthood, intelligence and attractiveness.
- **Moderate predictors**: health, social activity, religiosity (religious involvement is modestly associated with well-being, perhaps through community, meaning and hope).
- **Strong predictors**: close **relationships** (including marriage), **work** satisfaction, and **personality** (extraversion and low neuroticism).

Two further findings: **hedonic adaptation**, people adapt to many good and bad events, returning towards a baseline (though not fully after events such as unemployment or disability); and objective circumstances matter less than **subjective** appraisals and social comparisons.`},
 {h:"Applying it", kind:"pr", body:`A student panics before an oral exam: heart racing, hands shaking, thinking 'I'm going to fail'.

- **Two-factor and appraisal view**: arousal is being labelled as danger; **reappraisal** ('this is my body getting ready to perform') is the most effective strategy in the Webb meta-analysis.
- **Avoid**: trying to suppress the feeling, or concentrating on the symptoms.
- **Helpful**: brief **distraction** before going in, slow breathing to engage the parasympathetic system, and preparation (situation modification).

**Self-test:** according to James-Lange, does the racing heart cause the fear or the fear cause the racing heart?`},
 {h:"The passions, ordered by reason", kind:"th", body:`Aquinas devotes 27 questions of the *Summa* to the **passions** (ST I-II q.22–48), the most extensive treatment of emotion in medieval thought. Passions are movements of the sensory appetite in response to an apprehended good or evil, always accompanied by **bodily change** (q.22 a.3). He would recognise both James's emphasis on the body and Lazarus's emphasis on appraisal: the passion follows an apprehension and is felt in the body.

And he insists that passions are not bad in themselves: they become morally good when governed by reason (q.24 a.2).`}
],
theo:{h:"The passions: their nature, order and moral value", body:`**What a passion is (ST I-II q.22).** A passion (*passio*) is a movement of the **sensitive appetite** following on the perception of something as good or bad, together with a bodily change. Aquinas says passion is found properly where there is bodily transmutation (q.22 a.3), so passions belong to the soul–body composite.

**Eleven passions in two families (ST I-II q.23).** The **concupiscible** passions concern good and evil simply: **love** and **hatred**, **desire** and **aversion**, **joy** and **sorrow**. The **irascible** passions concern good and evil as **difficult** (arduous): **hope** and **despair**, **courage** (daring) and **fear**, and **anger**. This is a sophisticated appraisal taxonomy: anger, for example, arises from a present evil that is difficult and that one is moved to resist.

**The order of the passions (ST I-II q.25).** **Love** is the first of all passions, the root of all the others: we desire, hope, rejoice or grieve, fear or are angry only because we love some good. Psychology's notion that emotions arise from what we care about (our goals and values) is a modern restatement.

**Are passions good or evil? (ST I-II q.24 a.2).** The Stoics held that all passions are evils, disturbances to be eliminated. Aquinas sides with the Peripatetics (Aristotle's followers): passions are morally good when **moderated by reason** and evil when they escape its control. He even says it belongs to the perfection of moral good that a person be moved to the good not only by the will but also by the sensitive appetite (q.24 a.3), that is, to feel rightly.

**The Church's teaching.** The *Catechism* follows Aquinas closely: passions are natural components of the human psyche, a passageway between the life of the senses and the life of the mind (CCC 1764); in themselves they are neither good nor evil (CCC 1767); and moral perfection consists in being moved to the good by both will and 'heart' (CCC 1770, quoting Psalm 84:2: 'My heart and flesh sing for joy to the living God').

**Why it matters for a psychologist.** Aquinas's view supports emotion regulation without emotion suppression: the goal is not to feel nothing, which the evidence shows is ineffective and costly, but to feel rightly, which is what reappraisal and therapy aim at. He describes reason's rule over the passions as **political, not despotic** (ST I q.81 a.3 ad 2): reason persuades and educates the emotions; it cannot simply command them.`,
 terms:[["Passion (passio)","A movement of the sensitive appetite in response to perceived good or evil, with bodily change."],["Concupiscible and irascible","Passions concerning good and evil simply, versus good and evil as difficult."],["Stoic and Peripatetic views","Passions as disturbances to be eliminated, versus passions as good when governed by reason."],["Political rule","Reason governs the passions by persuasion and education, not by force (ST I q.81 a.3 ad 2)."]],
 read:"ST I-II q.22 a.3; q.23 a.4; q.24 a.2–3; q.25 a.2; ST I q.81 a.3; CCC 1762–1770"},
terms:[["Emotion","A subjective experience with physiological arousal and characteristic expression."],["James-Lange theory","Emotion results from perceiving bodily changes."],["Cannon-Bard theory","Emotion and arousal arise simultaneously from the thalamus."],["Two-factor theory","Emotion is arousal plus a cognitive label (Schachter and Singer)."],["Appraisal","Evaluation of an event's significance for one's goals and coping."],["Display rules","Cultural norms about when and how emotions are expressed."],["Facial feedback hypothesis","Facial expressions influence emotional experience; effects are small and variable."],["Process model of emotion regulation","Situation selection, modification, attention, cognitive change, response modulation."],["Reappraisal","Changing the meaning of a situation to change its emotional impact."],["Hedonic adaptation","Returning towards baseline happiness after good or bad events."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 10. Schachter, S. & Singer, J. (1962) Cognitive, social, and physiological determinants of emotional state. *Psychological Review*, 69(5), 379–399. Wagenmakers, E.-J. et al. (2016) Registered replication report: Strack, Martin, & Stepper (1988). *Perspectives on Psychological Science*, 11(6), 917–928. doi:10.1177/1745691616674458. Coles, N.A., Larsen, J.T. & Lench, H.C. (2019) A meta-analysis of the facial feedback literature. *Psychological Bulletin*, 145(6), 610–651. doi:10.1037/bul0000194. Webb, T.L., Miles, E. & Sheeran, P. (2012) Dealing with feeling: a meta-analysis of the effectiveness of strategies derived from the process model of emotion regulation. *Psychological Bulletin*, 138(4), 775–808. doi:10.1037/a0027600. Gross, J.J. (2015) Emotion regulation: current status and future prospects. *Psychological Inquiry*, 26(1), 1–26. Barrett, L.F. (2017) *How Emotions Are Made*. Boston: Houghton Mifflin Harcourt. *Catechism of the Catholic Church*, 1762–1770. Aquinas, *Summa Theologiae* I-II q.22–25; I q.81 a.3.`,
quiz:[
 {q:"The three components of emotion are:", o:["Id, ego, superego","Cognitive, physiological, behavioural","Love, hate, fear","Attention, memory, language"], a:1, why:"Experience, arousal, expression."},
 {q:"The polygraph directly measures:", o:["Lying","Autonomic arousal","Brain waves of truth","Memory"], a:1, why:"Hence substantial error rates."},
 {q:"'We feel afraid because we tremble' expresses:", o:["Cannon-Bard theory","James-Lange theory","Two-factor theory","Appraisal theory"], a:1, why:"Emotion follows bodily change."},
 {q:"Cannon-Bard theory holds that feeling and arousal occur:", o:["In sequence, arousal first","Simultaneously","Only in the cortex","Only after appraisal"], a:1, why:"Via the thalamus."},
 {q:"Schachter and Singer's two-factor theory says emotion is:", o:["Arousal alone","Arousal plus a cognitive label","Facial expression alone","Unconscious"], a:1, why:"Misattribution of arousal."},
 {q:"The 17-lab replication of the pen-in-mouth study found:", o:["A large effect","Essentially no effect","A reversed effect","An effect only in men"], a:1, why:"0.03 vs 0.82 rating difference."},
 {q:"In Webb et al. (2012), the most effective family of strategies was:", o:["Attentional deployment","Cognitive change","Response modulation","Situation selection"], a:1, why:"d = 0.36."},
 {q:"Concentrating on one's feelings in Webb et al. (2012):", o:["Helped a lot","Made outcomes worse","Had no effect","Was not studied"], a:1, why:"d = −0.26."},
 {q:"Which is a strong predictor of happiness?", o:["Income beyond basic needs","Close relationships","Intelligence","Attractiveness"], a:1, why:"Also work satisfaction and personality."},
 {q:"For Aquinas, the first and root of all passions is:", o:["Fear","Anger","Love","Joy"], a:2, why:"ST I-II q.25."},
 {q:"For Aquinas (ST I-II q.24 a.2), passions are morally good when:", o:["Eliminated","Moderated by reason","Intense","Suppressed"], a:1, why:"Against the Stoics."}],
mem:{keys:[["Theories","James-Lange (body first), Cannon-Bard (simultaneous), two-factor (arousal + label), appraisal (meaning)."],["Regulation evidence","Reappraisal works best; concentration worsens; suppressing experience doesn't work (Webb et al., 2012)."],["Passions in Aquinas","Eleven passions, love first; good when governed by reason; reason rules politically (ST I-II q.22–25)."]],
 cards:[["What did the facial feedback replication show?","17 labs found no effect; later meta-analysis: small and variable effects."],["Distinguish basic emotion and constructionist theories.","Hard-wired universal emotions, versus emotions constructed from core affect and cultural concepts."],["Name the five points in Gross's process model.","Situation selection, situation modification, attentional deployment, cognitive change, response modulation."],["What is the difference between concupiscible and irascible passions?","Good and evil simply, versus good and evil as difficult to attain or avoid."]]}
});

L({id:"core-health", title:"Stress, coping and health psychology", refs:"Weiten ch. 13 · Selye · Lazarus & Folkman (1984) · Cohen et al. (1991) · DiMatteo (2004) · ST II-II q.25 a.5 · CCC 2288–2290", mins:25,
outcomes:["Define health psychology and the biopsychosocial model of health","Explain stress as a transaction, including appraisal, and types of stressors (frustration, conflict, change, pressure)","Describe Selye's general adaptation syndrome and the physiological stress response","Evaluate evidence linking stress to illness, including Cohen et al.'s (1991) experiment","Compare coping strategies and the role of social support","Explain health-impairing behaviours, adherence and models of behaviour change, with South African examples","Explain the Christian understanding of caring for the body and of suffering"],
sections:[
 {h:"Health psychology", body:`**Health psychology** studies how psychological factors relate to the promotion and maintenance of health and to the causation, prevention and treatment of illness. It grew as the major causes of death shifted from infectious diseases towards chronic diseases (heart disease, cancer, diabetes, stroke) strongly shaped by **lifestyle**: smoking, diet, physical activity, alcohol and stress. Engel's **biopsychosocial model** replaced the purely biomedical view.

South Africa faces a **quadruple burden of disease**: HIV and tuberculosis, maternal and child mortality, non-communicable diseases, and injury and violence. Each has large behavioural and social components, which makes health psychology especially relevant here.`},
 {h:"What stress is", body:`**Stress** is any circumstance that threatens or is perceived to threaten one's well-being and thereby taxes one's coping abilities. Richard Lazarus and Susan Folkman's **transactional model** (1984) emphasised that stress lies in the relationship between person and environment, depending on **appraisal**: **primary appraisal** (is this threatening?) and **secondary appraisal** (can I cope?).

Types of stressors:

- **Major life events**: Holmes and Rahe's **Social Readjustment Rating Scale** assigned values to life changes (death of a spouse at the top), finding that high totals predicted illness; later work showed negative events matter more than change per se.
- **Daily hassles**: minor everyday irritations, which may predict health as well as or better than major events.
- **Frustration**: blocked goals.
- **Conflict**: approach–approach (two attractive options), avoidance–avoidance (two unattractive options) and approach–avoidance (one option with good and bad features), the most stressful.
- **Pressure**: expectations to perform or conform.
- **Chronic stressors**: poverty, violence, discrimination and unemployment, which are pervasive in South Africa and have cumulative effects.`},
 {h:"The body under stress", body:`- **Emotional responses**: anxiety, anger, sadness. Moderate arousal can help performance; very high arousal impairs it.
- **Fight-or-flight** (Cannon): sympathetic activation and adrenaline release.
- **General adaptation syndrome** (Hans Selye): under prolonged stress, the body passes through **alarm** (initial mobilisation), **resistance** (sustained arousal as the body adapts) and **exhaustion** (resources depleted, vulnerability to disease).
- Two pathways: the **sympathetic–adrenal medullary** system (rapid adrenaline response) and the **HPA axis** (slower cortisol release). Cortisol mobilises energy and suppresses inflammation short-term; chronic elevation is linked to impaired immunity, memory problems, abdominal fat and depression.
- **Psychoneuroimmunology** studies links between the mind, nervous and endocrine systems and the immune system.

Shelley Taylor proposed that, especially in women, stress can also produce a **'tend-and-befriend'** response: protecting offspring and seeking social support, linked to oxytocin.`},
 {h:"Does stress make us ill?", body:`Stress is associated with heart disease, depression, impaired immunity and slower wound healing. The strongest causal evidence comes from experiments.

In Cohen, Tyrrell and Smith's (1991) study, **394** healthy volunteers completed stress questionnaires and were then given nasal drops containing a common cold virus (26 more received saline) and quarantined. Rates of both infection and clinical colds rose in a **dose-response** manner with psychological stress: infection rates ranged from about 74% to 90%, and clinical colds from about 27% to 47%, across stress levels. The effects held after controlling for age, sex, education, allergies, weight, season and other factors.

Other findings: **hostility**, a component of the old 'Type A' pattern, is the aspect most consistently linked to coronary heart disease; depression is a risk factor for heart disease and for worse outcomes after a heart attack; and chronic stress accelerates biological ageing markers. Effects are generally modest and interact with genes and behaviour, which is why stress is best seen as one cause among many.`},
 {h:"Coping", body:`**Coping** refers to efforts to master, reduce or tolerate the demands created by stress. Coping can be:

- **Problem-focused**: changing the stressful situation (planning, seeking information, acting). Useful when the situation is controllable.
- **Emotion-focused**: managing the emotional response (reappraisal, seeking support, relaxation, acceptance). Useful when the situation cannot be changed.

Some patterns are generally less adaptive: **giving up**, **aggression**, **self-indulgence** (overeating, drinking, overspending, which can become addictive), **self-blame**, and **defensive coping** that distorts reality. Others are generally constructive: confronting problems directly, realistic appraisal, **positive reinterpretation**, finding meaning, humour, relaxation, exercise, and **forgiveness**, which research links to lower stress and better well-being.

**Social support**, emotional, practical and informational help from others, is one of the most consistent buffers: people with strong social ties have lower mortality, and support reduces the impact of stress. **Religious coping** can be protective (positive religious coping such as seeking God's help and support from a congregation) or harmful (negative religious coping such as feeling punished or abandoned by God).

**Resilience** factors include **optimism** (expecting good outcomes), a sense of control, and **hardiness** (commitment, control and challenge).`},
 {h:"Health behaviour and adherence", body:`Many leading causes of death are linked to behaviour: smoking, poor diet, inactivity, alcohol misuse and unsafe sex. In South Africa, **HIV** remains a major challenge; behavioural factors in prevention and treatment (condom use, testing, partner reduction, and taking antiretrovirals consistently) are central.

**Adherence** is the degree to which patients follow medical advice. DiMatteo's (2004) meta-analysis of 569 studies over 50 years found an average **non-adherence rate of 24.8%**. Adherence was highest in HIV, arthritis, gastrointestinal disease and cancer, and lowest in pulmonary disease, diabetes and sleep disorders. Non-adherence includes not filling prescriptions, missing doses, stopping early and not following lifestyle changes. Reasons include poor understanding, side effects, cost and access, complex regimens, poor communication with health workers, and beliefs about illness.

Models of health behaviour change:

- The **health belief model**: action depends on perceived susceptibility, severity, benefits and barriers, and cues to action.
- The **transtheoretical (stages of change) model** (Prochaska and DiClemente): precontemplation, contemplation, preparation, action and maintenance, which guides **motivational interviewing**.
- **Self-efficacy** (Bandura): confidence in one's ability to change predicts success.`},
 {h:"Applying it", kind:"pr", body:`A patient in a Pretoria clinic keeps missing antiretroviral doses. Using today's lesson:

- **Assess barriers**: side effects, transport costs, stigma at home, food insecurity, depression.
- **Health belief model**: does she believe treatment works and that she is at risk without it?
- **Stage of change**: is she ambivalent? Motivational interviewing explores ambivalence without confrontation.
- **Practical supports**: simpler regimens, reminders, treatment buddies, adherence clubs and community health workers.

**Self-test:** classify 'choosing between two excellent bursary offers' as a type of conflict.`},
 {h:"Loving the body rightly", kind:"th", body:`For Aquinas, charity extends to our own bodies: we are to love our body as a creature of God, made for resurrection, while hating the disorder that sin brings to it (ST II-II q.25 a.5). Care of health is therefore not vanity but stewardship.

At the same time, the Christian does not make health an idol. Suffering that cannot be avoided can be united with Christ's and given meaning, a resource that research on meaning-making and religious coping partly confirms.`}
],
theo:{h:"Stewardship of the body and the meaning of suffering", body:`**Loving one's body (ST II-II q.25 a.5).** Aquinas asks whether we should love our bodies out of charity. He answers that the nature of our body was created by God and is not evil, as the Manichaeans claimed; so we should love it with charity, since it is a means to happiness and will share in the glory of the resurrection. What we should not love is the **corruption** and **rebellion** in the body that come from sin. Care of the body is part of loving God's creation.

**The Church's teaching on health.** The *Catechism* teaches that 'life and physical health are precious gifts entrusted to us by God. We must take reasonable care of them, taking into account the needs of others and the common good' (CCC 2288). It also warns against the opposite error: a **cult of the body** that sacrifices everything to it, idolises physical perfection and success at sports (CCC 2289). The virtue of **temperance** disposes us to avoid excess of food, alcohol, tobacco and medicine (CCC 2290). The common good includes access to food, housing, health care and education (CCC 2288), which is why health is also a matter of justice in a country as unequal as South Africa.

**Fortitude and patience.** Coping, in Thomistic terms, involves the virtue of **fortitude**, whose principal act Aquinas says is not attacking but **enduring** (*sustinere*) difficulties steadfastly (ST II-II q.123 a.6), and **patience**, which preserves the good of reason against sorrow (ST II-II q.136 a.1). These map onto acceptance-based and emotion-focused coping.

**The meaning of suffering.** St John Paul II's apostolic letter *Salvifici Doloris* (1984) teaches that suffering, while an evil, can be given redemptive meaning when united with Christ's suffering: 'In the Cross of Christ not only is the Redemption accomplished through suffering, but also human suffering itself has been redeemed.' This does not mean seeking suffering or refusing treatment; the Church supports medical care and pain relief (CCC 2279). It means that suffering need not be meaningless.

**Why it matters for a psychologist.** Research on positive religious coping and meaning-making suggests faith can buffer stress, while negative religious coping (believing God has abandoned or is punishing one) predicts worse outcomes. A Christian psychologist can help clients draw on the healthy resources of their faith and gently address distorted images of God, ideally in collaboration with pastoral care.`,
 terms:[["Stewardship","Responsible care for goods entrusted by God, including our bodies and health (CCC 2288)."],["Cult of the body","Idolising physical perfection and health at the expense of other goods (CCC 2289)."],["Fortitude","The virtue of firmness in difficulty, whose chief act is endurance (ST II-II q.123 a.6)."],["Salvifici Doloris","St John Paul II's 1984 apostolic letter on the Christian meaning of human suffering."]],
 read:"ST II-II q.25 a.5; ST II-II q.123 a.6; ST II-II q.136 a.1; CCC 2288–2291; Salvifici Doloris 19"},
terms:[["Health psychology","The study of psychological factors in health and illness."],["Transactional model of stress","Stress depends on appraisal of demands and coping resources (Lazarus and Folkman)."],["Approach–avoidance conflict","A single goal with both attractive and unattractive features."],["General adaptation syndrome","Selye's alarm, resistance and exhaustion stages."],["HPA axis","Hypothalamic–pituitary–adrenal stress pathway releasing cortisol."],["Psychoneuroimmunology","The study of links between psychological factors and the immune system."],["Problem- and emotion-focused coping","Changing the situation versus managing the emotional response."],["Social support","Emotional, practical and informational help that buffers stress."],["Adherence","Following medical advice; average non-adherence about 25% (DiMatteo, 2004)."],["Transtheoretical model","Stages of change from precontemplation to maintenance."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 13. Lazarus, R.S. & Folkman, S. (1984) *Stress, Appraisal, and Coping*. New York: Springer. Cohen, S., Tyrrell, D.A. & Smith, A.P. (1991) Psychological stress and susceptibility to the common cold. *New England Journal of Medicine*, 325(9), 606–612. doi:10.1056/NEJM199108293250903. DiMatteo, M.R. (2004) Variations in patients' adherence to medical recommendations: a quantitative review of 50 years of research. *Medical Care*, 42(3), 200–209. doi:10.1097/01.mlr.0000114908.90348.f9. Selye, H. (1956) *The Stress of Life*. New York: McGraw-Hill. Prochaska, J.O. & DiClemente, C.C. (1983) Stages and processes of self-change of smoking. *Journal of Consulting and Clinical Psychology*, 51(3), 390–395. John Paul II (1984) *Salvifici Doloris*. *Catechism of the Catholic Church*, 2288–2291. Aquinas, *Summa Theologiae* II-II q.25 a.5; q.123 a.6; q.136 a.1.`,
quiz:[
 {q:"In Lazarus and Folkman's model, asking 'Can I cope?' is:", o:["Primary appraisal","Secondary appraisal","Resistance","Daily hassle"], a:1, why:"Primary asks whether it is threatening."},
 {q:"Choosing a job with good pay but a long commute is an example of:", o:["Approach–approach conflict","Avoidance–avoidance conflict","Approach–avoidance conflict","Frustration"], a:2, why:"One option with good and bad features."},
 {q:"Selye's three stages are:", o:["Fight, flight, freeze","Alarm, resistance, exhaustion","Appraisal, coping, adaptation","Excitement, plateau, resolution"], a:1, why:"General adaptation syndrome."},
 {q:"In Cohen et al. (1991), as psychological stress increased:", o:["Cold rates fell","Infection and cold rates rose in a dose-response manner","No change occurred","Only saline participants got colds"], a:1, why:"394 virus-exposed volunteers."},
 {q:"The component of 'Type A' behaviour most consistently linked to heart disease is:", o:["Ambition","Hostility","Time urgency","Competitiveness"], a:1, why:"Hostility."},
 {q:"Taking active steps to change a controllable stressor is:", o:["Emotion-focused coping","Problem-focused coping","Defensive coping","Giving up"], a:1, why:"Changing the situation."},
 {q:"DiMatteo (2004) found the average non-adherence rate to be about:", o:["5%","25%","50%","75%"], a:1, why:"569 studies; 24.8%."},
 {q:"Motivational interviewing is most closely linked to the:", o:["General adaptation syndrome","Transtheoretical (stages of change) model","Two-factor theory","Social Readjustment Rating Scale"], a:1, why:"Working with ambivalence."},
 {q:"Taylor's 'tend-and-befriend' response involves:", o:["Fighting","Protecting offspring and seeking support","Freezing","Denial"], a:1, why:"Linked to oxytocin."},
 {q:"For Aquinas (ST II-II q.25 a.5), we should love our bodies because:", o:["They are evil but useful","God created them and they share in the resurrection","They are more important than the soul","Health is the highest good"], a:1, why:"Against the Manichaeans."},
 {q:"CCC 2289 warns against:", o:["All exercise","A cult of the body","Medical treatment","Rest"], a:1, why:"Idolising physical perfection."}],
mem:{keys:[["Stress","A transaction depending on appraisal; stressors include life events, hassles, frustration, conflict, pressure, chronic adversity."],["Evidence","Cohen et al. (1991): more stress, more colds after viral exposure (dose-response)."],["Body and suffering","Love the body as God's creation (ST II-II q.25 a.5); stewardship not cult (CCC 2288–2289); suffering can be redemptive (Salvifici Doloris)."]],
 cards:[["Name the three types of conflict.","Approach–approach, avoidance–avoidance, approach–avoidance."],["When is emotion-focused coping most useful?","When the stressor cannot be changed."],["List the stages of change.","Precontemplation, contemplation, preparation, action, maintenance."],["What is the principal act of fortitude for Aquinas?","Endurance of difficulties (ST II-II q.123 a.6)."]]}
});

});
