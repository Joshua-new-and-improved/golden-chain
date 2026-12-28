A.pack("academy", A => {
/* INT 401 at degree depth: seven lessons on psychology and the Catholic vision of the person. */
const TR = (A.lessons["int-clients"] || {}).track || "integration";
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || TR, quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"int-metamodel", title:"How faith and psychology fit together", refs:"Johnson (2010) · Vitz, Titus & Nordling (2020) · ST I q.1 a.1, a.8; q.29 a.1, a.3; CCC 159, 2293–2294", mins:23,
outcomes:["Show that every therapy assumes a picture of the person","Compare five ways of relating faith and psychology","Set out the eleven premises of the Catholic Christian Meta-Model","Apply it to a case without imposing it","Evaluate its strengths and limits","Explain Aquinas's principles for two sources of truth"],
sections:[
 S("int-metamodel", "Why a meta-model", {h:"Every therapy has a picture of you", body:`A man of forty says, 'I've got everything, and I'm unhappy.' What do his therapists hear?

- The **behaviourist**: he does too little that rewards him.
- The **psychoanalyst**: something he won't let himself know.
- The **cognitive therapist**: a rule, such as 'I must achieve in order to be worth something'.
- The **humanist**: he's living someone else's life.
- The **existentialist**: he has noticed that he's going to die.
- **Augustine**: 'our heart is restless'.

Each hears something true. Each brings along a *picture of the human being*, and usually doesn't say so. The picture decides what counts as a problem, what counts as better, and when one is finished. *'Anthropology'* is the word for it. You can't choose to do without one. You can only choose whether to know which one you have.

Data can't settle this by themselves. A trial tells you that a treatment lowers scores on a scale. It doesn't tell you *what a human being is for*.`}),
 {h:"Five ways of relating them", body:`Eric **Johnson** (2010) collected five views held by Christian psychologists.

1. **Levels of explanation** (David Myers): psychology and theology look at the same thing on different floors. Don't mix them. *Strength*: protects science from sermons. *Weakness*: a person doesn't live on separate floors.
2. **Integration** (Stanton Jones): two books by one author. Read both, and let them correct each other. *Weakness*: who has the last word when they disagree?
3. **Christian psychology** (Robert Roberts): there's already a psychology in Scripture, Augustine and Aquinas. Dig it out. *Weakness*: some spend all their time digging.
4. **Transformational** (John Coe): the psychologist's own holiness comes first. *Weakness*: a saint may have a poor grasp of statistics.
5. **Biblical counselling** (David Powlison): Scripture is enough for the care of souls. *Weakness*: it can leave a person with bipolar disorder without lithium.

**Where does a Catholic stand?** Closest to a *blend of two and three*. Reason and faith are two lights from one source. Psychology is a real science with its own methods, which theology may not dictate to. And it needs a philosophy of the person, which it can't produce out of its own laboratory.`},
 S("int-metamodel", "What the Meta-Model says", {h:"The Meta-Model", body:`Paul **Vitz**, William **Nordling** and Craig Steven **Titus** at Divine Mercy University worked for some twenty years on putting the picture into words. The *Catholic Christian Meta-Model of the Person* (2020) has **eleven premises**.

**From theology**: the person is

1. **created** in God's image, and good;
2. **fallen**: wounded, not destroyed;
3. **redeemed**, and called to share God's life.

**From philosophy**: the person

4. is a **unity** of body and soul;
5. is fulfilled through **vocation** (a state of life, work, the call to holiness);
6. is fulfilled in **virtue**;
7. is **relational** through and through;
8. has **senses, perception, imagination and memory**;
9. has **emotions**;
10. is **rational**;
11. has a **will** and is **free**.

*Meta*-model means: it isn't one more school of therapy. It stands *behind* the schools and asks each of them which of the eleven it sees, and which it overlooks. Behaviour therapy is strong on 8. CBT on 10. Emotion-focused therapy on 9 and 7. Hardly any has anything to say about 5.`}),
 S("int-metamodel", "Strengths and limits", {kind:"ev", body:`**What it does well.** It says openly what others leave unsaid. It keeps a therapist from cutting a person down to the size of his method. It adds questions about vocation and virtue which clients often bring and seldom get asked.

**What it isn't.** *It isn't a tested treatment.* No one has shown that people treated by therapists who use the Meta-Model recover faster. Its authors don't claim it. A frame can be true without a trial, and a frame doesn't replace trials either.

**Honest objections**

- *'It's only for Catholics.'* Premises 4 to 11 are argued for philosophically, and many who aren't believers could sign most of them. Premises 1 to 3 rest on faith.
- *'It smuggles faith in.'* It could. That's why the authors insist that it guides the *therapist's* understanding, and is spoken of with the client only if the client wishes.
- *'It's hardly been examined from outside.'* True. It's a young framework, used mostly by those who hold it already.

**What would show that it's useful?** That independent raters find case formulations made with it richer; that clients feel better understood; that the results are at least as good. Those are questions for research. Somebody ought to do it.`}),
 {h:"A case on eleven strings", kind:"cl", body:`**Naledi**, 29, a nurse on night duty, is exhausted, tearful and thinks that she's a bad mother.

*What a checklist sees*: moderate depression.

*What the premises add*

- **Unity** (4): she has slept four hours a day for a year. Begin there. Check iron and thyroid.
- **Senses and memory** (8): the smell of the ward brings back a child who died in March.
- **Emotion** (9): behind the guilt there's grief that nobody has asked about.
- **Reason** (10): 'A good mother is never tired.' Who said so?
- **Relation** (7): her mother looks after the boy and has opinions.
- **Vocation** (5): is nursing a *call* that has worn her out, or a job she wants to leave? These need different answers.
- **Virtue** (6): she has fortitude to spare. What's missing is the permission to look after herself.
- **Freedom** (11): what's really within her power this month?

Nothing in this is preaching. *Created, fallen, redeemed* have shaped how you look at her: as good, as wounded, as someone with a future. Whether they're ever *mentioned* depends on her. She may say, 'I can't pray any more.' Then ask.`},
 S("int-metamodel", "The person in Aquinas", {h:"The Thomistic lens", body:`Aquinas takes over the definition of Boethius: a person is 'an individual substance of a rational nature' (ST I q.29 a.1). And he adds that *person* means 'what is most perfect in all nature' (q.29 a.3).

Notice where the stress falls. *Rational nature*, not *reasoning well*. A newborn, someone asleep, someone with dementia, someone in the middle of a psychosis: each *is* a person, since each is *that kind of being*. One doesn't earn it and can't lose it. For a psychologist who tests people's reason for a living, this is the sentence to hang above the desk.`})
],
theo:{h:"Two lights, one sun", body:`**Can there be a conflict between faith and science?** The Catechism says: never a *real* one, because the same God who reveals the mysteries has also put the light of reason into the human mind, and God can't contradict himself (CCC 159). It's a bold statement. It means that when the two *seem* to clash, one of three things has happened: we've misunderstood the faith, or we've overstated the data, or we've gone beyond what either says. It means also that nobody needs to be afraid of a finding.

**Aquinas's rules** can be drawn from the first question of the *Summa*.

1. **Reason can really know things.** It isn't so broken that it can't. So a psychologist needn't quote Scripture in order to be right about sleep.
2. **Reason doesn't reach everywhere.** Man is ordered to an end that exceeds the grasp of his reason, and so he needed to be *told* (ST I q.1 a.1). No study will discover that you're called to see God.
3. **Grace doesn't destroy nature but perfects it** (I q.1 a.8 ad 2). So faith makes *use* of natural reason and doesn't push it aside. A theology that despises psychology has a heresy at its root: it thinks that nature isn't really God's.
4. **Argue on the other's ground.** With someone who accepts Scripture, argue from Scripture; with someone who accepts none of it, one can still answer his objections by *reason* (I q.1 a.8). He'd have been good at interdisciplinary meetings.

**What each gives the other.** Psychology shows theology *how* grace usually finds us: tired, anxious, brought up by particular people. Without it, spiritual advice goes over people's heads. ('Just trust!') Theology shows psychology *where* it's all going. Without it one can become very skilled at making people *function*.

**Three temptations** for the Catholic psychologist:

- to **baptise** everything: find a study, add a saint;
- to **split**: a Christian on Sunday, on Monday a technician with a cross under his shirt;
- to **replace**: 'You don't need therapy, you need confession.' (Sometimes both. Sometimes only one. *Find out.*)

**The model of the two natures.** The Council of Chalcedon said in 451 of Christ: true God and true man, *without confusion, without change, without division, without separation*. It was said of *him* alone. But it teaches how a Christian thinks about things that belong together and aren't the same. Faith and psychology: don't blend them until neither can be tasted. Don't tear them apart until the person falls through the gap.

**Before you begin work**, St Thomas's own prayer before study asks for keenness in understanding, a good memory, ease in learning. He asked for *cognitive functions*. Then he got up and worked for them.`,
 terms:[["Person","An individual substance of a rational nature (I q.29 a.1)."],["Faith and reason","Two ways to truth from the same God (CCC 159)."],["Grace perfects nature","God's gift presupposes, heals and raises what he has made (I q.1 a.8 ad 2)."],["Anthropology","A view of what the human being is and is for."]],
 read:"ST I q.1 a.1, a.8; q.29 a.1, a.3; CCC 153–159, 283–284, 355–368, 2292–2295"},
terms:[["Meta-model","A framework behind and across the schools of therapy."],["Levels of explanation","Faith and science as separate accounts of the same thing."],["Integration","Bringing two sources of knowledge into one understanding."],["Christian psychology","Drawing a psychology from the Christian tradition itself."],["Premise","A statement from which one reasons."],["Reductionism","Taking one level for the whole."],["Vocation","A call: to holiness, to a state of life, to a work."],["Formulation","An account of how a person's problem arose and is kept going."]],
sources:A.lessons["int-metamodel"].sources + `

Johnson, E.L. (ed.) (2010) *Psychology & Christianity: Five Views*. 2nd edn. Downers Grove, IL: IVP Academic.

*Catechism of the Catholic Church* 153–159, 2292–2295.`,
mem:{keys:[["Which picture?","Every therapy has an anthropology; know yours"],["Eleven premises","Three from theology, eight from philosophy"],["Unmixed, undivided","Don't blend faith and psychology, and don't split them"]],
 cards:[["Name the three theological premises of the Meta-Model.","The person is created, fallen and redeemed."],["What does 'meta-model' mean here?","A framework that stands behind the therapies and asks what each sees or overlooks; not a therapy itself."],["Why can't faith and science really conflict, according to CCC 159?","Because the same God reveals the mysteries and gives the light of reason, and he can't contradict himself."],["Why does someone with dementia remain a person?","Personhood belongs to the kind of being one is (rational nature), not to how well one reasons (ST I q.29 a.1)."]]}});

