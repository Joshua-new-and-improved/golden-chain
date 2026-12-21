A.pack("academy", A => {
/* PHI 101 at degree depth: Thomistic philosophy of the human person I — the soul, its powers and knowing.
   Format for philosophy modules: morning = the doctrine; midday = where it meets psychology + quiz;
   night = a reflection + "The theology explained" (Church teaching and how the key article argues). */
const L = o => { A.lessons[o.id] = Object.assign({track:"thomist"}, o); };

L({id:"th-intro", title:"Reading Aquinas: the man, the Summa and the method", refs:"ST I q.1 a.1, a.8 · Aeterni Patris (1879) · Fides et Ratio 43–44 · Optatam Totius 16", mins:23,
outcomes:["Outline the life and context of St Thomas Aquinas","Explain the structure of the Summa Theologiae and how to cite it","Read an article: objections, sed contra, respondeo and replies","Explain Aquinas's main sources: Aristotle, Augustine, Scripture and the Fathers","Explain the basic metaphysical vocabulary used in this course: act and potency, substance and accident, matter and form, the four causes","Explain why the Church recommends Aquinas, and how Thomistic psychology developed"],
sections:[
 {h:"Who Aquinas was", body:`Thomas Aquinas was born around **1225** at Roccasecca, near Naples, into a noble family. Placed as a boy at the Benedictine abbey of Monte Cassino, he joined the new **Dominican** order of preachers at about nineteen, against his family's fierce opposition; his brothers famously held him captive for over a year. He studied under **St Albert the Great** in Paris and Cologne, became a master of theology at the **University of Paris**, and taught in Paris, Naples, Rome and elsewhere.

He wrote an enormous amount in a short life: commentaries on Scripture and on Aristotle, disputed questions (*De Veritate*, *De Malo*, *De Anima*), the *Summa contra Gentiles* and, above all, the **Summa Theologiae**, left unfinished. In December 1273, after an experience at Mass, he stopped writing, saying that all he had written seemed 'like straw' compared with what he had seen. He died on 7 March **1274** on his way to the Council of Lyons, aged about 49. He was canonised in 1323 and declared a **Doctor of the Church** in 1567; he is called the 'Angelic Doctor'.

His era matters. The rediscovery of Aristotle's works in Latin, often with Arabic and Jewish commentators such as **Avicenna**, **Averroes** and **Maimonides**, posed a challenge: could Christian faith absorb a powerful philosophy that seemed to contradict it on points such as the eternity of the world and the individual soul? Aquinas's answer was a confident synthesis: truth cannot contradict truth, so a sound philosophy can be welcomed, corrected and put at the service of faith.`},
 {h:"The structure of the Summa", body:`The *Summa Theologiae* was written as a textbook for **beginners** in theology. It has three parts:

- **Part I (Prima Pars)**: God, creation, angels, and the **human being** (questions 75–102, the core of this module).
- **Part II**: the human journey to God, divided into **I-II** (Prima Secundae: happiness, human acts, passions, habits, virtues, law and grace) and **II-II** (Secunda Secundae: the particular virtues and vices).
- **Part III (Tertia Pars)**: Christ, the sacraments; unfinished at Aquinas's death.

Each part is divided into **questions**, each question into **articles**. A reference such as **ST I-II q.24 a.2 ad 3** means: Summa Theologiae, First Part of the Second Part, question 24, article 2, the reply to the third objection. The overall plan follows an *exitus–reditus* (going out and return) pattern: all things come forth from God and return to him, the rational creature returning through knowledge and love.`},
 {h:"How an article works", body:`Every article follows the form of a university **disputation**:

1. **The question**, phrased 'Whether…' (*Utrum*): for example, 'Whether the soul is a body?'
2. **Objections**: usually three or more arguments for the position Aquinas will reject, stated fairly and often strongly.
3. **Sed contra** ('On the contrary'): a brief authority, often Scripture, Augustine or Aristotle, pointing the other way.
4. **Respondeo** ('I answer that'): Aquinas's own reasoned answer, the heart of the article.
5. **Replies to the objections** (*ad 1, ad 2…*): each objection answered, frequently by drawing a distinction that shows what was true in it.

This form trains a habit worth having in psychology: state the opposing view at its strongest, argue for your own, and show what the other side got right. Reading only the respondeo misses half the learning; the replies often contain the subtlest points.`},
 {h:"Aquinas's sources", body:`- **Scripture** is the highest authority in theology.
- **Aristotle** ('the Philosopher') provides the philosophical framework: logic, physics, metaphysics, ethics and especially *De Anima* (On the Soul), the first systematic psychology.
- **Augustine** is the most cited theologian, especially on the mind, love, sin and grace.
- **Pseudo-Dionysius**, **John Damascene**, **Boethius** and the Fathers; and the Islamic and Jewish philosophers, whom Aquinas reads respectfully while disagreeing.

Aquinas distinguishes **philosophy**, which proceeds from principles known by natural reason, from **sacred doctrine** (theology), which proceeds from principles known by revelation (ST I q.1 a.1). Much of what this module studies, the nature of the soul, its powers and knowing, Aquinas argues from reason and experience, so it can be discussed with anyone, believer or not.`},
 {h:"The vocabulary you will need", body:`Thomistic psychology uses a small set of metaphysical concepts from Aristotle:

- **Act and potency**: *potency* is the capacity to be or do something; *act* is its realisation. A seed is potentially a tree; an acorn actualised is an oak. All change is the passage from potency to act. A power of the soul is a potency; its operation is an act.
- **Substance and accident**: a *substance* exists in itself (a person, a dog); an *accident* exists in a substance (your height, your mood, your knowledge). Habits and passions are accidents of a human substance.
- **Matter and form** (*hylomorphism*): physical substances are composed of *matter*, which can become many things, and *form*, which makes it this kind of thing. The soul is the form of a living body.
- **The four causes**: the **material** cause (what something is made of), the **formal** cause (what makes it what it is), the **efficient** cause (what brings it about) and the **final** cause (what it is for). Modern science focuses on material and efficient causes; Thomistic psychology insists that final causes, goals and purposes, are real, which fits a psychology of motivation and meaning.
- **Essence and existence**: what a thing is, and that it is. In creatures they are distinct; in God, essence is existence.

You do not need to master metaphysics to follow this module, but these terms will recur constantly.`},
 {h:"Where this meets psychology", kind:"ev", body:`Thomistic psychology is not a museum piece. In the twentieth century, Catholic universities developed a tradition of 'rational psychology' alongside experimental psychology. **Cardinal Mercier** founded the Louvain institute; **Robert Brennan**'s *Thomistic Psychology* (1941) was widely used; Dutch Catholic psychiatrists **Anna Terruwe** and **Conrad Baars** built a theory of emotional health and treatment on Aquinas's account of the passions; and in recent years Thomistic authors have engaged cognitive science and therapy directly, for example in the Catholic Christian meta-model of the person developed at Divine Mercy University.

Several modern ideas have close Thomistic parallels: cognitive appraisal (the cogitative power), emotion regulation by reason (political rule of the passions), habit formation (habitus), character strengths (virtues) and positive psychology's focus on flourishing (beatitudo). The Integration seminar (INT 401) returns to these at Honours level.`},
 {h:"Practice", kind:"pr", body:`Find the parts of this short article, paraphrased from ST I q.75 a.1:

- 'It seems that the soul is a body, because the soul moves the body, and nothing moves unless it is moved.' (**Objection 1**)
- 'Augustine says that the soul is simple in comparison with the body, because it does not occupy space.' (**Sed contra**)
- 'The soul is the first principle of life. If a body as such were alive, every body would be alive…' (**Respondeo**)
- 'There is a mover that is not moved, as the desired object moves the desire…' (**Reply to objection 1**)

**Cite it:** how would you write 'First Part of the Second Part, question 94, article 2, reply to the second objection'? (ST I-II q.94 a.2 ad 2.)`},
 {h:"Learning as Thomas did", kind:"th", body:`Aquinas's prayer before study asks God for 'a sharp mind to understand, a retentive memory, a method and ease in learning, insight in interpretation, and abundant grace in speaking'. He reportedly said he had learned more at prayer than from books. For this module, try praying it before your morning reading: study, for a Thomist, is a form of worship.`}
],
theo:{h:"Why the Church recommends Aquinas, and what that does not mean", body:`**Sacred doctrine as a science (ST I q.1 a.1–2).** The first question of the Summa asks whether, besides philosophy, any further doctrine is needed. Aquinas answers that it is: humans are directed to an end, God, that exceeds the grasp of reason, so it was necessary for salvation that certain truths be made known by revelation. Even truths reason can reach about God would otherwise be known 'by a few, and that after a long time, and with the admixture of many errors'. Theology is a science in the sense that it proceeds from principles, here the articles of faith, known through God's own knowledge.

**Grace perfects nature (ST I q.1 a.8 ad 2).** Aquinas states the principle that governs this whole course: 'grace does not destroy nature but perfects it' (*gratia non tollit naturam, sed perficit*). Faith does not replace reason; it presupposes and completes it. In the same way, theology does not replace psychology, but can situate and perfect it.

**The Church's recommendation.** In the encyclical **Aeterni Patris** (1879), Pope Leo XIII called for the restoration of Christian philosophy 'according to the mind of St Thomas', sparking the **Thomistic revival**. The Second Vatican Council asked that seminarians learn to penetrate the mysteries of salvation 'with St Thomas as teacher' (*Optatam Totius* 16), and the Code of Canon Law repeats this (can. 252 §3). St John Paul II's **Fides et Ratio** (1998) praised Aquinas for his 'radical newness' in harmonising faith and reason, and for an 'openness to truth, wherever it comes from', making him a model for how to do philosophy and theology (§43–44).

**What it does not mean.** The same encyclical insists that 'the Church has no philosophy of her own nor does she canonise any one particular philosophy in preference to others' (§49). Aquinas's medieval physics and biology were often wrong (his embryology, for instance), and the Church does not ask us to defend them. What she recommends is his **method** and his **principles**: the harmony of faith and reason, metaphysical realism, the dignity of the human person, and fearless openness to truth. That is precisely the spirit in which this course reads him alongside modern psychology.`,
 terms:[["Doctor of the Church","A title given to saints whose teaching is of outstanding value for the whole Church; Aquinas is the 'Angelic Doctor'."],["Aeterni Patris","Leo XIII's 1879 encyclical calling for the renewal of philosophy according to St Thomas."],["Gratia perficit naturam","'Grace perfects nature': the principle that faith presupposes and completes reason (ST I q.1 a.8 ad 2)."],["Exitus–reditus","The going-out of all things from God and their return to him; the plan of the Summa."]],
 read:"ST I q.1 a.1, a.8; Fides et Ratio 43–49; Optatam Totius 16; Aeterni Patris"},
terms:[["Summa Theologiae","Aquinas's three-part theological textbook: I, I-II, II-II, III."],["Article","The basic unit of the Summa: question, objections, sed contra, respondeo, replies."],["Respondeo","Aquinas's own answer."],["Act and potency","Realisation versus capacity; all change is passage from potency to act."],["Substance and accident","What exists in itself, versus what exists in another."],["Matter and form","The potential and the determining principles of a physical substance."],["Four causes","Material, formal, efficient and final."],["Final cause","The end or purpose for which something exists or acts."]],
sources:`Torrell, J.-P. (2005) *Saint Thomas Aquinas, vol. 1: The Person and His Work*, rev. edn. Washington, DC: Catholic University of America Press. Brennan, R.E. (1941) *Thomistic Psychology*. New York: Macmillan. Feser, E. (2009) *Aquinas: A Beginner's Guide*. Oxford: Oneworld. Leo XIII (1879) *Aeterni Patris*. Second Vatican Council (1965) *Optatam Totius*. John Paul II (1998) *Fides et Ratio*. Aquinas, *Summa Theologiae* I q.1 a.1, a.8; I q.75 a.1.`,
quiz:[
 {q:"Aquinas belonged to which religious order?", o:["Benedictines","Dominicans","Franciscans","Jesuits"], a:1, why:"The order of preachers, against his family's wishes."},
 {q:"'ST I-II q.24 a.2 ad 3' refers to:", o:["Part III, question 24","The reply to the third objection of article 2, question 24, First Part of the Second Part","Article 3 of question 24","The sed contra of question 24"], a:1, why:"'ad 3' = reply to objection 3."},
 {q:"In an article, Aquinas's own answer is the:", o:["Objection","Sed contra","Respondeo","Utrum"], a:2, why:"'I answer that'."},
 {q:"Which part of the Summa treats the passions, habits and virtues in general?", o:["Part I","I-II","II-II","Part III"], a:1, why:"The Prima Secundae."},
 {q:"Aquinas usually calls Aristotle:", o:["The Commentator","The Philosopher","The Doctor","The Master"], a:1, why:"Averroes is 'the Commentator'."},
 {q:"The capacity to become or do something is:", o:["Act","Potency","Form","Accident"], a:1, why:"Act is its realisation."},
 {q:"A person's mood is, metaphysically, a(n):", o:["Substance","Accident","Essence","Final cause"], a:1, why:"It exists in a substance."},
 {q:"The cause that answers 'What is it for?' is the:", o:["Material cause","Formal cause","Efficient cause","Final cause"], a:3, why:"Purpose or end."},
 {q:"'Grace does not destroy nature but perfects it' comes from:", o:["ST I q.1 a.8 ad 2","Aeterni Patris","The Catechism","Augustine's Confessions"], a:0, why:"A governing principle of Thomism."},
 {q:"Fides et Ratio states that the Church:", o:["Canonises Thomism as the only philosophy","Has no philosophy of her own but recommends Aquinas as a model","Rejects Aquinas","Requires belief in medieval science"], a:1, why:"§43–49."},
 {q:"Which Leo XIII encyclical launched the Thomistic revival?", o:["Rerum Novarum","Aeterni Patris","Humani Generis","Pascendi"], a:1, why:"1879."}],
mem:{keys:[["The Summa","Three parts (I, I-II, II-II, III); questions → articles; objections, sed contra, respondeo, replies."],["Core vocabulary","Act/potency, substance/accident, matter/form, four causes, essence/existence."],["The Church and Aquinas","Recommended as model and teacher (Aeterni Patris, Optatam Totius 16, Fides et Ratio 43–44), but no philosophy canonised (FR 49)."]],
 cards:[["When did Aquinas live and die?","c. 1225 – 7 March 1274."],["Why read the replies to objections?","They often contain the subtlest distinctions and show what was true in opposing views."],["Distinguish philosophy and sacred doctrine.","Reasoning from naturally known principles, versus from revealed principles (ST I q.1 a.1)."],["Name two twentieth-century Thomistic psychologists.","Robert Brennan; Anna Terruwe and Conrad Baars."]]}
});

L({id:"th-soul", title:"The soul: life, form and immortality", refs:"ST I q.75 a.1–6; q.76 a.1, a.3–4 · Council of Vienne (1312) · Lateran V (1513) · CCC 362–368, 997", mins:25,
outcomes:["Explain the soul as the first principle of life and distinguish vegetative, sensitive and rational souls","Explain Aquinas's argument that the human soul is subsistent and incorruptible","Explain why the human person is not the soul alone, and why the soul is the form of the body","Explain the unity of substantial form and its implications","Compare hylomorphism with dualism and materialism","Explain the Church's teaching on the soul, death and resurrection"],
sections:[
 {h:"Soul as the principle of life", body:`For Aristotle and Aquinas, *soul* (Greek *psyche*, Latin *anima*) is not a religious extra but a biological concept: the **first principle of life** in living things (ST I q.75 a.1). Living things move themselves: they grow, nourish themselves, reproduce, and in higher forms sense, desire, move and think. What makes a body alive is not a further body but its **form**, its organising principle, which Aristotle defined as 'the first actuality of a natural body that has life potentially'.

There are three grades of soul:

- **Vegetative** (plants): nutrition, growth, reproduction.
- **Sensitive** (animals): all the vegetative powers, plus sensation, appetite and locomotion.
- **Rational** (humans): all of the above, plus intellect and will.

A higher soul includes the powers of the lower 'virtually': the human soul is one soul that does everything a plant and an animal soul do, and more. This is why, for Aquinas, the same principle that digests your food also understands this sentence.`},
 {h:"The human soul is subsistent", body:`Most souls exist only as forms of bodies: when a dog dies, its soul ceases. Is the human soul different?

Aquinas argues that it is **subsistent**: it has an act of existing of its own, communicated to the body (ST I q.75 a.2). The argument, introduced in PSY 101, runs:

1. The intellect can know the natures of **all** bodies.
2. Whatever can know certain things cannot have those things in its own nature as a physical constitution, since that would block knowledge of others (as a fevered tongue tastes everything as bitter).
3. So the intellect's operation is not the operation of any bodily organ.
4. Whatever has an operation of its own has existence of its own, since a thing acts insofar as it exists.
5. Therefore the human soul is subsistent.

From this Aquinas argues that the human soul is **incorruptible** (ST I q.75 a.6). Things corrupt either in themselves, by losing their form, or accidentally, when the composite they belong to dissolves. But a form cannot lose itself, and a subsistent form does not depend on the body for its existence. Hence the human soul survives the death of the body. He adds an argument from desire: every intellectual being naturally desires to exist always, and a natural desire cannot be in vain.`},
 {h:"But a person is not a soul", body:`If the soul survives death, is the soul the real person, as Plato thought? Aquinas firmly says **no** (ST I q.75 a.4). A human being is not a soul using a body, 'as a sailor in a ship', because **sensing** is an operation of a human being, and sensing is not an operation of the soul alone but of the body–soul composite. 'It is one and the same man who perceives himself both to understand and to sense' (ST I q.76 a.1). So the person is the **whole**: body and soul together.

This has a striking consequence. The separated soul after death is not a complete human person; it exists in an unnatural state, naturally ordered to its body. Aquinas says, commenting on St Paul, *anima mea non est ego*: 'my soul is not I'. This is why the Christian hope is not merely the immortality of the soul but the **resurrection of the body**.`},
 {h:"The soul as form of the body", body:`Aquinas holds that the intellectual soul is the **substantial form** of the human body (ST I q.76 a.1). It is not merely united to the body like a motor to a machine; it makes the body to be a living human body at all. A corpse is not a human body in the full sense: its matter remains, but the form that made it this living whole is gone, which is why its organs quickly cease to be organs.

Further, there is **only one substantial form** in a human being (ST I q.76 a.3–4). Some medieval thinkers proposed a plurality of forms: a form of bodiliness, a vegetative soul, a sensitive soul and a rational soul stacked on top of one another. Aquinas argued that this would destroy the unity of the person: something is 'one' by having one form. The one rational soul gives the human body its existence, life, sensation and intellect. This was controversial in his day (his position was even condemned locally at Oxford in 1277), but it became central to Thomism and to Catholic teaching.

Practical consequence: there is no purely 'mechanical' level of the human body that is not personal. Your heartbeat, hormones and neurons are the life of a person.`},
 {h:"Three views compared", body:`- **Dualism** (Plato, Descartes): the person is a soul or mind joined to a body. It explains the mind's distinctiveness but struggles with interaction and with how deeply the body affects the mind. It tends to treat the body as an instrument.
- **Materialism**: the person is only a physical system. It honours neuroscience but struggles with consciousness, intentionality, universal concepts and free choice, and makes personal survival of death impossible.
- **Hylomorphism**: the person is one substance, a living body whose form is a rational soul. It honours the dependence of mind on brain (all our activities are those of a living body), while explaining why intellect and will transcend matter and why the person can survive death, though incompletely, awaiting resurrection.

Contemporary philosophers of mind, including non-Catholics, have revived hylomorphic approaches as an alternative to both dualism and reductionism.`},
 {h:"Where this meets psychology", kind:"ev", body:`- **Psychosomatic unity**: hylomorphism predicts what health psychology finds: mental states have bodily expressions and bodily states shape mental life. Stress affects immunity; exercise improves mood.
- **Levels of explanation**: because one soul is the form of the whole body, biological, psychological and spiritual descriptions are descriptions of one person, not of separate parts.
- **Embodied cognition**: research showing that perception and thinking are shaped by bodily action fits hylomorphism better than Cartesian dualism.
- **Death and grief**: Christian hope in the resurrection affects bereavement. Research on continuing bonds with the deceased and on religious coping in grief is relevant in clinical work.`},
 {h:"For clinicians", kind:"cl", body:`A client with a chronic illness says, 'My body has betrayed me; I'm not my body.' A hylomorphic view suggests a gentle reframe: you are not merely your body, but you are not separate from it either. Your body is you, living; caring for it is caring for yourself. Conversely, a client who says 'I'm just my brain chemistry' can be helped to see that brain processes are the life of a person who also thinks, chooses and loves. Both reframes are therapeutic and philosophically sound.`},
 {h:"My soul is not I", kind:"th", body:`Each night before sleep, the Church prays Compline: 'Into your hands, Lord, I commend my spirit.' The prayer entrusts the whole self to God. For Aquinas, death separates soul and body, but God keeps the person for the resurrection, when soul and body will be reunited. Our bodies are not prisons we escape, but part of who we are, destined for glory.`}
],
theo:{h:"The soul, death and resurrection in Church teaching", body:`**Defined teaching on the soul.** The Council of Vienne (1312) taught that the rational or intellectual soul is truly, of itself and essentially, the **form of the human body**, condemning anyone who denied it. The Fifth Lateran Council (1513) condemned the view, associated with some Averroists, that the intellectual soul is mortal or one for all humans, defining that the soul is **immortal** and **individual**, multiplied in individual bodies.

**The Catechism.** The *Catechism* teaches that the human person, created in the image of God, is 'a being at once corporeal and spiritual' (CCC 362). 'Soul' refers to the spiritual principle in man, the innermost aspect and what is of greatest value in him (CCC 363). The unity of soul and body is so profound that the soul is the **form** of the body; spirit and matter in man are not two natures united, but their union forms a single nature (CCC 365). Every spiritual soul is created immediately by God, is immortal, does not perish when it separates from the body at death, and will be **reunited with the body at the final resurrection** (CCC 366).

**Death and resurrection.** 'In death, the separation of the soul from the body, the human body decays and the soul goes to meet God, while awaiting its reunion with its glorified body' (CCC 997). The Creed professes the 'resurrection of the body' (*carnis resurrectionem*). The Church rejects reincarnation (CCC 1013).

**How Aquinas argues in ST I q.75 a.6.** The objections are serious: Ecclesiastes says 'the death of man and of beasts is one'; the soul seems to need the body for every act; and whatever begins seems to end. In the respondeo, Aquinas distinguishes corruption *per se* (losing one's own form) from corruption *per accidens* (the dissolution of a composite one belongs to). A subsistent form cannot be corrupted *per se*, since being belongs to a form by itself; and it is not corrupted *per accidens*, since it does not exist only through the composite. To the objection from Ecclesiastes, he replies that Solomon is speaking in the person of the foolish, or about the body only.

**Why it matters for a psychologist.** Christian anthropology sees each client as an embodied spiritual person whose life has eternal significance. This grounds respect for every life, hope in the face of death, and the refusal to reduce suffering to biology or to treat the body as disposable.`,
 terms:[["Subsistent","Having its own act of existing; the human soul is subsistent because it has an operation not exercised through an organ."],["Incorruptible","Not subject to decay or dissolution; Aquinas argues the human soul is incorruptible (ST I q.75 a.6)."],["Unity of substantial form","Aquinas's thesis that a human being has only one substantial form, the rational soul."],["Resurrection of the body","The Christian belief that at the end of time the soul will be reunited with the glorified body (CCC 997)."]],
 read:"ST I q.75 a.2, a.4, a.6; ST I q.76 a.1, a.3–4; CCC 362–368, 988–1004"},
terms:[["Soul (anima)","The first principle of life in a living thing; its substantial form."],["Vegetative, sensitive, rational souls","The three grades of soul: plant, animal, human."],["Virtual containment","The higher soul possesses the powers of lower souls."],["Substantial form","The form that makes something the kind of substance it is."],["Dualism","The view that the person is a mind or soul joined to a body."],["Materialism","The view that only matter exists and the person is a physical system."],["Hylomorphism","The view that substances are composites of matter and form."],["Separated soul","The human soul after death, existing in an incomplete state awaiting resurrection."]],
sources:`Aquinas, *Summa Theologiae* I q.75–76; *Quaestiones Disputatae de Anima*. Aristotle, *De Anima* II.1. Feser, E. (2006) *Philosophy of Mind*. Oxford: Oneworld. Jaworski, W. (2016) *Structure and the Metaphysics of Mind: How Hylomorphism Solves the Mind-Body Problem*. Oxford: Oxford University Press. Denzinger, H. & Hünermann, P. (2012) *Enchiridion Symbolorum*, 43rd edn. San Francisco: Ignatius, §902 (Vienne), §1440 (Lateran V). *Catechism of the Catholic Church*, 362–368, 988–1019.`,
quiz:[
 {q:"For Aquinas, the soul is primarily:", o:["A ghost in the body","The first principle of life","The brain","A religious metaphor"], a:1, why:"ST I q.75 a.1."},
 {q:"The human soul includes the powers of plants and animals because:", o:["Humans have three souls","The higher soul contains the lower powers virtually","Plants are rational","It doesn't"], a:1, why:"One soul, all powers."},
 {q:"Aquinas argues the human soul is subsistent because:", o:["It is located in the heart","Its intellectual operation is not the act of a bodily organ","Animals have souls","It can be seen"], a:1, why:"ST I q.75 a.2."},
 {q:"Aquinas says the human soul is incorruptible because:", o:["It is made of fine matter","As a subsistent form it cannot lose its being per se or through the composite","God refreshes it daily","Plato said so"], a:1, why:"ST I q.75 a.6."},
 {q:"Is the human person the soul alone, for Aquinas?", o:["Yes","No: sensing is an act of the composite, so the person is body and soul","Only after death","Only in sleep"], a:1, why:"ST I q.75 a.4."},
 {q:"How many substantial forms does a human being have, for Aquinas?", o:["One","Two","Three","Four"], a:0, why:"Unity of substantial form (ST I q.76 a.3–4)."},
 {q:"Which council defined the soul as the form of the body?", o:["Nicaea","Vienne (1312)","Trent","Vatican I"], a:1, why:"Also Lateran V on immortality."},
 {q:"Lateran V (1513) condemned the view that the intellectual soul is:", o:["Created by God","Mortal or one for all humans","The form of the body","Spiritual"], a:1, why:"It is immortal and individual."},
 {q:"According to CCC 997, in death:", o:["The person ceases entirely","The soul goes to meet God awaiting reunion with its glorified body","The soul is reincarnated","The body ascends"], a:1, why:"Resurrection hope."},
 {q:"'Anima mea non est ego' means:", o:["My soul is everything","My soul is not I","I have no soul","My soul is mortal"], a:1, why:"The person is body and soul."},
 {q:"Which view best explains both mind–brain dependence and survival of death?", o:["Materialism","Cartesian dualism","Hylomorphism","Behaviourism"], a:2, why:"One person; subsistent soul."}],
mem:{keys:[["Grades of soul","Vegetative, sensitive, rational; the human soul contains the lower powers."],["Subsistent and incorruptible","Intellect's operation is not an organ's (ST I q.75 a.2); so the soul survives death (a.6)."],["Form of the body","One substantial form (ST I q.76); the person is body and soul; resurrection (CCC 366, 997)."]],
 cards:[["Why isn't a person a soul using a body (ST I q.75 a.4)?","Because sensing is an act of the person, and sensing is an act of the composite."],["What is the unity of substantial form?","The one rational soul gives the body its existence, life, sensation and intellect."],["Name the two councils defining teaching on the soul.","Vienne (1312): form of the body; Lateran V (1513): immortal and individual."],["How does hylomorphism inform therapy with chronically ill clients?","You are not merely your body, nor separate from it: caring for the body is caring for yourself."]]}
});

L({id:"th-powers", title:"The powers of the soul", refs:"ST I q.77 a.1–8; q.78 a.1–3 · CCC 362–368", mins:23,
outcomes:["Explain why the soul acts through powers distinct from its essence","Explain how powers are distinguished by their acts and objects","Describe the five genera of powers and the three vegetative powers","Explain the order among the powers and which powers belong to the soul alone or the composite","Map Thomistic powers onto modern psychological constructs, and note where the map fails","Explain the theological meaning of the unity and hierarchy of human powers"],
sections:[
 {h:"Why the soul has powers", body:`The soul is always present in a living person, yet you are not always seeing, thinking or desiring. So the soul does not act directly by its essence; it acts through **powers** (*potentiae*), capacities for particular kinds of activity (ST I q.77 a.1).

Aquinas's argument: in creatures, essence and operation are distinct. The soul's essence is a first act, the act of being alive; but its operations, such as seeing, are second acts that come and go. Since power and act belong to the same genus, the soul's operations must flow from powers that are themselves accidents of the soul (properties flowing from its essence), not the essence itself. Only in God are essence, power and act identical.

This idea anticipates the modern notion of mental **faculties** or **capacities**: memory, attention and language are not little beings inside us but abilities of one person.`},
 {h:"How powers are distinguished", body:`How do we know how many powers there are? Aquinas answers: powers are distinguished by their **acts**, and acts by their **objects** (ST I q.77 a.3). Sight is a distinct power because its act, seeing, has a distinct object, colour. Hearing has sound. The intellect has being and truth as such; the will has good as such.

This principle is a disciplined method for building a psychology: identify a distinct kind of activity with a distinct kind of object, and you have identified a power. It is the medieval equivalent of construct validation: a psychological capacity is real when it has a distinctive pattern of operation.`},
 {h:"Five genera of powers", body:`Aquinas lists five genera of powers (ST I q.78 a.1), arranged by the scope of their objects:

1. **Vegetative**: acts only on the body to which the soul is united. Three powers (q.78 a.2): **nutritive** (maintaining the body), **augmentative** (growth) and **generative** (reproduction).
2. **Sensitive**: receives the forms of all sensible bodies: the five external senses and the four internal senses (q.78 a.3–4).
3. **Appetitive**: inclines towards things known as good. In animals and humans, the **sensory appetite** (with its concupiscible and irascible parts); in humans also the **will**, the rational appetite.
4. **Locomotive**: moves the body towards or away from things.
5. **Intellectual**: knows all being, not only sensible bodies.

He groups them also into three **grades of life**: vegetative (plants), sensitive (animals) and intellectual (humans), and into **knowing** powers (senses, intellect) and **appetitive** powers (sensory appetite, will). The knowing–desiring distinction runs through all of Thomistic psychology: we tend towards what we know, and we come to know more of what we love.`},
 {h:"Order and subject", body:`The powers are **ordered** (ST I q.77 a.4, 7):

- **In the order of nature and perfection**, the intellectual powers are highest and the others serve them; the senses exist for the sake of the intellect.
- **In the order of generation and time**, the lower powers come first: a child grows and senses before it reasons.
- **The lower flows from the higher**: the soul's essence gives rise to the intellect first, and through it to the senses, as the more perfect is the principle of the less.

As studied in PSY 101, the **subject** of the powers differs (q.77 a.5–6): intellect and will are in the soul alone; the vegetative and sensitive powers are in the composite. So when the body dies, the sensitive powers remain in the separated soul only 'virtually', as in their root, but are not exercised (q.77 a.8).

**Interaction**: one power can impede another, because all flow from one soul. Intense sense pain or passion can block understanding; deep concentration can make us oblivious to pain (q.77 a.6 and elsewhere). This is Aquinas's version of limited attentional resources.`},
 {h:"Where this meets psychology", kind:"ev", body:`A rough map from Thomistic powers to modern constructs:

- **Nutritive, augmentative, generative** → Physiology, growth, reproduction
- **External senses** → Sensory systems
- **Common sense** → Multisensory integration, perceptual binding
- **Imagination** → Mental imagery, working memory (visuospatial)
- **Cogitative power** → Appraisal, social cognition, salience
- **Sensitive memory** → Episodic memory
- **Concupiscible appetite** → Approach/avoidance motivation, reward
- **Irascible appetite** → Effort, challenge, threat-response motivation
- **Intellect** → Abstract reasoning, conceptual knowledge
- **Will** → Volition, executive control directed by values

Where the map fails: modern psychology does not distinguish sense from intellect by object (universal versus particular), and it typically treats volition as an executive brain process rather than a rational appetite. Thomists see these as philosophical, not empirical, differences.`},
 {h:"For students", kind:"pr", body:`Classify each activity by its Thomistic power:

- Recognising that the dog growling at you is dangerous. (**Cogitative/estimative power**.)
- Picturing your grandmother's kitchen. (**Imagination**.)
- Understanding what 'justice' means. (**Intellect**.)
- Deciding to forgive someone despite anger. (**Will**, against the **irascible appetite**.)
- Wanting chocolate when you see it. (**Concupiscible appetite**.)

**Explain:** why does Aquinas say powers are distinguished by objects rather than by organs?`},
 {h:"One person, many gifts", kind:"th", body:`The diversity of powers reflects, Aquinas says, the human being's place in creation: a 'horizon' or boundary between the material and the spiritual world, sharing life with plants, sensation with animals and understanding with angels. The human person sums up creation in miniature.

This invites gratitude: every power, from digestion to contemplation, is God's gift and finds its fulfilment in leading the whole person to him.`}
],
theo:{h:"The human being as microcosm and the image of God", body:`**Essence and powers (ST I q.77 a.1).** The key objection is that Augustine says memory, understanding and will are 'one life, one mind, one essence', which seems to identify the soul with its powers. Aquinas replies that Augustine speaks of the mind as a whole including its powers, as when we say a person is 'all eyes', and that he means they are of one essence, not that they are the essence. The respondeo rests on the distinction between first act (being) and second act (operation): only in God are they the same.

**The human being as microcosm.** Following the Fathers, Aquinas calls the human being a **little world** (*minor mundus*) because all creation is in some way found in him (ST I q.91 a.1). The *Catechism* similarly teaches that God created the human being 'as a being at once corporeal and spiritual', in whom the visible and invisible worlds meet (CCC 355, 362), and that 'man is the only creature on earth that God has willed for its own sake' (CCC 356, quoting *Gaudium et Spes* 24).

**The image in the higher powers.** The image of God is found primarily in the intellect and will, by which we can know and love God (ST I q.93 a.6). The lower powers bear only a 'trace' (*vestigium*) of God, as all creatures do. Yet because one soul is the form of the whole body, the body too shares in the dignity of the image: the *Catechism* states that the human body shares in the dignity of the 'image of God' because it is animated by a spiritual soul (CCC 364).

**Order disrupted and restored.** Aquinas teaches that in the original state of justice, the lower powers were perfectly subject to reason and reason to God (ST I q.95 a.1). Original sin disrupted this harmony; the lower powers now often resist reason, a condition called **concupiscence** (CCC 405, 1264). Grace begins to restore the right order. This theological account of inner conflict matches the everyday experience therapy works with: knowing the good and struggling to do it (Romans 7:19).

**Why it matters.** The hierarchy of powers is not a contempt for the body or emotions but an account of integration: each power flourishes when it serves the whole person's journey to truth and love.`,
 terms:[["Power (potentia)","A capacity of the soul for a kind of operation, distinct from its essence."],["First and second act","Being (the soul's existence) versus operation (its activities)."],["Microcosm (minor mundus)","The human being as a little world containing all levels of creation."],["Concupiscence","The disordered inclination of the lower powers resulting from original sin (CCC 405)."]],
 read:"ST I q.77 a.1, a.3–8; ST I q.78 a.1–2; ST I q.91 a.1; ST I q.93 a.6; CCC 355–368, 405"},
terms:[["Power distinguished by object","Powers are known by their acts, and acts by their objects (ST I q.77 a.3)."],["Five genera of powers","Vegetative, sensitive, appetitive, locomotive, intellectual."],["Nutritive, augmentative, generative","The three vegetative powers."],["Knowing and appetitive powers","Senses and intellect, versus sensory appetite and will."],["Sensory appetite","Concupiscible and irascible; tends to sensed good."],["Will","The rational appetite, tending to good understood by reason."],["Order of perfection and generation","Higher powers are nobler; lower powers develop first."],["Subject of a power","Soul alone (intellect, will) or composite (vegetative, sensitive)."]],
sources:`Aquinas, *Summa Theologiae* I q.77–78; I q.91, 93, 95. Brennan, R.E. (1941) *Thomistic Psychology*. New York: Macmillan. Pasnau, R. (2002) *Thomas Aquinas on Human Nature*. Cambridge: Cambridge University Press. Kenny, A. (1993) *Aquinas on Mind*. London: Routledge. *Catechism of the Catholic Church*, 355–368, 405. Second Vatican Council (1965) *Gaudium et Spes* 24.`,
quiz:[
 {q:"Why does the soul act through powers rather than directly by its essence?", o:["The soul is weak","In creatures, essence and operation are distinct; operations come and go","Aristotle forbade it","Powers are separate beings"], a:1, why:"ST I q.77 a.1."},
 {q:"For Aquinas, powers are distinguished by:", o:["Their organs","Their acts and objects","Their location","Their age"], a:1, why:"ST I q.77 a.3."},
 {q:"Which is NOT one of the five genera of powers?", o:["Vegetative","Sensitive","Imaginative","Locomotive"], a:2, why:"Imagination is an internal sense within the sensitive genus."},
 {q:"The three vegetative powers are:", o:["Seeing, hearing, touching","Nutritive, augmentative, generative","Intellect, will, memory","Love, hope, fear"], a:1, why:"ST I q.78 a.2."},
 {q:"The will is:", o:["A sensory appetite","The rational appetite","An internal sense","A vegetative power"], a:1, why:"Tending to good as understood."},
 {q:"In the order of generation, which powers come first?", o:["Intellectual","Lower (vegetative and sensitive)","Will","All at once"], a:1, why:"The child grows and senses before reasoning."},
 {q:"Which powers have the soul alone as subject?", o:["Sight and hearing","Intellect and will","Nutrition and growth","Imagination and memory"], a:1, why:"ST I q.77 a.5."},
 {q:"Appraising that a growling dog is dangerous belongs to the:", o:["Intellect","Cogitative power","Common sense","Will"], a:1, why:"Particular significance."},
 {q:"Aquinas calls the human being a 'minor mundus' because:", o:["Humans are small","All levels of creation meet in the human being","Humans live on earth","Humans are angels"], a:1, why:"ST I q.91 a.1."},
 {q:"According to CCC 364, the human body shares in the dignity of the image of God because:", o:["It is beautiful","It is animated by a spiritual soul","It is strong","It will decay"], a:1, why:"One person."},
 {q:"The disordered resistance of lower powers to reason after original sin is called:", o:["Synderesis","Concupiscence","Docility","Prudence"], a:1, why:"CCC 405."}],
mem:{keys:[["Powers","Capacities flowing from the soul's essence, distinguished by acts and objects (ST I q.77 a.1, a.3)."],["Five genera","Vegetative, sensitive, appetitive, locomotive, intellectual (ST I q.78 a.1)."],["Order","Higher powers nobler; lower first in time; harmony lost by sin (concupiscence), restored by grace."]],
 cards:[["Why does deep concentration dull pain?","All powers flow from one soul, so intense activity of one impedes another."],["Distinguish knowing and appetitive powers.","Senses and intellect know; sensory appetite and will tend towards the known good."],["Where is the image of God chiefly found?","In intellect and will (ST I q.93 a.6), though the body shares its dignity (CCC 364)."],["What was the original state of justice?","Lower powers perfectly subject to reason and reason to God (ST I q.95 a.1)."]]}
});

L({id:"th-inner", title:"The inner senses and the cogitative power", refs:"ST I q.78 a.4; q.81 a.3 · ST II-II q.47 a.3 ad 3 · Fabro · Baars & Terruwe", mins:23,
outcomes:["Explain why Aquinas posits inner senses and how he distinguishes four","Explain the estimative power in animals and the cogitative power in humans","Explain how the cogitative power is influenced by reason and by habit","Relate the inner senses to modern research on perception, imagery, appraisal and memory","Apply the cogitative power to cognitive therapy and character formation","Explain the theological significance of 'particular reason' for prudence and conscience"],
sections:[
 {h:"Why inner senses?", body:`The five external senses each grasp their own object: colour, sound, odour, taste, touch. But animal and human life requires more. We need to **unify** the deliverances of the senses into one experience, to **retain** images when objects are absent, to **perceive** what things mean for us, and to **remember** those meanings. Aquinas therefore posits four **internal senses** (ST I q.78 a.4), working through the brain.

His principle: since nature does not fail in what is necessary, an animal must have the powers its life requires. A sheep that saw colours and shapes but could not perceive danger would not survive.`},
 {h:"The four inner senses", body:`1. **Common sense** (*sensus communis*): the root and centre of the external senses. It distinguishes between the objects of different senses (telling white from sweet) and makes us aware **that** we are sensing. Compare multisensory integration and perceptual awareness.
2. **Imagination** (*phantasia, imaginatio*): a 'storehouse' of forms received through the senses, able to retain them in their absence and combine them (Aquinas's example: from gold and a mountain, imagining a golden mountain). Its images (**phantasms**) are the material from which the intellect abstracts.
3. **Estimative power** in animals / **cogitative power** in humans: perceives **intentions** (meanings) not given by the external senses, such as harmful, useful, friendly or hostile. The sheep perceives the wolf as an enemy not because of its colour or shape but because it is naturally harmful.
4. **Memorative power** (sensitive memory): a storehouse of these intentions, recalling the past **as past**.

The structure is elegant: two powers **receive** (common sense receives forms; estimative/cogitative receives intentions) and two **retain** (imagination retains forms; memory retains intentions).`},
 {h:"From estimation to cogitation", body:`In animals, the estimative power works by **natural instinct**: the sheep fears the wolf without learning or reasoning. In humans, the corresponding power is called **cogitative**, because it works 'by a certain comparison' (*per collationem quandam*). Aquinas also calls it **particular reason** (*ratio particularis*), since it compares particular intentions much as universal reason compares universal ideas.

Two features make the human cogitative power distinctive:

- It is **influenced by reason**. Because the sensitive powers in humans are joined to intellect, the cogitative power is 'moved and directed' by universal reason, by means of syllogism-like steps applied to particulars (ST I q.81 a.3). For example, the universal 'cruelty is to be resisted' can shape how I perceive this particular situation.
- It is **formed by experience and habit**. The cogitative power learns from repeated experience, which is why an experienced nurse 'sees' that a patient is deteriorating before tests confirm it, and why trauma can make a person perceive harmless situations as threatening.

Aquinas teaches that the sensory appetite (and so emotion) follows the judgement of the cogitative power. Change how the cogitative power perceives, and you change the passion.`},
 {h:"Where this meets psychology", kind:"ev", body:`- **Appraisal theory**: Magda Arnold, a Catholic psychologist who built her theory of emotion partly on Aquinas, defined emotion as a felt tendency towards anything appraised as good, or away from anything appraised as bad. Her 'appraisal' is close to the cogitative power's estimation, and Lazarus later developed appraisal theory into a mainstream approach.
- **Threat perception**: LeDoux's 'low road' to the amygdala resembles estimation by natural instinct; cortical reappraisal resembles reason guiding the cogitative power.
- **Expertise and intuition**: research on expert intuition (recognition-primed decisions) matches the experienced, habituated cogitative power.
- **Schemas**: cognitive therapy's core beliefs and schemas function as learned patterns of the cogitative power, shaping automatic thoughts.
- **Imagery**: imagery rescripting in trauma therapy works with the imagination; Aquinas would add that changing the image can change the estimation attached to it.

Cornelio Fabro and other twentieth-century Thomists argued that the cogitative power is the key link between sense and intellect, and therefore between emotion and reason, a point of growing interest in Thomistic dialogue with cognitive science.`},
 {h:"Training the cogitative power", kind:"cl", body:`Conrad Baars and Anna Terruwe emphasised that emotions follow perceptions, and that a healthy emotional life requires that the cogitative power be guided by reason without the emotions being repressed.

In practice, cognitive therapy can be described in Thomistic terms:

- **Identify the estimation**: 'When she didn't reply, I felt rejected.' The cogitative power perceived rejection.
- **Bring universal reason to bear**: 'What else might explain it? What do I know about her?'
- **Repeat to form a new habit**: over time, the cogitative power learns to perceive differently, and the passion follows.

Because the cogitative power is bodily and habitual, a single insight is rarely enough: practice, exposure and new experiences are needed. This is why, Aquinas would say, both understanding and repeated action matter.`},
 {h:"For students", kind:"pr", body:`For each case, name the inner sense involved:

- A man smells a perfume and immediately recalls his late mother. (**Memory**, retaining an intention linked to the image.)
- A child perceives a stranger as 'scary'. (**Cogitative power**.)
- An architect visualises a building that does not exist yet. (**Imagination**.)
- You know you are both seeing and hearing the same drummer. (**Common sense**.)

**Compare:** how does the human cogitative power differ from the animal estimative power?`},
 {h:"Seeing with the eyes of the heart", kind:"th", body:`St Paul prays that 'the eyes of your heart' may be enlightened (Ephesians 1:18). In Thomistic terms, part of moral growth is the education of the cogitative power: learning to perceive the poor person not as a nuisance but as Christ, the enemy not as a threat but as a brother. Virtue changes not only what we do but what we see.`}
],
theo:{h:"Particular reason, prudence and moral perception", body:`**The text (ST I q.78 a.4).** Aquinas faces an objection: it seems superfluous to posit an estimative power, since the imagination already retains sensory forms. He replies that perceiving harm or usefulness is a different act from perceiving colour or shape, so it requires a distinct power. In the respondeo he notes that 'what in other animals is called the natural estimative power, in man is called the cogitative, which by some sort of comparison discovers these intentions', and that it is called 'particular reason', to which physicians assign a particular organ in the middle part of the head.

**Reason's influence (ST I q.81 a.3).** Aquinas asks whether the irascible and concupiscible appetites obey reason. They do, in two ways: through the cogitative power, which is 'naturally moved and directed according to universal reason', and through the will, which commands movement. This is why the passions can be educated.

**Prudence needs the cogitative power (ST II-II q.47 a.3 ad 3).** Prudence applies universal principles to particular actions. Aquinas says that prudence does not reside in the external senses but in the **interior sense**, perfected by memory and experience, so as to judge promptly of particular cases. Moral wisdom, therefore, is not only abstract knowledge; it includes trained perception. A prudent person sees what matters in a situation.

**Conscience and perception.** The *Catechism* teaches that conscience must be **formed**, and that the education of conscience is a lifelong task, involving the Word of God, prayer, examination of conscience, the gifts of the Spirit, the witness and advice of others, and the teaching of the Church (CCC 1783–1785). Part of that formation, in Thomistic terms, is the education of the cogitative power, so that we perceive situations rightly before we reason about them.

**Grace and perception.** The gifts of the Holy Spirit, especially **counsel** and **knowledge**, perfect human judgement in particular matters (ST II-II q.52; q.9). The saints perceive what others miss: the opportunity to serve, the hidden suffering of another. Grace perfects nature here too, educating the very way we see.`,
 terms:[["Intentio (intention)","In the psychology of the inner senses, a meaning such as harmful or useful, not perceived by the external senses."],["Particular reason (ratio particularis)","Aquinas's name for the cogitative power, which compares particular intentions."],["Moral perception","Seeing what is morally relevant in a situation; for Aquinas, a work of the cogitative power formed by prudence."],["Formation of conscience","The lifelong education of moral judgement (CCC 1783–1785)."]],
 read:"ST I q.78 a.4; ST I q.81 a.3; ST II-II q.47 a.3 ad 3; CCC 1783–1785"},
terms:[["Internal senses","Common sense, imagination, estimative/cogitative power, memory."],["Common sense","Unifies external senses and gives awareness of sensing."],["Imagination","Retains and combines sensory forms (phantasms)."],["Estimative power","In animals, instinctive perception of harmful and useful."],["Cogitative power","In humans, the estimative power working by comparison and guided by reason."],["Memorative power","Retains intentions and recalls the past as past."],["Phantasm","A sense image from which the intellect abstracts."],["Appraisal (Arnold)","The evaluation of something as good or bad for oneself, which arouses emotion."]],
sources:`Aquinas, *Summa Theologiae* I q.78 a.4; I q.81 a.3; II-II q.47 a.3. Arnold, M.B. (1960) *Emotion and Personality*. New York: Columbia University Press. Fabro, C. (1962) *Percezione e pensiero*. Brescia: Morcelliana. Lisska, A.J. (2016) *Aquinas's Theory of Perception*. Oxford: Oxford University Press. Baars, C.W. & Terruwe, A.A. (2002) *Healing the Unaffirmed*, rev. edn. New York: Alba House. *Catechism of the Catholic Church*, 1783–1785.`,
quiz:[
 {q:"Which inner sense makes us aware that we are sensing?", o:["Imagination","Common sense","Memory","Cogitative power"], a:1, why:"The root of the external senses."},
 {q:"Imagining a golden mountain is an act of:", o:["Common sense","Imagination","Memory","Estimative power"], a:1, why:"Combining retained forms."},
 {q:"The sheep's perception of the wolf as an enemy belongs to the:", o:["External senses","Estimative power","Intellect","Common sense"], a:1, why:"Perception of intentions."},
 {q:"In humans, the estimative power is called the cogitative power because it:", o:["Is located in the heart","Works by comparison and is guided by reason","Is purely instinctive","Is not bodily"], a:1, why:"'Per collationem quandam'."},
 {q:"Which pair of inner senses retains what is received?", o:["Common sense and cogitative","Imagination and memory","Memory and common sense","Imagination and cogitative"], a:1, why:"Imagination retains forms, memory intentions."},
 {q:"Aquinas calls the cogitative power:", o:["Universal reason","Particular reason","Synderesis","Will"], a:1, why:"It compares particulars."},
 {q:"Magda Arnold's appraisal theory resembles which Thomistic power?", o:["Common sense","Cogitative power","Vegetative power","Locomotive power"], a:1, why:"Evaluating something as good or bad for oneself."},
 {q:"For Aquinas (ST I q.81 a.3), the passions obey reason partly through:", o:["The external senses","The cogitative power guided by universal reason","The vegetative powers","Nothing"], a:1, why:"And through the will."},
 {q:"Why is one insight rarely enough to change an emotional pattern?", o:["Emotions are spiritual","The cogitative power is bodily and habitual, needing practice","Reason is weak","Aquinas didn't think emotions could change"], a:1, why:"New habits need repetition."},
 {q:"According to ST II-II q.47 a.3 ad 3, prudence resides partly in the:", o:["External senses","Interior sense, perfected by memory and experience","Vegetative soul","Imagination alone"], a:1, why:"Judging particulars."},
 {q:"CCC 1783–1785 teaches that conscience:", o:["Is fixed at birth","Must be formed throughout life","Needs no formation","Is the same as emotion"], a:1, why:"A lifelong task."}],
mem:{keys:[["Four inner senses","Common sense, imagination, cogitative (estimative), memory: two receive, two retain."],["Cogitative power","Particular reason: perceives meanings by comparison, guided by reason, formed by habit (ST I q.78 a.4; q.81 a.3)."],["Moral perception","Prudence and conscience include trained perception of particulars (ST II-II q.47 a.3 ad 3; CCC 1783)."]],
 cards:[["Why does Aquinas posit inner senses?","Animal life needs to unify, retain, evaluate and remember what is sensed."],["How does trauma relate to the cogitative power?","Experience can train it to perceive threat where there is none."],["Describe cognitive therapy in Thomistic terms.","Identify the estimation, bring universal reason to bear, repeat until a new habit forms."],["Which gifts of the Spirit perfect judgement in particulars?","Counsel and knowledge."]]}
});

L({id:"th-intellect", title:"The intellect: how we know", refs:"ST I q.79 a.2–3, 12–13; q.84 a.6–7; q.85 a.1–2; q.86 a.1; q.87 a.1 · GS 16 · CCC 1776–1802", mins:25,
outcomes:["Distinguish the possible and agent intellect and explain abstraction","Explain why the intellect must turn to phantasms in this life","Explain how the intellect knows singulars and knows itself","Explain the 'id quo' principle and why it grounds realism","Explain synderesis and conscience","Relate Thomistic epistemology to cognitive psychology and metacognition","Explain the Church's teaching on conscience"],
sections:[
 {h:"Two aspects of one intellect", body:`The intellect is the power by which we understand: grasping **what things are** (their natures or essences), forming judgements and reasoning. Aquinas distinguishes two aspects:

- The **possible intellect** (*intellectus possibilis*) is receptive: 'like a blank slate on which nothing is written' (Aristotle), in potency to understanding all things (ST I q.79 a.2). At birth we understand nothing; we have the capacity to understand everything.
- The **agent intellect** (*intellectus agens*) is active: it 'illuminates' sense images and abstracts from them the intelligible content, making it actually understandable (ST I q.79 a.3).

Why do we need an agent intellect? Because material things, as particulars, are only **potentially** intelligible: this dog, here, with these markings, is not yet the universal 'dog'. Something must make the universal actually present to the mind. Aquinas, against some Arab interpreters of Aristotle, insisted that the agent intellect is a power **in each human soul**, not a single separate intelligence shared by all.`},
 {h:"Abstraction", body:`Knowledge begins in the senses (ST I q.84 a.6). The process runs:

1. The external senses receive sensible forms.
2. The internal senses unify, retain and evaluate them, producing **phantasms** (sense images).
3. The agent intellect **abstracts** from the phantasm the **intelligible species**, the universal nature, leaving aside the individuating conditions of matter (ST I q.85 a.1).
4. The possible intellect, informed by the species, **understands**: it forms a concept (the **inner word**) of what the thing is.

Abstraction is not ignoring parts of an image; it is grasping, in the particular, what makes it the kind of thing it is. A child who has met several dogs grasps 'dog'; a student grasps 'triangle' from one drawn triangle, seeing in it what is true of every triangle.

Crucially, the species is **that by which** (*id quo*) we understand, not **that which** (*id quod*) we understand (ST I q.85 a.2). What we know is the thing itself, not our ideas. Aquinas warns that if we knew only our own ideas, every opinion would be equally true, and science would be about the mind rather than the world. This principle grounds **realism**.`},
 {h:"Always turning to images", body:`In this life, the intellect cannot actually understand anything, even what it already knows, without **turning to phantasms** (*conversio ad phantasmata*) (ST I q.84 a.7). Aquinas gives two signs:

- If the imagination or memory is impeded by injury, frenzy or lethargy, a person cannot actually use knowledge they possess.
- When we try to understand something, we form images as examples, and when we teach, we propose examples so the learner can form images.

This is why examples, diagrams and stories help learning, and why brain disorders affect thought. It also explains the limits of our knowledge of immaterial things: we know them by analogy with what we sense, and by negation (God is not limited, not material).

**Knowledge of singulars** (ST I q.86 a.1): the intellect directly knows universals; it knows singular things **indirectly**, by turning to the phantasms in which the universal was grasped. So I know 'this is Thandi' by uniting my concept of a human being with my perception of her.`},
 {h:"Self-knowledge", body:`How does the intellect know itself (ST I q.87 a.1)? Not by directly intuiting its own essence, as angels do, but through its **acts**: it knows that it exists by perceiving that it understands, and it comes to know what it is only by careful reflection on those acts and their objects. Self-knowledge is therefore:

- **Real**: I can know that I think and choose.
- **Indirect**: I learn what I am by reflecting on what I do.
- **Fallible and effortful**: knowing my nature and my habits requires diligent inquiry, and error is possible.

This anticipates findings on the limits of introspection: people are often wrong about why they act, and self-knowledge is improved by observing one's behaviour and receiving feedback, the logic of self-monitoring in CBT.`},
 {h:"Synderesis and conscience", body:`Aquinas applies his theory of the intellect to moral knowledge.

- **Synderesis** is a natural **habit** of the practical intellect by which we grasp the first principles of action, above all 'good is to be done and pursued, and evil is to be avoided' (ST I q.79 a.12; I-II q.94 a.2). Synderesis cannot err in its first principles.
- **Conscience** is not a power or habit but an **act**: the application of moral knowledge to a particular action (ST I q.79 a.13). It witnesses (I did this), binds or urges (I should do this) and excuses or accuses (I did well or badly).

Because conscience is an act of judgement, it can err, by false premises or faulty application. An erroneous conscience still binds (one must not act against conscience), but if the error was culpable, acting on it does not excuse (ST I-II q.19 a.5–6). Hence the duty to **form** conscience well.`},
 {h:"Where this meets psychology", kind:"ev", body:`- **Concept learning**: abstraction parallels research on how children form categories from examples (prototype and exemplar theories), though psychologists study mechanisms, while Aquinas asks what makes grasping a universal possible at all.
- **Embodied and grounded cognition**: the claim that concepts are grounded in sensory and motor simulations resonates with the *conversio ad phantasmata*.
- **Metacognition**: Aquinas's account of reflective self-knowledge fits research on metacognitive monitoring and its errors, such as the illusion of competence after rereading.
- **Moral development**: Kohlberg's stages describe changes in moral reasoning; Aquinas would locate them in the formation of conscience, while holding that synderesis, the grasp of first principles, is present in all.
- **Scrupulosity and moral injury**: clinical problems of conscience, studied in PSY 301 and INT 401.`},
 {h:"For students", kind:"pr", body:`Order the stages of knowing: abstraction by the agent intellect, external sensation, phantasm in the imagination, concept in the possible intellect, internal senses unify and evaluate.

(Answer: external sensation → internal senses → phantasm → abstraction → concept.)

**Explain:** why does Aquinas say the intelligible species is 'that by which' and not 'that which' we know? What would follow if it were the other way round?`},
 {h:"The light of the mind", kind:"th", body:`Aquinas, following Augustine, says the agent intellect is a participated likeness of the uncreated light of God: 'the intellectual light which is in us is nothing else than a participated likeness of the uncreated light' (ST I q.84 a.5). Every act of understanding, even in a physics lecture, shares in God's light. 'In your light we see light' (Psalm 36:9).`}
],
theo:{h:"Conscience in Church teaching, and the dignity of the mind", body:`**The texts.** In ST I q.79 a.12 Aquinas asks whether synderesis is a special power distinct from others. He answers that it is not a power but a **natural habit**, just as in speculative reasoning we naturally grasp first principles (such as 'the whole is greater than its part'). In a.13 he asks whether conscience is a power and answers that it is an **act**, since it is the application of knowledge to what we do, and that it is called a power or habit only loosely, by naming the act after its source.

**The Church's teaching.** The Second Vatican Council describes conscience in a famous passage: 'Deep within his conscience man discovers a law which he has not laid upon himself but which he must obey… For man has in his heart a law written by God… Conscience is the most secret core and sanctuary of a man. There he is alone with God, whose voice echoes in his depths' (*Gaudium et Spes* 16). The *Catechism* defines moral conscience as 'a judgement of reason whereby the human person recognises the moral quality of a concrete act' (CCC 1778), echoing Aquinas exactly.

The Church teaches that a person must always obey the certain judgement of conscience (CCC 1790), that conscience can be erroneous through ignorance, and that ignorance can be culpable (as when a person 'takes little trouble to find out what is true and good') or invincible, in which case the evil done cannot be imputed, though it remains an evil (CCC 1791–1793). Conscience must be **informed** and judgement **enlightened** (CCC 1783). St John Henry Newman called conscience 'the aboriginal Vicar of Christ', while warning against confusing it with mere preference.

**The dignity of the intellect.** The *Catechism* teaches that by reason humans can know God with certainty from created things (CCC 36, following Vatican I's *Dei Filius*), and that the human person 'participates in the light and power of the divine Spirit' by reason (CCC 1704). Aquinas's account of the agent intellect as a participation in divine light grounds this.

**Why it matters for a psychologist.** Respecting a client's conscience is not optional: it is respecting the 'sanctuary' where they meet God. At the same time, psychologists encounter consciences distorted by scrupulosity, guilt or rigid moralism, and others dulled by habit. Helping a person form an accurate, peaceful conscience, often in collaboration with a priest, is a work of both psychology and pastoral care.`,
 terms:[["Synderesis","The natural habit of grasping the first principles of practical reason (ST I q.79 a.12)."],["Conscience","The act of applying moral knowledge to a particular action (ST I q.79 a.13; CCC 1778)."],["Invincible and vincible ignorance","Ignorance one could not overcome (excusing) versus ignorance one should have overcome (not excusing) (CCC 1791–1793)."],["Participated light","The agent intellect as a created share in God's uncreated light (ST I q.84 a.5)."]],
 read:"ST I q.79 a.12–13; ST I q.84 a.5; ST I-II q.19 a.5–6; Gaudium et Spes 16; CCC 1776–1802"},
terms:[["Possible intellect","The receptive aspect of the intellect, in potency to understanding all things."],["Agent intellect","The active aspect that abstracts intelligible species from phantasms."],["Abstraction","Grasping the universal nature in a particular, apart from individuating matter."],["Intelligible species","The form by which the intellect understands a thing."],["Id quo / id quod","That by which we know (the species) versus that which we know (the thing)."],["Conversio ad phantasmata","The intellect's need to turn to sense images in order to understand in this life."],["Knowledge of singulars","Known indirectly, by turning to phantasms (ST I q.86 a.1)."],["Reflective self-knowledge","Knowing oneself through one's acts (ST I q.87 a.1)."]],
sources:`Aquinas, *Summa Theologiae* I q.79, 84–87; I-II q.19, 94. Kenny, A. (1993) *Aquinas on Mind*. London: Routledge. Pasnau, R. (2002) *Thomas Aquinas on Human Nature*. Cambridge: Cambridge University Press. Newman, J.H. (1875) *Letter to the Duke of Norfolk*. London: Pickering. Second Vatican Council (1965) *Gaudium et Spes* 16. *Catechism of the Catholic Church*, 36, 1704, 1776–1802.`,
quiz:[
 {q:"The receptive aspect of the intellect, 'like a blank slate', is the:", o:["Agent intellect","Possible intellect","Cogitative power","Synderesis"], a:1, why:"In potency to all intelligibles."},
 {q:"The agent intellect is needed because material things are:", o:["Already actually intelligible","Only potentially intelligible","Not knowable","Spiritual"], a:1, why:"It makes universals actually intelligible."},
 {q:"Aquinas held that the agent intellect is:", o:["One separate intelligence for all","A power in each human soul","God himself","The brain"], a:1, why:"Against some Averroist readings."},
 {q:"For Aquinas, the intelligible species is:", o:["What we know","That by which we know the thing","An image","A feeling"], a:1, why:"ST I q.85 a.2: id quo, not id quod."},
 {q:"Why must the intellect turn to phantasms in this life?", o:["It is a bodily organ","It naturally understands through sense images, as shown by injury and the use of examples","Aristotle said so","Phantasms are souls"], a:1, why:"ST I q.84 a.7."},
 {q:"The intellect knows singular things:", o:["Directly","Indirectly, by turning to phantasms","Not at all","Only by faith"], a:1, why:"ST I q.86 a.1."},
 {q:"The intellect knows itself:", o:["By directly seeing its essence","Through its acts and reflection on them","Not at all","Only through others"], a:1, why:"ST I q.87 a.1."},
 {q:"Synderesis is:", o:["An act","A natural habit grasping first practical principles","An emotion","An inner sense"], a:1, why:"ST I q.79 a.12."},
 {q:"Conscience, for Aquinas, is:", o:["A power","An act applying moral knowledge to a case","An infallible voice","A habit"], a:1, why:"ST I q.79 a.13; CCC 1778."},
 {q:"Gaudium et Spes 16 calls conscience:", o:["A social convention","The most secret core and sanctuary of a person","An emotion","Optional"], a:1, why:"Where one is alone with God."},
 {q:"According to CCC 1791–1793, evil done from invincible ignorance:", o:["Is fully imputable","Cannot be imputed, though it remains an evil","Becomes good","Is never possible"], a:1, why:"Culpable ignorance is different."}],
mem:{keys:[["Two intellects","Possible (receptive) and agent (abstracts universals from phantasms), in each soul (ST I q.79 a.2–3)."],["Realism","The species is that by which we know things, not what we know (ST I q.85 a.2); always turning to phantasms (q.84 a.7)."],["Synderesis and conscience","Natural habit of first principles; act of applying them (ST I q.79 a.12–13; GS 16; CCC 1778)."]],
 cards:[["List the stages of knowing.","External sensation → internal senses → phantasm → abstraction → concept."],["What two signs show the intellect needs phantasms?","Brain impairment blocks use of knowledge; we form and give examples to understand."],["Why is self-knowledge effortful for Aquinas?","We know our nature only by careful reflection on our acts."],["Does an erroneous conscience bind?","Yes; but culpable error does not excuse (ST I-II q.19 a.5–6; CCC 1790–1793)."]]}
});

});
