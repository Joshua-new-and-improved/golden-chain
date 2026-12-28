A.pack("academy", A => {
/* PSY 201 at degree depth, part 1: from conception to middle childhood. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"core-development", title:"Development across the lifespan: ideas and methods", refs:"Baltes et al. (1999) · Watts et al. (2018) · Richter et al. (2007) · ST II-II q.24 a.9; III q.72 a.8", mins:22,
outcomes:["State the main questions of developmental psychology","Explain the lifespan principles, including selection, optimisation and compensation","Compare cross-sectional, longitudinal and sequential designs","Explain Bronfenbrenner's ecological systems in a South African setting","Evaluate the marshmallow studies as a lesson in reading evidence","Explain Aquinas's stages of growth in charity"],
sections:[
 {h:"Four questions that never go away", body:`Developmental psychology studies how and why people *change* and how they *stay the same*, from conception to death. Four questions run through all of it.

- **Nature or nurture?** Always both, and entangled. Genes affect which environments we meet, and environments affect which genes are switched on.
- **Continuous or in stages?** Does a child grow like a tree (more and more), or like a butterfly (one form, then another)?
- **Stability or change?** Is the shy toddler the shy pensioner? On average, somewhat.
- **Universal or particular?** Every baby babbles. Not every baby is carried on a back, sleeps alone, or minds a younger brother at six.

**Three strands** are plaited together: **physical**, **cognitive** and **psychosocial**. Many of us would add a fourth, **moral and spiritual**. A change in one pulls on the others. A baby who starts to crawl discovers fear of heights, her mother's 'No!', and the cat.`},
 {h:"Development doesn't stop at eighteen", body:`For a long time the field meant *child* psychology. **Paul Baltes** changed that. His lifespan view holds that development

- is **lifelong**: no age is the summit;
- is always **gain and loss** together: a baby who tunes in to the sounds of isiZulu loses the ability to hear some sounds of Hindi;
- is **plastic**: it can be changed at every age, within limits that narrow;
- is **embedded** in history. To be twenty in 1976, in 1994 or in 2020 isn't the same thing.

**How do people age well?** By **selection** (fewer goals), **optimisation** (practise those) and **compensation** (find another way) (Baltes et al., 1999). The story usually told is of the pianist Arthur Rubinstein in old age. He played *fewer pieces*, practised them *more*, and *slowed down* before the fast passages so that these would seem faster.

It works at twenty as well. You can't do everything this semester.`},
 {h:"A child inside circles", body:`**Urie Bronfenbrenner** drew the child in the middle of nested systems.

- **Microsystem**: those she's with daily. Home, crèche, friends, church.
- **Mesosystem**: how those *connect*. Do her teacher and gogo know each other?
- **Exosystem**: settings that she never enters but which reach her. Her mother's night shift. The taxi association.
- **Macrosystem**: laws, beliefs, the economy. The Children's Act; what people think a girl is for.
- **Chronosystem**: time. A strike in Grade 1. A pandemic.

He later added that what drives development is **proximal processes**: regular, two-way activity that grows more complex, with someone who is, in his phrase, *crazy about the child*. The rest matters because it makes those hours possible or impossible.

**An example.** Sipho can't read at nine. Micro: no books at home. Meso: the school calls only when there's trouble. Exo: his mother leaves at 4:30 for work. Macro: apartheid put her two buses away from it. Which level will you work on?`},
 {h:"How do we know? Three designs", kind:"ev", body:`- **Cross-sectional**: compare people of different ages *today*. Quick and cheap. But a 70-year-old differs from a 20-year-old in *generation* as well as age: schooling, food, war. This is the **cohort effect**. It once made people believe that intelligence collapses after thirty.
- **Longitudinal**: follow the *same* people. It shows real change, but takes decades, loses people on the way (**attrition**), and studies only one generation.
- **Sequential**: follow *several* generations and overlap them. The best, and the dearest.

**South Africa's own.** **Birth to Twenty** enrolled children born in Soweto-Johannesburg in the seven weeks after Nelson Mandela's release in 1990, and has followed them ever since. They're known as *Mandela's children* (Richter et al., 2007). It's among the largest and longest-running such studies in Africa.

**A cautionary tale.** Walter Mischel offered four-year-olds one marshmallow now or two later. Those who waited did better years on, and a generation of parents began to train their toddlers. Then a larger and more varied sample was studied. The link with achievement at fifteen was about *half* the size, and shrank by two-thirds once family background and early ability were taken into account (Watts et al., 2018). A child who has learned that promised sweets often don't come is *sensible* to eat the first.`},
 {h:"Read your own circles", kind:"pr", body:`Draw five rings around yourself at the age of ten. Write two things in each: who and what was there. Then mark one thing that helped and one that harmed.

- Which of them did your parents choose?
- Which did *nobody* you knew choose?

**When you read a headline** such as 'Teenagers who eat breakfast do better', ask: Which design? Which generation? What else differs between breakfast homes and others?`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas would find lifespan psychology natural, because for him to *live* is to move from potency to act. A child's powers are really there from the start, *as powers*, and they unfold. He adds something that psychology can't measure: that there is an *end* toward which the unfolding goes. Without one, 'development' simply means 'change'. We can only call something growth if we know what it is growing *into*.`}
],
theo:{h:"The three ages of the inner life", body:`Is there a *spiritual* development as well? Aquinas says so in a famous article, and builds it on ordinary child development (ST II-II q.24 a.9). We speak of an infant before the use of reason, he notes, then of a child who speaks and thinks, then of one who reaches puberty. In a similar way love grows in three stages, each with its own chief task.

- **Beginners**: to keep away from sin and resist the desires that pull against charity. Love here must be 'fed or fostered lest it be destroyed'. It's a nursery, and needs protection.
- **Proficients**: to *grow* in good, and strengthen love by adding to it.
- **The perfect**: to cling to God and enjoy him. They still do the work of the first two, but their hearts have moved house.

**A stage theory with a difference.**

- There's no fixed timetable. 'The various ages of the body do not affect the soul' (III q.72 a.8). A child may be old in grace, and he quotes Wisdom on the point: venerable old age isn't counted by years. Carlo Acutis was fifteen. A professor of sixty may be a beginner.
- It doesn't happen by itself. It is *received* and *answered*. Charity grows because God gives more of it, and because each act of love disposes us for the next (II-II q.24 a.6).
- **There's no ceiling.** Charity in this life can always increase, since it shares in an infinite Love (II-II q.24 a.7). No other developmental line has that. Memory peaks and falls. This one doesn't have to.

**Practical use.** Many good people are discouraged because they expect a proficient's peace while doing a beginner's work. Know your stage. A beginner who fights the same temptation all week isn't failing. *That is the task.*

**Gain and loss.** St Paul would have smiled at Baltes: 'Though our outward man is corrupted, yet the inward man is renewed day by day' (2 Corinthians 4:16).`,
 terms:[["Beginners, proficients, perfect","Aquinas's three stages of growth in charity."],["Potency and act","What a thing can be, and what it actually is."],["Final cause","The end or goal for whose sake something develops."],["Charity","Friendship with God, from which love of neighbour flows."]],
 read:"ST II-II q.24 a.6–9; ST III q.72 a.8; CCC 1308, 2013–2015"},
terms:[["Lifespan perspective","Development as lifelong, with gains and losses, plastic and set in history."],["SOC","Selection, optimisation, compensation."],["Cohort effect","A difference due to generation rather than age."],["Cross-sectional design","Comparing different ages at one time."],["Longitudinal design","Following the same people over time."],["Sequential design","Following several cohorts over time."],["Ecological systems theory","Bronfenbrenner's nested settings of development."],["Proximal processes","Regular, two-way interactions that drive development."],["Plasticity","The capacity to change with experience."]],
sources:`Baltes, P.B., Staudinger, U.M. & Lindenberger, U. (1999) Lifespan psychology. *Annual Review of Psychology*, 50, 471–507. doi:10.1146/annurev.psych.50.1.471.

Bronfenbrenner, U. (1979) *The Ecology of Human Development*. Cambridge, MA: Harvard University Press.

Richter, L. et al. (2007) Cohort profile: Mandela's children: the 1990 Birth to Twenty study in South Africa. *International Journal of Epidemiology*, 36(3), 504–511. doi:10.1093/ije/dym016.

Watts, T.W., Duncan, G.J. & Quan, H. (2018) Revisiting the marshmallow test. *Psychological Science*, 29(7), 1159–1177. doi:10.1177/0956797618761661.`,
mem:{keys:[["Baltes","Lifelong, gains with losses, plastic, set in history"],["Cohort","A 70-year-old differs in generation as well as age"],["Three ages of love","Beginners resist, proficients grow, the perfect rest in God (II-II q.24 a.9)"]],
 cards:[["What is a cohort effect?","A difference between age groups that is due to generation, not to ageing."],["What are selection, optimisation and compensation?","Choosing fewer goals, practising them, and finding other means when ability declines."],["What happened to the marshmallow effect in a larger sample?","It halved, and shrank by two-thirds more after controlling for family background and early ability."],["What are the three stages of growth in charity?","Beginners (avoid sin), proficients (grow in good), the perfect (cling to God)."]]}});

L({id:"dev-prenatal", title:"Before birth and the first thousand days", refs:"May et al. (2013) · Black et al. (2017) · Thomas & Chess (1977) · ST I q.118 a.2; I q.76 a.1; CCC 366, 2270", mins:23,
outcomes:["Describe the three prenatal periods","Explain teratogens and critical periods","Describe FASD and its importance in South Africa","Explain birth, the newborn and early brain development","Explain temperament and goodness of fit","Explain the Church's teaching on the beginning of the person"],
sections:[
 S("dev-prenatal", "Three prenatal periods"),
 S("dev-prenatal", "Teratogens"),
 S("dev-prenatal", "FASD"),
 {h:"The first thousand days", kind:"ev", body:`From conception to the second birthday is about a thousand days. In that time the brain grows faster than it ever will again, and makes far more connections than it'll keep. Experience does the choosing. What is *used* is strengthened, and what isn't is **pruned**.

Two kinds of experience matter.

- **Expectant**: what every human brain is waiting for, such as light, voices, a face. If it's missing at the critical time (an untreated cataract, for instance), the loss is hard to repair.
- **Dependent**: what differs between people, such as a language or a skill. The door stays open.

**Harvard's phrase 'serve and return'** describes the best kind. The baby babbles (serves), and someone answers (returns). It costs nothing. It needs only someone who isn't exhausted, depressed or looking at a phone.

**What gets in the way.** An estimated **250 million** children under five in poorer countries, 43%, are at risk of not reaching their potential because of stunting and poverty (Black et al., 2017). In South Africa **28.8%** of children under five are **stunted**, too short for their age through long undernourishment and illness (HSRC, 2023).

**But not destiny.** 'It's all over by three' is a myth. Early is *easier*, and later is possible.`},
 S("dev-prenatal", "Birth and the newborn"),
 S("dev-prenatal", "Temperament"),
 {h:"If you're asked by a young mother", kind:"pr", body:`- **No alcohol**: no safe amount is known, and *stopping today helps*, at whatever month. Say it without blame. Many women drank before they knew.
- **HIV**: with treatment, transmission to the baby is now rare.
- **How are *you*?** About one mother in three in some South African settlements has been found depressed. Ask.
- **Talk to the bump.** From about the sixth month the baby hears your voice, and will know it at birth.
- **Rest.** A baby needs *good enough* parents, not perfect ones.

**If you lost a baby**, whether early or late, it was a real child and a real grief. Tonight's reading comes back to this.`}
],
theo:{h:"When does someone begin?", body:`**What Aquinas held.** The rational soul can't be produced by matter, or by parents. It is *created by God* directly (ST I q.118 a.2). The Church teaches the same: every spiritual soul 'is created immediately by God' (CCC 366). Your parents gave you a body. Who you are was given by Someone else, who wanted *you*.

**Where his biology failed.** Following Aristotle, he believed that the embryo first lived with a vegetative soul, then a sensitive one, and only after some weeks received a rational soul, when the body had been formed enough. He was working without a microscope. He didn't know that from fertilisation there is a new organism, with its own complete genetic makeup, which directs *its own* growth from within.

**What his principle implies today.** The soul is the *form* of a living body, that which makes it one organism of its kind (I q.76 a.1). If what we have from the start is one living human organism unfolding itself, then many Thomists conclude that its form must be the human one from the start. The Church hasn't defined the philosophical question of the exact moment. It teaches something plainer. Human life 'must be respected and protected absolutely from the moment of conception', and a human being must be recognised from the first moment as having the rights of a person (CCC 2270). Where a person *may* be, one doesn't shoot.

**Small doesn't mean less.** Dignity doesn't come in degrees that grow with size, skill or being wanted. 'From the first moment' includes the child with Down syndrome, the unplanned child, and the one whom only God has seen.

**With women, not against them.** The same faith that protects the child asks what would make it *possible* for this mother to welcome him: money, safety, a father who stays, a parish that brings food. If someone has had an abortion, she will find no harshness in a true confessor. St John Paul II wrote to women who had had one that the Father of mercies is ready to give them forgiveness and peace (*Evangelium Vitae* 99).

**When a baby dies before birth.** The Church entrusts children who die without baptism to God's mercy, and hopes for their salvation, remembering how Jesus called the little ones to him (CCC 1261). Name the child, if it helps. Ask for Mass to be offered. *Someone* existed whom you'll want to meet.`,
 terms:[["Creation of the soul","God directly creates each rational soul (CCC 366)."],["Delayed animation","The medieval view that the rational soul came some weeks after conception."],["Substantial form","What makes a thing one thing of its kind."],["Evangelium Vitae","St John Paul II's encyclical on the value of human life (1995)."]],
 read:"ST I q.118 a.2; ST I q.76 a.1; CCC 366, 1261, 2270–2275; Evangelium Vitae 60, 99; Psalm 138"},
terms:[["Germinal, embryonic, fetal","The three prenatal periods: to week 2, weeks 3–8, week 9 to birth."],["Teratogen","An agent that can harm the unborn."],["Critical or sensitive period","A time when an influence has its greatest effect."],["FASD","The range of harm from alcohol before birth."],["Synaptic pruning","Loss of unused connections."],["Serve and return","Back-and-forth responses between baby and adult."],["Stunting","Low height for age from long undernourishment."],["Temperament","Early, biologically based style of reacting."],["Goodness of fit","Match between a child's temperament and what surrounds her."],["Apgar score","A quick rating of a newborn's condition."]],
sources:A.lessons["dev-prenatal"].sources + `

Black, M.M. et al. (2017) Early childhood development coming of age: science through the life course. *Lancet*, 389(10064), 77–90. doi:10.1016/S0140-6736(16)31389-7.

Human Sciences Research Council (2023) *National Food and Nutrition Security Survey: National Report*. Pretoria: HSRC.`,
mem:{keys:[["Weeks 3–8","Organs form; harm is greatest"],["Serve and return","Baby serves, someone answers; brains are built this way"],["The soul","Not made by parents but created directly by God (I q.118 a.2)"]],
 cards:[["When is the embryo most vulnerable to structural harm, and why?","In weeks 3 to 8, because the organs are being formed."],["What is goodness of fit?","The match between a child's temperament and the demands and responses of the environment."],["How do experience-expectant and experience-dependent development differ?","The first needs input every human brain awaits; the second depends on particular experiences."],["Where did Aquinas's biology mislead him about the embryo?","He thought the body was formed over weeks before it could receive a rational soul; he didn't know of a self-directing organism from fertilisation."]]}});

L({id:"dev-theories", title:"Theories of cognitive and psychosocial development", refs:"Piaget · Vygotsky (1978) · Erikson (1950) · Wellman et al. (2001) · ST I q.101 a.2; I q.117 a.1", mins:24,
outcomes:["Explain Piaget's mechanisms and stages, and evaluate them","Explain theory of mind and its development","Explain Vygotsky's zone of proximal development and scaffolding","Describe Erikson's eight crises and Marcia's identity statuses","Apply the theories to a learner","Explain Aquinas on what a teacher does"],
sections:[
 S("dev-theories", "Piaget: the child"),
 {h:"Piaget at the kitchen table", body:`**Object permanence.** You hide the keys under a cloth. At six months she looks at you, and the keys are gone from the world. At ten months she pulls the cloth away. Hide them under a *second* cloth while she watches, and she looks under the *first* (the **A-not-B error**).

**Conservation.** Two equal glasses of juice. Pour one into a tall, thin glass. 'Which has more?' At four: 'The tall one!' She attends to one feature (**centration**) and can't mentally pour it back (**reversibility**). At seven she laughs at the question.

**Egocentrism.** He nods on the phone. He chooses a toy truck for his mother's birthday. That isn't selfishness: he can't yet stand where you stand.

**Animism.** 'The moon is following us.'

**Formal thought.** 'If all glurks are purple and this is a glurk…' A ten-year-old says, 'There's no such thing.' A fourteen-year-old says, 'Purple.' She can think about what *isn't*, and so she begins to argue about what *ought to be*, usually with you.

**The mechanism matters more than the stages.** New experience is fitted into what we know (**assimilation**). When it won't fit, what we know must change (**accommodation**). A child calls every four-legged animal 'dog'; then she meets a cow. The discomfort of not fitting, **disequilibrium**, is what drives thought. A teacher who never lets a child be puzzled never lets her learn.`},
 S("dev-theories", "Piaget's legacy"),
 S("dev-theories", "Vygotsky"),
 S("dev-theories", "Erikson"),
 S("dev-theories", "Comparing the theories"),
 S("dev-theories", "Why children do not reason")
],
theo:{h:"What does a teacher really do?", body:`Can one person *teach* another? It sounds like a silly question. Aquinas thought it one of the deepest, and gave it an article (ST I q.117 a.1).

**Two wrong answers.** *Pouring*: the teacher has knowledge and transfers it, as one pours water into a jug. Then why do thirty children in the same class learn thirty different things? *Uncovering*: it was all there already, and the teacher only wipes off the dust. Then why does it take so long?

**His answer is medical.** When someone recovers, who healed him? Chiefly, *nature did*. The doctor strengthens nature and supplies what it can use. So the outward art acts 'not as principal agent, but as helping the principal agent, which is the interior principle'. In the same way there is in every human being a natural light of the mind, and first principles that no one taught her. **The learner is the main cause of her own learning.** The teacher helps in two ways: by providing instruments (examples, comparisons, things less general that she can judge from what she already knows), and by *setting out the steps in order*, which she perhaps couldn't have linked together by herself.

**Beside the moderns.** That is Piaget's active learner *and* Vygotsky's helper with a scaffold, seven centuries early, held together without a quarrel. It also explains why one can't make anyone understand. You can only make it easier for her to see, and wait.

**The light itself.** Aquinas goes one step further. The light by which any of us understands anything is itself given by God, 'a participated likeness of the uncreated light' (I q.84 a.5). So Augustine could say that there's one inner Teacher. When a child's face changes and she says 'Oh!', something has happened that no lesson plan produced. A Christian teacher takes off her shoes, as it were.

**For parents and tutors**

- Ask before you tell.
- Begin from what the child can already see.
- Don't do for her what she can do with a bit of help.
- Respect the silence before the answer. She isn't doing nothing. It is where the learning is.

**Childlike, not childish.** Jesus set a child in the middle and said, 'Unless you be converted, and become as little children, you shall not enter into the kingdom of heaven' (Matthew 18:3). He didn't mean egocentric or illogical. He meant that a child knows how to *receive*.`,
 terms:[["Agent intellect","The mind's own light, by which it draws understanding from experience."],["First principles","Truths grasped by everyone at once, such as that a whole is greater than its part."],["Principal and instrumental cause","The main agent, and what it uses."],["Inner teacher","Augustine's name for Christ, the light within the mind."]],
 read:"ST I q.101 a.2; ST I q.117 a.1; ST I q.84 a.5; CCC 2221–2226"},
terms:[["Schema","A mental framework for organising experience."],["Assimilation and accommodation","Fitting the new into a schema; changing the schema to fit."],["Object permanence","Knowing that things exist when unseen."],["Conservation","Knowing that amount stays the same when shape changes."],["Egocentrism","Difficulty taking another's point of view."],["Theory of mind","Understanding that others have beliefs of their own."],["Zone of proximal development","What a child can do with help but not alone."],["Scaffolding","Support that fits the learner and is gradually removed."],["Psychosocial crisis","Erikson's turning point at each stage of life."],["Identity status","Marcia: diffusion, foreclosure, moratorium, achievement."]],
sources:A.lessons["dev-theories"].sources,
mem:{keys:[["Piaget","Assimilate, accommodate; puzzlement drives thought"],["Vygotsky","First between people, then within; work in the zone"],["Aquinas on teaching","The learner is the principal cause; the teacher helps (I q.117)"]],
 cards:[["What is the difference between assimilation and accommodation?","Assimilation fits new experience into a schema; accommodation changes the schema."],["What do false-belief tasks test, and when are they usually passed?","Theory of mind; between about three and five years."],["What is the zone of proximal development?","The gap between what a child can do alone and with skilled help."],["According to Aquinas, how is a teacher like a doctor?","Both help an inner principle, nature or the mind's own light, which is the principal cause."]]}});

L({id:"core-attachment", title:"Attachment", refs:"Bowlby (1969) · Tomlinson et al. (2005) · Cooper et al. (2009) · Nelson et al. (2007) · ST I-II q.25 a.2; q.26 a.4; q.28 a.2", mins:24,
outcomes:["Explain Bowlby's theory and the evidence behind it","Describe the Strange Situation and the four patterns","Evaluate how far attachment is passed on and how far it predicts later life","Describe South African findings and the Khayelitsha trial","Explain adult attachment","Relate attachment to love in Aquinas and to images of God"],
sections:[
 {h:"Why babies cry when you leave", body:`Until the 1950s most experts thought that babies love their mothers because mothers *feed* them. Hospitals allowed parents to visit for an hour a week, so as not to upset the children.

Then came three witnesses.

- **Harry Harlow** raised baby monkeys with two 'mothers': a wire one that gave milk and a soft cloth one that didn't. They clung to the cloth all day and crossed to the wire only to drink. (The experiments were cruel, and helped to bring about today's ethical rules.)
- **René Spitz** filmed babies in clean, well-fed, loveless institutions. They withered, and some died.
- **James Robertson** filmed two-year-old Laura, eight days alone in hospital, trying not to cry. Hospitals changed.

**John Bowlby** drew it together. Attachment is a *biological system* of its own, as basic as hunger. When frightened, tired or ill, a child seeks closeness to a particular person (**safe haven**). Reassured, she goes off to explore (**secure base**). From thousands of such moments she builds an **internal working model**: *Am I worth coming to? Do people come?*

**It takes time**: from about seven months she protests at separation and is wary of strangers. She can attach to several people, usually with one she prefers.`},
 {h:"Four patterns", body:`**Mary Ainsworth**, after watching mothers and babies in Uganda, designed the **Strange Situation**: a playroom, a stranger, two short separations. The telling moment isn't the parting. It is the *return*.

- **Secure** (about 60–65%): upset, goes to her, is comforted, goes back to playing.
- **Avoidant**: seems not to care, turns away. Her heart is racing. She has learned that showing need drives people off.
- **Resistant** (ambivalent): clings *and* pushes away, can't be soothed. Comfort has been unpredictable.
- **Disorganised**: freezes, approaches backwards, falls down. Often the parent is frightened or frightening. *Where do you run, when the person you run to is what you fear?*

These are patterns *in a relationship*. A child may be secure with his grandmother and avoidant with his father. And they aren't diagnoses. Insecure patterns are clever solutions to an actual home.

**What makes it secure?** Mostly **sensitivity**: noticing the signal, reading it rightly, responding soon and suitably. Not constantly. Even in good pairs the two are often out of step. What matters is **repair**.`},
 {h:"What the numbers say", kind:"ev", body:`- **Everywhere?** Nearly 2,000 classifications from eight countries showed secure attachment to be the commonest pattern in all. Differences *within* countries were larger than those between them (van IJzendoorn & Kroonenberg, 1988).
- **Passed on?** In 95 samples (4,819 pairs) parents who could speak coherently about their own childhood tended to have secure children (r = .31), a smaller link than was once believed (Verhage et al., 2016). Notice: *coherently*, not *happily*. People with hard childhoods who have made sense of them can raise secure children.
- **Does it matter later?** Insecure attachment was modestly linked with aggressive and disruptive behaviour (d = 0.31 in 69 samples), more so where it was disorganised (Fearon et al., 2010). It's a risk among others, not a sentence.
- **Can it be changed?** Yes. Short programmes with a clear focus on behaviour did better than long ones: *less is more* (Bakermans-Kranenburg et al., 2003).
- **How bad is having no one?** In Bucharest abandoned babies were randomly assigned to stay in an institution or go to foster families. Those who went to families gained in intelligence, most of all the youngest (Nelson et al., 2007).`},
 {h:"Khayelitsha", kind:"ev", body:`In a settlement outside Cape Town, amid poverty and much depression, **61.9%** of babies were securely attached, about the same as in rich countries. But **25.8%** were disorganised. Remote or intrusive mothering at two months predicted trouble at eighteen (Tomlinson et al., 2005).

So the team trained *local women*, mothers themselves without formal qualifications, to visit new mothers at home from late pregnancy until the baby was about five months. In a randomised trial mothers became more sensitive, and **74%** of their babies were secure, against 63% of the others (Cooper et al., 2009). It's one of the finest pieces of South African psychology, and it needed no psychologists at the door.

**A caution about 'mother'.** Many of our children are raised by a gogo, an aunt, an older sister. In much of Africa a child belongs to a household, not to a couple. Attachment theory has no quarrel with that: a *few* steady people are enough. What harms is a *stream* of changing ones.`},
 {h:"Grown up", body:`Hazan and Shaver (1987) found that adults describe love in the same three voices. Researchers now use two scales.

- **Anxiety**: 'Do you really love me? Why didn't you answer?'
- **Avoidance**: 'I'm fine by myself. You're too much.'

Low on both is **secure**. An anxious and an avoidant person often find each other, and dance: the more she follows, the more he withdraws.

**Three misuses.** It isn't a *horoscope*: styles vary between relationships and over years. It isn't an *excuse*. And it isn't your mother's *fault*: childhood explains only part, and temperament, later friendships and choices the rest.

**Earned security.** People do change, through a good marriage, a steady friend, therapy, or a faith in which they come to feel held.

**Try it.** Think of the last time that you were frightened or ill. Did you tell someone, or hide it? Did you believe that they'd come? That's your working model speaking. Is it still true?`},
 S("core-attachment", "The Thomistic lens")
],
theo:{h:"'Our Father': attachment and the face of God", body:`**The finding.** Children tend to picture God in the colours of those who raised them. For some believers God is like a *safe haven*. For others he's distant, or watches for mistakes. Researchers speak of attachment to God. Interestingly, two paths appear. Some people with loving parents simply carry the trust over (**correspondence**). Others, whose parents failed them, turn to God *because* they had no one (**compensation**), sometimes in a sudden conversion.

**The Church knows about this.** The Catechism warns that before we make the first words of the Lord's Prayer our own we must humbly cleanse our hearts of false images from our personal and cultural history, since these influence our relation with God. The Father transcends the categories of the created world (CCC 2779). God isn't your father written large. If anything it goes the other way: all fatherhood is named *after* him, and measured by him (cf. Ephesians 3:15; CCC 239).

**Which love?** Aquinas divides love in two (ST I-II q.26 a.4). **Love of concupiscence** wants something *for myself*. **Love of friendship** wants good *for the other*. A baby's love begins wholly as need, and nothing is wrong with that. By being loved for her own sake, she slowly becomes able to love so. 'Let us therefore love God, because God first hath loved us' (1 John 4:19): it's the whole of attachment theory in ten words.

**Mutual indwelling.** What does love do? The beloved comes to *live in* the lover, says Aquinas, and the lover in the beloved (q.28 a.2). Bowlby's 'internal working model' is a cool name for something warm: *I carry you in me when you aren't here.*

**If no one came.** Then the first commandment to trust may feel like an order to fly. Don't force feelings. Use what is available: the *body* of the Church, which is to say actual people, who keep turning up. God usually heals attachment through attachments. Isaiah has God say to those who feel forgotten: 'Behold, I have graven thee in my hands' (Isaias 49:16).

**And for those who'll be parents.** You will be, for a while, the only Bible that your child can read. You needn't be perfect. *Repair* preaches the Gospel better than perfection does. 'I was cross, and it wasn't your fault. I'm sorry.'`,
 terms:[["Love of concupiscence","Wanting a good for oneself (ST I-II q.26 a.4)."],["Love of friendship","Wanting good for another for their sake."],["Mutual indwelling","The effect of love by which each is present in the other (I-II q.28 a.2)."],["Correspondence and compensation","Two paths by which early attachment shapes faith."]],
 read:"ST I-II q.25 a.2; ST I-II q.26 a.4; ST I-II q.28 a.2; ST II-II q.23 a.1; CCC 239, 2779–2785"},
terms:[["Attachment","A lasting bond in which one seeks closeness to a particular person when distressed."],["Secure base and safe haven","A person from whom to explore, and to whom to return."],["Internal working model","Expectations about oneself and others built from early care."],["Strange Situation","Ainsworth's test of separation and reunion."],["Disorganised attachment","No consistent strategy; linked with frightening care."],["Sensitivity","Noticing, reading and answering a child's signals well."],["Transmission gap","The part of attachment passed on that sensitivity doesn't explain."],["Anxiety and avoidance","The two dimensions of adult attachment."],["Earned security","Security reached after insecure beginnings."]],
sources:`Bakermans-Kranenburg, M.J., van IJzendoorn, M.H. & Juffer, F. (2003) Less is more. *Psychological Bulletin*, 129(2), 195–215. doi:10.1037/0033-2909.129.2.195.

Cooper, P.J. et al. (2009) Improving quality of mother–infant relationship and infant attachment in socioeconomically deprived community in South Africa: randomised controlled trial. *BMJ*, 338, b974. doi:10.1136/bmj.b974.

Fearon, R.P. et al. (2010) The significance of insecure attachment and disorganization in the development of children's externalizing behavior. *Child Development*, 81(2), 435–456. doi:10.1111/j.1467-8624.2009.01405.x.

Nelson, C.A. et al. (2007) Cognitive recovery in socially deprived young children: the Bucharest Early Intervention Project. *Science*, 318(5858), 1937–1940. doi:10.1126/science.1143921.

Tomlinson, M., Cooper, P. & Murray, L. (2005) The mother–infant relationship and infant attachment in a South African peri-urban settlement. *Child Development*, 76(5), 1044–1054. doi:10.1111/j.1467-8624.2005.00896.x.

van IJzendoorn, M.H. & Kroonenberg, P.M. (1988) Cross-cultural patterns of attachment. *Child Development*, 59(1), 147–156.

Verhage, M.L. et al. (2016) Narrowing the transmission gap. *Psychological Bulletin*, 142(4), 337–366. doi:10.1037/bul0000038.

` + A.lessons["core-attachment"].sources,
mem:{keys:[["The telling moment","The return, not the parting"],["Khayelitsha","74% secure with home visits by local women, 63% without"],["Repair","Not perfection but putting it right"]],
 cards:[["What did Harlow's monkeys show?","Comfort, not food, is the basis of attachment."],["What is the disorganised pattern linked with?","A caregiver who is frightened or frightening, so that the child has no workable strategy."],["What did the Khayelitsha trial show?","Home visits by trained local women made mothers more sensitive and raised secure attachment from 63% to 74%."],["How do love of concupiscence and love of friendship differ?","The first wants a good for oneself; the second wants good for the other for their sake (I-II q.26 a.4)."]]}});

L({id:"dev-middle", title:"Childhood: parents, play and school", refs:"Pinquart (2017) · Gershoff & Grogan-Kaylor (2016) · Amato (2001) · Stats SA (2026) · ST I-II q.95 a.1; II-II q.168 a.2", mins:24,
outcomes:["Describe the parenting styles and evaluate the evidence","Discuss physical punishment, the evidence and South African law","Explain what play does","Describe friendship, bullying and school in middle childhood","Describe South African families and the effects of divorce","Explain discipline and play in Aquinas and the family as domestic church"],
sections:[
 {h:"Warm and firm: styles of parenting", body:`**Diana Baumrind** watched families and saw two dimensions: **warmth** and **control**. Together they make four styles.

- **Authoritative** (warm *and* firm): clear rules, reasons, listening. 'I know you're having fun. We leave in five minutes.'
- **Authoritarian** (firm, not warm): 'Because I say so.'
- **Permissive** (warm, not firm): 'All right, five more. All right, ten.'
- **Neglectful** (neither).

*Authoritative* and *authoritarian* sound alike and are nearly opposites.

**Which control?** The word hides two things. **Behavioural control** is knowing where they are and setting limits. **Psychological control** is ruling through guilt and the withdrawal of love: 'After all I've done for you.' The first helps, and the second harms.

**Discipline that teaches** is **inductive**: it points out what the act did to *someone*. 'Look at her face. How do you think that felt?' Children so treated develop more conscience than those who are merely frightened.`},
 {h:"What the evidence says", kind:"ev", body:`Pinquart (2017) combined **1,435** studies on parenting and behaviour problems. Warmth, sensible limits and room to choose went with *fewer* problems, harsh and psychological control with *more*. But notice two things.

- The effects are **small**. Parents matter and aren't everything. Genes, friends and neighbourhoods matter as well.
- They run **both ways**. Difficult children draw out harshness, and harshness makes children more difficult.

**Smacking.** In studies of 160,927 children, spanking was linked with *more* aggression and distress, not less, and poorer relations with parents (Gershoff & Grogan-Kaylor, 2016). Critics say that the most harmful cases drive the result, and that parents smack children who already behave badly. Yet no body of research shows that it *helps* in the long run.

**The law here.** Corporal punishment in schools was abolished in 1996. In 2019 the **Constitutional Court** ruled in the *Freedom of Religion South Africa* case that parents too no longer have a special defence of 'reasonable chastisement'. A parent who hits a child can be charged with assault, though courts and social workers look first to help families.

**Culture.** In dangerous neighbourhoods strictness may be protective, and children read it as love *when it is accompanied by love*. Judge a home by its warmth before its volume.`},
 {h:"Play is the work of childhood", body:`From about two, playing *beside* others becomes playing *with* them. Four chairs become a taxi. What is being learned?

- **Self-control.** The driver may not get out, however much he wants to. Vygotsky said that in play a child is always 'a head taller than himself', since he obeys rules that he has set.
- **Other minds.** 'You be the baby and I'll be the mother.'
- **Bargaining, losing, starting again.**
- **Joy**, which is a purpose in itself.

Paediatricians now give *prescriptions for play* (Yogman et al., 2018). It builds planning and attention, eases stress, and is most needed where life is hardest. **Rough-and-tumble**, often with fathers, teaches how hard is too hard.

Our street games, such as *diketo*, *kgati*, *morabaraba* and three tins, do the lot, for nothing. A tablet does little of it.`},
 {h:"Friends, bullies, reading", body:`**Middle childhood** (six to twelve) looks quiet, and isn't. Erikson's question is *industry or inferiority: can I do things?*

**Friends** change from 'someone who plays with me' to 'someone who keeps my secrets'. Children who are *rejected* fare worse than those merely *overlooked*. A single good friend protects.

**Bullying** is repeated, deliberate harm where power is unequal. There are always *bystanders*, and they decide. Programmes that move the whole school work better than advice to the victim. 'Just ignore it' has rarely stopped anyone. Online it follows a child to bed.

**Reading.** In 2021, **81%** of South African Grade 4 learners couldn't read for meaning in any language (PIRLS 2021, a study led here by the University of Pretoria). Up to Grade 3 a child learns to read. After that she reads to learn, and one who can't falls further behind every year. No single skill does more for a child. *Twenty minutes a day with someone and a book* is within anyone's reach.`},
 {h:"Families as they are", kind:"cl", body:`**South Africa, 2025.** Fewer than one child in three (**31.4%**) lives with both parents; **45.9%** with their mother only; 18.5% with neither; and 11.2% have lost at least one parent (Stats SA, General Household Survey 2025). Behind this lie migrant labour, unemployment, *lobola* that young men can't afford, violence and AIDS. An absent father isn't always an uncaring one. Many children have a wide net of kin who are *not* counted in the table.

**Divorce.** On average, children of divorced parents do somewhat worse at school, in behaviour and in mood (Amato, 2001). The difference is *small*, and most do well. What harms most is **conflict**, before and after. What helps: both parents in their lives, no messages carried through the child, few other changes at once, and the words 'It's not because of you', said more than once.

**Stepfamilies** take years, not months. The step-parent does best as a friend first and disciplinarian late.

**For someone who works with a family**: ask 'Who are the people who love this child?' and draw *that*, whatever shape it takes.`},
 {h:"The Thomistic lens", kind:"th", body:`Why do children need discipline at all? Aquinas: we have 'a natural aptitude for virtue', but its perfection comes 'by means of some kind of training' (ST I-II q.95 a.1), as we have hands by nature and must learn to use them. The young need help above all with pleasures. For those well disposed, he says, a parent's training 'by admonitions' is enough: words, not blows. So authority exists for the child's *growth in freedom*, and it aims to make itself unnecessary. Discipline that only produces obedience has stopped half-way.`}
],
theo:{h:"The bow that is never unstrung", body:`**Aquinas on play.** Someone once found St John the Evangelist playing with his disciples, and was scandalised. John asked a man who had a bow to shoot, and again, and again. Could he go on for ever? No, the bow would break. So would the mind, said John, if its tension were never relaxed (ST II-II q.168 a.2).

He goes further. There is a *virtue* about play, which Aristotle called **eutrapelia**, a happy turning, and the lack of it is a fault. A person without mirth, who never says anything funny and spoils it for others, is 'burdensome to others' (q.168 a.4). So it can be a *sin* to be a wet blanket. Those who raise children or teach them should have this read aloud once a year.

**Play and worship.** Play has no use outside itself. That's precisely its dignity. The Mass, too, is in that sense 'useless': it is done for its own sake, for joy in God. Scripture says of divine Wisdom that she was 'playing before him at all times; playing in the world' (Proverbs 8:30–31). A child who has really played has practised for heaven.

**The home as a church.** The Second Vatican Council called the family the *domestic church* (CCC 1656). It is 'the first school of Christian life' and of human enrichment, where one learns endurance and the joy of work, love between brothers, generous and repeated forgiveness, and prayer (CCC 1657). Not a home where the candles are straight. One where people say sorry.

**What of homes with one parent, or none?** Jesus grew up in a household that no survey form would fit. The Church says that many remain without a human family, often through poverty, and that the doors of the great family which is the Church must be open to them: 'No one is without a family in this world' (cf. CCC 1658). That's a claim on *us*, on Sunday, at the door.

**Parents aren't owners.** They have the *first* responsibility for bringing up their children (CCC 2223), and God lends them. When a child obeys from fear, you have a servant. When she does right with no one there, you've helped to raise a free woman.`,
 terms:[["Eutrapelia","The virtue of playing and joking well."],["Domestic church","The Christian family as a small church (CCC 1655–1658)."],["Inductive discipline","Correction that points to what the act does to others."],["Formation","The shaping of a whole person toward the good."]],
 read:"ST II-II q.168 a.2–4; ST I-II q.95 a.1; CCC 1655–1658, 2221–2231"},
terms:[["Authoritative parenting","Warm and firm."],["Authoritarian parenting","Firm and not warm."],["Permissive and neglectful","Warm without limits; neither warm nor limiting."],["Psychological control","Ruling through guilt or withdrawal of love."],["Bidirectional effects","Children shape parents as parents shape children."],["Reasonable chastisement","A former legal defence for hitting one's child, struck down in 2019."],["Rough-and-tumble play","Play-fighting that teaches limits."],["Industry versus inferiority","Erikson's crisis of the school years."],["Bystander","One who sees bullying and can change it."]],
sources:`Amato, P.R. (2001) Children of divorce in the 1990s. *Journal of Family Psychology*, 15(3), 355–370. doi:10.1037/0893-3200.15.3.355.

Department of Basic Education & University of Pretoria (2023) *PIRLS 2021: South African Preliminary Highlights Report*. Pretoria.

*Freedom of Religion South Africa v Minister of Justice and Constitutional Development* [2019] ZACC 34.

Gershoff, E.T. & Grogan-Kaylor, A. (2016) Spanking and child outcomes. *Journal of Family Psychology*, 30(4), 453–469. doi:10.1037/fam0000191.

Pinquart, M. (2017) Associations of parenting dimensions and styles with externalizing problems of children and adolescents. *Developmental Psychology*, 53(5), 873–932. doi:10.1037/dev0000295.

Statistics South Africa (2026) *General Household Survey 2025*. Pretoria: Stats SA.

Yogman, M. et al. (2018) The power of play. *Pediatrics*, 142(3), e20182058. doi:10.1542/peds.2018-2058.`,
mem:{keys:[["Authoritative","Warm and firm, with reasons"],["2019","The Constitutional Court ended the defence of 'reasonable chastisement'"],["Eutrapelia","The virtue of playing well; a person without mirth is burdensome (II-II q.168)"]],
 cards:[["How do authoritative and authoritarian parents differ?","Both are firm; the authoritative parent is also warm and gives reasons."],["What did Pinquart's meta-analysis show about the direction of effects?","They run both ways: parenting shapes behaviour and behaviour shapes parenting, with small effects."],["What harms children most when parents part?","Conflict between them, before and after."],["What is eutrapelia?","The virtue of playing and joking well (ST II-II q.168 a.2)."]]}});
});