L({id:"int-pioneers", title:"Pioneers: Allers, Stein, Arnold, Terruwe and Baars, Vitz", refs:"Allers (1940) · Stein (1917) · Arnold (1960) · Terruwe & Baars (1972) · Vitz (1977) · ST I-II q.22 a.2; q.24 a.2–3; I q.81 a.3", mins:22,
outcomes:["Describe the main contributions of six Catholic thinkers","Explain Stein's account of empathy","Trace appraisal theory from Aquinas through Arnold to Lazarus, and compare it with CBT","Explain Terruwe and Baars on repression and affirmation","Judge which of their claims have been tested","Explain Aquinas's 'politic rule' of reason over the passions"],
sections:[
 {h:"Rudolf Allers: the critic from inside", body:`Vienna, about 1910. Among those who go in and out of the circles around Freud and Adler there's a young psychiatrist who later becomes a fierce critic: Rudolf **Allers** (1883–1963).

**What he took from Adler**: people act *towards* something. If you want to understand a symptom, ask what it's *for*.

**What he criticised in Freud** (*The Successful Error*, 1940): the method has brought things to light. The *philosophy* behind it explains the higher by the lower: art by drive, conscience by fear, God by father. Once one has decided that beforehand, every observation confirms it. In his view you couldn't take the method and leave the philosophy as neatly as many Catholics hoped.

**His own thesis**: at the bottom of many neuroses there's a *refusal*. One doesn't want to accept that one is a creature: limited, ordinary, dependent. It's a strong idea. It can also be cruel if used against someone who's ill. A person with OCD isn't proud. He's ill.

For a time a young doctor named **Viktor Frankl** worked in his laboratory in Vienna.`},
 {h:"Edith Stein: feeling with", body:`**Edith Stein** (1891–1942), a Jewish philosopher and pupil of Husserl, wrote her doctorate in 1916 on **empathy**. It's still among the clearest things ever written on it.

You tell me that your brother has died. Three things happen.

1. Your grief *appears* to me, in your face.
2. I'm drawn into it. I'm no longer looking *at* your grief but, with you, at what it's about: *him*.
3. I come back, and it stands before me again, now understood.

**Throughout, it stays *yours*.** I don't feel *my* grief, as I would at my brother's death. If I do, I've stopped empathising and begun to be sad about something of my own. So empathy isn't fusion, and it isn't guesswork. It's a way of *perceiving* another person as a person.

That's precisely the distinction that keeps therapists from burning out. In 1957 Carl Rogers put it as *'as if'*, without ever losing the 'as if' quality.

In 1922 she became a Catholic, translated Aquinas's *On Truth* into German, taught, lectured on women, and entered Carmel. She was murdered in Auschwitz on 9 August 1942. The Church honours her as St Teresa Benedicta of the Cross, a patron of Europe.`},
 {h:"Magda Arnold: judgement before feeling", body:`If you've ever drawn an A–B–C, you'll recognise what **Magda Arnold** (1903–2002) saw. In the 1940s psychology said that emotion was bodily arousal. She asked the simple question: *why am I afraid of this bear and not of the one in the zoo?* Before the arousal there has to be a *judgement*: this is good or bad *for me*, here, now. She called it **appraisal** (*Emotion and Personality*, 1960).

**Where did she get it?** By her own account from the philosophy that she met after returning to the Catholic faith of her childhood in 1948. In Aquinas the sense power that perceives *useful* and *harmful* comes *before* the passion, and moves it. (See *Perception and the inner senses*.) She carried a 13th-century idea into a 20th-century laboratory. There it proved itself.

**From her** it went to Richard **Lazarus**, whose theory of stress and coping you learnt in year one. Ellis and Beck, working in the same years, came upon the same order, *first the judgement, then the feeling*, Ellis by way of the Stoics. Three roads led to one insight, and one of them ran through the *Summa*.

It's the best answer to those who say that a medieval friar has nothing to offer to science. He has, *when somebody turns him into a testable question*. She kept her faith for the rest of her life, and paid for it with posts that she didn't get. She isn't in the chapter on emotion in most textbooks. Now you know.`},
 S("int-pioneers", "Anna Terruwe and Conrad Baars", {h:"Terruwe and Baars: neither repress nor indulge", body:`**Anna Terruwe** (1911–2004), a Dutch psychiatrist, read the treatise on the passions with a doctor's eyes. **Conrad Baars** (1919–1981), who had survived Buchenwald, brought her work to America.

**Repression**, she said, doesn't come from *reason* ruling the emotions. It comes from *one emotion holding down another*, usually **fear**, or a driven *energy*. A child learns that anger is dangerous. From then on it isn't reason that governs his anger, but terror. Outwardly it looks like self-control. Inside there's no one at the wheel. The cure isn't to let everything out. It's to let the feeling be *felt* first, so that reason can then lead it.

**Lack of affirmation** (they called it *frustration neurosis* or *emotional deprivation*). Some people were never told by anyone's *gladness* that it's good that they exist. They're uncertain, try to please, and feel like children among adults. They can't *give themselves* what they lack. They need to receive it: from someone who has time, sees them, and is glad.

**Baars's rule for affirming**: be *moved* by the other's goodness; let it *show*; then, if at all, *do* something. We usually begin with the third.`}),
 S("int-pioneers", "A critical eye", {h:"Vitz, and a critical eye", kind:"ev", body:`**Paul Vitz** (born 1935), a psychologist at New York University, came to the faith in mid-career. *Psychology as Religion* (1977) said that popular psychology had become a cult of the self. He wrote it before anyone had thought of a selfie. In *Faith of the Fatherless* (1999) he turned Freud round: if belief is a wish for a father, might *unbelief* come from a disappointment with one? He gives a row of famous atheists. Later he co-led the Meta-Model.

**What has been tested?**

- **Arnold's appraisal**: thoroughly, and it holds in the main.
- **Stein's empathy**: a philosophical analysis. It fits well with later findings on *empathic concern* and *personal distress*.
- **Terruwe and Baars**: *cases*. 'Emotional deprivation disorder' isn't in DSM-5-TR or ICD-11, and controlled studies are lacking. Attachment research supports a neighbouring idea.
- **Vitz on atheists**: chosen biographies. One could draw up the opposite list. It's an *argument against Freud*, and a good one. It's no epidemiology.
- **Allers**: philosophy and clinical experience.

Reverence for the pioneers means doing with them what they did: *examining what they were taught*.`}),
 S("int-pioneers", "What they share", {h:"The Thomistic lens", body:`What have these six in common? They hold that the passions are **good**, that they can be *led*, and that reason leads them not as a master leads slaves.

Aquinas has a precise word for this. The soul rules the *body* like a despot: I will to lift the arm, and up it goes. But reason rules the *passions* with a **politic and royal** rule, as one governs *free* people, who have something of their own and can resist (ST I q.81 a.3 ad 2). You can't order your fear to stop. You can *talk to it*, give it other things to look at, and be patient. A tyrant gets either a revolt or a graveyard.`})
],
theo:{h:"It is good that you exist", body:`Terruwe's thought about affirmation has a theological root, and it's worth going down to it.

**God's love doesn't answer to goodness. It makes it.** When *we* love, says Aquinas, something good is already there and draws us. With God it's the other way round. His love *pours goodness into things and creates it* (ST I q.20 a.2). You aren't loved because you're good. You're good, you're *there at all*, because you're loved. On the sixth day God looks at everything he has made, and it's *very good* (Genesis 1:31). That is the first affirmation. It came before anybody had achieved anything.

**We pass it on.** Josef Pieper, a student of Aquinas, described human love as repeating this: *It's good that you exist! It's good that you're in the world!* A child reads it first in a face. If the face was absent, or shut, or drunk, the child draws a conclusion, and it's always the same one: *it's me*.

**At the Jordan** a voice says to Jesus: 'This is my beloved Son, in whom I am well pleased' (Matthew 3:17). Look at the *place* in the story. He hasn't healed anyone yet, or preached, or suffered. He's been a carpenter. The Father's pleasure stands at the *beginning* and isn't the prize at the end. Then he goes into the desert, and the first thing that the tempter attacks is exactly that: '*If* thou be the Son of God...' (4:3). Prove it. Achieve something. It's the oldest voice in clinical psychology.

**What should someone do who never received it?** Three things, in truth and without quick consolation.

1. **Grieve it.** It was missing. One may say so, without hating one's parents. They probably didn't have it either.
2. **Let it be given now**, in small coins: by a friend, a good therapist, a grandmother in the parish. One can't *take* affirmation. One can stop running away when it comes. (Many of us reply to every kind word, 'Oh, it's nothing.' Try 'Thank you.')
3. **Let it be said by God.** Not as an *instead*. A person who has never been embraced needs arms, not a quotation. But at the end no human being can carry the weight of being the reason why it's good that I exist. The sacraments are God's way of saying it *with hands*: water, oil, bread, a hand on the head.

**For the therapist.** You aren't the client's mother, and mustn't try to be. But for fifty minutes there's a face that's glad to see him. In study after study the alliance is among the best predictors of outcome. Perhaps this is a part of why.

**And for tonight.** The six people in this lesson were stubborn. They lived between two camps. To their colleagues they were too Catholic, to some Catholics too psychological. If you should ever feel that you belong nowhere with this combination: *you've got ancestors*.`,
 terms:[["Politic rule","Reason guiding the passions as free subjects, not slaves (I q.81 a.3 ad 2)."],["Creative love","God's love causes the goodness of what it loves (I q.20 a.2)."],["Affirmation","Letting another see that one is glad he exists."],["Empathy (Stein)","The perceiving of another's experience as the other's."]],
 read:"ST I q.20 a.2; I q.81 a.3; ST I-II q.24 a.2–3; Matthew 3:13–4:11; CCC 1763–1770"},
terms:[["Appraisal","The judgement that something is good or bad for me; it precedes emotion (Arnold)."],["Empathy","Experiencing another's experience as his, not mine."],["Repression (Terruwe)","One emotion, usually fear, holding down another."],["Emotional deprivation","Terruwe and Baars's term for the effects of missing affirmation; not a recognised diagnosis."],["Selfism","Vitz's term for the cult of the self."],["Reductionism","Explaining the higher wholly by the lower."],["Phenomenology","The careful description of how things appear to us."],["Case evidence","What is learnt from single cases; suggestive, not proof."]],
sources:A.lessons["int-pioneers"].sources + `

Arnold, M.B. (1960) *Emotion and Personality*. 2 vols. New York: Columbia University Press.

Cornelius, R.R. (2006) Magda Arnold's Thomistic theory of emotion, the self-ideal, and the moral dimension of appraisal. *Cognition & Emotion*, 20(7), 976–1000. doi:10.1080/02699930600616411.

Pieper, J. (1974) *About Love*. Chicago: Franciscan Herald Press.

Stein, E. (1917/1989) *On the Problem of Empathy*. 3rd edn. Washington, DC: ICS Publications.

Aquinas, *Summa Theologiae* I q.20 a.2; I q.81 a.3; I-II q.24 a.2–3.`,
mem:{keys:[["Arnold","Appraisal comes before emotion: from Aquinas to the laboratory"],["Stein","Empathy: your grief stays yours"],["Politic rule","Reason leads the passions as free subjects (I q.81 a.3)"]],
 cards:[["What did Magda Arnold contribute to the study of emotion?","Appraisal theory: a judgement of good or bad for me comes before and causes emotion."],["What does repression consist in, according to Terruwe?","One emotion, usually fear, holding down another, instead of reason guiding it."],["How does God's love differ from ours, in ST I q.20 a.2?","Our love responds to goodness; God's love creates it."],["Which claims in this lesson remain untested?","Emotional deprivation as a disorder (case-based), and Vitz's thesis on fathers and atheism (selected biographies)."]]}});

L({id:"int-virtue", track:TR, title:"Virtue in therapy: forgiveness, gratitude, acedia", refs:"Peterson & Seligman (2004) · Wade et al. (2014) · Ho et al. (2024) · Diniz et al. (2023) · ST II-II q.35 a.1; q.106 a.1, a.3; I-II q.55 a.4; CCC 1803, 2094, 2842–2844", mins:23,
outcomes:["Compare the virtues of Aquinas with the character strengths of positive psychology","Evaluate the evidence for forgiveness and gratitude interventions","Lead someone through forgiveness without harming him","Distinguish acedia from depression","Use virtue language without moralising","Explain how virtue, habit and grace belong together"],
sections:[
 {h:"The word nobody says", body:`In a psychology degree you'll hear about 'skills', 'resources', 'resilience', 'coping'. You'll seldom hear **virtue**. It sounds like corsets.

In 2004 Christopher **Peterson** and Martin **Seligman** went through the wisdom literature of many cultures and found the same six kept coming back: *wisdom, courage, humanity, justice, temperance, transcendence*. Under them they placed **24 character strengths**. The four cardinal virtues had returned with a questionnaire.

**What's the same**: a good trait is stable, can be practised, and belongs to a good life.

**What's different**

- *Strengths* are counted: 'Your top five!' *Virtues* are **connected**. Courage without justice is a gangster's (ST I-II q.65 a.1). The question isn't 'Which do I have most of?' but 'What does *this situation* ask?'
- Strengths make one *happier*. Virtues make one **good**, and the act good as well (cf. I-II q.55 a.4). As a rule that makes one happier too. Not always. Ask the martyrs.
- Strengths need no *end*. Virtues are for something.

**In therapy** virtue is a more hopeful word than it seems. A symptom is something I *have*. A virtue is something I can *become*.`},
 {h:"Forgiveness: does it work?", kind:"ev", body:`**The trials.** Across dozens of them, people who were led through a forgiveness programme forgave more than those who weren't (0.56) and more than those in *other* treatments (0.45). Depression and anxiety went down as well, and hope went up. Longer programmes did better, and individual sessions better than groups (Wade et al., 2014).

**Alone with a workbook?** In 2024 a trial with **4,598** people in Colombia, Hong Kong, Indonesia, Ukraine and **South Africa** tested a short workbook that people went through by themselves. Two weeks later unforgiveness was lower (0.53), and depression (0.22) and anxiety (0.21) a little lower than in those still waiting (Ho et al., 2024).

**The method** (Everett **Worthington**, whose own mother was murdered): **REACH**.

- **R**ecall the hurt honestly, without playing it down.
- **E**mpathise: what might have been going on in him? (*Understanding isn't excusing.*)
- **A**ltruistic gift: remember when somebody forgave *you*.
- **C**ommit: say it, write it.
- **H**old on, when the feeling comes back. It will.

**Limits**: two weeks is short. Most taking part wanted to forgive. And it's no substitute for *justice*.`},
 {h:"Forgiving without harm", kind:"cl", body:`This is the point at which pious helpers do most damage.

**Never** say 'You have to forgive' to someone who has just told you of abuse. He'll hear: *it wasn't so bad; you're the problem now; be quiet.* Many have had this from a priest or a pastor, and haven't been back.

**First things first**

1. **Safety.** Is it *over*? One doesn't forgive a hand that is still striking. One gets out of its way.
2. **Truth.** What happened, and that it was *wrong*. Those who can't be angry yet can't forgive yet either.
3. **Grief.** What has it cost?
4. **Choice.** 'Some people find it helps at some point to let go of the wish for payment. Is that a question for you? It needn't be.'
5. **Time.** Months, or years.

**What forgiving is not**: forgetting; finding it all right; reconciling; dropping the charge; seeing him at Christmas; a *feeling*. One may forgive a man and testify against him on the same day.

**A sentence that has helped many**: *'I'm not saying that you owe me nothing. I'm handing the bill to someone else.'* A believer knows to whom.`},
 {h:"Gratitude", body:`**Three good things.** Each evening write down three things that went well, and *why*. In a review of **64 trials** gratitude exercises brought a little more wellbeing and somewhat fewer symptoms of anxiety and depression (Diniz et al., 2023). The effects are modest, and smaller when compared with another meaningful exercise than with doing nothing. It isn't a treatment for depression. It's *vitamins*.

**What makes it work?** It breaks **hedonic adaptation**, our gift for getting used to everything. And gratitude has an *address*. 'I've been lucky' is pleasant. '*You* gave me this' joins two people.

**How to do it better**

- *Exactly.* Not 'my family', but 'that Dad drove out to fetch me and didn't say anything about it'.
- *Less often.* Once a week may do more than daily, since it doesn't wear out.
- *Tell the person.* A letter of thanks read aloud has the strongest effect of all, for a few weeks.

**Not** for shutting anyone up. 'Be grateful, others have it worse' is no exercise in gratitude. It's a way of saying that one doesn't want to hear.`},
 {h:"Acedia, the demon of noon", body:`The desert fathers knew a state for which we no longer have a word. **Evagrius** describes a monk about midday. The sun stands still. He looks out of the window to see whether someone's coming. He hates the place. He thinks that he'd be holier *elsewhere*. He thinks of his family. He picks up a book and yawns. *If only there were wifi.*

**Acedia** isn't laziness. The person may be very busy. Aquinas calls it a **sorrow about the good**, about the very thing that one has loved and chosen (ST II-II q.35 a.1–2). It's heavy, it wants to do *nothing*, or anything else.

**Acedia or depression?**

- *Depression* takes away everything, tastes, sleep, appetite. It often has a bodily weight. It's an **illness**, and not a sin.
- *Acedia* concerns above all what is *spiritual or demanding*. For the series there's still energy. One is *restless* rather than slowed.
- They can go together. **When in doubt, treat the depression.** The other way round one blames a sick person.

**Remedies.** The fathers say: *stay*. Don't leave the cell today. Do a *small* piece of work with your hands. Pray a *short* prayer. Remember that you're going to die, and so that it matters. Aquinas adds a rule that any CBT therapist would sign. Some temptations one must *flee*, since thinking about them feeds them. This one must be *resisted by thinking*, since 'the more we think about spiritual goods, the more pleasing they become to us, and forthwith sloth dies away' (q.35 a.1 ad 4).`},
 {h:"Without moralising", kind:"pr", body:`**How to speak of virtue without a raised finger**

- *Find it, don't demand it.* 'You came today although you were afraid. Where did you get that?'
- *Name it exactly.* Not 'You're strong', but 'You told her the truth, and kindly. That takes two virtues at once.'
- *Ask what the good person in his life would do.* Everyone has one. Usually it's a grandmother.
- *Smallest step.* Patience for *one* traffic light.
- *Don't confuse illness and vice.* Someone who can't get up isn't lazy till proven otherwise.
- *Begin with yourself.* The client learns most about patience from yours.

**Try it this week.** Take one virtue that your work asks for and that you haven't got. Choose *one* fixed occasion. ('When the phone rings, I'll breathe out before I answer.') Seven days. No more.`}
],
theo:{h:"How grace works on habits", body:`A question for every Catholic therapist: if virtue comes by *practice*, what is *grace* for? And if grace does it, why practise?

**Aquinas distinguishes two kinds.** *Acquired* virtues grow through repeated acts. Anyone can have them, baptised or not. There are brave pagans and patient atheists, and one should admire them without looking for the catch. *Infused* virtues are given by God: faith, hope and love, and with them a new measure for the others (ST I-II q.63 a.2–3). They have another *aim*. Acquired temperance eats so as to stay healthy. Infused temperance can also fast, out of love.

**Infused doesn't mean automatic.** This consoles many converts. Someone who's been baptised or has come back from confession may have received everything, and still find it terribly hard to be patient. The old *dispositions* are still in his nerves, Aquinas explains (I-II q.65 a.3 ad 2). The gift is there. The *ease* isn't. Ease comes with practice, as a rule. Somebody who's been given a violin by a great maker still has to do scales.

So the two don't compete. *Pray as though you had to practise, and practise as one who's been given it.*

**Forgiveness is where the two meet.** We say every day: *Forgive us our trespasses, as we forgive.* The Catechism remarks that one can't keep this by *imitating from outside*. There must be a living share, 'coming from the depths of the heart', in God's own mercy (CCC 2842). It isn't in our power not to *feel* an injury. But the heart that offers itself to the Holy Spirit turns the injury into *compassion*, and purifies the memory by turning the hurt into *intercession* (2843). In practice that's a very small thing. *Pray one sentence for him.* With clenched teeth, if need be. 'Give him what he needs.' You needn't mean it yet.

**Gratitude is justice.** For Aquinas it isn't a mood. It's a *debt* (II-II q.106 a.1), though an odd one, because it can't be paid off: thanks answers less to the size of the gift than to the *heart* of the giver, and wants to give *more* back than it received (a.5–6). Thus people who thank one another end up in a kind of competition that no one can lose.

And he says that God is the first to be thanked, for he's the first source of everything good. At this point the exercise of the 'three good things' comes home. *Eucharistia* means thanksgiving. The Church hasn't placed at its centre a duty or a doctrine but a *thank you*, said by someone on the night before he was tortured.

**Acedia's opposite** isn't industry. It's **joy**: joy in the good that belongs to God, and to which one has been invited. So the last word on it isn't 'Pull yourself together!' but 'Come and look again at what it was that you fell in love with.'

**Before you sleep**: three good things. Then: *to whom?*`,
 terms:[["Acquired virtue","A good habit that grows through practice."],["Infused virtue","A good habit given by God with grace (I-II q.63 a.3)."],["Acedia","Sorrow about spiritual good, which drags one away from it (II-II q.35)."],["Gratitude","The part of justice that repays a gift in heart and deed (II-II q.106)."],["Purification of memory","The healing of a hurt by turning it into prayer (CCC 2843)."]],
 read:"ST I-II q.55 a.4; q.63 a.2–4; q.65 a.1, a.3; ST II-II q.35 a.1–2; q.106 a.1, a.3, a.5–6; CCC 1803–1813, 2094, 2842–2845"},
terms:[["Character strength","A positive trait in the system of Peterson and Seligman."],["REACH","Recall, empathise, altruistic gift, commit, hold."],["Unforgiveness","Lasting resentment, bitterness and wish for revenge."],["Reconciliation","Restoring a relationship; needs both sides and safety."],["Hedonic adaptation","Getting used to good things."],["Acedia","Heavy, restless sorrow about the good one has chosen."],["Waitlist control","Those who receive the treatment later, for comparison."],["Moralising","Blaming in the guise of advice."]],
sources:`Diniz, G. et al. (2023) The effects of gratitude interventions: a systematic review and meta-analysis. *Einstein (São Paulo)*, 21, eRW0371. doi:10.31744/einstein_journal/2023RW0371.

Ho, M.Y. et al. (2024) International REACH forgiveness intervention: a multisite randomised controlled trial. *BMJ Public Health*, 2(1), e000072. doi:10.1136/bmjph-2023-000072.

Peterson, C. & Seligman, M.E.P. (2004) *Character Strengths and Virtues*. New York: Oxford University Press.

Wade, N.G. et al. (2014) Efficacy of psychotherapeutic interventions to promote forgiveness: a meta-analysis. *Journal of Consulting and Clinical Psychology*, 82(1), 154–170. doi:10.1037/a0035268.

Worthington, E.L. (2006) *Forgiveness and Reconciliation: Theory and Application*. New York: Routledge.

Aquinas, *Summa Theologiae* I-II q.55 a.4; q.63 a.2–4; q.65 a.1, a.3; II-II q.35 a.1–2; q.106. *Catechism of the Catholic Church* 1803–1813, 2094, 2842–2845.`,
mem:{keys:[["Safety, truth, grief, choice, time","Before anyone speaks of forgiving"],["Acedia isn't laziness","Sorrow about the good; resisted by looking again"],["Violin and scales","Grace gives the virtue; practice gives the ease"]],
 cards:[["What did the 2024 REACH trial find?","A brief workbook lowered unforgiveness by about half a standard deviation, and depression and anxiety slightly, in 4,598 people in five countries."],["How do you tell acedia from depression?","Acedia concerns spiritual or demanding goods and is restless; depression takes pleasure in everything and often sleep and appetite. In doubt, treat the depression."],["Why can virtue be hard for someone in a state of grace?","The habit is given but old dispositions remain, so ease comes only with practice (I-II q.65 a.3 ad 2)."],["Name four things that forgiveness is not.","Forgetting, excusing, reconciling, and giving up justice."]]}});

L({id:"int-suffering", track:TR, title:"Suffering, meaning and the struggle with God", refs:"Park (2010) · Braam & Koenig (2019) · Smith et al. (2003) · Vos et al. (2015) · ST I q.2 a.3 ad 1; q.22 a.2 ad 2; q.48 a.1; II-II q.108 a.4; CCC 272, 309–314, 2584", mins:24,
outcomes:["Explain meaning-making after loss","Evaluate the evidence on religion and depression","Recognise religious struggle and respond to it","Know what not to say to someone who's suffering","Explain moral injury","State what Aquinas and the Church say, and don't say, about evil"],
sections:[
 {h:"When the world stops making sense", body:`Everyone lives in a story that he hardly notices. *The world is more or less safe. Good people are more or less all right. I'm more or less in charge.* Crystal **Park** (2010) calls this **global meaning**. Then something happens: a child dies, a tumour, a retrenchment. This has a meaning too (**situational meaning**), and the two don't fit together. The gap *hurts*, over and above the loss itself.

There are two ways of closing it.

- **Assimilation**: read the event so that it fits. 'He's in a better place.'
- **Accommodation**: alter the story. 'I thought that nothing could happen to us. It can. And I'm still here.'

**What helps?** Not the *searching* by itself. Those who go on asking 'Why?' for years without an answer often do worse. What goes with recovery is having *found* something: a new view, a closer bond, a task. The evidence is patchier than the books suggest.

So don't *push* anyone to find meaning. Viktor Frankl, who's often quoted for it, said that meaning can't be *given*. It must be *found*, and by the person himself.`},
 {h:"Does religion protect?", kind:"ev", body:`**A small yes.** In 147 studies with almost 99,000 people, the more religious had slightly fewer depressive symptoms (r = −0.10). It was clearer among those under stress (Smith et al., 2003).

**Over time.** Of 152 studies that followed people, about half (49%) found that religion went with a better course of depression, 41% found nothing, and 10% found the opposite or a mixture. On average the effect was small (d = −0.18), and larger in people who already had psychiatric symptoms (−0.37) (Braam & Koenig, 2019).

**And the other side.** Where people were in **religious struggle** ('God is punishing me', 'He has left me'), 59% of studies found *more* depression later (d = +0.30).

**So it depends on *what kind*.** A faith that says 'Whatever happens, you're held' carries. One that says 'You should have prayed more' presses down.

**Meaning-centred therapies** have been tried out mostly with people who are gravely ill. They increased the sense of meaning (d = 0.65) and reduced distress to a moderate extent (0.47), in few and small studies (Vos et al., 2015).

*What you may conclude*: ask about it. *What you may not*: prescribe religion as a tablet. It isn't one, and it would be the wrong reason.`},
 {h:"The struggle with God", kind:"cl", body:`**How it sounds**

- *With God*: 'I'm furious with him.' 'He isn't there.' 'What have I done to him?'
- *With others*: 'The parish dropped me after the divorce.'
- *Within*: 'I'm not sure that I still believe any of it. I can't tell anybody.'

**It isn't an illness.** Nor is it a lack of faith. One doesn't quarrel with somebody who doesn't exist. But it's a *risk factor*, and seldom gets mentioned, since the client is ashamed before the believing therapist and expects no understanding from the other.

**Ask**: 'Has this changed anything between you and God?' It's a good question for *anyone* who has said that faith matters to him.

**Then**

1. **Allow it.** 'Many people feel that. A good part of the psalms does.'
2. **Listen for the picture of God.** Whose voice does he have? ('He sounds like my father.')
3. **Don't defend God.** He can manage. You haven't been appointed.
4. **Don't push** toward an answer, *or* away from faith.
5. **Refer**, if he wishes, to a priest or chaplain *who can bear it*. You ought to know two such people by name.

**Moral injury** is related: the wound of having *done*, or failed to prevent, something against one's own conscience, or of having been betrayed by those who gave the orders. Soldiers, police officers, nurses in the pandemic. It isn't fear, as in PTSD, but *guilt, shame and disgust*. Many clinicians find that going over the memory isn't enough here. What's needed is to be able to **confess**, make good and be taken back (Litz et al., 2009). For once the Church has the older treatment protocol.`},
 {h:"Seven things not to say", kind:"pr", body:`- 'Everything happens for a reason.'
- 'God never gives you more than you can carry.' (It isn't in the Bible. Paul speaks there of *temptation*.)
- 'God needed another angel.'
- 'At least you have the other children.'
- 'I know exactly how you feel.'
- 'You must be strong now.'
- 'It was God's will.'

Each of them helps the one who *says* it. It closes the hole through which the draught is coming.

**What one can say**: 'I'm so sorry.' 'I don't understand it either.' 'Tell me about her.' And her *name*. People are afraid of saying it, and there's nothing that the mother would rather hear.

**What one can do**: *come*. Bring food in a dish that needn't be returned. Fetch the children on Thursday. And write the date in your calendar, because in a *year* everyone will have forgotten.

**Job's friends** did it right for seven days. They sat with him on the ground, 'and no man spoke to him a word: for they saw that his grief was very great' (Job 2:13). Then they opened their mouths. The rest of the book is about what came of it.`},
 {h:"The Thomistic lens", kind:"th", body:`*What* is evil? Not a thing, says Aquinas, but a **lack**: the absence of a good that ought to be there (ST I q.48 a.1). Blindness isn't something in the eye. It's sight that is missing.

That sounds like a philosopher's trick to make evil smaller. It's the reverse. *It explains why it hurts.* An amputated leg hurts because there ought to be a leg. We grieve because something *ought* to be, and isn't. So the grief is right. It's a kind of knowledge of how it was meant to be. Someone who weeps at a grave isn't lacking in faith. He's bearing witness that death doesn't belong here.`}
],
theo:{h:"Why does God allow it?", body:`Aquinas puts it as the *first* objection to the existence of God, and doesn't soften it: if God were infinitely good, there'd be no evil. But there is (ST I q.2 a.3 obj. 1). One should be grateful to him for that. The question isn't a sign of unbelief. It stands on the first page.

**What he answers.** With Augustine: God would in no way permit evil if he weren't so mighty and so good as to bring good *even out of evil* (I q.2 a.3 ad 1; q.22 a.2 ad 2). Mark every word.

- He *permits*. He doesn't do it. He doesn't send tumours like letters.
- Good *out of* it. It doesn't become good itself. A murder stays a murder, whatever may grow on the grave.
- It isn't said *which* good. Not to you, and not here.

**What he denies.** That every suffering is a punishment for a personal sin. Suffering can also be like a medicine, for which no one has incurred guilt (II-II q.108 a.4). When the disciples see a man born blind and ask, 'Who hath sinned, this man, or his parents?', Jesus says: 'Neither hath this man sinned, nor his parents' (John 9:2–3). And he *heals* him. It would have been a good moment for a lecture on the problem of evil. He makes some mud.

**What the Catechism says.** 'No quick answer will suffice' (CCC 309). Only the *whole* of the faith is an answer: creation, sin, the patient love of God, the Incarnation, the Cross, the sacraments, the life to come. Why this child, on this Tuesday? 'The ways of his providence are often unknown to us' (314). It's a remarkable sentence for a catechism. *We don't know.* If the Church's own textbook allows itself to say so, so may a psychologist, and a priest at a graveside.

**Lament is prayer.** More than a third of the psalms are complaints. 'How long, O Lord, wilt thou forget me unto the end?' (Psalm 12:1). The prophets' prayer is at times 'an argument or a complaint' (CCC 2584). At the end of the book of Job God is angry with the friends, who had *defended* him with pious sentences the whole time, and he says that *Job* has spoken rightly. Job, who had shouted at him!

**And then the thing that no philosopher would have thought of.** God doesn't answer from outside. He *comes in*. In the garden Christ 'began to grow sorrowful and to be sad' (Matthew 26:37). Aquinas insists that this was *real* sorrow and real pain (III q.15 a.5–6). On the cross he prays the beginning of a psalm of lament: 'My God, my God, why hast thou forsaken me?' (Matthew 27:46). So the 'Why?' of everyone who suffers is now a verse *spoken by God*. There's no place so dark that he hasn't been there. That's no *explanation*. It's *company*.

The Apostles' Creed has one line that's hardly ever preached on: *he descended into hell*. For someone in a deep depression it's sometimes the only one that helps.

**He rose with his wounds.** They didn't disappear. He shows them to Thomas. Nobody can promise a client that it'll be as if it had never happened. One may hope for more than that: that one day even the wound will be *his* in a new way, and give light.

**For tonight.** If it's going well for you: whose grave had its anniversary this month? If it isn't going well: you needn't pray beautifully. *Psalm 87* ends in darkness, without a single consoling word. It's in the Bible. You may simply say it, and go to sleep.`,
 terms:[["Privation","The lack of a good that ought to be there; what evil is (I q.48 a.1)."],["Permission","God's not preventing evil, for the sake of a good that he can draw from it."],["Lament","Prayer that brings complaint before God."],["Descent into hell","Christ's going down to the dead; no darkness is without him (CCC 632–635)."]],
 read:"ST I q.2 a.3; q.22 a.2; q.48 a.1; II-II q.108 a.4; III q.15 a.5–6; CCC 272, 309–314, 1500–1505, 2584; Job 1–2, 38–42; Psalms 12, 21, 87"},
terms:[["Global and situational meaning","One's view of the world; what this event means (Park)."],["Assimilation, accommodation","Fitting the event to the story; changing the story."],["Religious struggle","Conflict with God, with believers or within oneself about faith."],["Positive and negative religious coping","Leaning on God; feeling punished or abandoned by him."],["Moral injury","The wound of having done, allowed or suffered a betrayal of conscience."],["Theodicy","An attempt to justify God in the face of evil."],["Meaning-centred therapy","Treatment that helps people find sources of meaning, mostly in grave illness."],["Lament","The prayer of complaint."]],
sources:`Braam, A.W. & Koenig, H.G. (2019) Religion, spirituality and depression in prospective studies: a systematic review. *Journal of Affective Disorders*, 257, 428–438. doi:10.1016/j.jad.2019.06.063.

Litz, B.T. et al. (2009) Moral injury and moral repair in war veterans. *Clinical Psychology Review*, 29(8), 695–706. doi:10.1016/j.cpr.2009.07.003.

Park, C.L. (2010) Making sense of the meaning literature. *Psychological Bulletin*, 136(2), 257–301. doi:10.1037/a0018301.

Smith, T.B., McCullough, M.E. & Poll, J. (2003) Religiousness and depression: evidence for a main effect and the moderating influence of stressful life events. *Psychological Bulletin*, 129(4), 614–636. doi:10.1037/0033-2909.129.4.614.

Vos, J., Craig, M. & Cooper, M. (2015) Existential therapies: a meta-analysis of their effects on psychological outcomes. *Journal of Consulting and Clinical Psychology*, 83(1), 115–128. doi:10.1037/a0037167.

Aquinas, *Summa Theologiae* I q.2 a.3; I q.22 a.2; I q.48 a.1; II-II q.108 a.4; III q.15 a.5–6. *Catechism of the Catholic Church* 272, 309–314, 632–635, 2584.`,
mem:{keys:[["What kind of faith?","Held: slightly less depression. Punished or abandoned: more"],["Sit seven days","Job's friends were right until they spoke"],["Not an explanation: company","'My God, my God, why hast thou forsaken me?'"]],
 cards:[["What did the prospective studies find about religion and depression?","About half found a better course (small effect, d = −0.18); religious struggle went with more depression (d = +0.30)."],["How does moral injury differ from PTSD?","Its core is guilt, shame and betrayal of conscience, and not fear."],["What is evil, according to ST I q.48 a.1?","The privation of a good that ought to be there; not a thing in itself."],["What does the Church not claim about suffering?","That each suffering is a punishment for sin, or that we can know why this one was allowed (John 9; CCC 309, 314)."]]}});

L({id:"int-scrupulosity", title:"Scrupulosity: a treatment plan for two professions", refs:"Öst et al. (2015) · Huppert et al. (2007) · Williams et al. (2014) · Ignatius, Exercises 345–351 · ST II-II q.19 a.2, a.4, a.9; CCC 1735, 1857–1860", mins:22,
outcomes:["Recognise scrupulosity and tell it from a tender conscience","Explain why reassurance feeds it","Evaluate the evidence for treatment","Plan exposure that doesn't ask anyone to sin","Set out the roles of priest and therapist","Explain servile and filial fear, and what mortal sin requires"],
sections:[
 {h:"A Saturday afternoon", body:`**Thomas**, 20, a student of engineering, stands in the queue for confession for the third time this week. On the way here a thought came to him about the priest. *Did I agree to it?* Last time he forgot to mention something. *Does it count, then?* On Sunday he didn't go to Communion, since he wasn't *sure*. He prays the Our Father until he has said it with full attention: yesterday it took forty minutes. His mother thinks that he's pious. He's exhausted.

*He isn't too pious. He's ill.* This is **scrupulosity**: OCD that has settled in the most precious room of the house. (The basics are in *Obsessive-compulsive disorder*. Here it's about what to *do*.)

**A tender conscience, or a scruple?**

- *Conscience* is **specific**: 'I lied to her.' *A scruple* is **vague**: 'Perhaps I somehow...'
- Conscience is **satisfied** by contrition and confession. A scruple comes back in an hour with a *but*.
- Conscience looks at the **person** who was hurt. A scruple looks at **me**, and whether I'm all right.
- Conscience makes one **free to act**. A scruple paralyses.

A third or so of people with OCD have symptoms of this kind (Mathews & Sarawgi, 2025).`},
 S("int-scrupulosity", "How OCD keeps itself going"),
 S("int-scrupulosity", "What treatment shows", {kind:"ev", body:`**In OCD generally** CBT works very well: in 37 trials the effect was 1.31 against a waiting list and 1.33 against placebo. Exposure with response prevention (ERP) and cognitive therapy did about equally well (Öst et al., 2015).

**In religious OCD the results are weaker.** In a trial of ERP those with religious or moral obsessions improved *less* than others (Williams et al., 2014). Probably for three reasons.

1. The rituals are in the *head*, and nobody sees them. (Going over it again; a quick act of contrition 'to be on the safe side'.)
2. The feared disaster is *eternal*. It can't be disproved by next Tuesday.
3. Patient *and therapist* are afraid that the treatment might offend against the faith.

The third can be put right. Jonathan **Huppert** and colleagues (2007) worked with ultra-orthodox Jews, together with their rabbis. The principle: *treatment must never ask anyone to break God's law. It asks him to keep it as the healthy members of his community keep it.* No scrupulous person needs to blaspheme in order to get well. He needs to learn to live, as every other Catholic does, *without a certificate*.`}),
 {h:"The plan", kind:"cl", body:`**Who does what**

- **The therapist** treats the *OCD*.
- **One confessor**, only one, decides about *sin*.
- **The patient** consents that the two may speak, and about what. (*Never* about the content of a confession. The priest can't, and mustn't be asked.)

**The priest's rules**, written on a card

1. Confession once a month (or as agreed), five minutes.
2. Only what's *certain* and *grave*: 'Would you swear to it?' Everything doubtful is *no matter*.
3. Never repeat what has been confessed.
4. Go to Communion unless you're certain, without examining it.
5. No questions between appointments. If one comes: 'You know what I'd say.'

**The therapist's ladder** (examples, from easy to hard)

- Pray the Our Father *once*, distracted, and go on.
- Don't pray an act of contrition for a thought.
- Write: 'Perhaps I consented. I'll never know for certain.' Read it aloud daily.
- Receive Communion with that feeling.
- Go past the confessional on a Saturday.

**What the family does**: 'That sounds like the scruples. I'm not answering. Coffee?'

**Tell him in advance**: *it'll feel like sin.* That's the symptom. If it felt fine, there'd be nothing to practise.

**And check** for depression and thoughts of suicide. Despair is close by when someone believes himself to be lost.`},
 {h:"For the one who has it", kind:"pr", body:`If you recognise yourself: you aren't bad, and you aren't alone. Ignatius of Loyola had it, and Alphonsus Liguori, and Thérèse of Lisieux. It can be treated.

**Three sentences to take along**

- *'Maybe. Maybe not.'* It's the most powerful answer there is, and the hardest.
- *'I'm acting under obedience.'* Someone who isn't ill has decided it. I'll borrow his eyes until mine are well.
- *'God isn't the voice that says "yes, but".'*

**This week**, only one thing: choose *one* ritual and do it *once*. Then stand up, although it's screaming. Look at the clock. After about twenty minutes it's screaming more quietly.

**Where to go**: a psychologist who knows ERP (ask: 'How do you treat OCD?' The right answer contains the word *exposure*). SADAG will help you to look: 0800 567 567 (24 hours). And a priest whom you tell the *name* of the illness. If he says, 'Oh, just trust in God,' he means well. Take another.

**For those who love someone with scruples**: your patience is worth more than your answers.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas distinguishes the fear that turns us *to* God in two ways (ST II-II q.19 a.2). **Servile fear** looks to the *punishment*. **Filial fear** looks to the *Father*, and would be sorry to offend him. The second is a gift of the Holy Spirit (a.9). The first isn't yet love, although it can be a beginning.

What about the scrupulous? He *feels* servile fear, all day. What drives him is most often filial: he can't bear the idea of having lost God. *It's love that has caught an illness.* One can say this to him. It's true, and it's the first thing in a long while that doesn't increase the pressure.`}
],
theo:{h:"What it takes to commit a mortal sin", body:`Scrupulous people think that one can fall into mortal sin as one trips over a kerb. The Church teaches something different, and it's worth knowing exactly, since *vagueness is OCD's favourite food*.

**Three conditions, all at once** (CCC 1857):

1. **grave matter**: the thing itself is serious;
2. **full knowledge**: I *knew* that it was;
3. **deliberate consent**: I *freely wanted* it all the same.

If one is missing, it isn't a mortal sin. A thought that comes against my will: number three is missing. A doubt whether I consented: *full* consent isn't something about which one is in doubt. A person who has robbed a bank doesn't wonder afterwards whether he may have robbed a bank.

**And what of illness?** Responsibility can be *lessened or even removed* by fear, habit, inordinate attachments 'and other psychological or social factors' (1735). 'Pathological disorders' are named expressly (1860). OCD attacks precisely the feeling of having consented. So the scrupulous person is the *worst possible judge* in his own case. It isn't an insult. It's like asking someone with tinnitus whether it's quiet in the room.

**Hence obedience.** To someone who's well, the tradition says: *follow your conscience.* To the scrupulous person it says: *don't trust this alarm; follow your confessor*. That isn't a contradiction. His conscience, properly so called, tells him: 'My judgement on this point is ill, so it's right for me to rely on another's.' It's the *most reasonable* judgement that he can make. If the confessor should be wrong, the penitent who obeyed him is innocent.

**Ignatius's rule** is a small masterpiece of clinical thinking. The enemy looks to see what sort of soul he has before him. If it's coarse, he makes it coarser. If it's *delicate*, he makes it so delicate that it breaks. *Therefore: always do the opposite*, in order to come to rest in the *middle* (Exercises, nos 349–350). The lax person should confess more often, and the scrupulous less. The same medicine for both would be poison for one of them. It's the reason why sermons on hell from the pulpit always reach the wrong people.

**God's own answer.** 'If our heart reprehend us, God is greater than our heart, and knoweth all things' (1 John 3:20). Read it slowly. It doesn't say: if your heart accuses you, it's sure to be right. It says that there's a *higher court*. And its judge knows *everything*, the diagnosis too.

'Fear is not in charity: but perfect charity casteth out fear, because fear hath pain' (4:18).

**Peter** had really done it. Three times, with an oath, beside a fire, in front of witnesses. No doubt about the matter. What did the Lord ask him afterwards? Not: 'Did you confess it with the right degree of contrition?' He asked, 'Do you love me?' Peter couldn't point to any proof. He said, 'Lord, thou knowest all things: thou knowest that I love thee' (John 21:17). *Thou knowest.* He handed over the certificate. That's how one gets well.

**Tonight**, once, badly, distracted, and then switch off the light: *Our Father.*`,
 terms:[["Mortal sin","Grave matter, full knowledge and deliberate consent, all together (CCC 1857)."],["Imputability","How far an act can be laid to someone's account; lessened by fear or illness (CCC 1735)."],["Servile and filial fear","Fear of punishment; fear of offending the Father (II-II q.19 a.2)."],["*Agere contra*","Acting against the temptation; Ignatius's rule."],["Sacramental seal","The absolute secrecy of confession (CCC 1467)."]],
 read:"ST II-II q.19 a.2, a.4, a.9; ST I q.79 a.13; CCC 1735, 1776–1794, 1854–1864, 1450–1467; Ignatius, *Spiritual Exercises* 345–351; 1 John 3:18–22; 4:16–18"},
terms:[["Scrupulosity","OCD with religious or moral content."],["Reassurance-seeking","Asking for certainty; a ritual like others."],["Mental ritual","A compulsion carried out in thought."],["ERP","Exposure to what is feared, without the ritual."],["Hierarchy","A ladder of exposures from easy to hard."],["Tolerance of uncertainty","Being able to act without being certain."],["Family accommodation","Relatives joining in the rituals out of love."],["Shared-care agreement","A plan by which therapist and priest each keep to their part, with consent."]],
sources:A.lessons["int-scrupulosity"].sources + `

Huppert, J.D., Siev, J. & Kushner, E.S. (2007) When religion and obsessive-compulsive disorder collide: treating scrupulosity in Ultra-Orthodox Jews. *Journal of Clinical Psychology*, 63(10), 925–941. doi:10.1002/jclp.20404.

Mathews, R.E. & Sarawgi, S. (2025) From doubt to direction: untangling pediatric scrupulosity. *Children*, 12(4), 528. doi:10.3390/children12040528.

Williams, M.T. et al. (2014) The impact of symptom dimensions on outcome for exposure and ritual prevention therapy in obsessive-compulsive disorder. *Journal of Anxiety Disorders*, 28(6), 553–558. doi:10.1016/j.janxdis.2014.06.001.

*Catechism of the Catholic Church* 1735, 1857–1860.`,
mem:{keys:[["Maybe. Maybe not.","The answer that starves a scruple"],["All three at once","Grave matter, full knowledge, deliberate consent (CCC 1857)"],["One confessor, one therapist","He decides about sin; she treats the OCD"]],
 cards:[["Name two differences between a tender conscience and a scruple.","Conscience is specific and is satisfied by contrition; a scruple is vague and returns with a 'but'."],["What must exposure never ask of a religious patient?","To break God's law. It asks him to practise as healthy members of his community do."],["Why should a scrupulous person obey his confessor rather than his feeling of guilt?","The illness distorts his judgement on this point, so relying on a sound judge is the reasonable judgement of conscience."],["What is Ignatius's rule for a delicate soul?","Act against the push to become more delicate, so as to come to rest in the middle."]]}});

L({id:"int-direction", title:"Therapy and spiritual direction", refs:"CCC 1435, 2690 · ST I-II q.68 a.1 · Ignatius, Exercises 313–336 · HPCSA ethical rules · Sperry (2001)", mins:21,
outcomes:["Distinguish psychotherapy, spiritual direction, confession and pastoral care","Explain where they overlap and what goes wrong","Refer in both directions","Explain consolation and desolation, and how they relate to mood","Handle dual relationships in a small Catholic world","Explain the gifts of the Spirit as a kind of responsiveness"],
sections:[
 {h:"Four rooms", body:`People speak of 'talking to someone'. There are at least four rooms, with different doors.

- **Therapy.** *Question*: What hurts, and what keeps it going? *Aim*: health, freedom. *Basis*: science, training, the law. *Who leads*: both.
- **Spiritual direction.** *Question*: Where is God in this, and how do you answer him? *Aim*: closeness to God. *Basis*: Scripture, tradition, prayer, experience. *Who leads*: the Holy Spirit. The director stands beside, and points.
- **Confession.** *Question*: What have you done? *Aim*: forgiveness. It takes five minutes, and it's a *sacrament*. It isn't counselling, and needn't be.
- **Pastoral care.** *Question*: How are you? *Aim*: that you aren't alone. Soup and a visit.

One can need all four in the same month. Trouble begins when *one* of them believes that it's all of them.

**A test**: if the client says, 'I'm no longer depressed. I still can't pray,' the therapist has *finished*, and the director is just beginning.`},
 S("int-direction", "Where they overlap", {h:"Where it goes wrong", body:`**The director plays therapist.** Someone tells of being abused as a child. The director, a kind man with a weekend course behind him, asks for details. For six weeks the person can't sleep.

**The therapist plays director.** 'I think God is calling you to leave this marriage.' Nobody has made her a prophet. And she's billing for it.

**Spiritual bypassing** (John Welwood): religious words used so as *not to have to feel*. 'I've forgiven him' (after three days). 'I've given it over to the Lord' (and I grind my teeth at night). Both rooms should recognise it.

**Psychological bypassing** exists too. 'You only pray because your father was cold.' Perhaps. It doesn't settle whether anyone is listening.

**Spiritual abuse.** Someone uses God's name to control another: to decide whom he marries, where he works, whom he may still see. *Signs*: secrecy; 'Only I understand you'; obedience demanded *outside* of what's his to command; guilt when you doubt; no way out. It occurs in new movements and old orders, in all churches. A true director makes himself *less* needed. Let the client see that he may leave. He may.`}),
 S("int-direction", "When to refer which way", {h:"Which way?", body:`**From direction to therapy**, soon

- low mood that has lasted for weeks, with sleep and appetite gone;
- panic, flashbacks, rituals;
- voices, or being *certain* of a special mission, with little sleep;
- food, alcohol, cutting; *any* thought of dying (then today);
- being hurt at home;
- when the director thinks about it at night.

**From therapy to a priest or director**

- 'I'd like to go to confession after thirty years. How does one do that?'
- vocation, marriage questions before the Church, a wish to return;
- dryness in prayer *without* depression;
- a moral question that she wants answered from her faith.

**How to do it.** Not: 'You should see a psychologist.' (He hears: *You're mad.*) Rather: 'I'm glad that you told me. Some of this is my field, and I'd like to go on with that. For the panic there's someone who knows it better than I do. May I give you a name? And I'd like to know how it went.'

*One name, not three. And stay.*`}),
 {h:"Consolation, desolation and mood", kind:"cl", body:`**Ignatius** noticed movements in the soul and wrote rules for them. It's a sort of *mindfulness with a compass*.

- **Consolation**: whatever increases faith, hope and love, even with tears.
- **Desolation**: darkness, restlessness, no taste for God, as if one were cut off from him.

**His rules** are surprisingly practical.

- In desolation *never change a decision* that you took in consolation (no. 318).
- Do a little *more*, not less: a little more prayer, a little longer (no. 319).
- Remember that it'll pass. In consolation, think of how you'll be in the next desolation.
- The enemy wants it to be *kept secret*. Tell a good confessor, and half of it is gone (no. 326).

You'll recognise *behavioural activation, no big decisions in a low mood, coping cards* and *disclosure*.

**But desolation isn't depression**, though each may dress up as the other. Desolation concerns *God*. Food still tastes; one can laugh at a film. Depression concerns *everything*, and the body as well. *Someone who's depressed and is told to pray more* gets worse, and then feels guilty as well.

A director who suspects depression does best to say: 'This isn't a spiritual failure. I'd like a doctor to have a look at it.' That's direction too.`},
 S("int-direction", "Boundaries and ethics", {h:"A small world", body:`In a big city the Catholic world is a village. Your client sings in your choir. Your bishop's niece phones.

**Rules of thumb** (the HPCSA's ethical rules forbid relationships that could impair objectivity or harm the client)

- *Never two roles with one person.* Not therapist *and* director, employer, godmother or best friend.
- *Same parish?* Avoid it where possible. If it can't be avoided, agree beforehand: how do we greet each other? What if we're on the same committee?
- *Prayer in a session?* If *he* asks, and you've thought about it, and it isn't a way round something painful. Not because you'd like to. Many good therapists say: 'I'd be glad to be quiet with you while you pray.'
- *Your cross on the wall*: it says something before you open your mouth. To one it says 'home', to another 'danger'.
- *What does he think you believe?* Ask.
- *Self-disclosure*: does it serve *him*?
- *If you're a priest and a psychologist*: which are you today? Say it at the door. (And what was said in confession may not be used in therapy, *even by you*, not even with the client's help.)
- *Supervision.* With someone who can spot when you're being pious.`, kind:"pr"}),
 {h:"The Thomistic lens", kind:"th", body:`What does direction hope for that therapy doesn't? Aquinas would say: that the **gifts of the Holy Spirit** come into play. With the *virtues* I act by my own reason, like someone rowing. The *gifts* make me easily moved by another, as a sail makes a boat ready for the wind (cf. ST I-II q.68 a.1; the picture is an old one). Rowing is work, and it's needed. The sail isn't laziness. It has to be *set*, and that too is an art.

Therapy mends the boat. It would be foolish to despise this. One can't sail with a hole in the hull. It would be just as foolish to think that a mended boat has arrived.`}
],
theo:{h:"The one who points", body:`**John the Baptist** is the patron of everyone who accompanies others. In Grünewald's altarpiece he stands beneath the cross with an enormously long finger. Whoever looks at John looks *away* from him at once. When his own disciples leave him to follow Jesus, he says: 'He must increase, but I must decrease' (John 3:30). It's the whole of what one needs to know about ending a therapy or a direction.

**Eli and Samuel** (1 Kings 3 in the Douay Bible, 1 Samuel in others). A boy hears a voice at night, runs to the old priest three times: 'Here am I: for thou didst call me.' Twice Eli says: 'I did not call: go back and sleep.' An honest man! He doesn't take what isn't his. The third time he *understands* that it's the Lord. He doesn't explain what the voice means. He teaches the boy *one sentence*, 'Speak, Lord, for thy servant heareth,' and sends him *away again, alone*, to hear it for himself. Eli was old, nearly blind, and as a father he'd failed. Even so he could direct. That's a consolation too.

**What makes a good director?** St John of the Cross, whom the Catechism quotes, warns that one should take care into whose hands one gives oneself, 'for as the master is, so will the disciple be' (cf. CCC 2690). St Teresa of Avila had suffered under pious and ignorant confessors. She said that she'd rather have a *learned* one, even if he wasn't especially holy, than a holy one who knew nothing. It's worth reading that to anyone who thinks that good will is a substitute for a degree.

**Discernment** isn't fortune-telling. It asks which of several *good* things is *mine*. Aquinas would call it *counsel* and *prudence*, aided by the gift of counsel (II-II q.52). Three quarters of God's will is known already: it's in the commandments, and in the duties of your state of life. The rest God leaves in large part to *you*. He isn't hiding a plan from you, so that he can be angry when you don't find it. 'Love, and do what thou wilt,' says Augustine. It's an instruction for free people.

**The body in it.** The desert fathers sent many a depressed monk to bed first. When Elias lies under the juniper tree and wants to die, the angel doesn't come with a discernment exercise. He comes with *hearth cake and water*, and lets him sleep. Then he does it again. 'Arise, eat: for thou hast yet a great way to go' (3 Kings 19:7). *After that* comes the mountain, and the voice. First the baker, then the director. If you should ever be in doubt about the order, it's there in black and white.

**A question for this evening**: who points *you* on? If you can't think of anyone, that's a task for this month. You can't give anybody more company than you accept yourself.`,
 terms:[["Spiritual direction","Help from an experienced believer in noticing and answering God's action (CCC 2690)."],["Gifts of the Holy Spirit","Dispositions that make one ready to be moved by God (I-II q.68 a.1)."],["Discernment","Judging which spirit or desire comes from God, and which good is mine."],["Consolation and desolation","Movements toward and away from God (Exercises 316–317)."]],
 read:"ST I-II q.68 a.1; ST II-II q.52 a.1–2; CCC 1435, 1830–1831, 2690; Ignatius, *Exercises* 313–336; 1 Kings 3 (1 Samuel 3); 3 Kings 19 (1 Kings 19)"},
terms:[["Spiritual direction","Accompaniment in the life of prayer."],["Spiritual bypassing","Using religious words to avoid feeling."],["Spiritual abuse","Controlling someone in the name of God."],["Dual relationship","Two roles with the same person."],["Desolation","Loss of taste for God, restlessness and darkness in prayer."],["Referral","Handing on to someone more suitable, without dropping the person."],["Self-disclosure","The therapist's telling something of himself."],["Scope of practice","What one's training and registration allow."]],
sources:A.lessons["int-direction"].sources + `

Ignatius of Loyola (1548/1914) *The Spiritual Exercises*, nos 313–336. Trans. E. Mullan. New York: Kenedy.

Sperry, L. (2001) *Spirituality in Clinical Practice*. Philadelphia: Brunner-Routledge.

Welwood, J. (2000) *Toward a Psychology of Awakening*. Boston: Shambhala.`,
mem:{keys:[["Four rooms","Therapy, direction, confession, pastoral care"],["First the baker, then the director","Elias under the juniper tree (3 Kings 19)"],["Never change in desolation","And no big decisions in a low mood"]],
 cards:[["How do the questions of therapy and direction differ?","Therapy: what hurts and what keeps it going? Direction: where is God in this, and how do you answer?"],["How do you tell desolation from depression?","Desolation concerns God and prayer; depression takes in everything, with sleep, appetite and energy."],["Name three signs of spiritual abuse.","Secrecy, claims of exclusive understanding, obedience demanded beyond what's rightly his, guilt for doubting, no way out."],["What do the gifts of the Spirit add to the virtues?","They make a person ready to be moved by God himself, and not only by his own reason (I-II q.68 a.1)."]]}});

L({id:"int-clients", title:"Working with Catholic clients, and with everyone else", refs:"Captari et al. (2018) · HPCSA ethical rules · PsySSA (2025) · Pius XII (1953) · ST II-II q.10 a.8; I-II q.19 a.5; CCC 1782, 2104–2109, 2358", mins:24,
outcomes:["Take a spiritual history","Evaluate therapy adapted to a client's religion","Handle conflicts between your convictions and a client's choices","Work well with clients who were hurt by the Church","Know the ethical rules in South Africa","Explain freedom of conscience as a Catholic principle"],
sections:[
 S("int-clients", "Faith is clinical information", {h:"Asking about faith", body:`About 85% of South Africans called themselves Christian in the 2022 census, and most of the others hold another faith. Psychologists ask about sleep, sex and alcohol. About God they often don't ask. The client notices that this subject seems not to belong here, and keeps it to himself.

**Two minutes: FICA** (Christina Puchalski)

- **F**aith: 'Is there a faith or something else that gives you strength?'
- **I**mportance: 'How much does it matter in what we're talking about?'
- **C**ommunity: 'Are there people with whom you share it?'
- **A**ddress: 'How would you like me to deal with it here?'

**Then listen** for *resources* (prayer, people, rituals, hope) and *burdens* (fear, shame, exclusion).

**What to beware of**

- *Knowing better.* 'I'm a Catholic too!' There are many ways of being one. Ask as though you knew nothing.
- *Shorthand.* 'Offer it up,' 'scruples', 'annulment': let him explain it, for the sake of what he means by it.
- *Collusion.* Two believers can agree for months never to mention that he's angry with God.
- *Taking everything religious as a symptom*, or *nothing*. What's usual in his community? What does his priest think? Has it changed lately?`}),
 {h:"Does it help to adapt therapy?", kind:"ev", body:`**97 studies**, 7,181 people (Captari et al., 2018). Therapy that took in the client's faith did

- better than *no* treatment (g = 0.74);
- better than *other, secular* treatments (0.33);
- but in the *strictest* comparison, the same therapy with and without the religious part, **equally well** for symptoms (0.13, not significant), and *better* for spiritual wellbeing (0.34).

**What does that mean?** Good CBT is good CBT, with or without a psalm. But a believer who can bring his faith along receives something *more* that he values, *at no cost* to the treatment.

**How it's done**

- *Cognitive therapy*: the counter-evidence may come from Scripture, if it's *his* authority. 'What would you say this parable means for someone in your position?'
- *Activation*: Mass, the choir, visiting the sick.
- *Mindfulness*: he may know it as the prayer of recollection.
- *Values work*: what kind of father does he want to be?

**When *not* to**: he doesn't want it; it isn't your competence; it serves to avoid something; he's psychotic, and it would feed the delusion.

**A therapist needn't share the faith** in order to do it well. In a well-known trial therapists *without* faith who used the client's faith did at least as well as believers (Propst et al., 1992). What counted was respect, and doing one's homework.`},
 {h:"When you disagree", kind:"cl", body:`She wants a divorce. He wants to go on with an affair and only sleep better. They're thinking about IVF. A client asks for a letter for an abortion. Someone is gay and wants to live in a relationship; someone else is gay and wants to live *celibate* as his faith teaches, and is afraid that you'll laugh.

**What the rules ask** (HPCSA; PsySSA). Don't discriminate. Don't impose your views. Obtain informed consent. Stay within your competence. If you can't help, refer *without abandoning*.

**What helps**

1. **It's his life.** You accompany a *person*, not a decision. To listen isn't to approve. A confessor listens to worse things every Saturday.
2. **Serve his freedom.** What does *he* hold to be right? What are the pressures? What will he think in five years?
3. **Don't let your face speak.** He sees the twitch.
4. **Say it early**, if there's something you can't do: 'I don't write that letter. Here's a colleague who can see you this week.' Calmly, and without a sermon. Conscience has rights. *So has the client*, to care without humiliation.
5. **Don't attempt what doesn't work and does harm.** Therapies that set out to *change* sexual orientation have no good evidence of success, and there's evidence of harm; PsySSA rejects them. The Catechism teaches chastity for *everyone*, according to his state, and with regard to gay people it demands 'respect, compassion, and sensitivity' and no unjust discrimination (CCC 2358). It doesn't ask any psychologist to straighten people. A client who wishes to live by the Church's teaching has a right to be taken seriously, *exactly as much* as one who doesn't.
6. **Supervision**, as soon as you notice that you're winning an argument.`},
 {h:"Those whom the Church has hurt", kind:"cl", body:`Sooner or later someone will sit there who was abused by a priest, humiliated by a nun, or thrown out by a parish. You may be the first Catholic to whom he's telling it.

**Don't defend.** Not with 'most priests are good', nor 'that was a different time'. *He knows.* You aren't the Church's lawyer.

**Say**: 'I believe you. It was wrong. It wasn't your fault. I'm sorry.'

**Know the law.** If a *child* is being abused or was, everyone who knows of a sexual offence against a child must report it to the *police*; professionals who suspect abuse must report it as well (Sexual Offences Amendment Act 32 of 2007, s 54; Children's Act 38 of 2005, s 110). That goes for clergy too. An *adult* survivor decides for himself. Tell him his options, including the Church's own procedure: each diocese has contact persons. The Church's process never *replaces* the police.

**What it destroys** is more than trust in people. It was done by someone who stood *for God*. Mass, incense, a hand on the head can bring it all back. For some the way lies out of the Church. For others there's a way back, at their own pace, usually through *one* trustworthy person.

*It isn't your task to bring him back.* If you're a believer, that will hurt. Take this pain to your own prayer, not to him.`},
 S("int-clients", "The Thomistic frame", {h:"The Thomistic lens", body:`Is it a weakness of faith if a Catholic therapist doesn't try to convert anyone? Aquinas gives the principle: nobody may be forced to believe, 'because to believe depends on the will' (ST II-II q.10 a.8). A faith to which I've been *steered* isn't faith. A client in a crisis, who depends on you, isn't free in this respect. So using the hour for it would be wrong for reasons of *theology* as well as ethics.

And: even a mistaken conscience **binds** (I-II q.19 a.5). Whoever talks someone into acting against what he honestly holds to be right leads him into *sin*, even if the thing itself should be good. So respect for his conscience isn't tact. It's a *duty*, and it holds in both directions.`})
],
theo:{h:"He went about doing good", body:`**What makes a psychologist a Catholic one?** Not a cross in the consulting room. Peter sums up the life of Jesus in four words for a Roman officer: he 'went about doing good' (Acts 10:38). He did it for a Syrophoenician woman, for a centurion of the occupying army, for ten lepers of whom nine didn't come back to say thank you. We aren't told that he sent the nine a bill, or an invitation to a course.

**The world has its own rights.** The Second Vatican Council speaks of a *rightful autonomy* of earthly things: they've been given their own stability, truth, goodness and laws, and whoever investigates them humbly and steadily is being led, even if he doesn't know it, by the hand of God (*Gaudium et Spes* 36). Good therapy, then, needn't be *sprinkled* in order to be good before God. It's *already* his, when it's true and done with love. **Pius XII** told psychotherapists in 1953 what he asked of them: always to see the human being as a psychic *unity* and a whole; as a unity with an inner *order*; as a *social* being; and as one who reaches beyond himself, *towards God*. Four points, and three of them you'd find in any good textbook of today.

**Religious freedom** is Catholic teaching. No one may be forced to act against his convictions, or be kept from acting according to them, within due limits (CCC 2106). The reason isn't that all convictions are equally true. It's that truth can only be received by someone who is *free*. God wants no captured hearts. He stands at the door and *knocks* (Apocalypse 3:20). There's no handle on the outside.

**What, then, remains of witness?** A good deal.

- That you're *on time*, and prepared.
- That you remember the name of his daughter.
- That you treat the one who can't pay as you do the other.
- That you *don't lie* in the report, even when it's inconvenient.
- That you say, 'I was wrong about that.'
- That you pray for him at night, and *don't tell him*.

It was said of the first Christians: *See how they love one another.* Nobody is said to have remarked: *See how well they argue.*

**You may be asked.** 'You believe in something, don't you? How can you, with all that you hear in here?' Then ask yourself first: *For whose sake would I answer?* If it's for his sake, answer in two sentences, truthfully, and give the ball back: 'Yes, I'm a Catholic. It helps me to believe that nobody is beyond hope. What made you think of it?' St Peter puts it just so: be ready to give an account of the hope that's in you to everyone *who asks*, but 'with modesty and fear' (1 Peter 3:15–16).

**The last word in this degree** belongs to Aquinas. After thousands of pages, on the feast of St Nicholas in 1273, he stopped writing. He'd *seen* something at Mass, and compared with that everything that he'd written seemed to him like *straw*.

It isn't a reason not to study. He'd needed the straw to get there. And one can bed people on straw. It has been done, with someone rather important.`,
 terms:[["Freedom of conscience","The right not to be forced to act against one's convictions, nor hindered from acting on them, within due limits (CCC 2106)."],["Erring conscience","A mistaken judgement that still binds the one who holds it (I-II q.19 a.5)."],["Rightful autonomy","The proper laws of created things, which science may study (*Gaudium et Spes* 36)."],["Witness","Showing the faith by one's life, and by words when asked."]],
 read:"ST II-II q.10 a.8; ST I-II q.19 a.5; CCC 1776–1794, 2104–2109, 2288–2291, 2357–2359; Vatican II, *Gaudium et Spes* 36; *Dignitatis Humanae* 1–3; Pius XII, Address of 13 April 1953"},
terms:[["Spiritual history","A short, open inquiry into the role of faith (for example FICA)."],["Religiously adapted therapy","An established treatment that takes in the client's beliefs."],["Additive design","Comparing the same treatment with and without one added part."],["Conscientious objection","Declining an act on grounds of conscience, with referral and without judging the client."],["Collusion","An unspoken agreement to avoid something."],["Mandatory reporting","The legal duty to report abuse of a child."],["Informed consent","Agreement given freely with sufficient understanding."],["Abandonment","Ending care without seeing to its continuation."]],
sources:A.lessons["int-clients"].sources + `

Captari, L.E. et al. (2018) Integrating clients' religion and spirituality within psychotherapy: a comprehensive meta-analysis. *Journal of Clinical Psychology*, 74(11), 1938–1951. doi:10.1002/jclp.22681.

Propst, L.R. et al. (1992) Comparative efficacy of religious and nonreligious cognitive-behavioral therapy for the treatment of clinical depression in religious individuals. *Journal of Consulting and Clinical Psychology*, 60(1), 94–103.

Psychological Society of South Africa (2025) *Practice Guidelines for Psychology Professionals Working with Sexually and Gender-Diverse People*. 2nd edn. Johannesburg: PsySSA.

Puchalski, C. & Romer, A.L. (2000) Taking a spiritual history allows clinicians to understand patients more fully. *Journal of Palliative Medicine*, 3(1), 129–137.

South Africa (2005) *Children's Act 38 of 2005*, s 110. South Africa (2007) *Criminal Law (Sexual Offences and Related Matters) Amendment Act 32 of 2007*, s 54.

Second Vatican Council (1965) *Gaudium et Spes* 36; *Dignitatis Humanae* 1–3. *Catechism of the Catholic Church* 1776–1794, 2104–2109, 2358.`,
mem:{keys:[["FICA","Faith, importance, community, address"],["Same for symptoms, more for the soul","Adapted therapy: g = 0.13 and 0.34 in the strictest studies"],["He knocks","No handle on the outside (Apoc 3:20)"]],
 cards:[["What do the strictest studies show about religiously adapted therapy?","It works equally well for symptoms and better for spiritual wellbeing (Captari et al., 2018)."],["What should you never do first when someone tells you he was abused by a priest?","Defend the Church. Believe him, say that it was wrong and not his fault, and know the law on reporting."],["Why may a therapist not use the hour to convert, on Aquinas's principles?","Because to believe depends on the will, and a person in a dependent position isn't free to be steered (II-II q.10 a.8)."],["Why must a mistaken conscience be respected?","It still binds the one who holds it, so to act against it would be wrong for him (I-II q.19 a.5)."]]}});
});
