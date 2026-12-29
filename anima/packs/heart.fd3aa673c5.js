/* By heart: what a clinical psychologist must be able to say without a book. One item for each lesson day.
   H(lesson, area, title, points, hook, example heading, example, sources) */
A.pack("heart", A => {
const X = A.heart = A.heart || []; const H = A.H = (l, area, t, pts, hook, xh, x, src) => X.push({id:l, l, area, t, pts:pts.trim(), hook, xh, x:x.trim(), src});
/* ---------- Year 1 ---------- */
H("psy-history", "safety", "When someone is in danger now", `
1. **Ask straight out.** ‘Are you thinking of ending your life?’ Asking doesn't plant the idea.
2. **Stay.** Don't leave the person alone, not even to telephone.
3. **Make it safe.** Whatever he might use goes out of reach, with someone else.
4. **Hand over.** Emergency unit, crisis team, family member: a *name*, not a number on a slip of paper.
5. **Write it down**, today.

**Numbers**: SADAG Suicide Crisis Helpline **0800 567 567** (day and night). Emergencies **112**. Ambulance **10177**. Police **10111**.`,
"Ask, stay, safe, hand over, write.", "The student at the end of the tutorial", `
Everyone has gone. Karabo is still packing his bag, very slowly. ‘You've been a good tutor,’ he says. *Been?*

You sit down again. ‘That sounded like a goodbye. Are you thinking of ending your life?’

Silence. Then a nod.

‘Thank you for telling me. I'm staying with you.’ You ask whether he has thought about how, and whether what he'd need is within reach. It is, in his room. You don't go and fetch it by yourself, and you don't let him go back alone. You ring the crisis line *with him beside you*, on loudspeaker. He says that his sister lives nearby. She comes. She's told, with his agreement, what must be locked away, and she takes him to the emergency unit. You go along as far as the door, and say to the nurse: ‘This is Karabo. He's told me that he's thinking of suicide, and that he has a plan.’

At nine in the evening you write down times, words, names. Then you ring *your* supervisor, because you're shaking as well.

**Notice**: no brilliant sentence was needed. Five steps were.`, "Dazzi et al. (2014) on asking; SADAG; HPCSA guidance on emergencies");
H("psy-methods", "assessment", "The mental state examination", `
Eight windows, always in the same order. **ASEPTIC** and one more:

- **A**ppearance and behaviour: clothes, eye contact, movement
- **S**peech: speed, volume, amount
- **E**motion: *mood* (what he says) and *affect* (what you see)
- **P**erception: does he hear or see what others don't?
- **T**hought: *form* (how it hangs together) and *content* (what about, also suicide)
- **I**nsight and judgement
- **C**ognition: awake? orientated? attention, memory
- and **R**isk`,
"ASEPTIC + R. It's a photograph of today, not a life story.", "Four minutes in casualty", `
Mrs Naidoo, 44, brought in by her husband.

You write: *Appearance*: neatly dressed, but blouse on inside out; looks round again and again at the door. *Speech*: soft, slow, answers after a pause. *Mood*: ‘Dead.’ *Affect*: hardly changes, no tears even when she speaks of the baby. *Perception*: turns her head to the left, listens. You ask, ‘Do you hear something that I can't?’ ‘He says that I'm rotten.’ *Thought*: ordered; convinced that her organs have died. *Insight*: thinks she's in the mortuary. *Cognition*: knows the day and the place. *Risk*: ‘It doesn't matter any more what one does with me.’

In four minutes you've seen: severe depression *with* psychosis, orientated (so rather not a delirium), high risk. No diagnosis yet. But anyone who reads this line by line **sees her sitting there**. That's the test of a good mental state: could a colleague pick her out in the waiting room?`, "Sadock, Sadock & Ruiz, Synopsis of Psychiatry; the order varies from school to school");
H("psy-stats", "numbers", "The curve and its numbers", `
| z | −2 | −1 | 0 | +1 | +2 |
| Percentile | 2 | 16 | 50 | 84 | 98 |
| IQ | 70 | 85 | 100 | 115 | 130 |
| T | 30 | 40 | 50 | 60 | 70 |
| Scaled | 4 | 7 | 10 | 13 | 16 |

Mean and standard deviation: IQ 100 and 15, T 50 and 10, scaled scores 10 and 3.

*Percentile isn't per cent.* The 16th percentile means: 16 in 100 people of the same age score the same or lower.`,
"2 – 16 – 50 – 84 – 98. Say it like a telephone number.", "Explaining a report to a mother", `
Mrs Dlamini holds the report on her lap. ‘It says here that Sipho got the 16th percentile. Is that sixteen per cent? Did he fail?’

‘No. It isn't a mark. Imagine a hundred children of his age, in a queue from the slowest to the quickest. Sipho stands at place sixteen. Fifteen stand before him, eighty-four behind. He's at the lower edge of what's ordinary.’

‘And here it says 13?’

‘That's another ruler. On this one ten is the middle. Thirteen is place eighty-four. It's about thinking in pictures. *There* he's ahead of most.’

She looks up. ‘He repairs the radio.’

**In your head** you did this: 16th percentile = z −1 = IQ 85 = T 40 = scaled score 7. And 13 = z +1 = 84th. Someone who has to look it up is looking at a table. Someone who knows it is looking at the mother.`, "Foxcroft & de Kock (2023)");
H("bio-neurons", "brain", "Six messengers", `
- **Glutamate**: *go*. Learning. Too much damages cells.
- **GABA**: *stop*. Benzodiazepines and alcohol work here.
- **Dopamine**: wanting, movement, importance. Too much signal: psychosis. Too little: stiffness, Parkinson's.
- **Serotonin**: mood, worry, sleep, gut. SSRIs.
- **Noradrenaline**: alertness, alarm. SNRIs, ADHD medicines.
- **Acetylcholine**: attention, memory, muscles. Lost early in Alzheimer's.

None of them *is* a feeling. They're tuning knobs, not notes.`,
"Go, stop, want, settle, wake, remember.", "Reading a list of medicines", `
A new client hands you a bag of boxes: *haloperidol, orphenadrine, sertraline, lorazepam*.

You read it like a map. **Haloperidol** blocks dopamine: so someone once saw psychosis. **Orphenadrine** is given against stiffness and trembling: so haloperidol has had its side effect. It dampens *acetylcholine*, and that can make forgetful. **Sertraline** raises serotonin: depression or anxiety. **Lorazepam** strengthens GABA: it calms, and he may be used to it.

Now you know what to ask. ‘When did you last hear voices?’ ‘Are your hands stiff?’ ‘Have you become more forgetful since you've been taking this small white one?’ ‘How long have you been taking the lorazepam, and what happens if you miss it?’

You change *nothing* about the medicines. That isn't your job. But you write to the doctor: ‘He complains of forgetfulness. He's 71 and has been taking orphenadrine for six years. Would you look at it?’ That one sentence may give a man back his memory.`, "Stahl, Essential Psychopharmacology; Weiten, ch. 3");
H("bio-brain", "brain", "Which part, which loss?", `
- **Frontal**: plan, brake, drive, *Broca* (speaking), movement of the opposite side
- **Parietal**: touch, space, arithmetic; right side damaged: **neglect** of the left
- **Temporal**: hearing, *Wernicke* (understanding), new memories, faces
- **Occipital**: sight
- **Cerebellum**: balance, timing
- **Brainstem**: breath, waking

**A sudden loss is a stroke until shown otherwise.** Face hangs, arm sinks, speech slurs: *Time!* 112.`,
"F-P-T-O: from the front backwards, *Father Peter Tells Others*.", "It isn't psychological", `
Mr van Wyk, 63, a client for six weeks because of quarrels at work. Today he comes ten minutes late. ‘Couldn't find the door handle.’ He laughs. The left half of his moustache isn't trimmed.

It would be easy to interpret this. (Resistance? Neglecting himself?) You do something else. You put a sheet of paper before him. ‘Please draw me a clock.’ All twelve numbers stand squeezed together on the *right*. You hold up both hands and move a finger on the left. He doesn't see it. ‘Smile, please.’ The left corner of his mouth stays behind.

That's **neglect** and a weak left face. *Right* parietal lobe. You ring 112 at 10:14 and write down the time at which his wife last saw him well: 07:30. The doctors need this figure more than anything else, since a clot can be dissolved only within a few hours.

He was angry in the ambulance. There was nothing wrong with him, he said. *That belongs to it as well.*`, "FAST campaign; Heart and Stroke Foundation South Africa");
H("bio-genes", "numbers", "What runs in families", `
**Share of the differences between people that goes with genes** (heritability, roughly)

- Autism, schizophrenia, bipolar disorder, ADHD: **60 to 80%**
- Depression: about **37%**

**Risk for a brother or sister**

- Schizophrenia: about **9 times** as high. That still means that *about nine in ten don't get it*.
- Bipolar disorder: about **8 times**
- Depression: nearly **3 times**

Heritability is a statement about a *population*, never about one person.`,
"High heritability, and yet most brothers and sisters stay well.", "‘Will my child get it too?’", `
Fatima, 26, five weeks pregnant. Her brother has schizophrenia. She whispers the question.

*Badly*: ‘Schizophrenia is 80% genetic.’ (True or not, she hears: eighty per cent.)

*Better*: ‘Your question is a good one, and the answer is more hopeful than you fear. In a hundred ordinary families about one person in a hundred gets this illness. For the *brother or sister* of someone who's ill it's roughly nine in a hundred. For a nephew or niece it's lower still, a few in a hundred. So of a hundred children in your child's position, well over ninety never get it.’

She breathes out. ‘And can I do anything?’

‘Yes. Look after yourself in pregnancy. Later on: no cannabis in the teenage years, above all not the strong sort. And know the early signs, so that you come early if ever you should need to. That isn't fear. It's what every family does with whatever runs in it.’`, "Lichtenstein et al. (2009); Sullivan et al. (2000); Faraone & Larsson (2019); Bai et al. (2019)");
H("core-mindbrain", "medicine", "Medicines by family", `
- **SSRIs** (fluoxetine, sertraline, citalopram): depression, anxiety, OCD. **Two to six weeks.** Side effects first.
- **SNRIs** (venlafaxine, duloxetine): the same, also pain
- **Tricyclics** (amitriptyline): older; pain, sleep; heart
- **Benzodiazepines** (lorazepam, diazepam): minutes. *Weeks, not months.* Never stop suddenly.
- **Antipsychotics** (haloperidol, risperidone, olanzapine, clozapine): psychosis, mania. Movement, weight, sugar.
- **Mood stabilisers** (lithium, valproate, lamotrigine): bipolar disorder. Lithium: *blood tests*. Valproate: *not in pregnancy*.
- **Stimulants** (methylphenidate): ADHD. Within the hour. Appetite, sleep, growth.

You don't prescribe. You must know what your client is swallowing.`,
"-**pram**, -**etine**, -**aline**: mostly antidepressants. -**azepam**, -**azolam**: benzodiazepines. -**peridol**, -**apine**, -**idone**: mostly antipsychotics.", "Day nine on sertraline", `
Lerato rings. ‘I've stopped the tablets. They're making me worse.’

You ask what ‘worse’ means. Nausea. Shaking inside. Sleeps badly. No thoughts of suicide? She hesitates. ‘No more than before.’ (You ask about that exactly, and you arrange to speak again tomorrow: she's 22, and in people under 25 the first weeks need watching.)

Then: ‘What you're describing often comes in the first ten days. It's the body getting used to it. It usually passes. The good part comes later, after two to six weeks. So at the moment you've got all of the bill and none of the meal.’

She laughs a little. ‘Nobody told me that.’

*Nobody told me that.* It's the commonest reason for stopping. You don't say, ‘Take it again.’ You say, ‘Ring Dr Mokoena today and tell her just what you've told me. Shall we do it together?’`, "South African Standard Treatment Guidelines (adult hospital level); Stone et al. (2009)");
H("core-sensation", "assessment", "Which sense, which thought?", `
What someone perceives that isn't there points in a direction:

- **Voices**: psychosis, also severe depression, mania, trauma. *Talking about him* or commenting: think of schizophrenia.
- **Seeing things**: think of the *body* first. Delirium, alcohol withdrawal, Lewy body dementia, epilepsy, drugs.
- **Smells and tastes** in short attacks: temporal lobe epilepsy
- **Something crawling on the skin**: cocaine, methamphetamine (*tik*), alcohol withdrawal
- **On falling asleep or waking**: usually harmless
- **The voice or touch of the dead** soon after a death: common, usually comforting. Not an illness.`,
"Ears: psychiatrist. Eyes: physician. Nose: neurologist.", "The little men on the curtain", `
Mr Khumalo, 58, third day in hospital after a hip operation. The ward asks for ‘a psychologist, for psychosis’.

He plucks at the sheet. ‘Get those little men off the curtain.’ He sees them quite clearly, and he's sweating. He thinks that he's at work. A moment later he knows where he is. In the morning, says the nurse, he was perfectly normal.

You go through it: *sees* things. *Suddenly*. *Goes up and down.* *Can't pay attention*: he loses the thread at ‘Say the months backwards’. That isn't schizophrenia beginning at 58. It's a **delirium**. And day three without his usual bottle of brandy, which nobody had asked about, fits only too well.

You don't write a psychological report. You go and find the doctor, *now*: ‘Acute confusion, visual hallucinations, sweating, day three. His wife says a bottle a day. I'm thinking of alcohol withdrawal.’ This can kill. It's treatable.

What you *didn't* do was therapy. You did something better.`, "Sadock et al.; Castelnovo et al. (2015) on bereavement hallucinations");
H("core-perception", "assessment", "Five words that must not be mixed up", `
- **Hallucination**: perceives something *without* any object. *Hears a voice in an empty room.*
- **Illusion**: *mis*perceives something that's there. *Takes the coat for a man.*
- **Delusion**: a false belief, held fast against all evidence, that *his own community doesn't share*
- **Overvalued idea**: understandable, but it has taken over his life. He can still be talked with.
- **Obsession**: a thought that forces itself on him, which he feels to be *his own* and yet *senseless*

**And two attitudes**: *ego-syntonic* (that's me, that's right) and *ego-dystonic* (that isn't me, I don't want it).`,
"No thing: hallucination. Wrong thing: illusion. Wrong belief: delusion.", "Bewitched?", `
Nomsa, 31: ‘Someone has bewitched me.’ Is it a delusion?

Not yet asked. So you ask: ‘Who else in your family sees it like that?’ All of them. ‘What makes you think so?’ Three deaths in a year, then the job. ‘What have you done about it?’ Been to the healer with her mother. ‘And do you sometimes think that it may be something else?’ She thinks. ‘Sometimes I think that I'm just worn out.’

*Shared* by her community. *Understandable* from what has happened. She can *doubt* it. This is an explanation, not a delusion. What's behind it is three bereavements and hunger.

**The next day** Themba, 24: ‘My neighbour has bewitched me.’ His mother, who believes in witchcraft, says, ‘That isn't it. This is different. He says that the neighbour puts words into his head through the water pipe.’ Nobody shares it. No doubt possible. Six months without washing.

The word was the same. **The mother knew the difference before the textbook did.** Ask her.`, "DSM-5-TR glossary; Cultural Formulation Interview");
H("core-consciousness", "treatment", "Insomnia and its cure", `
**Disorder**: at least **three nights a week**, for at least **three months**, although there's time enough for sleep, and the *day* suffers.

**CBT for insomnia**, first choice before tablets:

1. **Get up at the same time**, seven days a week
2. **Bed only for sleep.** Awake for about 20 minutes? Out. Back when sleepy.
3. **Shorten the time in bed** to the time really slept (not under five hours), then lengthen it step by step
4. **Worry earlier**: list at seven in the evening, not at three at night
5. Coffee before noon, light in the morning, screen away

**Not** shortening sleep in bipolar disorder, epilepsy, or for people who drive for a living, without a doctor.`,
"3 × 3. And: *a tired hour in the armchair is better than a wakeful one in bed.*", "Eight hours in bed, five asleep", `
Pieter, 41, teacher. Goes to bed at nine, ‘to get enough’. Falls asleep at eleven. Awake from two to four. Up at six. He keeps a diary for a week: nine hours in bed, **five and a half** asleep. Efficiency: 5.5 ÷ 9 = 61%. (85% and over is good.)

‘Your bed has become a place for being awake. We'll make it scarce.’ New rule: bed from *half past twelve* until six. Five and a half hours. No nap.

He looks at you as if you'd hit him.

‘The first week will be hard. You'll be so tired that you fall asleep at once. That's the point: the body learns again that *bed = sleep*. If you sleep 85% of the time for a week, you get fifteen minutes more.’

Week one: terrible. Week two: asleep within ten minutes. Week five: seven hours, straight through. In trials people fell asleep on average **19 minutes** sooner and lay awake **26 minutes** less, and it lasted. No tablet does this after it's been stopped.`, "Trauer et al. (2015), 20 trials, N = 1,162; DSM-5-TR");
H("core-learning", "treatment", "The four boxes, and the ABC", `
| | Something is added | Something is taken away |
|---|---|---|
| He does it more | *positive reinforcement*: praise | *negative reinforcement*: the fear stops |
| He does it less | *positive punishment*: a scolding | *negative punishment*: the phone is gone |

*Positive and negative mean plus and minus, not good and bad.*

**ABC**: **A**ntecedent, **B**ehaviour, **C**onsequence. Don't ask, ‘Why does he do that?’ Ask, ‘What happens *straight afterwards*?’

**Avoidance lives on negative reinforcement.** That's the most important sentence in the whole of anxiety treatment.`,
"Plus and minus; more and less. Running away pays at once.", "The tantrum at the till", `
Thandi, 4, wants sweets. She screams. Everyone's looking. Her father, scarlet, puts them into the trolley. Silence.

Draw it twice.

*For Thandi*: A = sweets at the till. B = scream. C = sweets. **Positive reinforcement.** She'll scream next time as well.

*For the father*: A = screaming and stares. B = gives in. C = *the screaming stops*. **Negative reinforcement.** He'll give in next time, too, and faster.

Two people are training each other, and both are ‘right’.

You don't say, ‘Be consistent!’ You plan: before the shop, ‘Today no sweets. If you help me look for the bread, you may choose the bananas.’ At the till: *say nothing*, breathe, stay near. It'll get **worse** first (extinction burst). You tell him so beforehand, or he'll give in at the loudest moment, and then she's learnt to scream *louder*. After a week: ten minutes, four minutes, one.`, "Weiten ch. 6; Kazdin, Parent Management Training");
H("core-memory", "brain", "Kinds of memory, kinds of forgetting", `
**Five kinds**

- **Working**: holding a number in mind (frontal)
- **Episodic**: my tenth birthday (*hippocampus*)
- **Semantic**: Paris is in France (temporal lobes)
- **Procedural**: riding a bicycle (basal ganglia, cerebellum)
- **Emotional**: the stomach turns at the smell (amygdala)

**Two directions of loss**: *anterograde* (nothing new stays) and *retrograde* (the past is missing).

**Ribot's law**: the newest goes first.

**One test question**: does a **hint** help? If so, it was stored and not found (depression, tiredness, frontal). If not, it was never stored (Alzheimer's).`,
"WESPE: Working, Episodic, Semantic, Procedural, Emotional.", "Forgetful, or sad?", `
Two women, both 70, both ‘forgetful’. You give each five words: *face, velvet, church, daisy, red.* Five minutes later:

**Mrs Botha** sighs. ‘Oh, I can't do such things any more. Don't know.’ You say, ‘One was a part of the body.’ ‘Face.’ ‘One was a flower.’ ‘Daisy … and church, yes!’ With hints she gets all five. She complains a great deal about her memory. Her husband died in March. It was *stored*. She can't find the energy to look for it. Think of **depression**, and treat it.

**Mrs Mahlangu** smiles. ‘Words? Did you give me words?’ ‘One was a part of the body.’ ‘… Hand?’ ‘One was a flower.’ ‘Rose!’ Friendly, sure of herself, all wrong. She has no complaint. *Her daughter* does. It was never stored. Think of **Alzheimer's**, and refer.

The rule isn't perfect, and the two can come together. But those two questions, *does a hint help?* and *who's complaining?*, are worth more than half the tests in the cupboard.`, "Nasreddine et al. (2005) for the MoCA words; Squire (2004)");
H("core-thinking", "treatment", "Ten thinking traps", `
- **All or nothing**: ‘If it isn't an A, I've failed’
- **Catastrophising**: ‘I'll faint, and everyone …’
- **Mind reading**: ‘She thinks I'm stupid’
- **Fortune telling**: ‘It'll go wrong’
- **Overgeneralising**: ‘Always. Never.’
- **Filtering**: one bad sentence out of ten
- **Discounting the good**: ‘That was luck’
- **Should statements**: ‘I should be over it’
- **Labelling**: ‘I'm a loser’
- **Personalising**: ‘It's my fault that it rained’

*And feelings as proof*: ‘I feel guilty, so I am.’

Don't correct. **Ask.** ‘What speaks for it? What against? What would you say to a friend?’`,
"Listen for five words: *always, never, everyone, must, because of me.*", "One thought, taken apart", `
‘I got 58. I'm not made for psychology.’

‘Say it once more, slowly.’ ‘I'm … not made … for psychology.’

‘How far do you believe that, from nought to a hundred?’ ‘Ninety.’

‘What speaks for it?’ ‘58. And last year's stats.’

‘And against?’ Long pause. ‘71 in development. My tutor said that the case study was good. But she's just being nice.’ (*Discounting the good.* You don't say it. You write it down.)

‘If Ayanda had got 58, what would you tell her?’ ‘That it's one test. That she was ill that week.’ She stops. ‘*I* was ill that week.’

‘So how might one put it, so that it's *true*? Not nicer. Truer.’

She writes: *‘I got 58 in one test, in a week when I had flu. My average is 66. I have to do something about statistics.’*

‘And how far do you believe the old one now?’ ‘Forty.’

You didn't cheer her up. You helped her to be **exact**. That's what cognitive therapy is.`, "Beck (1976); Burns (1980); Beck, J.S. (2021)");
H("core-language", "brain", "Three questions sort the aphasias", `
**Does it flow? Does he understand? Can he repeat?**

- **Broca**: no flow · understands · can't repeat
- **Wernicke**: flows (nonsense) · doesn't understand · can't repeat
- **Conduction**: flows · understands · **can't repeat**
- **Global**: nothing works
- **Transcortical**: like Broca or Wernicke, but **can repeat**

**Dysarthria** isn't aphasia: the words are right, the *mouth* doesn't obey.

*Sudden* speech trouble is an emergency: 112.`,
"Flow – follow – repeat.", "‘He's confused’", `
A note from casualty: *‘67, confused, talking nonsense, ?psychiatric.’*

You sit down beside him. ‘Good morning, what's your name?’ ‘Yes, well, the terrible with the forking of it, and she comes to me on Tuesday the whole lamp, you see?’ Friendly, fluent, with the right melody. *Flow*: yes.

‘Please close your eyes.’ He smiles. ‘Touch your nose.’ He goes on talking. *Understands*: no. But when you show it to him he imitates you at once. So he's awake and attentive. *Repeat ‘bread’*: ‘The bettle.’ No.

He isn't confused, and he isn't psychotic. He has **Wernicke's aphasia**: left temporal lobe, probably a stroke. He doesn't notice that nobody understands him, and thinks that *we're* being strange.

You go to the doctor: ‘Fluent aphasia, sudden, since this morning.’ And then you do what no one had done: you go back, hold his hand, speak little, and show him with gestures what's going to happen. Understanding isn't only made of words.`, "Goodglass & Kaplan; Weiten ch. 8");
H("core-intelligence", "numbers", "IQ bands, and what makes a disability", `
- **130+** very high (2%) · **120–129** high · **110–119** high average
- **90–109** average (*half of all people*)
- **80–89** low average · **70–79** borderline · **69 and below** very low (2%)

**Intellectual disability needs three things**

1. thinking: about two standard deviations below the mean (around 70, ± 5)
2. **everyday life**: conceptual, social, practical
3. begun in the *developmental years*

The *severity* goes by point 2, not by the IQ.

**Always an interval**: ‘85, probably between 79 and 91.’ Never a naked number.`,
"Three legs. An IQ alone is a stool with one.", "Sixty-eight", `
Bongani, 15. IQ 68. The school writes: ‘Please confirm intellectual disability.’

*First*: in what language? In English, his third. Verbal 61, thinking in pictures 82. That's a gap one can drive a taxi through.

*Second*, everyday life. You ask his gran. He looks after the goats, sells airtime and gives the right change, cooks, fetches his sister, and explains to the neighbours how to fill in their forms for the clinic. He has two good friends. On a scale of adaptive behaviour he's within the average.

*Third*, development: walked at one, spoke early (isiZulu). Missed two years of school when his mother was ill.

So: *one* of the three legs, and a rotten one. **No** intellectual disability. A clever boy with two missing years and a test in the wrong language.

What would have happened if you'd written ‘confirmed’? Another school. Another life. A wrong number is annoying. A wrong *label* walks along beside someone for forty years.`, "DSM-5-TR; Foxcroft & de Kock (2023); Wechsler descriptive bands");
H("core-motivation", "treatment", "Ready to change? Five stages", `
1. **Not thinking about it** (precontemplation): inform, don't push
2. **Thinking about it** (contemplation): for and against
3. **Getting ready** (preparation): a small plan with a date
4. **Doing it** (action): help, praise, remove temptations
5. **Keeping it up** (maintenance): plan for bad days

*Slipping back is normal.* It's a circle, or better, a spiral.

**The commonest mistake**: action advice for someone at stage two. He then defends his drinking, and hears himself doing it.

**The two rulers**: ‘How *important* is it to you, 0 to 10? How *confident* are you?’ Then: ‘**Why not lower?**’`,
"Not yet – maybe – soon – now – still.", "‘Why a four and not a one?’", `
Johan, 49. The doctor has sent him. Arms folded. ‘My wife thinks I drink too much.’

*You could say*: ‘Your liver values are bad. You must stop.’ He'd say: ‘My father drank all his life and lived to be 82.’ One–nil to the brandy.

Instead: ‘How important is it to *you* to change something about it? Nought to ten.’ ‘Four.’

‘Four. Why not a **one**?’

He blinks. He'd been expecting ‘Why not a nine?’ ‘Well … my daughter's getting married in June. I don't want to … not like at Pieter's wedding.’

You're silent. He goes on by himself. It's *he* now who's giving the reasons.

‘You'd like to be there at her wedding. All of you.’ ‘Yes.’ ‘And how confident are you that you could manage it, if you decided to?’ ‘Three.’ ‘Why not a one?’ ‘I once stopped for Lent.’

Now you both know something that wasn't on the referral. **He's done it before.**`, "Prochaska & DiClemente (1983); Miller & Rollnick (2023)");
H("core-emotion", "assessment", "Words for mood and affect", `
**Mood** is the climate (*he says it*; put it in quotation marks). **Affect** is the weather (*you see it*).

**Mood**: euthymic (balanced) · low · elevated · irritable · anxious · empty

**Affect**

- *Range*: full · restricted · **blunted** · **flat**
- *Movement*: stable · **labile** (tips over quickly)
- *Fit*: congruent · **incongruent** (laughs while telling of the death)

**Every feeling asks for something**

Fear: *get to safety.* Anger: *put it right.* Sadness: *hold on to me.* Shame: *don't look at me.* Guilt: *make it good.*`,
"Mood = climate, reported. Affect = weather, observed.", "What the face says", `
‘How are you?’ ‘Fine.’ (*Mood: ‘fine’.*)

She tells you about her brother's accident as if she were reading out a shopping list. Not a muscle moves. She doesn't avoid your eyes. There simply isn't anything there. (*Affect: flat.*)

What may it be? **Depression**: then she'd probably be slow as well, and she'd say that she can't feel anything, and *suffer* from it. **Schizophrenia**: then look at thought and speech. **Antipsychotic medicine**: stiff face, few blinks, small steps; ask what she's taking. **Trauma**: the feeling is switched off *just here*, and with other subjects her face comes alive. **Parkinson's**. Or **her way**: at home one doesn't cry in front of strangers.

So you change the subject. ‘Tell me about your dog.’ Her whole face lights up.

So it isn't the *face* that's flat. It's that *story*. You write: ‘Affect flat when speaking of her brother's death, otherwise full range and warm.’ Six more words, and your colleague thinks of trauma instead of schizophrenia.`, "Sadock et al.; Greenberg, Emotion-Focused Therapy");
H("core-health", "medicine", "First the body: what imitates a mental illness", `
**Before you diagnose, ask whether a doctor has looked at it.**

- **Thyroid**: too little looks like depression, too much like anxiety or mania
- **Anaemia, B12, iron**: tired, low, forgetful
- **Sugar**: too low: panic, confusion
- **HIV, TB, syphilis**: mood, memory, psychosis
- **Epilepsy** (temporal lobe): attacks of fear, déjà vu, strange smells
- **Heart, lungs**: ‘panic’
- **Sleep apnoea**: tired, irritable, forgetful
- **Medicines**: *steroids* (mania, depression), isoniazid (psychosis)
- **Alcohol, tik, cannabis, caffeine**

**Warning signs for ‘body’**: first time after 45 · sudden · fluctuating · with fever, headache, weight loss or fits · *sees* things · disorientated.`,
"Late, sudden, fluctuating, feverish: to the doctor first.", "Panic, or thyroid?", `
Zanele, 34. Heart races, hands tremble, sleeps badly, ‘panic for four months’. Referred for CBT.

The story fits, up to a point. But panic comes in *attacks*. Hers is there **all the time**. You ask further. Lost seven kilos, though she eats for two. Always too hot; the window has to be open. Periods irregular. You ask her to stretch out her hands. A fine tremor. Her eyes look a little wide.

‘When were you last at the doctor's?’ ‘He listened to my heart. He said it was stress.’

You write a short letter: *‘Continuous, not in attacks. Weight loss in spite of a good appetite, heat intolerance, tremor. Could you please check her thyroid function (TSH)?’*

Result: overactive thyroid. After three months on treatment she's well. CBT would have taught her, very thoroughly, to accept a racing heart that needed treating.

You haven't cured her. You asked **one question too many**. That's a large part of the art.`, "Sadock et al.; South African Standard Treatment Guidelines");
H("th-intro", "assessment", "The first interview, in order", `
1. **What brings you?** In his own words
2. **History of it**: since when, how, why *now*, what helps
3. **Earlier episodes**, treatment, what worked
4. **Body**: illnesses, medicines, allergies
5. **Substances**: how much, how often, last time
6. **Family**: who's who, illnesses, suicide
7. **Life**: childhood, school, love, work, faith, violence
8. **Law**: courts, debts
9. **What are you like when you're well?**
10. **Mental state and risk**
11. **What do you hope for?**

Begin **open**, get **narrower**, end **open**: ‘What haven't I asked that I ought to know?’`,
"From wide to narrow to wide: like an hourglass.", "The last question", `
Fifty minutes. Mr Adams, 52, sleeps badly, is irritable, quarrels at work. You've been through everything in order. It fits with moderate depression. You close the file.

‘One more thing. **What haven't I asked that I ought to know?**’

He looks at the door. He looks at his hands. ‘My son's in Pollsmoor. Since February. I tell everyone that he's working in Dubai.’

Now everything's different. The sleep (visiting day). The quarrel (a colleague asked after the boy). The shame.

There's a rule behind this. People tell the most important thing **last**, with their hand on the doorknob, because then there's no time left to be asked. So leave time. Put the question at minute *forty*, not fifty.

And thank him. ‘You've been carrying that for ten months by yourself.’ You don't need to add a technique. That sentence *is* the first piece of treatment.`, "Morrison, The First Interview; HPCSA minimum standards: assessment");
H("th-soul", "assessment", "Formulation: the five Ps", `
- **Presenting**: what's the matter, how bad?
- **Predisposing**: why *him*? (genes, childhood, temperament)
- **Precipitating**: why *now*?
- **Perpetuating**: why *still*?
- **Protective**: what keeps him going?

Look at each through **four windows**: body · mind · relationships and money · meaning and faith.

**Then one paragraph**: ‘*X came because of … It arose when …, on the ground of … It's kept going by … He has … So we'll begin with …*’

Treatment goes mostly to number **four**.`,
"Me, why me, why now, why still, what's strong?", "A formulation in seven sentences", `
**Presenting.** Ntombi, 28, a nurse, has had panic attacks for three months and no longer takes the lift or the bus. **Predisposing.** She's always been careful; her mother ‘had nerves’; as a child she had asthma, and learnt early that not getting air is dangerous. **Precipitating.** In September a patient of her own age died of a clot in the lung on her shift, after saying, ‘I can't breathe.’ **Perpetuating.** Since then she checks her pulse some thirty times a day, keeps an inhaler that she doesn't need, and leaves any place in which her heart beats faster, so she's never found out that it passes. **Protective.** She's good at her work, sings in the choir, and her husband brings her every morning, which is love, and also part of the problem.

**So we'll begin with** what keeps it going: the pulse, the inhaler, the lift. And we'll make room for the woman who died, whom so far no one has mourned.

Read it out to her. Ask, ‘Have I understood you?’ If she cries at the last sentence, you have.`, "Macneil et al. (2012); Johnstone & Dallos (2014)");
H("th-powers", "assessment", "A quick look at thinking", `
**Six things in ten minutes**

1. **Awake?** and *attentive* (months backwards)
2. **Orientated**: person, place, time
3. **Learn**: five words, again after five minutes
4. **Language**: name, repeat, understand
5. **Space**: draw a clock at ten past eleven
6. **Front**: words with F in a minute; ‘How are a train and a bicycle alike?’

**Cut-offs**: MoCA below **26** of 30 (add one point for 12 years of school or fewer); MMSE **24** and below. *Too strict* for people with little schooling or in a second language: then judge by the **change** that the family describes.

**If attention fails, stop.** Everything after it means nothing. Think of delirium.`,
"First attention. Without it all other results are noise.", "A clock at ten past eleven", `
Mr Petersen, 74, formerly a bookkeeper. His wife says that he's been ‘odd’ since winter. He says that he's fine.

*Months backwards*: slow, correct. Good, so we may go on. *Orientation*: wrong by two days. (You as well, at times.) *Five words*: repeats them all.

*Clock*: he draws a neat circle. Numbers from 1 to 12, well spaced. ‘Now ten past eleven, please.’ He sets one hand on the 11 and the other on the **10**.

That's telling. He's taken the word *ten* and has pointed to the *ten*, instead of translating ‘ten past’ into the 2. The front of the brain hasn't kept the rule in mind.

*F words in a minute*: four. (Eleven or more would be usual.) *Train and bicycle*: ‘Both have wheels.’ (Not: ‘means of transport’.) *Five words*, after five minutes: three, and with hints all five. So: **stored, but planning and switching are weak**. That's rather frontal or vascular than typical Alzheimer's.

You don't diagnose. You refer, with *these observations*, not with ‘MoCA 21’.`, "Nasreddine et al. (2005): sensitivity 90%, specificity 87% for MCI at the cut-off of 26, in Canada");
H("th-inner", "assessment", "What delusions are about", `
- **Persecution**: they're after me (*the commonest*)
- **Reference**: the newsreader means me
- **Grandeur**: I've been chosen
- **Guilt**: I'm to blame for the war
- **Nothingness** (nihilistic): I'm dead, I have no organs
- **Body**: there are worms in me
- **Jealousy**: she's unfaithful (*ask about danger!*)
- **Love**: the president loves me
- **Control**: thoughts are put in, taken away, broadcast; my hand is moved by others

**Mood-congruent**: guilt and nothingness with depression, grandeur with mania. *Thought insertion and control* point towards schizophrenia.

**Don't argue. Don't agree.** Ask, ‘What's it like for you to live with that?’`,
"Neither yes nor no, but: *how is it for you?*", "The cameras in the ceiling", `
‘You know, of course, that there are cameras up there.’

*Three ways of losing him.* ‘There aren't any cameras.’ (Then you're one of them.) ‘Yes, terrible.’ (Then you've lied, and he'll notice later.) ‘Interesting. When did the delusion begin?’ (Goodbye.)

*A fourth.* You look up, unhurriedly. ‘I don't see any. But I see that you're not comfortable here. Would you rather sit over there?’ He moves to the corner. ‘How long have you had the feeling that you're being watched?’ ‘Since the thing with my flatmate.’ ‘That must be exhausting. When did you last sleep through?’ ‘Not for weeks.’ ‘And what do you do to protect yourself?’

Now it's getting important. ‘I've got a knife under my pillow.’

Without the first quiet answer you wouldn't have heard about the knife. You said what you **see**, not what's *true*. You joined him in what's certainly real: *the fear, and the tiredness*. ‘Would you like us to do something about the sleep first?’ To that he can say yes.`, "Chadwick, Birchwood & Trower (1996); Sadock et al.");
H("th-intellect", "assessment", "How thinking moves", `
- **Circumstantial**: a long way round, but *arrives*
- **Tangential**: goes off, never arrives
- **Flight of ideas**: leaps, fast, one can *still follow* (mania)
- **Loose associations**: no link left (schizophrenia)
- **Word salad**: not even sentences
- **Blocking**: stops in the middle, the thought is gone
- **Perseveration**: the same answer to different questions (frontal, dementia)
- **Neologism**: words of his own
- **Poverty**: speaks little, says less

**Write down one sentence word for word.** It's worth more than any technical term.`,
"Does it arrive? Can I follow? Those two questions sort them all.", "Same question, four answers", `
‘How did you get here today?’

**One**: ‘Well, I got up at six, no, ten past, because the alarm, which my sister gave me … (four minutes) … and then I took the bus.’ *Circumstantial.* Arrives. Often simply a character, or anxiety.

**Two**: ‘By bus. Buses are red. Red like Liverpool! You'll never walk alone, my wife's gone, gone with the wind, great film, have you a light?’ *Flight of ideas.* You smile, because you can **see the bridges**: red, Liverpool, song, wife. Look at sleep and money. *Mania?*

**Three**: ‘By bus. The bus is the salt of it. They've counted my teeth on Tuesday's side.’ *Loosening.* You look for the bridge, and there isn't one. *Schizophrenia?*

**Four**: ‘By bus.’ ‘And how was the weekend?’ ‘By bus.’ ‘What's your daughter's name?’ ‘… By bus.’ *Perseveration.* The needle is stuck. *Frontal? Dementia?*

You feel it in yourself before you name it: impatient, amused, lost, uneasy. **Your own confusion is an instrument.** Then write down the sentence.`, "Andreasen (1979); Sadock et al.");
});

/* By heart, year 2: development (PSY 201) and personality (PSY 202) */
A.pack("heart", A => { const H = A.H;
H("core-development", "numbers", "Milestones, and when to refer", `
What **three in four** children can do by this age:

- **2 months**: smiles back
- **6 months**: laughs, reaches for things
- **9 months**: answers to his name, sits by himself
- **12 months**: pulls himself up, *mama* or *dada*
- **18 months**: walks, a few words, **points to show you something**
- **2 years**: two words together: *more milk*
- **3 years**: strangers understand him most of the time
- **4 years**: sentences of four words or more
- **5 years**: counts to ten, hops on one foot

**Refer now, at any age**: he *loses* something that he could do, or doesn't react to sound.`,
"One: a word. Two: two words together. Three: strangers understand.", "‘Boys talk later’", `
Thabo is 26 months. His gran says, ‘His father didn't talk till he was three either.’

You ask four things. **Words?** ‘Six. *Ball, no, Gogo* …’ **Together?** Not yet. **Does he point** at the aeroplane so that you'll look too? She thinks. ‘He pulls me by the hand to the fridge.’ (That's *asking*, not *showing*.) **His name?** ‘You have to touch him.’

Late talking alone is often harmless. Late talking *and no pointing to show, and no turning at his name* is something else. It might be hearing. It might be autism. It might be neither.

So, not: ‘Let's wait and see.’ Rather: ‘You've looked very closely. Two things, both this month: a **hearing test**, always first, and an appointment with the clinic for his development. If it turns out to be nothing, we'll be glad. If it's something, we've won a year.’

*Waiting feels kind. Referring is kinder.*`, "Zubler et al. (2022), CDC milestones; the 75% rule is theirs. WHO motor study (2006)");
H("dev-prenatal", "medicine", "Before and after the birth", `
**Alcohol in pregnancy**: no amount is known to be safe. *Fetal alcohol syndrome* in three words: **face** (smooth groove above the lip, thin upper lip, small eye openings), **growth**, **brain**.

**After the birth, three things**

- **Baby blues**: day 3 to 5, tears, gone within two weeks. *Comfort.*
- **Depression**: two weeks and longer. *Treat.* Ask fathers as well.
- **Psychosis**: usually in the first two weeks. Sleepless, confused, strange ideas about the baby. **Emergency, today.** Mother and baby are never left alone.

**Edinburgh scale (EPDS)**: ten questions; **11 or 13** and more: look closely. *Always read question ten* (thoughts of harming herself).`,
"Blues: days. Depression: weeks. Psychosis: *now*.", "Day nine", `
A father rings. ‘My wife's so *well*. She's cleaned the whole house. She doesn't need sleep any more.’ Day nine after the birth.

You sit up. ‘How much did she sleep last night?’ ‘An hour? She says that she's been given strength.’ ‘Does she say anything about the baby that you find strange?’ He's quiet. ‘That he isn't an ordinary child. That there are people who mustn't see him.’

It isn't the blues; she's not weeping. It isn't happiness either. Little sleep without being tired, confused, ideas about the baby: **postpartum psychosis** until shown otherwise.

‘Please listen to me carefully. This is an illness, it's treatable, and it's an emergency, like a heavy bleed. Don't leave her alone with him, not for a minute. Who can come to you *now*? You're all going to casualty together. I'll ring them so that they're expecting you.’

Most of these mothers get completely well.`, "Bergink et al. (2016); Levis et al. (2020), 58 studies, on EPDS cut-offs");
H("dev-theories", "people", "Erikson and Piaget by age", `
**Erikson: the question of each age**

- **0–1** trust: *Is there someone there?*
- **1–3** autonomy: *May I do it myself?*
- **3–6** initiative: *May I want something?*
- **6–12** industry: *Can I do anything well?*
- **12–20** identity: *Who am I?*
- **20–40** intimacy: *Can I give myself?*
- **40–65** generativity: *Who needs me?*
- **65+** integrity: *Was it good?*

**Piaget: how he thinks**

- **0–2** with hands and mouth (*object permanence*)
- **2–7** in pictures, from his own point of view
- **7–11** in order, with real things (*conservation*)
- **from 11** ‘What if …?’`,
"There, self, want, can, who, give, needed, good.", "What do you tell a child about a death?", `
The father of four children has died. You're asked how one tells them. Piaget and Erikson answer together.

**Lwazi, 2**: he won't understand the word. He understands *that the arms aren't there*. (Trust.) Same bed, same song, same person every evening.

**Anele, 5**: ‘When's Daddy coming back?’ Five times a day. For her death is still a journey. *Never* say ‘He's sleeping’, or she'll be afraid of bed. ‘His body has stopped working. It can't start again.’ And, without being asked: ‘It isn't because you were cross.’ At five one believes that wishes do things.

**Sizwe, 9**: he wants to know *exactly*. What happens with the coffin? He's allowed to ask, and to carry something.

**Zodwa, 15**: says nothing and goes to her friends. That isn't coldness. She's asking: *Who am I now?* Leave the door open. Drive her somewhere; in the car one needn't look at anybody.

One death, four children, **four sentences**.`, "Erikson (1950); Piaget & Inhelder (1969). Ages are approximate, and children know more, earlier, than Piaget thought");
H("core-attachment", "people", "Four ways of holding on", `
Watch the **reunion**, not the parting.

- **Secure** (about six in ten): cries, runs to her, is comforted, plays on. *Grown up: can be close and can be alone.*
- **Avoidant**: doesn't look up. His heart is racing all the same. *‘I don't need anyone.’*
- **Ambivalent**: clings and hits. *‘Do you still love me?’*
- **Disorganised**: walks to her backwards, freezes. The one who should protect him is the one he fears. *Think of violence, or of trauma in the parent.*

**It isn't a diagnosis, and it isn't fate.** It can be *earned* later: through a partner, a teacher, a therapist, God.`,
"Runs to her, looks away, clings and hits, freezes.", "The client who doesn't miss you", `
You've been on leave for three weeks. Two clients come back on the same day.

**Refilwe**: ‘I've missed our talks. It was hard at times, and then I wrote things down.’ She's cross for a moment, says so, and it's over. *Secure enough.*

**Mr Coetzee**: ‘Oh, were you away? It was fine. Actually I've been thinking that I don't need to come any more.’ His foot is jiggling.

A beginner says, ‘Good, you're better!’ You notice the foot. Avoidant people don't say that it hurt. They *go before they can be left*.

You don't interpret (‘You're angry that I went’); that would be too close. You leave the door open and lower the price of coming through it: ‘It's quite possible that you don't need it any more. Let's look at that together, calmly, in two or three sessions. I'd have found it a pity not to see you again.’

He looks at you for the first time today. ‘Two, then.’`, "Ainsworth et al. (1978); van IJzendoorn, Schuengel & Bakermans-Kranenburg (1999)");
H("dev-middle", "numbers", "Ages in the DSM for children", `
**From what age is it a disorder?**

- **Bed-wetting**: from **5**; twice a week for three months
- **Soiling**: from **4**; once a month for three months
- **ADHD**: signs before **12**
- **Severe constant irritability** (DMDD): outbursts three times a week, for a year; diagnosed between **6 and 18**
- **Conduct disorder**: ‘childhood onset’ means before **10**
- **Selective mutism**: one month, *not the first month at school*
- **Separation anxiety**: four weeks (adults six months)
- **Tourette's**: movements *and* sounds, over a year, before **18**

**Always ask first**: is it the *age*, the *language*, the *hearing*, the *home*?`,
"Dry by five, clean by four.", "‘He does it on purpose’", `
Musa is six. He wets his bed four nights a week. His uncle hits him for it, ‘because he's lazy’.

*Age*: over five. *How often*: four times a week for a year. So it counts as enuresis. *Has he ever been dry?* Never for longer than a week. That's the harmless form, and it runs in families. (Had he been dry for a year and then begun again, you'd ask: what's happened? A move, a baby, diabetes, abuse?) *By day as well? Pain? Always thirsty?* No, but the clinic will test his urine.

Now the uncle. Don't lecture. ‘Did anyone in the family have this as a child?’ Silence. Then his mother, grinning: ‘Ask *him*.’ The uncle looks at his shoes. ‘Till I was nine.’

‘Then you know better than any of us what it's like to wake up in the morning.’

He never hit him for it again. *After that* came the plan: toilet before bed, less to drink in the evening, an alarm that rings at the first drops, praise for *helping* with the sheets, not for a dry bed. He can't control that. He can control the sheets.`, "DSM-5-TR; NICE CG111 on bed-wetting");
H("dev-moral", "law", "What may a child decide? South African law", `
- **Medical treatment**: from **12**, *if* mature enough (Children's Act, s 129). Operations: a parent must assist.
- **HIV test**: from **12**, or younger if mature enough (s 130)
- **Contraceptives**: from **12** (s 134)
- **Sexual acts**: **16**. Under **12** no one can consent: it's rape, always. Since 2015, 12 to 15-year-olds who agree *with each other* aren't prosecuted.
- **Of age**: **18** (s 17)

*Psychotherapy isn't named.* It's usually treated like medical treatment under s 129. Ask your supervisor or the HPCSA when in doubt.

**The law says what's permitted. It doesn't say what's good.** You need both.`,
"Twelve and ripe – sixteen – eighteen.", "She's thirteen, and alone", `
Lindiwe, 13, stands at the door after school. ‘Can I talk to you without my mother knowing?’

*First*, before she tells you anything: ‘Most of what you tell me stays here. There are three things I can't keep to myself: if you're in danger, if someone else is, or if somebody's hurting a child. Then I'll do something, and I'll tell *you* first.’

*Second*: is she old enough, and **ripe** enough? You ask, ‘Tell me in your own words what we're going to do here, and what might be difficult about it.’ She can. So she may consent. You write down *how* you tested that.

*Third*, and this isn't in the Act: that she *may* come alone doesn't mean that she *should* stay alone. ‘What would happen if your mother knew?’ ‘She'd be sad.’ ‘Only sad?’ ‘… and then she'd hug me.’

Two weeks later her mother is sitting there too. Lindiwe has fetched her herself. **The law gave her a door. It's for you to see to it that it leads home.**`, "Children's Act 38 of 2005; Criminal Law (Sexual Offences) Amendment Acts 32 of 2007 and 5 of 2015");
H("dev-adolescence", "assessment", "Talking with a teenager: HEADSS", `
From harmless to hard, always in this order:

- **H**ome: who lives there, who do you get on with?
- **E**ducation: school, favourite subject, marks *lately*
- **A**ctivities: friends, sport, what's on your phone?
- **D**rugs: ‘Many people of your age try things. Your friends? And you?’
- **S**exuality: ‘Is there somebody?’ *Ever against your will?*
- **S**uicide and mood: ‘Has it ever been so bad that you didn't want to live any more?’

And **S**afety: at home, on the way to school, online.

**Send the parents out for part of it.** Explain confidentiality *first*, in front of everyone.`,
"Begin with home, end with the hard things: H-E-A-D-S-S.", "Twenty minutes with someone who doesn't talk", `
Keanu, 16, hood up. His mother has done all the talking. You: ‘I always spend part of the time with young people alone. Is that all right?’ She goes out. He's surprised.

**H** ‘Who's there when you come home?’ ‘Nobody. My gran till she died.’ *(You keep that in mind.)* **E** ‘What subject don't you hate?’ The corner of his mouth twitches. ‘Art.’ **A** ‘What do you draw?’ He takes out his phone. Now the hood's halfway down. **D** ‘A lot of people your age smoke dagga. Your friends?’ ‘Yes.’ ‘You as well?’ ‘Weekends.’ Pause. ‘And before school.’ **S** ‘Is there somebody?’ ‘Was.’ **S** ‘That's a lot. Gran, and then her. Have you ever thought that you don't want to live any more?’

He looks at you for a long time. ‘You're the first person who's asked me that.’

If you'd begun with the last question, he'd have said ‘No’. *The order is the bridge.*`, "Goldenring & Rosen (2004); Klein, Goldenring & Adelman (2014)");
H("dev-adversity", "law", "When you must report", `
**A child**: abused, sexually abused, deliberately neglected. You *must* report if you conclude it **on reasonable grounds** (Children's Act, s 110). To a child protection organisation, Social Development or the police. *Form 22.*

**A sexual offence against a child**: anyone who *knows* of it must go to the **police**, at once (Act 32 of 2007, s 54).

**An older person** who's being abused: also a duty (Older Persons Act, s 26).

**An adult partner**: no duty. She decides. You help her to be safe.

You needn't *prove* it. You don't investigate. If you act in good faith, you're protected. **Your job isn't handed on by telling the school.**`,
"Reasonable grounds, not proof. *You*, not the headmaster.", "Tuesday, half past two", `
Amahle, 8, is drawing. ‘Uncle Joe plays the secret game with me.’

Your heart's pounding. Your voice stays as it was. ‘Tell me about it.’ (Not: ‘Did he touch you *there*?’ *Never put words into her mouth*, or a court can't use them later.) She says enough. You write it down **in her words**, with the date and time.

She asks, ‘Is it still a secret?’ Don't promise anything that you can't keep. ‘You were right to tell me. It isn't your fault. Some secrets mustn't be kept, because children have to be safe. I'm going to talk to somebody whose job it is. I'll tell you what happens.’

Then, *today*: police (Family Violence, Child Protection and Sexual Offences unit), Form 22, your supervisor. **Not** the uncle. **Not** a chat with the family first; he may live there.

At four o'clock the headmaster says, ‘Perhaps we should wait a bit? He's a church elder.’ ‘I understand that it's terrible. It's been reported.’`, "Children's Act 38 of 2005, s 110; Act 32 of 2007, s 54; Older Persons Act 13 of 2006, s 26. Childline 116");
H("dev-adult", "safety", "When love is dangerous", `
**Ask everybody, alone.** ‘Are you ever afraid of your partner?’

**Danger to life, if there is**

- a **gun** in the house
- **strangling**, ever, even once
- she's **leaving** or has just left him
- threats to kill her, *or himself*
- he controls everything, is jealous, follows her
- it's getting **more often or worse**
- violence in pregnancy, forced sex, a stepchild in the home

**Not** couple therapy. **Not** ‘Why don't you leave?’ *Leaving is the most dangerous time*; it needs a plan.

**Protection order**: Magistrate's Court, free, day and night. GBV Command Centre **0800 428 428**.`,
"Gun, grip on the throat, going: the three Gs.", "‘He only did it once’", `
Priya, 33, comes about her sleep. A scarf in February, at 34 degrees.

‘I ask everyone this: are you ever afraid at home?’ ‘Not *afraid*.’ ‘Has he ever put his hands round your neck?’ She touches the scarf. ‘Only once. Last week. He cried afterwards.’

You know the figure: among women who've been choked by their partner, the odds of later being *killed* by him were about **seven times** as high. You don't throw it at her. You say, slowly, ‘I'm worried about you. Someone who does that can kill, even if he cries afterwards. That's what the research says, and I want you to know it too.’

Also, *today to a doctor*: after strangling, damage to the blood vessels can show itself days later.

Then the plan. Who knows? Where would you go at night? Papers, money, medicines in a bag at your sister's. A word on the phone that means *come*. Which number, learnt by heart, not saved on a phone that he reads?

She isn't leaving him today. You don't persuade her. ‘You decide. And next Tuesday I'll be here.’`, "Campbell et al. (2003), 11 US cities; Glass et al. (2008): prior strangulation, OR 7.48 for completed homicide");
H("dev-ageing", "assessment", "Delirium, dementia or depression?", `
| | Delirium | Dementia | Depression |
|---|---|---|---|
| Begins | hours, days | years | weeks |
| Course | up and down | slowly down | constant, worse mornings |
| Attention | **gone** | good at first | slow |
| Says | nonsense | ‘I'm fine’ | ‘I can't do it’ |
| Do | **doctor today** | memory clinic | treat |

They can come together. **Delirium on top of dementia** is the commonest mix, and the one most often missed: ‘It's just her age.’

*Ask the family*: ‘Is she different **from last week**?’`,
"Hours, years, weeks.", "‘It's just her dementia’", `
Mrs Fourie, 82, has had Alzheimer's for four years. The home says, ‘She's got much worse. We need something to calm her.’

‘Since when?’ ‘Since Sunday.’ *Since Sunday.* Dementia doesn't do that.

You sit down with her. She's asleep, wakes, plucks at the blanket, says something about a train, sleeps again. An hour later the nurse finds her quite clear. ‘Please say the days of the week backwards.’ Last month she could do that. Today: ‘Sunday … Sunday … is it Sunday?’

*Acute. Fluctuating. Attention gone.* That's a **delirium**. You look for what's behind it with the nurse: is she drinking? (Glass full, untouched.) Going to the toilet? (Often, burning.) New tablets? (One for sleep, since Friday.)

Bladder infection, too little water and a sleeping tablet. The doctor treats the first, *stops* the third. Glasses on, hearing aid in, a clock where she can see it, her daughter by the bed.

On Friday she's teasing the nurse again. Had she been ‘calmed’, she might not have woken up.`, "Inouye et al. (1990); Sadock et al.");
H("dev-death", "people", "Grief, depression, or grief that stays", `
**Grief** comes in *waves*. In between one can laugh. The thought is: *I miss her.* The self stays whole.

**Depression** is *constant*. Nothing gives joy. The thought is: *I'm worthless.*

**Prolonged grief disorder**: longing or thoughts of the dead person nearly **every day**, and three more signs, still so after **12 months** (children: 6; ICD-11: 6 for all). About **one in ten** of the bereaved.

They can come together. *Don't* wait a year if there's depression or suicidal thinking.

**Never say**: ‘At least …’, ‘She's in a better place’, ‘Be strong.’ **Say her name.**`,
"Waves, or a flat grey sea?", "Fourteen months", `
Mr Mokoena, 61. His wife died fourteen months ago. ‘My children say that I need to get over it.’

‘What was her name?’ He wasn't expecting that. ‘Grace.’ ‘Tell me about Grace.’

He talks for ten minutes and laughs twice. *Waves.* So far: grief. You go on. ‘How is it now, in the evenings?’ He still lays two places. He hasn't been in the bedroom since; he sleeps on the sofa. He doesn't go to church any more, because *there* she's missing most. He says, ‘Half of me is in that grave.’ Every day. Fourteen months.

‘Do you ever think that you want to be with her?’ ‘Yes.’ ‘Would you do something to get there?’ ‘No. She'd be furious.’

It isn't depression: he doesn't think himself worthless. It's **grief that's got stuck**. It has a treatment of its own, which works better than one for depression: telling the story of the death, going to the places one avoids, talking *with* her, and at the same time taking up something of one's own again.

In week six he sleeps in the bed. In week nine he goes to Mass. He lays one place, and lights a candle by the other.`, "DSM-5-TR; ICD-11; Lundorff et al. (2017); Shear et al. (2016)");
/* ---------- PSY 202 ---------- */
H("pers-psychodynamic", "people", "Defences, from early to ripe", `
**Early**: *denial* (it isn't so) · *splitting* (angel or devil) · *projection* (you're angry, not I) · *acting out* (does it instead of feeling it)

**Middle**: *repression* (gone) · *displacement* (kicks the dog) · *reaction formation* (too friendly) · *rationalisation* (good reasons) · *intellectualisation* (a lecture instead of tears)

**Ripe**: *humour* · *sublimation* (makes something out of it) · *altruism* · *suppression* (‘not now, tonight’) · *anticipation*

**A defence protects.** Don't tear it down. First ask what would hurt without it.`,
"Not a lie, but a plaster. See what's bleeding before you pull.", "The lecture on cancer", `
Dr Pillay, 55, biologist. Diagnosis: pancreatic cancer. He explains to you, for twenty-five minutes, with drawings, how the cells divide.

*Intellectualisation*, you think. Quite right. And now? ‘I notice that you're talking about cells and not about your feelings.’ That's true. It's also a slap. He'd smile politely, and never come again.

What's it protecting? A man who has understood everything all his life is facing something that understanding doesn't help. So you honour it first: ‘You know that better than most people who have it.’ He nods. Quiet. ‘And knowing it so well: is that easier, or harder?’

He puts the pencil down. ‘Harder. I know the curve.’ Then he weeps.

The next session he draws again. That's fine. He now has **two** ways of being with it, and can choose. When he makes his first joke about his wig, you'll know: *he's moved up a floor.*`, "Vaillant (1992); A. Freud (1936); Perry (1990), Defense Mechanisms Rating Scales");
H("pers-neofreud", "treatment", "When something goes wrong between you", `
**Transference**: he sees his father in you. **Countertransference**: what it sets off in *you*. It's information, *and* it can mislead.

**A rupture shows itself in two ways**

- **He withdraws**: ‘Yes, that's true.’ Shorter answers, late, changes the subject
- **He attacks**: ‘This isn't doing anything’

**Repair, five steps**

1. *Notice it*, in yourself first
2. *Say it*, gently: ‘Something's just happened between us’
3. *Your own part*: ‘I think I was too quick’
4. *Ask* what it was like, and listen without defending
5. *Go on*, a little closer

**A repaired rupture is worth more than none.**`,
"Notice, name, my part, ask, go on.", "‘Yes. That's true.’", `
You've just said to Hannah, 29, ‘Perhaps you make yourself small so that nobody can hurt you?’ You were rather proud of the sentence.

‘Yes. That's true,’ she says. Then she looks at the clock.

Something's gone cold. You feel it in your stomach *first*. (1) You could carry on with your lovely interpretation. Instead: ‘May I stop for a moment? I have the feeling that I've just lost you.’ (2) ‘No, no, it's fine.’ (Of course.) ‘I think I explained you to yourself instead of listening. That can feel like being told off.’ (3)

Long silence. ‘My mother always knew what was the matter with me.’

There it is. *Transference*, real. But it wouldn't be out in the open if you hadn't first looked at **your** share of it. ‘And then I came along and knew it as well. What was that like just now?’ (4) ‘I thought: here we go again. Smile and nod.’ ‘Thank you for *not* nodding just now.’

She laughs. It's the first time she's said no to anybody in that room. (5) **That *was* the therapy.**`, "Safran & Muran (2000); Eubanks, Muran & Safran (2018)");
H("pers-humanistic", "treatment", "What Rogers asked for", `
Three attitudes:

1. **Empathy**: to see it as he does, *as if* you were he, never forgetting the ‘as if’
2. **Unconditional positive regard**: he needn't earn it. *Not*: everything he does is right.
3. **Congruence**: you're real. What you say and what you feel fit.

**Reflect on three floors**

- *Repeat*: ‘You're tired.’
- *Meaning*: ‘You've been carrying everybody.’
- *Unspoken feeling*: ‘And nobody asks who's carrying you.’

One floor deeper than he, **never three**. Two reflections for each question.`,
"With him, for him, as myself.", "The same sentence, three floors", `
‘I get up at five, I make lunch for all of them, then work, then my mother-in-law. And yesterday he asks why there's no milk.’

**Floor 0**: ‘Have you tried a shopping list?’ (She feels like a badly run household.)

**Floor 1**: ‘You have a lot to do.’ True. She nods. Nothing moves.

**Floor 2**: ‘You hold the whole house up, and what's noticed is the milk.’ She laughs bitterly. ‘*Exactly.*’

**Floor 3**: ‘… and you wonder whether anyone sees *you*.’ Her eyes fill.

**Floor 6**: ‘You felt unseen as a child as well.’ Perhaps right. Far too early. She says, ‘My childhood was fine,’ and you're back on the ground floor.

How do you know that you've hit the right floor? She says *‘exactly’*, or she goes quiet, or she goes on *by herself* and tells you something she didn't know she knew. If she says *‘yes, but’*, you were next to it. Try again. It isn't a mistake to miss. It's a mistake not to notice.`, "Rogers (1957); Elliott et al. (2018) on empathy and outcome");
H("pers-traits", "assessment", "OCEAN for the consulting room", `
- **O**penness: high: ideas, images, art. Low: clear steps, homework.
- **C**onscientiousness: high: watch for perfectionism. Low: small tasks, reminders.
- **E**xtraversion: low isn't an illness. Ask what gives him strength.
- **A**greeableness: high: *says yes to you as well*. Ask twice. Low: expect resistance, be direct.
- **N**euroticism: high: the strongest risk factor for anxiety and depression

**Roughly half** of the differences go with genes. Traits are stable, *not fixed*: they shift with age, and with therapy as well, above all N.

**A trait isn't a disorder.** That needs suffering, or life coming to a halt.`,
"The same treatment, five ways of wrapping it.", "One plan, two people", `
Both have panic. Both get exposure. It's the same treatment, and it *isn't*.

**Marlene**, very agreeable, very conscientious. ‘Yes, I did all the exercises.’ Lovely handwriting. Four weeks and nothing changes. You remember: *high A says yes*. ‘Many people find these exercises awful and do them with one eye shut. Which one did you find the most stupid?’ She blushes. ‘I had my tablet in my hand every time. I didn't want to disappoint you.’ *There's* the reason. Now you agree on something: in every session she has to tell you one thing that she didn't like.

**Riaan**, low A, low C. ‘This is nonsense, and I didn't do it.’ Refreshing. No sheets for him. You go out *with* him, now, into the lift. ‘Bet it goes up to at least eighty?’ ‘Bet it doesn't.’ It goes to seventy. He's grinning. He does it again the same evening, just to be right.

You didn't treat the *traits*. You **spoke their language**.`, "Costa & McCrae (1992); Roberts et al. (2017) on change through intervention");
H("pers-social-cognitive", "treatment", "Where ‘I can do it’ comes from", `
**Self-efficacy**: the belief that I can do *this*, *now*. Not self-esteem.

Four sources, the strongest first:

1. **Having done it** (mastery). Small enough to succeed, hard enough to count.
2. **Having seen someone like me do it**
3. **Hearing it from someone I believe.** Weak by itself.
4. **What my body says**: racing heart as ‘I'm ready’, not ‘I'm falling to pieces’

**So never begin with 3.** ‘You can do it!’ costs nothing and is worth about that much.

Ask, ‘**How sure are you, 0 to 10?**’ Under seven: make the step smaller.`,
"Done, seen, heard, felt. In that order.", "From ‘impossible’ to seven", `
Sipho, 20, first in his family at university, hasn't said a word in class since February. ‘I can't speak in front of people.’

‘How sure are you that you could put a question to the lecturer in front of everyone this week?’ ‘Zero.’ *Under seven: smaller.* ‘Go up to him afterwards and ask when the test is?’ ‘Four.’ ‘Send him an e-mail?’ ‘Nine.’ Too easy; it doesn't count. ‘Go with a friend, and *you* ask?’ He tests it inwardly. ‘Seven.’ **That's the one.**

He does it. (1) You don't ask, ‘How was it?’ but ‘**How did you manage that?**’ so that *he* takes the credit and not luck. Then you put him together with Ntsako, third year, same village, who used to be sick before every talk. (2) You explain that a pounding heart is petrol. (4) Only *now* do you say, ‘I think you're ready for the tutorial.’ (3) And now it's true.

In September he asks a question before 200 people. His voice shakes. *He asks it anyway.*`, "Bandura (1977, 1997)");
H("pers-african", "assessment", "Asking about culture", `
**Don't guess it from a surname. Ask.** Four doors:

1. **What is it?** ‘What do you call it? What would your grandmother call it?’
2. **Where does it come from?** ‘What do *you* think caused it? And your family?’
3. **What helps?** ‘What have you already tried? Healer, prophet, pastor, clinic?’ Without raising an eyebrow.
4. **What do you want now?** ‘From me? What are you worried I might do?’

**And one mirror**: what have *I* taken for granted?

*Persons are persons through others.* Ask who ought to be in the room, and who decides.`,
"Name, cause, help, hope.", "‘Thinking too much’", `
Mrs Chikowore, 50, from Zimbabwe. ‘*Kufungisisa*,’ she says. Thinking too much. The referral says ‘anxiety disorder’.

You could translate straight away. Instead, door one: ‘What happens when one thinks too much?’ ‘The heart gets hot. One can get ill in the head.’ Door two: ‘What do you think about?’ ‘My son. He's in Durban. He doesn't ring any more.’ Door three: ‘My sister prays with me. The healer gave me something. The clinic gave me something as well. I don't take them on the same day.’ (Aha. Good to know. *Because you didn't raise an eyebrow.*) Door four: ‘What are you afraid of here?’ ‘That you'll write down that I'm mad, and then I'll lose my papers.’

Now you know what no questionnaire would have told you. She has the symptoms of depression *and* a real worry. She calls it by a name which is in the DSM's own glossary. And she'd never have come again.

So you say, ‘Then let's treat the thinking-too-much. And let's find out how one finds a son.’`, "DSM-5-TR, Cultural Formulation Interview; Patel et al. (1995); Kleinman (1980)");
H("pers-whole", "assessment", "Personality disorders in ten lines", `
**A: strange**

- *Paranoid*: everyone's out to harm me
- *Schizoid*: I don't need anyone
- *Schizotypal*: odd, magical, lonely

**B: stormy**

- *Antisocial*: rules are for others
- *Borderline*: don't leave me
- *Histrionic*: look at me
- *Narcissistic*: admire me

**C: afraid**

- *Avoidant*: you'll reject me
- *Dependent*: I can't do it alone
- *Obsessive-compulsive*: there's one right way, mine

**Always**: from early adulthood on, *everywhere*, not only at the moment. **Never** diagnosed in the middle of a crisis. **ICD-11** asks above all: *how severe?*`,
"Strange, stormy, scared.", "Is it him, or is it the year?", `
A husband says, ‘My wife's a borderline. I read it.’ She: 38, shouts, cries, has twice packed her bags, sleeps three hours. ‘Unstable’ would fit.

You ask the one question that divides personality from everything else: **‘What was she like five years ago?’** ‘Quite different! Calm. Everybody came to her for advice.’

Then it isn't a personality disorder. That doesn't begin at 37. *Something has happened.* You ask her, alone. In March of last year there was a miscarriage at five months. No one in the family speaks of it. He thought that it would be better not to.

Now everything that had looked like ‘character’ reads differently: shouting (*do you see me?*), packing (*do you notice that I'm gone?*), not sleeping (*that's when I hear it*).

If you'd written ‘borderline’, it would have stood on every file from then on. **A personality disorder is a film, not a photograph.** If you've seen only one picture, write: ‘Not to be judged at present.’ That isn't weakness. It's precision.`, "DSM-5-TR; ICD-11 (severity and trait domains)");
});

/* By heart, year 2: social psychology (PSY 203) and willing, feeling, virtue (PHI 201) */
A.pack("heart", A => { const H = A.H;
H("soc-self", "assessment", "Borderline: five of nine", `
**Between me and you**: 1. panic at being left · 2. relationships between heaven and hell

**In me**: 3. who am I? · 4. moods that tip over within hours · 5. emptiness · 6. anger that floods

**What I do**: 7. impulsive in two fields (money, driving, drinking, food, sex) · 8. harms herself or threatens to end her life

**Under stress**: 9. suspicious, or unreal

**Bipolar or borderline?** *Days to weeks, without a reason, hardly any sleep and not tired*: bipolar. *Hours, set off by a person*: borderline. Both at once is possible.

**The outlook is good.** In a ten-year follow-up 93% were free of symptoms for at least two years. But only *half* also got work and friendships going: so work on that as well.`,
"Left, up-and-down, who, tipping, empty, angry, too much, harm, unreal: **nine**; five are enough.", "Three text messages", `
Friday, 16:58. ‘You're the only one who understands me.’ 17:20: ‘You're not answering.’ 17:45: ‘You're like all the others. Don't bother.’

Your stomach is in a knot. *That's countertransference.* It tells you what it's like inside her: heaven to hell in 47 minutes.

What do you *not* do? Answer at eleven at night with three paragraphs (then she'll learn that one has to shout). Nor be silent till Tuesday, hurt.

What had you agreed on *beforehand*? ‘I read messages until five. When it's burning, ring the crisis line, here's the number. I'll always answer on the next working day, and I won't go away.’ On Monday at nine you write, ‘I read your messages. Friday was bad. We'll look at it together tomorrow at ten.’

On Tuesday: ‘What happened between 16:58 and 17:20?’ She thinks for the first time about those 22 minutes. ‘I thought you'd read it and rolled your eyes.’ *There's* the hinge.

**Warm and predictable.** Neither alone is enough.`, "DSM-5-TR; Zanarini et al. (2010), 290 former inpatients");
H("soc-cognition", "assessment", "Traps in your own head", `
- **Anchoring**: the first impression, or the referral letter, sticks
- **Confirmation**: I ask only what fits
- **Availability**: last week I saw one like that
- **Base rate forgotten**: the rare thing is rare
- **It's his character** (attribution error): and what about his situation?
- **Overshadowing**: ‘It's just his autism.’ *He has appendicitis.*
- **I know it all along** (hindsight)

**Four antidotes**

1. Write down **three** possible explanations before you ask
2. **‘What speaks against it?’** Look for that.
3. What's *common* here?
4. Ask a colleague, *without* saying what you think`,
"What else could it be? What doesn't fit? What must I not miss?", "The letter had already decided", `
‘Please see this 23-year-old with ADHD.’ You read it, and from then on you see ADHD. He fidgets: yes! He loses the thread: yes! He's late: of course.

Then you remember, and write *three* down: ADHD, anxiety, something else (drugs, sleep, thyroid, trauma). And you ask what would speak *against* ADHD. ‘What were you like in Grade 3?’ ‘Quiet. Good marks. My teacher called me the professor.’ *Hm.* ADHD doesn't begin at 21. ‘And since when has it been like this?’ ‘Since second year.’ ‘What happened in second year?’

He looks at the floor. Hijacked in Sunnyside. Since then he can't concentrate, because he's always listening for who's behind him. He fidgets because he'd like to run. He's late because he takes the long way round.

That isn't ADHD. It's **PTSD**, and it needs something else. The doctor had written down honestly what he saw. *You* nearly wrote it down a second time.

The most dangerous sentence in a file is the first one.`, "Kahneman (2011); Croskerry (2003); Garb (1998)");
H("soc-attitudes", "treatment", "OARS, and the sound of change", `
- **O**pen questions: ‘What worries *you* about it?’
- **A**ffirm: something true. ‘You came, though you didn't want to.’
- **R**eflect: twice as often as you ask
- **S**ummarise: hand him a bouquet of *his own* reasons

**Listen for change talk**: *I'd like to … I could … because … I have to … I will … I'm going to … I've already …*

**When he defends the old way** (sustain talk): don't push. ‘One side of you wants to, the other doesn't.’

*The one who says the reasons is the one who's persuaded by them.* **So it mustn't be you.**`,
"If you're working harder than he is, you're rowing against him.", "‘Yes, but’, and what comes after it", `
Bongi, 41, diabetes, doesn't take her tablets.

*Round one.* ‘You know that you could lose your foot?’ ‘Yes, but they make me sick.’ ‘You could take them with food.’ ‘Yes, but I don't always have any.’ ‘Then talk to the clinic.’ ‘Yes, but there you wait all day.’ Three ‘yes, buts’. You're a pair of rams.

*Round two.* You lean back. ‘You've got good reasons not to take them.’ (Reflection. *Against* your own wish to push.) Silence. ‘Well, yes. But I can't leave it like this *either*.’ Listen! ‘Not like this.’ ‘My mother lost her foot. I pushed her round for four years.’ ‘You know what that's like, from behind the wheelchair.’ ‘I don't want my daughter to have to push *me*.’

**There it is.** Not your reason. Hers. You give it back to her: ‘The tablets make you ill, there's often nothing to eat, and the queue is long. *And* you don't want your daughter to have to push you. What do you make of that?’

‘I'll have to talk to somebody about the sick feeling.’`, "Miller & Rollnick (2023); Magill et al. (2018) on change talk");
H("core-social", "people", "Ten studies everybody expects you to know", `
- **Asch** 1951: one in three answers follows the wrong majority
- **Milgram** 1963: 26 of 40 went to the end
- **Festinger & Carlsmith** 1959: a dollar changes minds, twenty don't
- **Sherif** 1954: two camps, a common goal makes peace
- **Bandura** 1961: children copy what they see
- **Harlow** 1958: cloth rather than milk
- **Darley & Latané** 1968: the more bystanders, the less help
- **Tajfel** 1971: ‘us’ needs no reason
- **Loftus & Palmer** 1974: *smashed* or *hit?*
- **Watson & Rayner** 1920: little Albert

**Handle with care**: Zimbardo's prison (staged, coached) and Rosenhan's false patients (seriously doubted).`,
"Name, year, one sentence, one doubt.", "Milgram at the clinic", `
A young doctor writes a dose that's ten times too high. The nurse, twenty years in the job, sees it. She hesitates. She gives it.

Afterwards everybody asks, ‘How *could* she?’ You know Milgram, so you ask differently: ‘What made it so hard to say no?’ A white coat. Little time. ‘He must know.’ Step by step. No one beside her who hesitated as well.

*Now the other half, which is usually forgotten.* When, in another of Milgram's versions, two others refused first, only **4 of 40** went to the end. *One* person who says no gives the others their courage back.

So you don't recommend ‘more responsibility’. You recommend a **sentence**, practised aloud, for everybody, even the youngest: ‘Doctor, I'm worried about this dose. Please read it with me.’ And that somebody else, hearing it, comes to stand beside her.

A study learnt by heart isn't an exam answer. *It's a way of seeing that asks ‘What was the situation?’ before it asks ‘What sort of person?’*`, "Milgram (1963, 1974); Le Texier (2019) on Zimbardo; Cahalan (2019) on Rosenhan");
H("soc-groups", "treatment", "Why groups heal", `
**Yalom: eleven factors.** The ones to know first:

- **Universality**: *I'm not the only one*
- **Hope**: *she's further on than I am*
- **Belonging** (cohesion): what the alliance is in individual therapy
- **Giving** (altruism): *I can be of use*
- **Learning from each other**: *that's how I come across*
- and: information, letting out, imitating, social skills, the family anew, facing what can't be changed

**Stages** (Tuckman): *forming, storming, norming, performing, adjourning*

**Storm isn't a breakdown.** It means that they've begun to trust each other.`,
"Not alone, hope, belong, give, mirror.", "Session four", `
Eight women, all bereaved. Three sessions of politeness. In the fourth, Mrs Jacobs says, ‘With respect, *you* only lost your mother-in-law.’

Everybody freezes. You want to rescue. *(Storming. Right on time.)*

Instead: ‘Something important has just been said, and I think it hurt. Can we stay here a moment?’ Not ‘That wasn't nice.’ Silence. Then Mrs Sithole, quietly: ‘She brought me up. I had no one else.’ Mrs Jacobs puts her hand to her mouth. ‘I didn't know that.’ ‘Nobody asked.’

Now the thing begins that you can't do yourself, however clever you are. A third one says, ‘With me as well, nobody asks because he was *only* my ex-husband.’ (*Not the only one.*) A fourth pushes the tissues over. (*Giving.*) Mrs Jacobs says, ‘I always do that. I measure.’ (*That's how I come across.*)

You've said **two sentences**. In the next session they bring cake.

The leader of a group is more like a gardener than a doctor: he protects the space, and something grows that isn't his doing.`, "Yalom & Leszcz (2020); Tuckman (1965)");
H("soc-helping", "safety", "The first hour after a disaster", `
**Look – Listen – Link** (WHO)

- **Look**: is it safe? Who needs a doctor? Who's sitting there quite still?
- **Listen**: go to him, say who you are, ask *what he needs*. **Don't press him to tell.**
- **Link**: water, blanket, telephone, family, information, the next step

**Don't**

- make him go through it in detail (one-off *debriefing* doesn't prevent PTSD, and may harm)
- ‘I know how you feel’, ‘Everything'll be all right’, ‘You were lucky’
- promise what you can't keep

**Most people recover by themselves**, with people round them. Look again after *four weeks*.`,
"Blanket before couch.", "The taxi on the N1", `
Eleven dead, four alive. You've been called to the community hall because you're ‘the psychologist’. Forty people are screaming.

**Look.** The loudest one isn't the one who's worst off. In the corner sits a man who isn't moving. Blood on his shirt. *His?* You fetch the paramedic. (First the body.)

**Listen.** ‘My name is Dineo. I'm here to help. May I sit down?’ He nods. You don't ask what happened. ‘What do you need just now?’ After a long while: ‘My phone. My wife doesn't know that I'm alive.’ *That* is his most urgent psychological problem. You find a phone.

**Link.** He rings. He weeps. You stay sitting there. When his brother comes, you explain in three sentences: ‘It's normal if he doesn't sleep in the next few days, if he sees it, if he's jumpy. Don't leave him by himself, don't let him drown it in brandy, and let him talk when *he* wants to. If it isn't better in four weeks, come here.’ And you write down a name and a number.

You've done no therapy. **You found a phone.** That night it was exactly right.`, "WHO, War Trauma Foundation & World Vision (2011); Rose et al. (2002), Cochrane review of debriefing");
H("soc-aggression", "safety", "When someone's about to explode", `
**Before**: sit nearest the door. Know the alarm. Never alone in the building.

**Signs**: pacing, fists, jaw, louder, staring, *suddenly quiet*

**Then**

1. **Space**: two arm's lengths, at an angle, hands visible
2. **Voice**: lower and slower than his
3. **Name it**: ‘You're furious. I want to understand it.’
4. **Something he can choose**: ‘Sit here, or walk a bit outside?’
5. **A clear limit**: ‘I can't help you while you're holding that.’
6. **Go**, if it doesn't get better. *That isn't a failure.*

**Best predictor**: earlier violence. **Today's**: drink or drugs, threats, a weapon, a named person.

**Don't**: touch, argue, block the door, ‘Calm down!’`,
"Door, distance, deep voice, two choices.", "‘Where's my file?’", `
Mr Swart, 44, slams his hand on the counter. ‘Three hours! And now she says there's no file!’ The receptionist has gone white.

You come round the side, not from the front, stop two metres away. Hands open. You speak more quietly than he does, so that he has to get quieter to hear you. ‘Mr Swart. Three hours. I'd be furious too.’ (It's *true*; that's why it works.) ‘Don't talk to me like a madman!’ ‘No. I'd like to know what happened. In there it's quieter, or shall we go outside where there's air?’ **Two choices, both all right for you.** He looks at the door. ‘Outside.’

You leave the door open, tell your colleague where you are, stand so that *both* of you can get away. He walks up and down. You wait. After four minutes: ‘I've got to be at work at two. If I'm late again, I'm out.’

**That** was it. Not the file. You write him a note for his employer, and see him first.

If he'd picked up a chair: *go*, close the door, 10111. No conversation is worth your face.`, "NICE NG10; Richmond et al. (2012), Project BETA");
H("soc-relationships", "treatment", "Four horsemen and their antidotes", `
- **Criticism** (‘You always …’) → *start softly*: ‘I feel … about … I'd like …’
- **Contempt** (rolls her eyes) → *say what you value*. The most poisonous of the four.
- **Defence** (‘And you?’) → *own a small part of it*: ‘You're right about the milk’
- **Stonewalling** (silence, looks away) → *break*, at least 20 minutes, **and come back**

In stable couples there were about **five good moments to one bad**, *in the middle of a quarrel*.

**Before every couple therapy: see each one alone. Ask about violence and fear.** If there's fear, no couple therapy.`,
"Soft, value, own, pause.", "The dishwasher", `
**She**: ‘You *never* load it properly. You just don't care.’ (*Criticism.*) **He**: ‘Because you re-load it anyway.’ (*Defence.*) **She**, laughing: ‘Listen to him, the engineer.’ (*Contempt.*) **He** looks at his phone. (*Stonewalling.*) Eleven seconds, all four.

It isn't about the dishwasher. You stop it. ‘Mr Nel, what's your heart doing?’ He feels. ‘Racing.’ She's astonished: ‘I thought you *didn't care*!’ That's the first new piece of information in this marriage for years. He isn't cold. He's flooded.

‘Five minutes' break. Then again, but softly.’

**She**, haltingly: ‘When I come home and it's … I feel … as if I were alone in this house. I'd like you to … just ask me how my day was.’ **He** is silent. This time it's another silence. ‘I'm afraid of your day. If it was bad, it's my fault.’

They look at each other. No one has loaded a dishwasher.

(In the individual talk last week you'd asked each of them: ‘Are you ever afraid of him? Of her?’ Twice a clear no. *Only that is why* you're allowed to do this.)`, "Gottman & Silver (2015); Gottman & Levenson (1992). His claims to *predict* divorce are disputed");
H("soc-prejudice", "assessment", "Working with an interpreter", `
**Before**: five minutes together. ‘Everything's confidential. Please translate *everything*, even if it sounds strange. Don't tidy it up.’

**During**

- sit in a **triangle**; look at *him*, talk to *him*: ‘How are *you*?’, not ‘Ask him how he is’
- one or two sentences, then stop
- no proverbs, no jargon
- the interpreter says **I**, as he does

**After**: ‘What struck you? How are *you*?’

**Never**: a child. Not a relative, except in an emergency. Not the cleaner in passing.

*Eleven spoken official languages, and sign language. The mistake isn't his English. It's your isiZulu.*`,
"Before, triangle, short, I, after.", "What the daughter didn't translate", `
Mrs Mabaso, 57, speaks Xitsonga. Her daughter, 14, translates. ‘Does your mother ever think of not wanting to live any more?’ The girl speaks briefly. Her mother answers for a long time, weeping. The girl looks at the carpet. ‘She says no.’

*A long answer, a short ‘no’.* You stop it. ‘Thank you. You've helped me a lot. That was hard, and it isn't your job. I'm going to fetch someone.’

Half an hour later with Mr Maluleke, trained. Five minutes beforehand: ‘Word for word, even if it's terrible.’ The same question. The same tears. He says, in the first person: ‘*I* have thought of it every night since Christmas. I haven't told anybody, because my daughter sleeps next to me.’

Two hours later the girl is sitting in front of an ice cream with your colleague. She asks, ‘Is she going to die?’ She'd *known* it. She'd been carrying it for a week, and had tried to keep it from everyone, even from you.

**An untrained interpreter isn't half a help. Here she'd have been a second patient.**`, "HPCSA guidance on informed consent; Swartz & Kilian (2014) on interpreting in South African mental health care");
/* ---------- PHI 201 ---------- */
H("th-will", "law", "Can she decide this herself?", `
**Capacity: four things**

1. **Understand**: can she say it in her own words?
2. **Appreciate**: does she see that it concerns *her*?
3. **Weigh**: can she give reasons?
4. **Choose**: a choice, and does it hold until tomorrow?

- Everyone has it **until the opposite is shown**
- It's for *this* decision, *now*
- A foolish decision isn't incapacity
- First *help*: language, glasses, quiet, the right time of day

*Aquinas:* the will follows what the intellect shows it as good (ST I-II q. 9 a. 1). So test what she *sees*, not whether she agrees with you.`,
"Understand, see that it's me, weigh, choose.", "‘I'm not having the leg off’", `
Mrs Daniels, 71, gangrene. The surgeon: ‘She refuses. She must be confused. Please certify.’

You sit down by her bed. (Hearing aid in first.) **Understand**: ‘Tell me what the doctor said.’ ‘The foot's dead. If it stays on, the poison goes into the blood, and I die.’ **Appreciate**: ‘Do you believe that that will happen *to you*?’ ‘He's a good doctor. He'll be right.’ **Weigh**: ‘What speaks for you against it?’ ‘My husband had it off. He lay there for two years. I'm 71, I've been to Confession, and I want to go home to my own bed.’ **Choose**: you come back next morning. The same.

You write: ‘Mrs Daniels understands, appreciates, gives consistent reasons, has decided the same twice. **She has capacity.**’ The surgeon's angry.

*You* find it sad, too. You ask further: is it despair? Is she in pain? Does she think that she'd be a burden? One does have to ask that, out of love. But no illness has decided here. It was *she*.

*If she'd said, ‘It isn't dead, it's only asleep,’* then number 2 would have been missing.`, "Appelbaum (2007); National Health Act 61 of 2003, ss 6–8; ST I-II q. 9 a. 1");
H("th-act", "law", "Was he responsible? Sections 77 to 79", `
**Section 77: now.** Can he follow the trial? *Does he know what a judge is, and can he instruct his lawyer?*

**Section 78: then.** At the moment of the deed, because of a mental illness or intellectual disability,

- could he *not see* that it was wrong? **or**
- could he *not act* on what he saw?

**Section 79: how.** A panel; up to **30 days** in hospital.

**Diminished responsibility** (s 78(7)): guilty, but a lighter sentence.

*An illness by itself excuses nothing.* It has to have reached into **this** deed.

*Aquinas:* ignorance and passion lessen the will's share in the act (ST I-II q. 6 aa. 7–8).`,
"77 now, 78 then, 79 how. *Know* it, *steer* it.", "Two men, one deed", `
Two men have each set fire to a shed. Both have schizophrenia.

**Mr A** has heard for weeks that the neighbour is breeding poisonous children in his shed. He warns the police twice. Then he burns it down, stands beside it, and tells the officers, ‘Now they're safe.’ *Could he see that it was wrong?* No: in his world he was saving lives. The illness reached right into the deed. **Section 78.** He isn't sent to prison but to hospital.

**Mr B** hears voices as well. They comment on what he eats. The neighbour owes him 3,000 rand. He waits until it's dark, parks round the corner, wears gloves and says next day, ‘I was in Brits.’ *Ill?* Yes. *Did he see that it was wrong?* **The gloves say so.** Could he have held back? He was able to wait for three days. Responsible; the illness may still count when the sentence is passed.

The same diagnosis, the same fire. The court doesn't ask you, ‘Is he ill?’ It asks, ‘**What did his illness do in that minute?**’ And you say what you know, how surely, and where your knowledge ends. *The judge judges.*`, "Criminal Procedure Act 51 of 1977, ss 77–79; ST I-II q. 6");
H("th-passions", "soul", "The eleven passions", `
**Simply good or bad** (concupiscible)

| Good | Bad |
|---|---|
| love | hatred |
| desire | aversion |
| joy | sorrow |

**Hard to reach or to avoid** (irascible)

- *hard good*: **hope**, or **despair**
- *hard evil, still coming*: **daring**, or **fear**
- *hard evil, already here*: **anger**. It has no opposite.

3 + 3 + 2 + 2 + 1 = **11** (ST I-II q. 23 a. 4)

**Love comes first.** Behind every other passion ask: *what does he love?* (ST I-II q. 27 a. 4)

They are neither good nor bad in themselves. They become so through reason and will (ST I-II q. 24 a. 1).`,
"Three pairs, two pairs, and anger alone.", "What does he love?", `
Mr Botes, 48, foreman, sent because of ‘anger’. He shouted at an apprentice until the boy wept.

You could count to ten with him. Do that too. But first take Aquinas along. **Anger**: a hard evil, already there, and he thinks himself able to strike back. *What was the evil?* ‘He was standing under the load. Again!’ So before the anger there was **fear**. ‘What went through your head?’ He rubs his face. ‘Jannie.’ Nineteen, 2011, under a load. **Sorrow**, years old, never told to anyone. And beneath it? *Why does it hurt?* Because one can only mourn what one loves. ‘I like those boys,’ he says to the table.

Love, sorrow, fear, anger. The apprentice saw only the top one.

‘What would he have to know, in order to understand your shouting?’

On Monday he says to him, ‘I shouted because I once lost somebody there. I don't want to carry *you* out as well.’ The boy has never stood under it since.

**You didn't take the anger away from him. You gave it back its reason.**`, "ST I-II qq. 22–27, 46–48");
H("th-eleven", "soul", "Five remedies for sorrow", `
Aquinas, ST I-II q. 38:

1. **Something that gives joy** (a. 1): every pleasure is rest for a tired heart
2. **Weeping** (a. 2): what's shut in hurts more
3. **Friends who grieve with you** (a. 3): they carry part of it, *and* one sees that one is loved
4. **Looking at the truth** (a. 4): the greatest of joys
5. **Sleep and baths** (a. 5): the body belongs to it

**Today it's called**: behavioural activation · expressing feeling · social support · meaning and prayer · sleep and body

*For mourning and for a low mood. In severe depression they aren't enough by themselves: that needs treatment as well.*`,
"Joy, tears, friends, truth, sleep. One for each finger.", "A plan with five fingers", `
Zinhle, 24, engaged until last Thursday. Not ill, *sad*. She asks, ‘What am I supposed to do now?’

You hold up a hand. ‘An old teacher had five things. Which one's there already?’

**Tears**: ‘Enough of those.’ Good. **Friends**: ‘I haven't told anybody. I'm ashamed.’ *(There it is.)* **Joy**: ‘Nothing's any fun.’ ‘What *used to be*?’ ‘Swimming.’ **Sleep**: from three o'clock on. **Truth**: she looks at you. ‘What's true here?’ ‘What do you think?’ Long silence. ‘That he didn't do it because I'm not enough. That he was afraid.’ ‘And you?’ ‘I'm … still me.’

You don't prescribe anything. She chooses two for this week. *Tell Palesa.* *Swimming on Saturday, even if it's no fun.*

On Tuesday: Palesa had come at once, with a mattress, and stayed for three nights. ‘She cried *more than I did*.’ You think of article three: *seeing that one is loved*. And in the water, for ten minutes or so, she hadn't thought of him at all.

Seven hundred and fifty years old, that hand. Still works.`, "ST I-II q. 38 aa. 1–5");
H("th-habits", "treatment", "What does the behaviour bring him?", `
**Four functions: SEAT**

- **S**ensory: it feels good, or it numbs
- **E**scape: something unpleasant stops
- **A**ttention: somebody comes
- **T**angible: he gets something

**Then**

1. Write down **A – B – C** for a week
2. Which one is it? (*Often two*)
3. Teach something that **brings the same thing more easily**
4. Reward that at once; let the old one lead nowhere
5. Change what comes *before* it

*Never take away without giving.* Aquinas: a habit (*habitus*) isn't broken by willing, but through **acts of the other kind** (ST I-II q. 53 a. 1).`,
"Not ‘Why is he like that?’ but ‘What's it *for*?’", "The bite at eleven o'clock", `
Ayanda, 7, autism, hardly speaks. He bites his own hand, about eleven o'clock, nearly every day. At school they've tried: scolding, stickers, gloves.

You ask them to write it down for a week. **A**: maths, worksheet with many sums, the room's getting loud. **B**: bites. **C**: ‘Ayanda, go and calm down in the corner.’ *Every time.* The corner is quiet. No maths there.

Then it isn't naughtiness. It isn't ‘his autism’ either. It's a **sentence**, the only one he has: *‘Please, I can't any more.’* **Escape.** And it works brilliantly.

So he gets a better sentence. A red card on his desk. He puts it up: he may go into the corner for three minutes, *immediately, every time*, even if it's inconvenient. (If the card doesn't work faster than biting, he'll bite.) And at A: five sums, not twenty. Headphones on from a quarter to eleven.

Week one: 9 bites, 2 cards. Week three: 1 bite, 11 cards. Week eight: he raises the card, thinks about it, and puts it down again. He's done the sixth sum.`, "Carr & Durand (1985); ST I-II q. 53");
H("th-virtue", "soul", "Four virtues, and what they do at work", `
- **Prudence**: sees rightly what's to be done *here*. Take counsel, judge, **act**. (ST II-II q. 47 a. 8)
- **Justice**: gives everyone what's his. (ST II-II q. 58 a. 1)
- **Fortitude**: stands firm when it's hard. Its chief act isn't attacking but **enduring**. (ST II-II q. 123 a. 6)
- **Temperance**: lets desire serve what's good. (ST II-II q. 141)

**In the consulting room**: a good formulation · fees, records, waiting lists · staying when it's unbearable · not needing to be liked

**Above them**: faith, hope, *love*, which can't be earned.`,
"See, give, stand, hold back.", "One afternoon, four virtues", `
**14:00.** Mr Venter wants his report ‘a little friendlier’ for the court. He's paid; he's nice; you're tired. **Justice**: his daughter isn't sitting here. She has a right to the truth as well. ‘I'll write everything good that I saw. Not more.’

**15:00.** Ntombi tells you what was done to her. It takes fifty minutes. There's nothing that you could say. You'd like to tidy your desk, give a tip, look at the clock. **Fortitude** doesn't attack here. It *stays sitting*.

**16:00.** Pieter: ‘You're the best therapist I've ever had.’ It's lovely. It's also his third compliment, always just before the homework. **Temperance**: enjoy it, and *don't eat the whole box*. ‘Thank you. And the homework?’

**17:00.** A colleague: refer her or keep her? You've thought of six reasons for each. **Prudence** isn't thinking it over for ever. Aquinas says its proper act is to *command*. You ask someone, you weigh it up, and then you pick up the phone.

Virtue doesn't feel like virtue. It feels like *a quarter past four*.`, "ST II-II qq. 47, 58, 123, 141");
H("th-law-grace", "law", "Principles for a hard decision", `
**Four principles** (Beauchamp & Childress)

1. **Autonomy**: he decides
2. **Beneficence**: does it help?
3. **Non-maleficence**: does it harm?
4. **Justice**: is it fair, for others too?

**Below them, natural law** (ST I-II q. 94 a. 2): *do good and avoid evil*: life, family, truth, living together

**Double effect** (ST II-II q. 64 a. 7), four tests: the act isn't bad in itself · the bad effect isn't *wanted* · it isn't the *means* · there's enough reason

**Six steps**: facts → who's affected → law and code → principles → *ask someone* → decide, **write down why**`,
"Who, helps, harms, fair? And: would I tell my supervisor?", "Four principles, two of them quarrelling", `
Mr Ntuli, 36, HIV-positive for a month. His wife doesn't know. ‘You mustn't tell her.’

**Autonomy** and confidentiality: his secret. **Non-maleficence**: *her* life. They pull in opposite directions. A beginner grabs one of the two. You go through the six steps.

*Facts*: do they sleep together? Yes, without protection. Does he take his tablets? Since Monday. (Once the virus can no longer be detected he doesn't pass it on by sex; but that takes months.) *Is he afraid of her, or she of him?* *Law and code*: the HPCSA's guidelines describe this very situation. First counsel, urge him to tell her himself, offer to help. Only as a last resort, after warning him, may the health worker tell a partner who's *known and in danger*. *Principles*: the way that protects **both**. *Ask*: your supervisor, today.

‘What's the worst thing about telling her?’ ‘That she'll go.’ ‘And if she finds out some other way?’

You practise the sentence. On Thursday they're both sitting there. She weeps, she's furious. She's tested: *negative*. She's still there.`, "Beauchamp & Childress (2019); HPCSA Booklets 5 and 6; Rodger et al. (2019), PARTNER2; ST I-II q. 94, ST II-II q. 64");
});

/* By heart, year 3: psychopathology (PSY 301) */
A.pack("heart", A => { const H = A.H;
H("path-models", "assessment", "Six questions before every diagnosis", `
In this order, *every time*:

1. **Is it real?** (Is there something to gain by it? Rare. Ask yourself, don't accuse.)
2. **Is it a substance?** Drink, dagga, *tik*, caffeine, medicines, *or stopping them*
3. **Is it the body?** Thyroid, HIV, epilepsy, head injury …
4. **Which disorder fits best?** Start with the most *dangerous* and the most *treatable*
5. **Is it a reaction to something?** (Adjustment, grief)
6. **Is it an illness at all?** Or is it life?

**Without suffering or loss of functioning, no disorder.**`,
"Real, drug, body, which, why, whether.", "All six in five minutes", `
Chris, 27, ‘hears voices’. Go down the ladder.

**1.** Is there something to be gained? No court case, no grant. He's ashamed. *Real.* **2.** ‘What do you smoke, drink, swallow?’ ‘Dagga. Since I was sixteen. Every day since January.’ *Hold on to that.* ‘Have you ever heard them when you hadn't smoked for weeks?’ ‘I've never not smoked for weeks.’ So it stays open. **3.** Fever, fits, head injury? Fell off a roof in 2019, unconscious for ten minutes. *A letter to the doctor.* **4.** Voices that comment, for eight months, no longer washes, has dropped his studies. Schizophrenia is possible. **5.** Began before the break-up, not after it. **6.** He suffers. It *is* an illness.

What do you write? Not ‘schizophrenia’. You write: ‘Psychotic disorder; differential: due to cannabis, schizophrenia, medical cause to be excluded (head injury 2019).’

And you treat him **now**. A question mark in the diagnosis isn't a question mark over the help.`, "First, M.B., DSM-5-TR Handbook of Differential Diagnosis");
H("anx-what", "assessment", "Generalised anxiety disorder", `
**Worry** about *several* things, on more days than not, for **6 months**, **hard to stop**

and **three of six** (children: one):

- restless
- tired
- can't concentrate
- irritable
- tense muscles
- sleeps badly

**Two quick questions** (GAD-2): in the last two weeks, how often *nervous or on edge*? How often *unable to stop worrying*? Three or more points: ask further.

**Differs from**: *depression* looks back, worry looks **ahead**. *OCD*: strange, pushes in. *Worry*: ordinary, only too much of it.`,
"Six months, six signs, three are enough. *What if … what if … what if …*", "‘I'm just a worrier’", `
Mrs Reddy, 45, comes because of headaches. The neurologist found nothing. ‘I've always been a worrier.’

‘What was it today, on the way here?’ She laughs. ‘Whether I'd find parking. Whether you'd think I'm silly. Whether my son's wearing his jersey. Whether the lump on the dog …’ Four in ten minutes, and none of them has anything to do with the others. *That's* what sets it apart from a phobia, which always has the same address.

‘Can you stop it?’ ‘If I stop, something *will* happen.’ That's a sentence you'll need later. (She believes that worry protects.)

‘What does your body do?’ Shoulders up to her ears. Jaw. Tired, wakes at four. *Four of six.* Since when? ‘Since my first child.’ He's nineteen.

So: GAD. And the headache? A neck that has been carrying the world for nineteen years.

‘It isn't your character. It's something that can be treated.’ She looks at you as if you'd told her that one could have one's *height* treated.`, "DSM-5-TR; Kroenke et al. (2007) on the GAD-2");
H("anx-assess", "numbers", "How long must fear last?", `
- **Panic disorder**: attacks *out of the blue*, then **1 month** of fear of the next, or avoiding
- **Agoraphobia**: two of five (bus, open space, closed space, queue or crowd, alone outside); **6 months**
- **Social anxiety**: *‘They'll see it’*; **6 months**
- **Specific phobia**: **6 months**
- **Generalised**: **6 months**

**Panic attack**: four of thirteen signs, peak **within minutes**. An attack isn't yet a disorder.

**GAD-7**: 0–21; **5, 10, 15** = mild, moderate, severe. **From 10**: look closely (finds 89%, clears 82%).`,
"Panic one month, everything else six. GAD-7: five, ten, fifteen.", "What is she afraid *of*?", `
Four people don't go to Menlyn any more. Same shopping centre, same avoidance. You ask each one the same question: ‘**What would happen if you did go?**’

**Anna**: ‘My heart would race and I'd die.’ She's afraid of *her own body*. **Panic.**

**Ben**: ‘If something happened, I wouldn't get out.’ He's afraid of *not getting away*. **Agoraphobia.** He sits by the door in church, too.

**Carla**: ‘Everybody would see that I'm sweating.’ She's afraid of *eyes*. **Social anxiety.** At six in the morning, when no one's there, she goes gladly.

**Dumisani**: ‘Where they had me with the gun was in the parking garage, level P3.’ He's afraid of *something that did happen*. **PTSD.**

One avoidance, four fears, **four exposures**: racing on the spot until the heart pounds; staying right in the middle; sweating on purpose; telling the story of P3.

If you'd only written ‘avoids shopping centres’, you'd have sent all four up the escalator. For one of them it would have been right.`, "DSM-5-TR; Spitzer et al. (2006) on the GAD-7");
H("path-ocd", "assessment", "OCD: the circle", `
**Obsession** (forces itself on me, *I don't want it*) → **anxiety** → **compulsion** (I must) → short relief → *and it comes back stronger*

**Disorder**: more than **an hour a day**, or real suffering

**The four big ones**: dirt and washing · doubt and checking · order and symmetry · *forbidden thoughts* (harm, sex, blasphemy)

**The most important sentence you'll say**: *‘Nearly everybody has thoughts like that. Yours frighten you **because** they go against what you love.’*

**Treatment**: exposure **and not doing the ritual** (ERP). **Don't reassure.** The Y-BOCS (0–40) counts: from **16** at least moderate.`,
"Thought, fright, ritual, relief: round and round. Cut it at the ritual.", "The mother and the knife", `
She doesn't say it until the last five minutes. ‘I've got to tell you something, and then you'll take my child away.’ Her baby is four months old. When she's chopping onions, a picture comes: she stabs him.

A beginner takes fright and rings child protection. *You* ask four things. ‘What's it like when the picture comes?’ ‘**Terrible.** I'm sick.’ ‘Do you *want* it?’ ‘No!’ ‘What do you do then?’ ‘I've put all the knives in the car. I don't bath him any more. I ask my husband ten times a day whether I'm dangerous.’ ‘Do you hear voices? Do you think that there's something wrong with him?’ ‘No. He's *perfect*.’

*Unwanted. Horrifies her. Avoids it. No psychosis.* That's **OCD**. The mother in danger is a different one: the one who tells you calmly that he's better off with God.

‘I'm not going to take him away from you. You have an illness that seizes what one loves *most*. Dangerous people don't put knives in the car.’

She cries for ten minutes. In week three the bread knife is back in the drawer. In week seven she chops onions, *with him on her arm*.`, "DSM-5-TR; Goodman et al. (1989); NICE CG31. Fairbrother & Woody (2008) on new mothers");
H("ptsd-what", "assessment", "PTSD: 1–1–2–2", `
After something with **death, serious injury or sexual violence** (lived through, witnessed, heard of a close person, or through work)

- **1** *it comes back*: pictures, nightmares, flashback
- **1** *stays away*: places, thoughts
- **2** *thoughts and mood*: ‘it was my fault’, numb, a stranger to others
- **2** *on guard*: jumpy, irritable, sleepless, reckless

for more than **1 month**

- **3 days to 1 month**: *acute stress disorder*
- **ICD-11, complex PTSD**: *plus* feelings out of control, ‘I'm worthless’, can't be close to anyone

**PCL-5**: 20 questions; from about **31–33** look closely.`,
"One, one, two, two; one month. *Comes, avoids, darkens, watches.*", "‘It was years ago’", `
Mr Dlamini, 39, security guard. Sent because of ‘aggression and drinking’. ‘Nothing's wrong with me. It was in 2021.’

‘What was in 2021?’ Hands on his knees. ‘Cash-in-transit. My partner.’ That's all.

You don't ask for the story. *Not yet.* You ask after today. ‘Does it come by itself?’ ‘When a white Polo's behind me.’ **1.** ‘What don't you do any more?’ ‘Drive on the R21. Football; Themba and I used to go.’ **1.** ‘What do you say to yourself about it?’ ‘I was at the *wheel*.’ *Guilt.* ‘And at home?’ ‘My daughter dances for me, and I feel nothing.’ *Numb.* **2.** ‘At night?’ Sits where he can see the door. Threw his wife out of bed when she touched him in his sleep. **2.**

1–1–2–2. For four years. The drinking? ‘Then I sleep.’ So it isn't a second illness. It's his *medicine*, and a bad one.

‘You aren't aggressive, Mr Dlamini. **You're still on duty.**’

He's silent for so long that you hear the tap. ‘How does one clock off?’ And *that* is the therapy.`, "DSM-5-TR; ICD-11; Blevins et al. (2015) on the PCL-5");
H("path-dissociative", "treatment", "When someone drifts away: bring him back", `
**You notice it**: stares, doesn't blink, voice far away, doesn't answer, suddenly like a child

**Then**

1. **Your voice**: his name, calm, a little louder. ‘You're here with me. It's Tuesday. You're safe.’
2. **His feet**: press them on the floor
3. **5–4–3–2–1**: five things you see, four you feel, three you hear, two you smell, one you taste
4. **Move**: stand up, a drink of water, open the window
5. **Only talk about it afterwards.** ‘What was the last thing you noticed?’

**Don't touch** without asking. **Don't go on** with the story of the trauma.

*Also possible*: absence seizure, low blood sugar. If it's new, a doctor.`,
"Name, feet, five senses, move.", "She's no longer in the room", `
Naledi, 26, is talking about her stepfather. In the middle of a word she stops. Her eyes stay open. Her hands go white.

You've stopped listening to the content. ‘Naledi.’ Nothing. A little louder, no softer: ‘**Naledi. It's Thandi. You're in my office in Hatfield. It's Thursday, it's ten past three, and he isn't here.**’ An eyelid. ‘Press your feet into the floor. Harder. Do you feel the carpet?’ A nod, from far off. ‘What *colour* is it?’ ‘… Green.’ ‘What else is green?’ ‘The … plant.’ ‘Tell me three more things that you can see.’

It takes four minutes. Then she shivers. ‘I was on the ceiling.’

‘You went where it was safe. As a child that was *clever*. Today we don't need it any more, and we'll practise how you get back.’ You don't go on with her stepfather today. You practise it, five times, till she can bring *herself* back. She gets a small smooth stone for her pocket.

**You mustn't open a door that she can't yet shut herself.** *First* the way back. *Then* the way in.`, "ISSTD (2011) guidelines; NICE NG116; DSM-5-TR");
H("dep-what", "assessment", "Depression: five of nine, two weeks", `
**One of these two must be there**: *low mood* or *no joy*

and altogether **five of nine**, nearly every day, for **2 weeks**:

**S**leep · **I**nterest · **G**uilt · **E**nergy · **C**oncentration · **A**ppetite · **P**sychomotor (slow or restless) · **S**uicidal thoughts · and **mood**

**Every time, four more questions**

- Ever the *opposite*? (**mania!**)
- *Voices, strange beliefs*?
- *Drink, medicines, thyroid*?
- **Does she want to live?**

**Persistent depression**: 2 years (children: 1).`,
"SIG E CAPS, and mood.", "‘I'm not sad. I'm nothing’", `
Busi, 34. ‘Are you sad?’ ‘No.’ A beginner crosses out depression. You remember: *or no joy*. ‘What did you enjoy a year ago?’ ‘Singing.’ ‘And now?’ ‘I stand there and move my mouth.’

*That's one of the two.* On we go. **S** awake from three. **G** ‘I'm a bad mother.’ **E** hanging out the washing takes the whole morning. **C** reads the same line of the Bible four times. **A** her skirt's loose. **P** you notice that she waits three seconds before each answer. That makes **seven**, since August.

And now the four questions, *even though it's already clear*. ‘Was there ever a time when you were the opposite? Hardly slept, lots of ideas, and others found it *too much*?’ She smiles for the first time. ‘In 2019. I opened three shops. In two weeks.’

Three shops in two weeks. **It isn't depression. It's bipolar disorder**, on its dark side. With an antidepressant alone it could have tipped over in November.

One question. It takes nine seconds. *It's the most expensive question that one can forget.*`, "DSM-5-TR; NICE NG222, CG185");
H("dep-assess", "numbers", "PHQ-9", `
Nine questions, two weeks, 0 to 3 each: **0–27**

- **5** mild · **10** moderate · **15** moderately severe · **20** severe

**From 10** look closely: finds about **88 of 100** who have a depression, and clears about **85 of 100** who don't

**Always read question 9.** More than nought: *talk, today*.

- It measures *how much*, not *why*
- With physical illness the score is higher without a depression
- **Five points less** is a change that counts
- Every two to four weeks: **it shows you early that it isn't working**`,
"5 – 10 – 15 – 20, and *always* number nine.", "The curve that didn't bend", `
Mr Louw, polite, praises you. ‘It's going better, thank you.’

If you only listened to him, you'd be content. But he fills in the sheet every second Tuesday. **19, 18, 19, 18.** You put it beside him. ‘You say that it's going better. The sheet says that nothing's moved. Which of the two shall I believe?’

He looks at it for a long time. ‘The sheet.’ Pause. ‘I didn't want to disappoint you. You go to so much trouble.’

That alone was worth the paper. What now? Not ‘Give it time.’ After six weeks without movement one *changes something*. You look: does he do the exercises? (No, ‘too tired’.) Is the diagnosis right? Does he sleep? *Snores, stops breathing, says his wife.* Sleep clinic. The doctor about medication as well.

Eight weeks later: 18, 14, **9**, 7.

He'd have gone on saying, ‘It's going better, thank you.’ Until one day he'd have stopped coming, and you'd have thought he was well.

*Kindness isn't a result.* Measure, and look at it **together**.`, "Levis et al. (2019), 58 studies, N = 17,357; Kroenke et al. (2001)");
H("path-suicide", "safety", "Asking about suicide, and the plan for safety", `
**Ask, step by step**

1. ‘Do you sometimes wish you were dead?’
2. ‘Do you think of **ending your life**?’
3. ‘Have you thought about how?’ *Is it within reach?*
4. ‘Do you intend to do it? When?’
5. ‘Have you ever tried?’
6. ‘**What's kept you alive so far?**’

**Safety plan, on paper, in his words**

1. My warning signs
2. What I can do myself
3. People and places that distract me
4. Whom I tell
5. Professionals and the crisis line: **0800 567 567**
6. **Making the surroundings safe**

*Not* a ‘contract’. *Not* risk in percent: nobody can predict it.`,
"Wish, thought, how, will, before, *why not*. Then six lines on paper.", "Six lines", `
Tumi, 22. Yes, he wishes he were dead. Yes, he's thought of it. He knows how; it's at home. Does he intend to? ‘Not today.’ Before? Once, at seventeen. **What's kept him alive?** ‘My little brother. Who'd fetch him from school?’

You take a sheet of paper. *He* writes.

**1.** ‘I stop answering messages.’ **2.** ‘Shower. The playlist.’ **3.** ‘The court at Sunnyside. I don't have to talk there.’ **4.** ‘Aunt Joyce.’ ‘Does she know that she's on the list?’ ‘No.’ ‘Shall we ring her, now?’ **5.** Your number, the crisis line, casualty. He saves them while you watch. **6.** Aunt Joyce fetches it this afternoon, and keeps it. You wait until she sends you a message: *Done.*

‘When do we see each other?’ Not in a fortnight. *Tomorrow.* And you ring on Friday, even if everything's fine.

In a study with 1,640 people (compared, not randomised) those who got a plan on paper **and a phone call afterwards** showed suicidal behaviour about 45% less often in the next six months.

In March he shows you the sheet. Quite soft from being folded. ‘Number three,’ he says. ‘It was nearly always number three.’`, "Posner et al. (2011); Stanley & Brown (2012); Stanley et al. (2018). If this touches you yourself: SADAG 0800 567 567, day and night");
H("bp-what", "assessment", "Mania and hypomania", `
**High *or* irritable, and full of energy**, plus **three of seven** (four if only irritable): **DIG FAST**

- **D**istractible
- **I**mpulsive: money, sex, driving
- **G**randiose
- **F**light of ideas
- **A**ctive
- **S**leeps little, *and isn't tired*
- **T**alks and talks

- **Mania**: **1 week**, or any length *if she has to go to hospital*, or is psychotic → **bipolar I**
- **Hypomania**: **4 days**, noticed by others, life doesn't collapse; plus depression → **bipolar II**

*The most important question goes to the **family**.*`,
"DIG FAST. Seven days or four. *Not tired* is the giveaway.", "‘At last I'm myself’", `
Nadia, 29, radiant. ‘I've never felt better!’ She's talking about a foundation for orphans, an app, a book. In between she compliments your shoes, sees the bird, remembers a song. You notice that you're smiling and can't get a word in. *(Note that. It's a finding.)*

‘How much did you sleep last night?’ ‘Three hours. I don't *need* it any more!’ Not: *I can't.* **Don't need.**

‘Who's a little worried about you?’ (Not ‘Is anyone worried?’) ‘My sister. She's jealous.’ ‘May I ring her? With you here?’

The sister: ‘She's given notice on her flat. She's ordered 400 T-shirts. She drove to Durban at night because of an idea. Since *Friday week*.’ Ten days. D, I, G, F, A, S, T: *seven out of seven*. And Nadia feels wonderful.

That's what's hard: she isn't suffering, and she's in danger. You don't argue about the app. ‘You have a hundred ideas. I'm afraid that your *body* won't keep up. Would you let a doctor look at your sleep, today?’ To sleep she can say yes. To ‘mania’ never.

And quietly, with her sister: *bank card, car keys.*`, "DSM-5-TR; NICE CG185");
H("path-schizophrenia", "numbers", "Psychosis by the clock", `
**Two of five**, *one of them from the first three*: **delusions · hallucinations · disordered speech** · odd behaviour or catatonia · negative signs

- **1 day to 1 month**: brief psychotic disorder
- **1 to 6 months**: schizophreniform
- **6 months** and longer, one of them full-blown: **schizophrenia**
- *plus mood episodes*, and two weeks of psychosis *without* them: **schizoaffective**
- psychosis *only* during the mood episode: depression or mania **with psychotic features**

**Every month untreated counts.** First episode: *urgently* to a doctor.

**Negative signs aren't laziness.**`,
"One day, one month, six months.", "‘He's become lazy’", `
A father, tired. ‘Kagiso's 20. He used to be top of the class. For a year he's been lying on his bed. He doesn't wash. I've shouted, I've cut off his airtime. He's become lazy.’

Kagiso sits there. Answers in one word. His face doesn't move. You ask about voices, and he looks briefly at the wall. ‘Sometimes.’ ‘What do they say?’ ‘What I'm doing.’ *Since when?* His mother: ‘Since Easter he puts foil over the plug sockets.’

*Voices, a delusion; speaks little, washes little, wants nothing.* Easter, nine months. Before that a year of slow withdrawal. **Six months and more.** You already know where that's pointing. You write: ‘Urgent: first psychosis, about nine months untreated.’ Doctor, *this week*.

Then the father. That's the harder half. ‘Mr Motaung, you did what one does with someone who's lazy. He isn't lazy. **The motor that makes one *want* something is ill.** Shouting's no use on a motor.’

He says nothing for a long time. ‘I took his airtime away.’ ‘You didn't know. Now you do.’ He puts his hand on his son's knee. Kagiso doesn't take his knee away.`, "DSM-5-TR; Howes et al. (2021) on duration of untreated psychosis");
H("path-personality", "assessment", "Antisocial isn't the same as psychopathic", `
**Antisocial personality disorder**: what he *does*. From **18**, with conduct disorder **before 15**; three of seven: breaks the law, lies, impulsive, fights, reckless, irresponsible, no remorse.

**Psychopathy**: what he's *like*. Charm without warmth, no fear, no guilt, uses people. **PCL-R**: 20 items, 0–40; from **30** (in Europe often 25). Only trained people, only with *file* and interview.

- Around **half** of male prisoners have the first. Far fewer have the second.
- Not every psychopath is a criminal. **Most criminals aren't psychopaths.**
- *Untreatable* is too strong. Programmes for young people help some.

**Lack of feeling isn't lack of responsibility.**`,
"Does and is. *Eighteen, fifteen, three of seven.*", "Two men in the same cell", `
**Vusi**, 28. Robbery, assault, first arrested at 13. Lies, flares up, has three children by three women. You ask about the shopkeeper. He looks away. ‘I dream about it. He had a photo of his kids on the till.’ His mother's name is tattooed on his arm.

**Lance**, 41. Fraud. Beautiful manners. After ten minutes you think, *what a nice man, he doesn't belong here*. (*Note that!*) You ask about the old lady who lost her pension. ‘She was lonely. I gave her six lovely months. In a way it was a bargain.’ He smiles. You feel cold at the back of your neck.

Both fulfil the criteria for **antisocial personality disorder**. Only the second makes you think of **psychopathy**. For Vusi: trauma, anger, drink, work. He has *something that one can appeal to*. For Lance: clear limits, checking what he says against the file, *and a colleague who asks you how you're doing*.

You don't write ‘He's a psychopath.’ You write what you measured, with what, and how sure you are. In a South African court that word weighs years.

And neither of them is *only* that.`, "DSM-5-TR; Hare (2003); Fazel & Danesh (2002), 62 surveys of prisoners");
H("path-eating", "safety", "Eating disorders: which one, and when it's dangerous", `
- **Anorexia**: eats too little, too light, *terrified of gaining*, sees her body wrongly
- **Bulimia**: loses control **and makes up for it**; once a week, for 3 months; *often normal weight*
- **Binge-eating disorder**: loses control, **doesn't make up for it**, is ashamed; once a week, 3 months
- **ARFID**: avoids food *without* fear of getting fat

**To a doctor today**: faints · chest pain or irregular heartbeat · very cold, very slow pulse · weak muscles · drinks nothing · vomits blood · suicidal thoughts

**The first proper meals after starving are dangerous too** (refeeding): only with medical care.

*You can't see it by looking.* Don't talk about weight. Talk about *her*.`,
"Too little; too much and undone; too much and not undone.", "A sentence that lets her stay", `
Carmen, 19, head girl, scholarship. Her mother: ‘She looks so well now! Everybody says so.’ Carmen pulls her sleeves over her hands.

You send her mother out. You *don't* say, ‘You've lost weight’ (she'd hear: *it's working*), nor ‘You look healthy’ (*fat*). You say, ‘It looks as if something's taking up a great deal of room in your head. How much of the day?’

She's astonished. No one's ever asked that. ‘… Ninety per cent.’ ‘And what fits into the other ten?’ She begins to cry.

‘Have you fainted lately? Your heart?’ Twice, in the shower. *That decides it.* ‘I'm glad you told me. That can be dangerous, even if one looks quite well. A doctor has to look at your heart and your blood, **today**. I'll ring, and then we'll go on talking.’

‘You won't tell me that I just have to eat?’ ‘No. If it were as easy as that, you'd have done it long ago.’

What she needs next is a *team*: doctor, dietitian, therapist, family. You're one of them. Not the only one. That relieves her, too.`, "DSM-5-TR; NICE NG69; Royal College of Psychiatrists (2022), CR233");
H("path-somatic", "treatment", "What to say when no cause is found", `
**Never**: ‘There's nothing wrong with you.’ ‘It's only stress.’ ‘It's in your head.’

**Instead, four sentences**

1. ‘**The pain is real.** You aren't imagining it.’
2. ‘The *instrument* is sound. The **alarm** is set too sensitively.’
3. ‘It happens often, and we know what to do.’
4. ‘What's it like living with it?’

**Then**: one doctor, *regular* appointments (not only when it's bad) · move a little every day · fewer tests · what would you do again if it were less?

**Functional seizures and paralysis** are diagnosed by *positive signs*, not because nothing was found. About one in five with functional seizures *also* has epilepsy.`,
"Real – alarm – common – and now?", "The eighth specialist", `
Mrs Kruger, 52, a carrier bag full of X-rays. Seven doctors. ‘Now they're sending me to the *psychologist*. So they think that I'm mad.’

*First sentence.* ‘They haven't sent you to me because the pain isn't real, but because it's been real for *six years*, and that wears anybody out.’ She puts the bag down.

*Second.* ‘Have you ever had a car alarm that went off when a cat walked past? The car's fine. The alarm's fine too, it works. It's only set too fine. After your operation in 2019 there was real danger. The alarm learnt that. It hasn't noticed that it's over.’ ‘So I'm the cat?’ ‘You're the owner. And we're going to learn how to set it.’

She laughs. *It's the first time in this room that it's hurt less, and she notices it herself.*

*Third and fourth.* ‘What would you do if it were half as bad?’ ‘Dance. We used to.’ So the first exercise is: one song, in the kitchen, Wednesday. **Not until it doesn't hurt. While it does.**

And you ring doctor number eight: ‘Please see her once a month, *even when she's well*.’`, "DSM-5-TR; Stone, J. et al. (2005); Kutlubaev et al. (2018): 22% of people with functional seizures also had epilepsy");
H("path-substance", "medicine", "When drinking is an illness, and when stopping is dangerous", `
**Eleven signs in twelve months**: 2–3 mild, 4–5 moderate, **6+ severe**

*Control* (more than planned, can't stop, takes up time, craving) · *Life* (duties, quarrels, gives things up) · *Risk* (dangerous situations, goes on in spite of harm) · *Body* (needs more, withdrawal)

**AUDIT**: 0–40, from **8** look closely

**Alcohol withdrawal**

- **6–24 hours**: trembling, sweating
- **12–48 hours**: *fits*
- **48–96 hours**: **delirium tremens**: confused, sees things, fever. *Can kill.*

**Never let someone who trembles in the morning stop from one day to the next.** The same goes for *benzodiazepines*. **Opioids after a break: the old dose can kill.**`,
"Two, four, six. And: *trembling – fits – delirium*, one day after another.", "‘I stopped yesterday!’", `
Mr Oosthuizen, 51, proud. ‘You'll be pleased with me. I poured it all down the drain. Yesterday morning.’

You *are* pleased. And alarmed. ‘How much was it?’ ‘A bottle of brandy.’ ‘A week?’ He laughs. ‘A day.’ You look at his hands. He's put them under his thighs.

*Twenty-six hours.* You count. The fits come between twelve and forty-eight. The delirium after that. He lives alone.

‘Mr Oosthuizen, that was brave. **And now I need you to go to hospital with me today.**’ ‘But I've *stopped*!’ ‘That's just it. Your brain has been pushing against the brandy for fifteen years. Now the brandy's gone, and it's still pushing. With you that can cause a fit tonight. With medicines and vitamin B1 it takes about a week, and you sleep through most of it.’

‘And if I have just a little one?’ Good question. ‘Don't stop by yourself, and don't drink more. We're driving *now*.’

He rings on day nine. ‘They say I'd have died.’ You say, ‘They say that you're in Ward 4 and you're bored. That's the best news of the week.’

*Then* comes therapy.`, "DSM-5-TR; Saunders et al. (1993); Schuckit (2014)");
H("path-neurocog", "assessment", "What goes first in dementia?", `
- **Alzheimer's**: *new things*. Asks the same question again, gets lost. Slowly.
- **Vascular**: *speed and planning*. In steps, after strokes.
- **Lewy bodies**: *sees* people or animals, good and bad days, stiff, fights in his dreams. **Antipsychotics can kill him.**
- **Frontotemporal**: *manners or words*. Often before 65. Memory good.
- **HIV**: slow, forgetful, clumsy. *Treatable.*

**What can be reversed, look for it first**: thyroid, B12, depression, medicines, alcohol, fluid on the brain, bleeding after a fall, syphilis

**Delirium (CAM)**: sudden and fluctuating **+** inattentive **+** *either* muddled *or* not properly awake`,
"Memory, speed, visions, manners.", "The vicar who swore", `
The Reverend Hartley, 58, parish priest, loved by everyone. For a year he's been telling jokes at funerals. In July he took a chocolate from a child's hand and ate it. The bishop suspects drink. His wife suspects another woman. The doctor writes ‘burn-out’ and sends him to you.

*Memory*: five words, recalls five. *Clock*: perfect. MoCA 27. Everyone's relieved. **You aren't.** ‘Mrs Hartley, what would he have said about the chocolate three years ago?’ She begins to cry. ‘He'd have *died* of shame.’ And now? He's sitting there and drumming on the table. He smiles. He's noticed that she's crying, *and it doesn't reach him*.

*Under 65. Manners first. Feeling for others gone. Memory good.* **Frontotemporal dementia.** It's to be found not in the score but in what's missing from his face.

It isn't drink, it isn't adultery, *it isn't sin*. You say that to her. It's terrible news. She says, ‘Thank God,’ and is shocked at herself. ‘I thought that he'd stopped loving me.’

He goes to the neurologist. She gets the number of a group. And the bishop gets a telephone call.`, "DSM-5-TR; McKeith et al. (2017); Rascovsky et al. (2011); Inouye et al. (1990)");
});

/* By heart, year 3: child psychopathology (PSY 305) and psychotherapy (PSY 302) */
A.pack("heart", A => { const H = A.H;
H("dev-psychopath", "numbers", "When does it begin?", `
Of everyone who's ever mentally ill, it began

- in **one in three** before **14**
- in **nearly half** before **18**
- in **six in ten** before **25**

The commonest age is **14½**.

**Half of them have fallen ill by about …**

- ADHD, autism and the like: **12**
- anxiety: **17** · eating disorders: **18** · OCD: **19**
- schizophrenia, addiction, personality: **25**
- depression, bipolar: **31**

*So anything that begins for the first time at 60 is the body until shown otherwise.*`,
"Third, half, six in ten: 14, 18, 25.", "Two first times", `
On the same day two people are sent to you with ‘first depression’.

**Olwethu, 15.** Withdrawn since February, marks from 70 to 45, argues, sleeps till noon. The school: ‘Puberty.’ You think: *fourteen and a half.* This is exactly the age at which it begins, and exactly the age at which one overlooks it. In young people depression often looks *cross* and not sad. ‘Has it ever been so bad …?’ Yes. You begin this week.

**Mr Grobler, 68.** Never had anything. For three months he's had no drive, no appetite, has lost weight, ‘no joy’. The doctor: ‘He's retired, that's normal.’ You think: *sixty-eight, for the first time.* That isn't the age at which it begins. You ask about pain, night sweats, his bowels, his walk, his handwriting. ‘It's got so *small*,’ says his wife, and fetches a shopping list.

Small handwriting, stiff face, slow: **Parkinson's**. The depression was its messenger; it often comes years earlier.

The same word on the letter. *The birth date was half the diagnosis.*`, "Solmi et al. (2022), 192 studies, N = 708,561");
H("adhd-what", "assessment", "ADHD: the rules", `
- **Two lists of nine**: *inattentive* · *hyperactive and impulsive*
- **Six** of one list (from 17: **five**)
- for **6 months**
- some of it **before 12**
- in **two places** at least
- it *hinders* him
- nothing else explains it better

**Three pictures**: mainly inattentive (*often girls, often missed*) · mainly hyperactive · combined

**Heritability** about **74%**. About **5 in 100** children.

*It isn't that he can't pay attention. He can't **steer** it.* That's why he can play for four hours.`,
"Six, six, twelve, two: six signs, six months, before twelve, two places.", "‘But he can play Minecraft for four hours’", `
Father: ‘He can concentrate perfectly well when he *wants* to.’ Everyone says that. Have an answer ready.

‘Mr Adams, you're right, and that's *exactly* what gives it away. A game pays him every four seconds: noise, points, light. Homework pays in two weeks, with a mark. Your son's brain gets its fuel from *now*. He isn't lazy. He has an engine that runs only on fresh petrol.’

The father's still thinking. His son, 9, has meanwhile taken your stapler to pieces.

You go through the numbers. *Six?* The teacher ticks eight, the mother seven. *Six months?* Since Grade R. *Before twelve?* He is nine. *Two places?* School, home, **and** football: he picks dandelions in goal. *Does it hinder him?* No one's invited him to a birthday this year.

At that the father puts his hand over his eyes. ‘Nor me,’ he says. ‘Back then.’

(74 per cent.) You don't say the number. You say, ‘**Then he has somebody who knows what it's like.**’`, "DSM-5-TR; Faraone & Larsson (2019); Polanczyk et al. (2007)");
H("adhd-assess", "assessment", "No test proves ADHD", `
You need **five sources**, not one:

1. **Childhood**: what was he like at six? *School reports!*
2. **Two witnesses**: home and school (adults: partner, mother)
3. **Scales**: Conners, SNAP; adults: ASRS
4. **What else?** Sleep, anxiety, trauma, depression, dagga, thyroid, *ears and eyes*, a learning disorder, too young for his class
5. **Before medication**: a doctor checks heart, blood pressure, weight, height

Computer tests of attention *don't* decide it. He can be perfect in a quiet room with *you*.

**What are his strengths?** That goes in the report.`,
"Then, there, how much, what else, heart.", "The report from 1998", `
Mrs Isaacs, 34, accountant. ‘I saw it on TikTok. That's me.’ You neither laugh nor nod. ‘Tell me.’

Loses keys, three warnings at work, eleven half-finished projects. *It fits.* It would also fit four other things. So you ask for her school reports. She has to phone her mother.

Next week a yellowed folder. Grade 2, 1998: *‘Ferial is a bright girl but lives in her own world.’* Grade 4: *‘If only she'd finish what she starts!’* Grade 6: *‘Talks too much. Loses her books.’* Five teachers who didn't know each other. **That's worth more than any computer test.**

She reads them aloud. By the third she can't go on. ‘I thought I was *stupid*. I've thought it for twenty-six years.’

Her husband fills in the second sheet. Sleep: fine. Thyroid: tested. Low mood? Yes, but only since the warnings. *First the ADHD, then the sadness*, not the other way round.

Girls who dream don't disturb anyone. That's why no one looks. **She hadn't been hidden. She'd been written down five times.**`, "NICE NG87; DSM-5-TR; Kessler et al. (2005) on the ASRS");
H("path-conduct", "assessment", "Defiant, or dangerous?", `
**Oppositional defiant**: cross, argues, spiteful. **4 of 8**, 6 months. *He fights with those above him.*

**Conduct disorder**: hurts others' rights. **3 of 15** in a year: *aggression · destroys · lies and steals · breaks big rules.* *Before 10*: a harder road.

**With little feeling for others** (2 of 4: no remorse, no empathy, doesn't care about marks, shallow): look for it, *don't stick it on as a label*.

**What works**: training the **parents** · the whole family and school (multisystemic) · treating ADHD.
**What harms**: boot camps, *Scared Straight*, putting many of them together

**Always ask**: what's happening to *him*?`,
"Four of eight argues. Three of fifteen harms.", "The boy with the matches", `
Jayden, 11. Set fire to a wheelie bin, stolen a phone, hit a smaller boy. The school wants a letter for a ‘camp, where they'll break him in’.

You ask about him the other way round. ‘When did he last do something *kind*?’ The teacher is puzzled. ‘He brings his little sister to school. Every day. Holds her hand at the road.’ *Note that down: it isn't shallow.*

‘Who's at home?’ His mother works nights. Her boyfriend. Jayden doesn't look at you. ‘What happens when he's angry?’ He shrugs. ‘I go to my sister's bed.’ *In front of* it, you think. Not: in it.

An 11-year-old who puts himself between a man and a bed doesn't need breaking in. **He's been a soldier for years.** First, what you have to do *today*: report it. Then his mother; she isn't the enemy. Then, with her, twelve weeks: one clear rule, praise for *five* things a day, a consequence that's small and *certain*.

And ‘the camp’? You write: ‘Programmes that frighten young people **raise** the risk of offending. I advise against it.’ With the reference. The headmistress reads it twice.`, "DSM-5-TR; Petrosino et al. (2013), Cochrane review of Scared Straight; NICE CG158");
H("asd-what", "assessment", "Autism: three and two", `
**A. With others, all three**

1. Give and take in conversation
2. Eyes, face, gestures
3. Making and keeping friends

**B. Same and strong, two of four**

1. Repeats movements, words, objects
2. *Everything must stay the same*
3. One great interest
4. Senses: too much or too little

**From early on** (sometimes seen only when life gets more complicated) · hinders him · *not better explained by intellectual disability alone*

**How much support?** 1 – 2 – 3

About **1 in 100** worldwide. **Girls learn to act a part.** *Not* caused by vaccines, *not* by cold mothers.`,
"Three of three, two of four.", "She'd practised eye contact", `
Emma, 24, honours student, top marks. ‘I don't think that I'm autistic. I can look people in the eye.’ She does it. Exactly three seconds, away, three seconds, away.

‘How did you learn that?’ She's surprised. ‘In Grade 7. In front of the mirror. I'd seen that Leanne does it for three seconds.’

*There it is.* You don't ask, ‘Do you have friends?’ but ‘How do you **do** it?’ She takes out a notebook. *‘Mon.: ask Priya about her cat. Laugh when others laugh, then stop.’* She goes home after a lecture and lies in the dark for two hours, because the light in the hall *hums*. She's eaten the same sandwich since she was eight. She knows everything about Baroque organ pipes, and you do, too, by now.

A: all three, *hidden behind hard work*. B: three of four. ‘As a child?’ Her mother: ‘We always said: our little professor.’

You tell her. She says nothing for a long time. Then: ‘So I'm not a bad normal person.’

‘No. You're an extremely tired autistic one.’

She laughs until she cries. *And she looks out of the window while she does it.*`, "DSM-5-TR; Zeidan et al. (2022); Hull et al. (2017) on camouflaging");
H("asd-school", "numbers", "Red flags for autism, by age", `
**Refer if**

- at **12 months** he doesn't babble, doesn't point, doesn't wave
- at **16 months** no words
- at **24 months** no two words of his own together
- **at any age he loses** words or contact

**Look above all for what's missing**

- his **name**: does he turn round?
- **pointing to show**: look, a plane!
- **following** when *you* point
- playing ‘as if’

**M-CHAT-R/F**: 16 to 30 months, free, 20 questions. *Finds, doesn't prove.*

**First: test his hearing.** And begin helping **before** the diagnosis arrives.`,
"Name, point, follow, pretend.", "Two bubbles", `
The crèche teacher says, ‘Something's different about Liam,’ and can't say what. He's 20 months old, sweet, quiet, no trouble.

You sit down on the floor with a pot of bubbles. Blow. He's delighted! *Now watch.* You screw the lid on and wait.

**Child one** would look at the pot, at *you*, at the pot, and babble: *you, make more!*

**Liam** looks at the pot. He takes your *hand*, puts it on the lid, and doesn't look at your face once. He's using your hand like a spanner.

You point at the window: ‘Look, a dog!’ He looks at your *finger*. You say his name. Nothing. You rustle a packet of crisps, very quietly, behind him. He spins round. (So he does hear. *The audiologist all the same.*)

Four minutes and a pot of bubbles for 20 rand. That isn't a diagnosis. But now the teacher knows *what* it was, his mother gets a referral instead of ‘boys take longer’, and on Monday you show the crèche what one can do at once: get down to his level, *join in* with what he likes, wait. The first time he looks up is on Thursday.`, "Filipek et al. (1999) red flags; Robins et al. (2014) on M-CHAT-R/F; Zubler et al. (2022)");
H("dev-idld", "assessment", "Can't learn, or can't learn *this*?", `
**Specific learning disorder**: *one* thing is hard, the rest isn't

- reading (dyslexia), writing, or arithmetic
- **6 months**, *although he's been helped properly*
- well below his age, begins at school

**Intellectual disability**: *everything* is harder, everyday life as well, since early on

**Neither of the two**: bad teaching, a language he doesn't speak, hunger, eyes, ears, missed school

**In South Africa always ask first**: *In what language did he learn to read? And how many were in the class?*

**Helps**: sounds and letters, step by step, often, early. **Doesn't**: coloured glasses, balance exercises.`,
"One thing, everything, or the school?", "Three boys who can't read", `
Grade 4, three boys, one referral each: ‘Can't read.’

**Pieter** explains to you how a gearbox works. Mental arithmetic like lightning. On the page: *was* for *saw*, sweat on his forehead. His father ‘was never one for reading’ either. You say *cat* without the *c*. He can't. **One** thing. *Dyslexia.* Sounds and letters, twenty minutes a day, and more time in tests.

**Sibusiso** is friendly, slow, in everything. He's ten, and can't tie his shoes, can't get change, plays with the five-year-olds. His first word came at three. **Everything.** *Intellectual disability* is possible; you test him thoroughly, and ask his gran about his day.

**Rendani** learnt to read in Tshivenda in Limpopo, *well*. He's been here for four months, in English, with 52 others. You hand him a Tshivenda story. He reads it out to you, fluently, with voices. He grins. **Nothing** is wrong with him. He needs English and a teacher who knows that.

The same sentence on three letters. *If you'd only given them the English test, you'd have found three of the same.*`, "DSM-5-TR; Galuschka et al. (2014) on treating dyslexia; Spaull & Pretorius (2019) on reading in South Africa");
/* ---------- PSY 302 ---------- */
H("tx-cbt", "treatment", "A CBT hour, minute by minute", `
1. **How are you?** Mood 0–10, questionnaire (5)
2. **Bridge**: what have you kept from last time? (3)
3. **Agenda**, *together*: ‘What must we talk about today?’ (2)
4. **Homework**: always first, always with interest (8)
5. **One or two topics**, worked on properly (25)
6. **New homework**: small, *written down, with a time* (5)
7. **What was it like?** ‘Was there anything that annoyed you?’ (2)

**The motor**: situation → thought → feeling → body → what I do → *back again*

**If you forget the homework, he will too.**`,
"Mood, bridge, agenda, homework, work, homework, how was it?", "Without an agenda, and with one", `
**Without.** ‘How was your week?’ Mrs Pretorius tells you about it. Her sister, the car, the dog, the school. At ten to four she says, with her hand on the handle, ‘Oh yes, and I had another panic attack, and I've given notice.’

**With.** ‘Before we begin: what mustn't be missing today?’ ‘The panic. And I've given notice.’ You nearly fall off your chair, but it's *five past three*. ‘And my sister.’ ‘Three things, forty minutes. What first?’ ‘The notice. I've got till Friday to take it back.’

Homework? She'd written down the thought before the attack: *‘They'll see that I can't do it.’* ‘And that was on the same day as you gave notice?’ She stops. ‘… An hour later.’

*Situation → thought → panic → notice.* It's all one topic. Together you draw it on one page.

‘What annoyed you today?’ ‘That you interrupted me at the beginning.’ ‘Thank you. And was it good for something?’ She thinks. ‘Otherwise I'd have talked about the dog.’`, "Beck, J.S. (2021)");
H("tx-ba", "treatment", "Behavioural activation: from outside in", `
**Not**: when I feel better, I'll do something. **But**: *when I do something, I'll feel better.*

1. **Write it down** for a week: what do I do, how's my mood (0–10)?
2. **What goes with better, what with worse?**
3. **What matters to me?** Not only what's fun.
4. **Plan**: small, with day, time, place
5. **Do it as planned, not as you feel**
6. **What gets in the way?** Withdrawal is the trap: *it helps for an hour and costs a week*

As good as CBT in a trial with **440** people, given by staff with less training.`,
"Action first. Feeling limps along behind.", "One pot of basil", `
Mr Hendricks, 58, retrenched in March. He lies on the sofa. ‘I'll do something when I feel like it.’ ‘When did you last feel like it?’ ‘… February.’

He keeps a list for a week, grudgingly. Sofa: 2. Sofa: 2. Television: 2. Wednesday, 11 o'clock: **4**. ‘What was that?’ He looks. ‘My neighbour. She couldn't get her gate open.’ *Not fun. Useful.* You underline it.

‘What kind of person did you use to be?’ ‘One who gets things going again.’

You *don't* plan the garden. You plan **one pot of basil**. Tuesday, ten o'clock, buy it. ‘And if you don't feel like it on Tuesday?’ ‘Then I'll leave it.’ ‘Then it'd be *exactly* the right day for the experiment.’

He buys it. Mood before 2, afterwards 3. ‘*Three!*’ he says scornfully. ‘That's 50 per cent,’ you say.

In week five he's repairing the crèche's tap. In week nine they've offered him two mornings. He says, ‘I still don't feel like it.’ He's grinning. ‘I've stopped asking.’`, "Richards et al. (2016), COBRA, N = 440; Martell, Dimidjian & Herman-Dunn (2022)");
H("tx-exposure", "treatment", "Exposure: seven rules", `
1. **Why**: explain it, till *he* can explain it to *you*
2. **What exactly do you expect?** ‘I'll faint’, *how sure, 0–100?*
3. **Choose together**, from the middle of the ladder up
4. **Without crutches**: no tablet, no bottle of water, no phone
5. **Stay** until the expectation has been *tested*, not until he's calm
6. **Afterwards**: ‘*What happened? What did you learn?*’
7. **Often, in different places**, by himself, till he's the one looking for it

The aim isn't ‘no fear’. It's **‘I can do it with fear’**.

**Don't**: surprise him, trick him, push him.`,
"Not getting used to it. *Finding out.*", "In the lift, with a sheet of paper", `
Mrs Moodley, 37, hasn't used a lift for eleven years. She works on the seventh floor.

‘What will happen?’ ‘I'll get no air, I'll faint.’ ‘How sure?’ ‘Ninety per cent.’ She writes it down. ‘After how long?’ ‘Three minutes.’ *Good: now one can test it.*

You go in. She has a bottle of water in her hand. You just look at it. She puts it down in the corridor. Door shut. Ground floor to seven, and down, and up. *You don't say, ‘Breathe calmly’.* You don't say, ‘Nothing'll happen’ either. (Those would be crutches, too.) ‘What's it doing?’ ‘It's racing!’ ‘How strong?’ ‘Nine!’ ‘Interesting. Stay with it.’ Three minutes. Four. **Seven.**

‘Fainted?’ ‘… No.’ ‘Air?’ She breathes in and out, astonished. ‘The whole time.’ ‘Is the fear gone?’ ‘No! It's still at six!’ ‘*And you're standing here.*’

She begins to laugh. That's the moment. Not when the fear goes, but when it's **still there, and it doesn't matter**.

Tomorrow: alone. Friday: at rush hour. Saturday she sends you a photo from the Carlton Centre. Fiftieth floor.`, "Craske et al. (2014) on inhibitory learning");
H("tx-emdr", "treatment", "EMDR: eight phases", `
1. **History**: which memories, is he stable enough?
2. **Preparation**: safe place, a stop signal
3. **Assessment**: the worst *picture* · ‘I am …’ (*negative belief*) · what he'd *rather* believe (**VOC 1–7**) · feeling · distress (**SUD 0–10**) · where in the body
4. **Desensitisation**: eye movements in sets, ‘What comes now?’, until **SUD 0** or 1
5. **Installation**: the good belief, until **VOC 7**
6. **Body scan**
7. **Closure**: calm at the end, *even if unfinished*
8. **Re-evaluation**: next time

**It works** for PTSD, about as well as trauma-focused CBT. **What the eye movements add** is still disputed.`,
"History, prepare, assess, *desensitise*, install, body, close, look again.", "‘It's my fault’ from 1 to 7", `
Lesedi, 31. Accident in 2022; her cousin died. She was driving.

*Phase 3.* ‘Which picture's the worst?’ ‘His shoe on the road.’ ‘When you see that: what do you say about yourself?’ ‘*I killed him.*’ ‘What would you like to be able to believe?’ ‘… *I did what I could.*’ ‘How true does it feel, one to seven?’ ‘One.’ ‘How bad is it, nought to ten?’ ‘Ten.’ ‘Where?’ She puts her hand on her throat.

*Phase 4.* Your fingers, her eyes, thirty seconds. ‘What comes now?’ ‘The shoe.’ ‘Go with that.’ Again. ‘The rain.’ Again. ‘The lorry had no lights.’ *Pause.* **She'd never said that before.** Again. ‘I swerved.’ Again. ‘He was laughing. Just before. He was *laughing*.’ She cries. You say almost nothing. SUD: 10, 8, 8, 5, 2 … it takes two sessions.

*Phase 5.* ‘*I did what I could.* How true?’ ‘Six.’ ‘What's keeping it from seven?’ ‘That I miss him.’ ‘That's allowed to stay.’

*Phase 6.* Her throat's free.

She hasn't forgotten the shoe. **It's lying in the past now**, where it belongs.`, "Shapiro (2018); Cuijpers et al. (2020); de Jongh et al. (2019). Only with accredited training");
H("tx-third", "treatment", "ACT and DBT on one page", `
**ACT: six doors to one thing** (psychological flexibility)

*Open*: allow it · a thought is a thought (**defusion**)
*Here*: now · I'm the one who's watching
*Active*: what matters to me? · one step

**DBT: four skills**

- **Mindfulness**: see what's there
- **Distress tolerance**: get through the night *without making it worse*
- **Emotion regulation**: change what can be changed
- **Interpersonal effectiveness**: ask, say no, keep one's self-respect

DBT's dialectic: **you're all right as you are, *and* you have to change.**

*Evidence*: DBT is best tested for borderline and self-harm. ACT is about as good as CBT.`,
"Open, here, active. And: see, survive, steer, speak.", "‘I'm having the thought that …’", `
Karabo, 27. ‘I'm a failure.’ With classic CBT you'd ask for evidence. You've done that three times. She's a lawyer; she wins every time.

So a different door. ‘Say it again, with this in front: *I'm having the thought that* …’ ‘I'm having the thought that I'm a failure.’ ‘And now: *I notice that I'm having the thought that* …’ She says it. She blinks. ‘It's got … smaller.’ ‘Has it gone?’ ‘No.’ ‘Is it true?’ ‘I don't know.’ ‘Do you *have* to know, before you ring your brother?’

*(What matters to her: her brother. You'd found that out in session two. She hasn't rung him for a year, because the failure always picks up the phone first.)*

‘What would that be like: you ring him, and the failure sits beside you in the car?’ ‘It talks the *whole* time.’ ‘Does it have to get out?’

She thinks. ‘No. But **it's not driving**.’

On Thursday she's rung him. For eight minutes the voice said that she was a failure. For eight minutes her brother told her about his baby.`, "Hayes, Strosahl & Wilson (2012); Linehan (2015); A-Tjak et al. (2015); Storebø et al. (2020), Cochrane");
H("tx-dynamic", "treatment", "Two triangles", `
**The triangle of conflict**

- **D**efence: what he does so as not to feel
- **A**nxiety: what comes up when the defence gives way
- **H**idden feeling: anger, grief, longing, guilt

**The triangle of persons**

- **O**thers: *today*, his wife, his boss
- **T**herapist: *here*, with you
- **P**arents: *then*

**Interpretation**: *‘When you feel* (H)*, you're afraid that* (A)*, and then you* (D)*. As with* (O)*, as here* (T)*, as then* (P)*.’*

**Rules**: only when he's nearly there himself · *as a question* · short · one corner at a time

**It works** about as well as other tested therapies: in the best comparisons the difference was too small to matter.`,
"What does he hide, from what, with what? With whom, here, and then?", "Late for the seventh time", `
Mr Bosman, 43, seven minutes late. Smiles. ‘Traffic. You must be furious.’ You aren't.

You notice it: **D** joking, late. ‘What would it be like if I *were* furious?’ He laughs. ‘Then I'd bring you a coffee next time.’ **D** again. You wait. His foot. **A.** ‘No, seriously,’ he says, ‘people who are furious … leave.’

*Now one corner.* ‘Who left?’ Pause. ‘My wife says I'm never really *there*.’ (**O**.) ‘You make a joke before she can be angry?’ ‘… Yes.’ ‘And with me you come late, and are furious *for* me, so that I needn't be?’ (**T**.) He looks up. Not smiling, for the first time.

You stop there. It would be tempting to say, ‘And with your father it was …’. *He's nearly there himself.* You count to twelve.

‘My father,’ he says slowly, ‘one evening he was angry with me, and in the morning his car was gone.’ (**P**.) And after a long, long time, quietly: ‘I was so bloody *furious* with him.’ (**H**.)

You've said four sentences. *He* went round both triangles.

Next week he's on time. He's bringing no coffee.`, "Malan (1995); Steinert et al. (2017), 23 trials, N = 2,751");
H("tx-systems", "treatment", "Interpersonal and family therapy", `
**Interpersonal therapy (IPT): four doors** into a depression

1. **Grief**: someone's died
2. **Conflict**: we want different things from each other
3. **Change of role**: baby, job, illness, retirement, a new country
4. **Alone**: hardly any relationships

*Choose one, at most two.* 12–16 sessions. Tested in Uganda and with success, given by trained lay people.

**Family therapy: three sentences**

- *Not who's to blame, but what goes round in a circle?*
- **Circular question**: ‘When your son's silent, what does your wife do? And then you?’
- *The one who's sent isn't always the one who's ill*`,
"Loss, quarrel, change, alone. And: what goes round in a circle?", "Who's got the problem?", `
The Naidoos bring Kiran, 14. ‘He doesn't talk to us any more.’ Kiran looks at the carpet.

You don't ask him. You ask his little sister, 9. ‘Anushka, when Kiran goes to his room, what does Mummy do?’ ‘She knocks.’ ‘And then?’ ‘He turns up the music.’ ‘And Daddy?’ ‘He shouts at *Mummy* that she should leave him alone.’ ‘And then?’ ‘Mummy cries.’ ‘And what does Kiran do?’ She thinks. ‘**Then he comes out.**’

Nobody breathes.

You draw it on the board as a circle: *silence → knocking → music → shouting → tears → he comes out → they're all together again.* ‘When was this family last all together in one room, without someone crying?’ The parents look at each other. *Before Daddy's job in Cape Town.*

Kiran says to the carpet, ‘If I don't do anything, they just get divorced.’

He isn't the one with the problem. **He's the one with the job.** And at 14 he's tired.

‘Kiran, thank you. You can take a holiday now. Your parents and I will take over. On Tuesday *without* you.’

He looks up. ‘Really?’`, "Weissman, Markowitz & Klerman (2018); Bolton et al. (2003), Uganda; Carr, A. (2019)");
H("tx-outcome", "numbers", "Therapy in seven numbers", `
- **d ≈ 0.8**: therapy compared with nothing. *79 of 100 untreated people do worse than the average treated one.*
- **r = .28**: the alliance and the result, 295 studies
- **1 in 5** drops out (19.7%)
- **5 to 10 in 100** get *worse*. Say so. Look for it.
- **Between proper therapies**: small differences, *except* anxiety, OCD, PTSD: there exposure counts
- **50% better** by about session 8 to 20
- **Therapists differ** more than therapies do

**So**: measure, ask how it's going *between you*, and change something if nothing's happened by session 4 to 6.`,
"Point eight, point two eight, one in five, one in ten.", "‘Does this actually do anything?’", `
Mr Peters, engineer, session one. ‘Forgive me: does this actually do anything? In numbers, please.’

*Don't be offended.* It's his right. (And it's informed consent.) ‘Of a hundred people who come, roughly half are clearly better after three to five months. Some twenty stop early. For five to ten it gets worse, and I want to notice that *early*. So I'll give you nine questions every second week, and we'll look at the curve together. If it hasn't bent by week six, we change something: me, the method, or the doctor as well.’

He's silent. ‘That's more than my surgeon told me.’

‘And there's one more number. What counts most of what *we two* can influence is whether we want the same thing and whether you can tell me when I'm talking nonsense.’ ‘How do you measure that?’ ‘I ask you. Every time. In the last two minutes.’

At the end of the session: ‘Well? Was I talking nonsense?’ ‘Not yet,’ says Mr Peters. *He gives it a seven out of ten, and explains to you for five minutes how you could get an eight.* You write it down.`, "Wampold & Imel (2015); Flückiger et al. (2018); Swift & Greenberg (2012); Lambert (2013)");
H("anx-treat", "treatment", "What comes first for which fear?", `
- **Panic**: CBT: explain, *bring on the feelings* (spin, run on the spot), stay
- **Agoraphobia**: exposure outside
- **Social**: CBT: *attention outwards*, drop the safety tricks, video
- **Specific phobia**: exposure, often **one long session**. *Blood phobia*: tense the muscles, because there one really does faint.
- **GAD**: CBT: worry time, bear uncertainty, *solve or let go*
- **OCD**: ERP
- **PTSD**: trauma-focused

**Tablets**: SSRI or SNRI; OCD needs *more and longer* (12 weeks). **Benzodiazepines aren't a treatment for it**: they get in the way of learning.

Together *or* separately. Ask what he prefers.`,
"What he avoids is the prescription.", "Fainting at the needle", `
Two students, both afraid. You treat them **in opposite ways**.

**Thabo**, panic: ‘I'm going to faint!’ *He's never fainted.* In panic the blood pressure goes **up**. You explain it, and then you run up the stairs with him, four floors, two at a time. At the top: heart 160, he's laughing and gasping. ‘That's *exactly* how it feels!’ ‘And?’ ‘… Still standing.’

**Anja**, needles: ‘I'm going to faint!’ *She has, four times*, once in the chemist's. With blood and needles, for some people, the pressure shoots up first and then **plunges**. With her, ‘You won't faint’ would be a *lie*. She learns to **tense**: fists, thighs, stomach, till her face gets warm, 15 seconds, let go to normal, five times. *Then* the picture of a needle. Tense. A real one on the table. Tense. On her arm.

In two and a half hours. The nurse takes blood. Anja, scarlet, tense like a wrestler: ‘*Finished already?*’

The same sentence from both. **One question told them apart: ‘Have you ever actually fainted?’**`, "NICE CG113, CG159; Öst & Sterner (1987) on applied tension; Öst (1989) on one-session treatment");
H("dep-treat", "treatment", "Treating depression, by severity", `
- **Lighter**: guided self-help, activation, group, exercise. *Not tablets first.*
- **Heavier**: therapy **and** an antidepressant *together*
- **With psychosis, or doesn't eat or drink**: hospital; ECT works well

**Antidepressants**

- Effect in **2–6 weeks**, side effects at once
- **No change after 4 weeks?** Doctor: dose or another one
- Go on for **at least 6 months** after he's well, then *taper slowly*
- **Under 25: look closely in the first weeks** (suicidal thoughts)

**So that it doesn't come back**: a plan, booster sessions, mindfulness (from the third time on)`,
"Light: do. Heavy: both. Well: six more months.", "‘I'm well, so I've stopped’", `
Mrs Hlongwane, 46. She's singing again. ‘I'm well! I threw the tablets away on Sunday.’

You're glad *with* her first. Then: ‘How do you feel since Sunday?’ ‘Dizzy. As if there were little electric shocks in my head. Is it coming back?’

*Four days.* Coming back takes weeks. Little shocks, dizziness, irritable, bad dreams, a few days after stopping: that's **withdrawal**. ‘It isn't the depression. It's that the plaster was pulled off too quickly. Ring Dr Shabalala today, then you'll take them again and come down *in steps*, over weeks or months.’

‘But why at all, when I'm *well*?’ ‘When you've broken your leg, and it no longer hurts, do you take the plaster off yourself?’ ‘No.’ ‘With a depression the bone takes about six months.’

She thinks. ‘So the singing isn't *finished*. It's just that one can hear it already.’

You write that down. It's better than anything in the textbook.

And then the plan for bad days, one page: *What did I notice first last time?* ‘I stopped singing in the car.’ **Number one.**`, "NICE NG222; Cuijpers et al. (2020) on combining the two; Stone et al. (2009); Horowitz & Taylor (2019) on tapering");
H("ptsd-treat", "treatment", "Treating trauma", `
**First choice**: *trauma-focused* therapy: **prolonged exposure · cognitive processing therapy · trauma-focused CBT · EMDR.** 8–16 sessions.

**What they share**: *go towards the memory* · put it in order · test the guilt · live again

**Second**: SSRI (sertraline, paroxetine), venlafaxine

**Don't**: benzodiazepines · one-off debriefing in the first days · ‘just stabilising’ for ever

**Is he ready?** He needs a *safe place to sleep* and must be able to come back when he drifts away. **He needn't be free of every problem first.**

If the danger's *still there*: safety first, then the past.`,
"Towards it, in order, whose fault, live.", "The hot spot", `
Sergeant Mthembu, 38. In the story that he tells there's a gap. ‘Then we went in. And then we took her out.’

You notice: *from ‘in’ to ‘out’ is a second*. That's where it is. ‘May we go slowly there? You're at the door. What do you see?’ In the present tense. He grips the armrest. ‘A blue plate. On the floor. Pap on it. Still *warm*.’ He'd never told anybody about the plate.

‘What goes through your head?’ ‘**Five minutes.** If we'd been there five minutes earlier.’ *That's the thorn.* Not the blood. The pap.

‘When did the call come?’ He knows it by heart: ‘19:42.’ ‘When did you get there?’ ‘19:51.’ ‘How far is it?’ ‘Fourteen kilometres.’ You're silent. He does the sum. He's a policeman; he does it properly. ‘… That's over ninety. Through Mamelodi.’ ‘Could anybody have been faster?’

It takes a long time. ‘No.’ And then he weeps, for the first time since 2020. Not out of guilt. *For her.*

**Guilt had stood in front of grief.** Next week he listens to the recording at home, every evening. In week six he buys a blue plate, for himself, and eats from it.`, "NICE NG116; WHO (2013); Bisson et al. (2013), Cochrane; Ehlers & Clark (2000) on ‘hot spots’");
H("bp-treat", "medicine", "Lithium: what everyone near it must know", `
**It's the best protection** against relapse, *and against suicide*. It's also narrow: a little too much is poison.

**Blood level**: about **0.6–0.8** (at most 1.0) mmol/L. Kidneys, thyroid, calcium every six months.

**Poisoning. Emergency!**

- *coarse* trembling, staggers, slurs
- vomiting, diarrhoea
- confused, sleepy, fits

**What brings it on**: *drinks too little, heat, vomiting, diarrhoea, salt-free diet* · **ibuprofen, diclofenac** · blood pressure tablets (‘water tablets’, -**pril**, -**sartan**)

**And your part**: regular sleep · early signs on paper · the family in the plan · no antidepressant by itself`,
"Trembles, totters, throws up, talks thickly: *test, today*.", "Comrades, and a headache tablet", `
Lwandle, 33, bipolar, three years stable on lithium. He's running the Comrades. He rings on Monday: ‘I'm just worn out.’ His voice is *thick*.

You sit up. ‘Say after me: *Sixty-six silly sheep.*’ ‘Shickshty …’ ‘Have you been drinking?’ ‘No! I'm as sick as a dog. Been throwing up since last night.’ ‘Did you take anything for the pain?’ ‘Brufen. Three or four times.’

*Eighty-odd kilometres. Heat. Sweat. Vomiting. Ibuprofen.* You've counted all of it before he's finished. Each one of them drives the lithium up. All four on one day.

‘Lwandle, is your wife there? Give her to me. Mrs Zulu, please hold out his hand: does it tremble?’ ‘Like leaves.’ ‘He's probably got too much lithium in his blood. *It's an emergency.* No more tablets, not the lithium either. Go to casualty now, and say these three words: **lithium, vomiting, ibuprofen**.’

Level 2.4. A drip, two days, kidneys all right.

*You're a psychologist. You don't prescribe lithium.* But at half past eight on Monday morning you were the only one he'd rung.`, "NICE CG185; Baird-Gunning et al. (2017); Cipriani et al. (2013) on suicide");
H("adhd-treat", "treatment", "Treating ADHD", `
- **Everybody**: explain it. *To him too.* Not ‘naughty’, not ‘stupid’.
- **Under 5**: training the parents. Medicine hardly ever.
- **School age**: surroundings first; if that isn't enough, **methylphenidate**
- **Adults**: medicine; CBT for organising

**Methylphenidate**: works *within the hour*, wears off the same day. Eats less, falls asleep later. Check height, weight, pulse, blood pressure.

**Tools**: sits in front · one instruction at a time · visible clock · *reward at once* · move · short stretches

**Diets, fish oil, brain training**: little or nothing when the raters don't know who got what.`,
"Explain, surroundings, tablet, tools.", "Glasses for the brain", `
Zane, 8. ‘The tablet's for stupid kids.’ Someone said so in the playground.

You take off your glasses. ‘Do you know what I can see now?’ ‘No?’ ‘You, as porridge.’ He giggles. ‘Am I stupid?’ ‘No!’ ‘I've got good eyes that can't focus. Glasses don't make me clever. They make it *sharp*. And then I still have to read it myself.’ He tries them on. ‘*Ugh!*’

‘Your tablet's a pair of glasses. For about four hours.’ ‘And then?’ ‘Then you're porridge again.’ ‘**I'm a race car**,’ says Zane sternly, ‘with *bicycle brakes*.’ That's better than yours. (The psychiatrist Ned Hallowell says much the same.) You ask whether you may use it. He considers it. ‘Yes.’

Then his mother. *Breakfast before the tablet, a big supper late.* A kitchen timer. **One** thing: ‘Shoes.’ Not: ‘Get dressed, pack your bag, and where's your lunch box?’ And at once, always: ‘You did the shoes!’

On Friday he explains it in class. He draws a race car with bicycle brakes on the board. Two others put up their hands. *‘Me too.’*`, "NICE NG87; Cortese et al. (2018); Sonuga-Barke et al. (2013) on diets and training");
});

/* By heart: assessment and ethics (PSY 303), community (PSY 304), research (PSY 306), integration (INT 401) */
A.pack("heart", A => { const H = A.H;
/* ---------- PSY 303 ---------- */
H("ass-interview", "assessment", "Writing up a mental state in eight lines", `
**Say what you saw, then what you call it.** Never the label alone.

1. **Looks and behaves**: age, clothes, eyes, movement
2. **Speaks**: speed, volume, how much
3. **Mood**: ‘in his words’; **affect**: what I see
4. **Thinks**: how; *then* what, **with a quotation**
5. **Perceives**: voices, visions, or *denies them*
6. **Mind**: awake, orientated, attentive, remembers
7. **Insight**: what does *he* think is wrong?
8. **Risk**: himself, others, from others. **Always, even when it's ‘none reported’.**

*Not*: ‘manipulative’, ‘attention-seeking’, ‘non-compliant’. **He's allowed to read it.**`,
"See – hear – feel – think – perceive – know – insight – risk.", "Twice the same man", `
**Version one.** ‘Untidy, uncooperative male. Aggressive. Paranoid. Poor insight.’

**Version two.** ‘Mr Mabena, 34, unshaven, jersey with a hole in it; kept his coat on and sat nearest the door. Speaks softly, stops when footsteps pass. Mood: “tired of it”. Affect: tense, once close to tears (when he spoke of his dog). Thought ordered; convinced that his landlord comes into his room at night: “He moves my spoon.” Doesn't hear voices. Awake, orientated, months backwards without a mistake. Thinks that he needs a new lock, not a psychologist; but would like to sleep. No thoughts of suicide. Has a hammer beside his bed “in case”. *Risk to others: to be watched; talked about the hammer, he'll give it to his sister today.*’

Both took ten minutes. In the first you've met a *type*. In the second, a man with a spoon and a dog.

And one more thing: the second one can be **checked**. In six weeks you'll read it and know whether he's got better. From the first one you'll only know what you were cross about.`, "Sadock et al.; HPCSA Booklet 9 on records");
H("tx-psychometrics", "numbers", "What a positive test really means", `
- **Sensitivity**: how many of the *ill* does it find? High + negative → **rules out** (*SnNout*)
- **Specificity**: how many of the *well* does it clear? High + positive → **rules in** (*SpPin*)
- **Predictive value**: he's positive: *how likely is he ill?* **That depends on how common it is.**

**Reliability**: for research **.70**, for a decision about *one* person **.90**

**Error of measurement** = SD × √(1 − r). IQ, r = .96: **3 points**. 95% interval: about **± 6**.

**Valid** isn't a property of the test. It's a property of *what you conclude* from it, **for him, here**.`,
"Sensitive finds. Specific proves. *Rare* spoils both.", "Ninety per cent, and yet mostly wrong", `
A headmaster: ‘This test for depression is 90% accurate! We'll do it with all 1,000 pupils, and whoever's positive goes to the clinic.’

Do the sum with him, on the board, *in children and not in percentages*.

1,000 pupils. Say **50** have a depression (5%). The test finds 90% of them: **45**. Five slip through.

**950** haven't got one. It clears 90% of them. The other 10%, **95** of them, are positive all the same.

So positive altogether: 45 + 95 = **140**. Really ill: 45. *45 ÷ 140 = 32%.*

Two out of three children whom he's sending to the clinic **haven't got it**. With a 90% test. He puts down the chalk. ‘So it's rubbish?’

‘No. It's a *sieve*, not a verdict. Whoever stays in it gets a conversation with a human being, not a label. And whoever falls through may still come.’

In a *clinic*, where every second one is depressed, the same test is right in nine cases out of ten. **The test hasn't changed. The room has.**`, "Foxcroft & de Kock (2023); Gigerenzer (2002) on natural frequencies");
H("ass-testing", "law", "Tests: what's allowed", `
**Only psychologists** (and, within limits, registered psychometrists) may use psychological tests. *Not* HR, *not* the coach, *not* you before you're registered, except under supervision.

**Employees** (Employment Equity Act, s 8): only if

1. scientifically shown to be **valid and reliable**
2. can be applied **fairly** to everyone
3. **not biased** against any person or group

(A fourth, HPCSA certification, was removed on 1 January 2025.)

**Before every test, four questions**: *In his language? Norms for people like him? School and test experience? What will it be used for?*

**Afterwards**: he hears the result, *so that he understands it*. The test itself stays locked up.`,
"Valid, fair, unbiased. His language, his norms, his school, what for?", "‘Just a quick personality test’", `
A friend of a friend, HR manager, on the phone. ‘We've got 40 applicants for the call centre. I've downloaded a personality test. Free! Could you quickly tell me which ones are introverts? We'll drop those.’

Everything in this sentence is wrong. You're friendly, and count it off on your fingers.

**Who?** You'd be lending your name to a test that you've neither chosen nor given. **Valid?** ‘Does it predict who's good on the phone?’ ‘No idea.’ (Extraversion hardly does so in general. *Conscientiousness* rather.) **Fair?** It's in American English. ‘*I like to be the life of the party.*’ What does someone from Giyani tick there, and why? **Biased?** Never been tested in this country. **What for?** To take away 20 people's chance of a job.

‘By law you may use it only if that's all been shown. And if one of the 20 goes to the CCMA, you'll have to prove it.’ Silence. ‘What do I do *instead*?’

*Now* you're useful. ‘Let every one of them take two calls. With a script, and two people who score them separately. It's the oldest test in the world: **let him do it.**’`, "Employment Equity Act 55 of 1998, s 8, as amended by Act 4 of 2022; Health Professions Act 56 of 1974; Foxcroft & de Kock (2023)");
H("ass-judgement", "assessment", "Seven questions before you sign", `
1. What did *he* come for? **Have I answered that?**
2. What are my **three** possibilities?
3. What **doesn't fit**?
4. Have I ruled out **body and drugs**?
5. What have I got from **at least two sources**?
6. **Language, culture, poverty**: what looks like illness and isn't?
7. *If he reads this in ten years' time*: is it **true, necessary, kind**?

**Words for how sure you are**: *shows* · *suggests* · *is consistent with* · *can't be judged*

A rule, applied consistently, beats the gut on average by about 10%. **Use both, and know which is which.**`,
"Asked, three, misfit, body, two, world, ten years.", "The report that he read", `
Eleven years after you wrote it he's standing in the door. You don't recognise him. ‘I was nine. You wrote something about me.’ He has it with him, in a plastic sleeve.

You feel hot. *What did I write?* You were tired that week.

He reads aloud. ‘“*Tshepo is often angry. When one asks him, he says that his mother has gone. In my opinion he isn't a difficult child; he's a child in difficulty. He knows an astonishing amount about pigeons.*”’

He looks up. ‘At the home they all had files. In mine it said that I'm a child in difficulty. And the thing about the pigeons.’ He laughs. ‘I've got forty now. Racers.’

You'd nearly written ‘oppositional features’. It would have been defensible. You remember, *now*, that you'd crossed it out, because your supervisor asked, ‘**And if he reads it?**’

He doesn't want anything. He only wanted to see who it was.

*Reports are letters.* You address them to a school, a court, a doctor. But sooner or later the right person opens them.`, "Grove et al. (2000), 136 studies on clinical v. mechanical prediction; HPCSA Booklet 9");
H("tx-ethics", "law", "The HPCSA rules you must be able to say", `
- **Only what I can do**, only within my registration. Supervision.
- **Informed consent**: what, how long, cost, risks, alternatives, confidentiality *and its limits*, may stop at any time. *Signed, and again and again.*
- **Never** a sexual relationship with a client. **Not later either.**
- **No double roles**: not friend, boss, business partner, or expert witness for my own client
- **Fees** beforehand
- **Records**: at least **6 years** after the last contact; children until they turn **21**; *longer* if he can't look after his own affairs
- **Don't abandon anyone**: hand him over
- **A colleague who does harm**: speak to him, *report it*

*In South Africa nobody may call himself a psychologist who isn't registered.*`,
"Can I? May I? Does he know? Whom does it serve? Is it written down?", "A lift in the rain", `
Pouring rain, half past six, the car park. Mr Philander, client for four months, stands under the tree. His taxi hasn't come. You've got a car.

Not every rule has a number. So ask: **whom does it serve? What will it be tomorrow?**

*Take him along?* Perhaps he'll sit in your car and tell you something that belongs in the room. Perhaps he'll think: *so we're friends.* Perhaps it's simply raining. *Leave him standing?* That would be a cruel kind of correctness.

You wind down the window. ‘Mr Philander, I can't let you drown. Come back in, it's warm. I'll ring you a taxi, and I'll wait at the front till it's there.’ He sits in the waiting room, you at the desk. Eleven minutes. You talk about rain.

You write it down: *‘Waited for taxi in reception, 11 min.’* On Thursday you ask, ‘What was it like for you on Tuesday?’ ‘Good. I thought that you'd drive off.’ Pause. ‘My father would have driven off.’

*(If there'd been no taxi and lightning? Then you'd have driven him, and written that down too, and talked about it.)*

**A boundary isn't a wall. It's a railing.** One can lean on it.`, "HPCSA (2006, as amended) Ethical Rules, Annexure 12; Booklet 9; Allan (2016)");
H("eth-dilemmas", "law", "When may I tell someone?", `
**It stays here, except**

1. **He** says so (in writing)
2. **A law** says so: abused child, sexual offence against a child, abused older person
3. **A court** orders it. (*A lawyer's letter isn't a court. A subpoena: ask for advice first.*)
4. **Danger**: serious, to him or to a definite person
5. **Under 12**: the parent or guardian consents
6. **Dead**: next of kin, in writing

**Then**: as *little* as possible, to *as few* as possible, tell **him** first if it's safe, **write it down**

**Say it in the first session**, not when it's burning.`,
"He, law, court, danger, child, dead.", "Three phone calls before lunch", `
**9:10.** ‘This is Mrs Vermaak. My husband's seeing you. Just tell me whether he's coming *regularly*.’ You mayn't even say that you know him. ‘I can't tell you whether anyone's a client here. That goes for everybody; it would go for you, too. If you're worried about somebody, I can listen.’ She's annoyed. *Good. Just think of what it'd be like if you'd told her.*

**10:40.** ‘Bezuidenhout Attorneys. We need your file by Friday. You're obliged to do so.’ A letterhead isn't a judge. ‘Please send me his written consent or an order of court.’ You ring your client, *and* your professional indemnity insurance.

**11:55.** Your client himself, from the car. Quite calm. ‘I'm parked outside her work. I just want to talk to her. I've got it with me.’ ‘What have you got with you?’ Click.

*Serious. Definite. Now.* **This is number four.** 10111: name, car, address, ‘he may be armed’. Then *her*. Then your supervisor. Then the sheet of paper, with times.

At noon your hands are shaking. Three calls: say nothing, say nothing, **say everything**. The rule was the same each time: *whom does it protect?*`, "HPCSA Booklet 5; National Health Act 61 of 2003, s 14; Tarasoff v. Regents (1976), US, cited by South African authors but not binding here");
/* ---------- PSY 304 ---------- */
H("com-community", "people", "One child, five circles", `
**Bronfenbrenner**: from the inside out

- **Micro**: who touches him? *Mother, crèche, friend, church*
- **Meso**: do *they* know each other? *Mother and teacher*
- **Exo**: what decides about him without knowing him? *Mother's shifts, taxi routes*
- **Macro**: what does everyone take for granted? *Laws, language, apartheid's map*
- **Chrono**: when? *Before or after the job went*

**Three questions about every problem**

1. In which circle did it *begin*?
2. In which circle are we working?
3. **Is that the same one?**

*Most therapy works in the innermost. Many causes sit in the outermost.*`,
"Mine, between, above, around, when.", "Why he falls asleep in maths", `
Lesego, 10, falls asleep in maths. Referral: ‘Poor concentration.’

**Micro.** You ask him. He goes to bed at eight. He gets up at ten past four. **Meso.** Does the school know that? No. Does his mother know that he sleeps in class? No. *Nobody's ever told the other.* **Exo.** Why ten past four? The depot changed his mother's shift. She has to leave at five, so she drops him off at the neighbour's. The school opens at seven. **Macro.** She lives 47 kilometres from her work, because in 1968 somebody drew a line. **Chrono.** Since January.

Where do you begin? You could teach Lesego ‘sleep hygiene’. *He'd be the one who had to change, for a depot manager who's never heard of him.*

You make **two phone calls**. The caretaker is there from half past five anyway; there's a sofa in the sickroom. And a letter to the depot, with his mother's permission, about shifts for single parents. Three other mothers sign.

Seven weeks later he's awake in maths. No one's treated his concentration. **There was nothing wrong with it.**`, "Bronfenbrenner (1979)");
H("com-prevention", "treatment", "Pulling people out of the river", `
**Before, early, after** (Caplan)

- **Primary**: it doesn't happen at all
- **Secondary**: found early
- **Tertiary**: does less damage

**For whom?** (Institute of Medicine)

- **Universal**: everyone
- **Selective**: those at higher risk
- **Indicated**: those with the first signs

**What works well**: parenting programmes · social skills at school · home visits after the birth · less alcohol on sale · putting *means* out of reach

**What harms**: frightening them · one-off talks · *Scared Straight*

*Ask of every programme: compared with whom?*`,
"Never, early, less bad. All, some, these.", "One school, three doors", `
A headmistress, 900 pupils, two suicides in a year. ‘Please come and give a talk.’

A talk is what everyone wants. It's an hour, it costs little, *and by itself it does nothing*; done badly, with details, it does harm. So you draw her three doors.

**Everybody** (universal): not ‘suicide’ but *how do I notice that a friend isn't well, and which grown-up do I tell?* Three lessons, by their own teachers. A programme like that about halved suicide attempts among some 11,000 pupils in ten European countries.

**Some** (selective): those who were close to the two who died; those who've lost a parent. Someone who knows them asks each one, *personally*.

**These** (indicated): whoever's marks have plunged, who gives things away, who writes something. *Today*, with a name and a room.

‘And who's to do all that?’ ‘You've got 31 teachers. If *each one* knows what to ask and where to take the child, you'll have 31 doors.’

And quietly, the one that nobody thinks of: a letter to all parents about **what must be locked away at home**.

She'd wanted a speaker. She's got a plan.`, "Caplan (1964); Mrazek & Haggerty (1994); Wasserman et al. (2015), SEYLE, 11,110 pupils");
H("com-services", "law", "The Mental Health Care Act in seven steps", `
**Three kinds**: *voluntary* · *assisted* (can't decide, doesn't refuse) · **involuntary** (needs it, *refuses*, danger or serious harm)

**Involuntary**

1. **Application**: spouse, family, partner, guardian (Form 04). *Seen him within the last 7 days.*
2. **Two** practitioners examine him separately, one able to do a *physical* examination
3. **Head of the hospital** decides
4. **72 hours** of observation
5. Go home, stay voluntarily, *or* go on
6. **Review Board** checks, within 30 days
7. **High Court** checks as well

**In an emergency**: treat for **24 hours** without an application. **Police** may bring him (s 40).

*A registered psychologist can be one of the two.*`,
"Apply, two look, head decides, 72 hours, board, court.", "Friday evening, ten to eight", `
Mrs Ndaba on the phone, whispering. ‘He's nailed up the windows. He says that the water's poisoned. The children haven't drunk anything since yesterday.’

*He refuses. He's in danger, and so are the children.* You don't have to know the Act by heart so as to pass an exam. You need it **now**.

‘Are you safe? Where are the children?’ With you in the bathroom. ‘Can you get out?’ Yes, by the back door. ‘Then please go to your neighbour's with them now, stay on the phone.’ You hear a gate.

‘The law gives you a right. You're his wife. *You* can apply for him to be examined, even if he says no. The form's at the hospital, it's number four. They have to take it.’ ‘He won't go along.’ ‘The police are allowed to take him there. Not to prison. *To hospital.* Tell them: section 40, Mental Health Care Act.’

‘Am I having him locked up?’ She weeps.

‘You're having him *looked at*. For 72 hours. Two people have to examine him, then a board looks at it, and he can object. The law is watching over **him** as well.’

Three weeks later he opens the windows himself.`, "Mental Health Care Act 17 of 2002, ss 9, 27, 32–34, 40; General Regulations (2016)");
H("com-poverty", "safety", "Numbers to have in your head", `
**Tonight**

- Emergencies **112** · Police **10111** · Ambulance **10177**
- Suicide: SADAG **0800 567 567**
- LifeLine **0861 322 322**

**For whom?**

- Children: Childline **116**
- Violence by a partner: **0800 428 428**
- Drugs and alcohol: **0800 12 13 14**
- HIV and TB: **0800 012 322**

**For everyday life**: SASSA (grants) · Legal Aid (free) · clinic (free) · social worker · *ward councillor*

**A number isn't help.** Dial it *with* him.`,
"One-one-two, always. The rest: *look it up, but ring together.*", "The slip of paper", `
On the pavement in front of the clinic you find a slip in your own handwriting. *SASSA, 0800 60 10 11.* Folded once. Thrown away.

You remember who got it. Mrs Mthethwa, on Monday. You'd been pleased with yourself.

On Wednesday you ask her, without reproach. ‘Did you ring?’ She smiles politely. ‘I'm still going to.’ You wait. ‘… I have no airtime. And they always speak English.’

*Of course.* You've given a person who can't swim the address of a swimming pool.

‘Shall we do it now?’ Loudspeaker, your phone. 24 minutes of music. She tells you about her grandson. Then a voice; Mrs Mthethwa speaks isiZulu, *you* say nothing. She needs an affidavit and the birth certificate. ‘Where do I get …?’ Police station, two streets away. The student goes with her.

It took fifty minutes, the whole session. No interpretation, no technique. Three weeks later: the child support grant. *Then* she tells you why she can't sleep.

Since that day you count differently. **Not: how many slips have I given out? But: how many people have got through?**`, "Numbers as published by SADAG, LifeLine, Childline South Africa, the GBV Command Centre and the Department of Social Development; check them once a year");
H("com-par", "medicine", "HIV, TB and the mind", `
**HIV**

- Depression about **twice** as common
- Affects thinking: *slow, forgetful, clumsy*. Better with treatment.
- **Dolutegravir** (today's standard): can disturb sleep; take it in the *morning*
- **Efavirenz** (older): vivid dreams, low mood, rarely psychosis

**TB**

- **Isoniazid**: rarely psychosis; tingling feet (vitamin B6)
- **Cycloserine, terizidone** (resistant TB): *psychosis, depression, suicidal thoughts*. **Ask every time.**
- **Rifampicin** makes other medicines weaker: the pill, methadone, antipsychotics

**Every new psychosis**: HIV test. **Every tablet not taken**: *ask why, not who's to blame*.`,
"New tablet, new thoughts? *Ask for the date.*", "Two dates side by side", `
Siyabonga, 29, for six weeks he's been hearing his dead uncle. The family has been to see a prophet. You're the third.

You draw a line on a sheet of paper. *When did it begin?* ‘In March. After Easter.’ ‘And what was *new* in March?’ He thinks. ‘Nothing.’ His sister: ‘The tablets. For the strong TB.’ She fetches the packet out of her bag. You read slowly. *Terizidone.*

You put the two dates side by side. Tablets: 14 March. Uncle: 2 April. *Nineteen days.*

It isn't proof. The uncle did really die, HIV can do it, too, and he's lost his job. But a line like that belongs with a doctor, **today**. ‘Please don't stop by yourself. The TB could kill you. But there may be another tablet.’

You ring. The doctor: ‘Thank goodness, somebody's looked.’

Three weeks after the change the uncle's gone quiet. Siyabonga is almost sorry. ‘He did talk nonsense. But it was *his* voice.’

You nod. So you *also* talk about the uncle.

(And the prophet? He'd said, ‘Go to the clinic.’ *Nobody had mentioned that to you until you asked.*)`, "Doherty et al. (2013); Ciesla & Roberts (2001) on depression with HIV; South African HIV Clinicians Society guidelines");
H("com-critical", "assessment", "DSM or ICD: where they differ", `
**In South Africa**: one *thinks* mostly in the DSM and *bills* in ICD-10. ICD-11 is coming.

| | DSM-5-TR | ICD-11 |
|---|---|---|
| Schizophrenia | 6 months | 1 month |
| Grief | 12 months | 6 months |
| Complex PTSD | no | **yes** |
| Personality | 10 types | *how severe* + traits |
| Gaming | to be studied | disorder |
| Rules | exact counting | room for judgement |
| From | American psychiatrists | WHO, free |

**What both can't do**: say *why*. They're maps. **Different maps, same country.**

Agreement between two clinicians (DSM-5 field trials): PTSD good (κ .67), *depression poor* (κ .28).`,
"DSM counts, ICD weighs. Six and twelve, one and six.", "Ill in Geneva, well in Washington", `
Mr Sello, 24. Voices, a delusion, disordered speech, for ten weeks. In **ICD-11**: *schizophrenia* (one month is enough). In **DSM-5-TR**: *schizophreniform disorder* (it needs six).

On the same day, in the same chair, he has *two* illnesses, depending on which book is lying on the table.

His mother asks, ‘So has he got it or not?’

You could explain the committees to her. You say, ‘Nobody can see it in his blood. We have rules on when to use the word, and two good books draw the line in different places. One says, *call it that now*. The other says, *wait a bit, because some get well*. About what he **needs** they agree completely: medicine, sleep, his family, and somebody who stays with it.’

She thinks. ‘Like the two of them at church, about when Lent ends.’

*Better than any lecture on nosology.*

A diagnosis is a **tool**: it opens the clinic, pays the bill, gives people a word. It's true as a map is true. If the river's somewhere else, believe the river.`, "DSM-5-TR; ICD-11 CDDR; Regier et al. (2013)");
H("com-decolonial", "people", "Seven names, seven sentences", `
- **Fanon** (1952, 1961): colonialism makes ill, *right into the dream*
- **Biko** (1978): the oppressor's strongest weapon is the **mind of the oppressed**
- **Manganyi** (1973): *being-black-in-the-world*. South Africa's first black clinical psychologist
- **Freire** (1970): not filling heads, but **asking together**
- **Martín-Baró** (1980s): a psychology *from the point of view of the poor*. Murdered in 1989, a Jesuit.
- **Ngũgĩ** (1986): language carries a world
- **Ramose** (1999): *ubuntu*: a person **becomes** one through persons

**One question from all seven**: *Whose knowledge is this, and whom does it serve?*

**And one back**: is it *true*? That question belongs to everybody.`,
"Skin, mind, world, question, poor, tongue, together.", "The exam question and the woman in front of you", `
A student knows all seven, with dates. Distinction. On Monday her first client: Gogo Nkosi, 68, ‘depressive’.

She opens the manual. *‘What are your goals for therapy?’* Gogo looks at her kindly. ‘My child, have you eaten?’

That isn't resistance. The student could write it down as such. She hears something. **(Ngũgĩ)** She tries in isiZulu, haltingly. Gogo laughs, corrects her, *and sits up straighter*. Now *she's* the one who knows something. **(Freire)** What does Gogo call it? ‘Not depression. *Ngikhathele.* I'm tired.’ Tired of what? She cleaned in Waterkloof for 41 years. ‘They were good to me. They called me Mary.’ ‘What's your name?’ Long pause. ‘**Nomathemba.**’ **(Biko. Manganyi.)** *Mother of hope.*

Who ought to be here? ‘My sisters from church. Thursdays.’ **(Ramose)**

That was all of theory in forty minutes, and she hasn't quoted anyone.

Medicine? Perhaps that too; she's sleeping two hours. *One doesn't have to choose between Fanon and sertraline.* On Thursday eleven women come, in red blouses, and sing. The session overruns. **Nomathemba** sings the descant.`, "Fanon (1952, 1961); Biko (1978); Manganyi (1973); Freire (1970); Martín-Baró (1994); Ngũgĩ (1986); Ramose (1999)");
/* ---------- PSY 306 ---------- */
H("res-paradigms", "treatment", "Evidence-based practice has three legs", `
1. **Best research**
2. **Clinical experience**
3. **The patient**: his values, culture, wishes

**The ladder**, from strong to weak: meta-analysis of good trials → randomised trial → cohort → case-control → case study → opinion

**PICO**: *P*eople · *I*ntervention · *C*ompared with · *O*utcome

**‘It isn't evidence-based’** may mean

- tested, *doesn't* work
- never been tested
- tested, but not with *people like him*

**Three different things.** Ask which one is meant.`,
"Study, eye, he. Without one of them the stool falls over.", "‘My aunt swears by it’", `
Mrs Rall: ‘My son has ADHD. My aunt swears by a horse camp. 14,000 rand. What does *science* say?’

It's easy to say, ‘No evidence.’ That's lazy. *Which kind of ‘no’ is it?*

**P** boy, 9, ADHD. **I** horses. **C** compared with what? **O** what should get better? ‘That he can sit still at school.’ You look it up. A few small studies, no proper comparison group, mothers fill in the questionnaire, *and mothers who've paid 14,000 rand see an improvement*. So: **hardly tested**. Not: refuted.

**The first leg** says: for that aim, better first the things that have been tested. **The second**, your experience: he freezes with people and *thaws with animals*; you've seen it with the clinic's dog. **The third**: what does he want? ‘Will there be horses *every day*?’ His eyes!

‘As a treatment for ADHD I can't recommend it, and I wouldn't go into debt for it. As something that he's *good at* and that makes him happy: is there a stable nearby where he can muck out on Saturdays?’

There is. It costs him some sweat. The 14,000 stay with her, and the parent training is free.`, "APA Presidential Task Force (2006); Sackett et al. (1996)");
H("res-question", "numbers", "Every duration on one page", `
| How long | What |
|---|---|
| **3 days – 1 month** | acute stress disorder |
| **4 days** | hypomania |
| **1 week** (or hospital) | mania |
| **2 weeks** | depression |
| **1 month** | panic · PTSD (longer than) · selective mutism |
| **3 months** | insomnia · bulimia · binge eating |
| **6 months** | GAD · phobias · social · ADHD · schizophrenia |
| **1 year** | conduct · Tourette's · addiction (*within* a year) |
| **1 year** (child: 6 months) | prolonged grief |
| **2 years** (child: 1) | persistent depression · cyclothymia |

**Adjustment disorder**: begins within **3 months**, ends within **6** after the cause has gone.`,
"Four – seven – fourteen – thirty. Then three, six, twelve, twenty-four.", "Six people, one question", `
Don't cover the table with your hand. Walk through the waiting room and ask each one just this: ‘**Since when?**’

**Palesa**, robbed on Friday, shaking, doesn't sleep. ‘*Five days.*’ Not PTSD yet. Acute stress. Comfort, sleep, look again in four weeks.

**Riaan**, radiant, talks and talks, three hours' sleep. ‘*Since Thursday*,’ says his wife: five days. Hypomania, if it stays like that. If he had to go to hospital: mania, *at once*.

**Mrs Botes**, everything grey. ‘*Ten days.* Since my dog died.’ Not two weeks, and a reason. Not a depression. But come again on Tuesday.

**Themba**, worries about everything. ‘Always.’ Then *more than six months*, you'll get that far.

**Gugu**, voices. ‘*Since the holidays*,’ seven weeks. Schizophreniform. And don't wait for the calendar: **treat today**.

**Old Mr Steyn**, his wife's picture in his hand. ‘*Two years on Sunday.*’ Every day? ‘Every hour.’ That isn't ‘just grief’ any more.

Six times two words. You haven't made a diagnosis yet, *but you know which ones it can't be*.`, "DSM-5-TR");
H("res-sampling", "numbers", "Is that a big effect?", `
| | small | medium | large |
|---|---|---|---|
| Cohen's **d** | 0.2 | 0.5 | 0.8 |
| **r** | .1 | .3 | .5 |
| **η²** | .01 | .06 | .14 |
| Treat *n* so that *one more* gets well | 9 | 4 | 2–3 |

**People needed per group** (80% chance of finding it): d 0.8: **26** · d 0.5: **64** · d 0.2: **about 400**

**p < .05** doesn't say how big it is, nor how likely it is to be true.
**Confidence interval**: how small *might* it be?

*Cohen himself: use these only when you know nothing better.* In a **suicide**, a small effect is enormous.`,
"Two, five, eight. One, three, five. And 26 – 64 – 400.", "‘Significant!’", `
A rep for an app. ‘Clinically proven! p < .001!’ Glossy brochure.

You ask three questions. *‘How many?’* ‘12,000 users!’ Aha: with 12,000 almost everything is significant. *‘How big?’* He turns the pages. ‘Er … d is 0.09.’ On a scale from 0 to 27 that's about *half a point*. *‘Compared with whom?’* ‘With before.’ With **before**. Most people download an app when they feel worst. Afterwards it gets better, with or without an app.

Next day a colleague, downcast. ‘My pilot study didn't work. 14 people a group, p = .11.’ You ask the same three questions. *How many?* 14: far too few; for a medium effect one would need 64. *How big?* **d = 0.62.** *Compared with whom?* Randomised, waiting list.

‘It hasn't “not worked”. It *hasn't been able to show it yet*. The interval runs from minus 0.1 to plus 1.4. That's a reason to do it bigger, not to throw it away.’

The one was significant and empty. The other wasn't, and might be something.

**The little p is a doorbell. It says that somebody's there. Not who, and not how tall.**`, "Cohen (1988); Kraemer & Kupfer (2006); Cumming (2014)");
H("res-designs", "medicine", "A blow on the head", `
**Glasgow Coma Scale**: eyes **4** + speech **5** + movement **6** = **3 to 15**

- **13–15** mild · **9–12** moderate · **3–8** severe (*8 or less: intubate*)

**To hospital at once**: vomits more than once · more and more sleepy · headache getting worse · fit · one pupil bigger · clear fluid from nose or ear · weak on one side · *takes blood thinners*

**How long was he confused afterwards?** (post-traumatic amnesia) Over a **week**: severe

**Later, what the family notices**: tired · irritable · forgets · *no brakes* · ‘he isn't himself’

**Ask everyone**: *‘Have you ever been knocked unconscious?’* Prisoners, soldiers, rugby players, beaten women.`,
"Four eyes, five words, six moves. *Eight: critical.*", "‘He's been different since the scrum’", `
Ruben, 17, flanker, marks plunging, flares up, broke a door. The parents have come because of ‘puberty’.

You ask your standard question. ‘Ever been knocked out?’ ‘Nah.’ His father: ‘Well, there was that business in May.’ ‘What?’ ‘He got up straight away. Played on.’ ‘What do you remember of the second half, Ruben?’ He grins. Then not. ‘… Nothing, actually. I remember the *bus*.’

*Three hours missing.* And two weeks later another blow, says his mother, ‘but only a small one’.

Now go through it. Headaches in the afternoon? Yes. Light? Sunglasses in class. Sleep? Eleven hours and still tired. *Words he can't find.* He'd told nobody because the provincial trials are in August.

You don't explain feelings. You draw a phone battery. ‘Your brain has gone down to 40%, and you're running it at full brightness.’ Doctor. *No contact, no scrum*, until someone who knows about it says so. School in half days, then more.

‘And if I play all the same?’ ‘A second blow on a brain that hasn't healed can kill. It's rare. It's **always** a boy who wanted to play.’

In October the door has been repaired. He did it himself.`, "Teasdale & Jennett (1974); NICE NG232; Patricios et al. (2023), Amsterdam consensus on concussion in sport");
H("res-analysis", "assessment", "Which test looks at what?", `
- **Attention**: digit span forwards, cancelling out
- **Speed**: Trails A, coding
- **Working memory**: digit span *backwards*
- **Switching**: Trails **B**, card sorting (WCST)
- **Holding back**: Stroop
- **Learning words**: RAVLT (15 words, five times, *and after 30 minutes*)
- **Memory for shapes**: Rey figure from memory
- **Space**: *copying* the Rey figure, blocks, clock
- **Naming**: Boston
- **Fluency**: words with F-A-S; animals

**Before all of them**: eyes, ears, pain, sleep, language, schooling, *mood*. **And: is he really trying?**

*Read across, not down.* **One** low score is normal. A *pattern* means something.`,
"Attention – speed – hold – switch – stop – learn – see – name.", "Eighteen numbers and a melon", `
Mrs Govender, 62, once ran a shop. 18 scores. A beginner looks for the lowest one. *You* look for what belongs together.

*Digit span forwards*: fine. *Trails A*: fine. So she's awake and quick. **Trails B**: broke off. *Stroop*: many mistakes. *Card sorting*: found the first rule and stuck to it, though it had long been wrong. *F-A-S*: 11 in three minutes. *Animals*: 19, good.

**15 words**: learns 4, 6, 7, 7, 8. After 30 minutes by herself: 3. *With a list to choose from:* **14 out of 15**. *(So it's in there. She can't find it by herself.)*

**Rey figure**: begins with a small detail on the edge, wanders through it, everything's there, *nothing's in its place*.

Now put it into one sentence: she can do everything that's *offered* to her, and nothing for which she has to make a **plan** herself. **Front.**

‘What's cooking like?’ you ask her daughter. ‘She has everything ready, and then she stands there. Last week she just cut up a melon. For six people.’

*There it is again, in the kitchen.* A test that's true can be found in daily life. **If you can't find it there, distrust the test.**`, "Lezak et al. (2012); Strauss, Sherman & Spreen (2006); few South African norms: Ferrett et al. (2014), Shuttleworth-Edwards (2016)");
H("res-qual", "assessment", "Reading a Wechsler profile", `
- **Verbal comprehension**: what he's *learnt*, words. *School, language!*
- **Visual spatial** and **fluid reasoning** (WAIS-IV: together, perceptual reasoning): *new* puzzles
- **Working memory**: holding and turning over
- **Processing speed**: quick and exact

**Mean 100, SD 15. Subtests 10, SD 3.**

1. Does the full-scale score **make sense**, or are the parts too far apart?
2. **Strong and weak**: for him
3. **Is it rare?** Differences of 15 points between two indexes are *common*
4. What does it mean **on a Tuesday morning at school**?

**Low speed**: depression, ADHD, tablets, perfectionist, *or a careful child*`,
"Knows, solves, holds, hurries.", "Two boys, both ‘100’", `
Two reports, both: *full-scale IQ 100, average*. Two sets of parents nod and go home. Look again.

**Dylan**: 100, 101, 99, 100. A smooth lake. The 100 is true.

**Kagiso**: verbal **84**, fluid reasoning **123**, working memory **106**, speed **87**. Average: also 100 or so. That 100 is *nobody*. It's like someone with his head in the oven and his feet in the fridge: on average, comfortable.

*Verbal 84.* In which language? English, his third. That isn't what he can do; it's what he's been *offered*. *Fluid 123.* **Place 94 of 100.** He sees in seconds how something hangs together. *Speed 87*: you watched him. He rubbed out three times. He isn't slow. He's *exact*.

What does that mean on Tuesday morning? In the front row sits a boy who's got the answer, hasn't got the English word for it, and hasn't quite finished writing when the bell goes. His report says: *‘Average. Must try harder.’*

You write: ‘**Exceptionally gifted in thinking.** Needs more time, may explain it in Setswana first, and needs *harder* maths, not easier.’

His father reads it three times. He asks for a copy for the grandmother.`, "Wechsler manuals (WAIS-IV, WISC-V); Foxcroft & de Kock (2023); Shuttleworth-Edwards (2016)");
H("res-appraisal", "safety", "Five medicine emergencies", `
**You don't treat them. You recognise them, and ring.**

1. **Lithium poisoning**: *staggers, coarse trembling, vomits, slurs*
2. **Serotonin syndrome**: within **a day** of a new tablet or a higher dose: *twitches, sweats, wide pupils, diarrhoea, restless*
3. **Malignant neuroleptic syndrome**: antipsychotic, over **days**: *stiff as lead, high fever, confused*
4. **Clozapine**: *fever or sore throat* → blood test **today**. No stool for days → also today. Chest pain → now.
5. **Rash** with lamotrigine or carbamazepine: *skin, mouth, eyes, fever* → stop and go

**And always**: *stopping* suddenly (benzodiazepines, alcohol): **fits**`,
"Staggers · twitches · stiff · sore throat · rash.", "‘It's probably only flu’", `
Winter. Everybody's got something. Four of your clients have a temperature. *Three of them can stay in bed.*

**Lindelwa**, on sertraline for a year. Coughs, runny nose, 38°. ‘Get well, see you next week.’ **Mr Kok**, no tablets. Same. **Mrs Peer**, escitalopram for three years. Same.

**Bheki**, 26. Clozapine since April; it's the first medicine that's ever made his voices quiet. ‘Only a sore throat.’ You put down your pen.

Clozapine can, rarely, switch off the white blood cells. Then a sore throat isn't a sore throat, but the first bell of a blood poisoning. **He can't see the difference. Nor can you. Only the blood can.**

‘Bheki, when was your last blood test?’ ‘Oh … I missed it. The strike.’ You ring the clinic *with him sitting there*. ‘Clozapine, sore throat, 38.4, last blood count seven weeks ago.’ You notice how at the other end somebody stands up.

White cells very low. Hospital, antibiotics, isolation. It was a day away.

*It's a list of five lines. You'll need it perhaps four times in your life.* Bheki needed it once.`, "Mikkelsen et al. (2023) on serotonin syndrome and NMS; Baird-Gunning et al. (2017); South African Standard Treatment Guidelines");
H("res-ethics", "medicine", "What antipsychotics do to the body", `
**Movement**, by the clock

- **Hours to days**: *cramp* of neck, jaw, eyes (**dystonia**). Frightening, *quickly cured by an injection*.
- **Days to weeks**: *can't sit still* (**akathisia**). **A risk for suicide. Not ‘anxiety’!**
- **Weeks**: *stiff, slow, trembles* (**parkinsonism**)
- **Months to years**: *chewing, tongue* (**tardive dyskinesia**). May stay.

**Metabolism**, above all olanzapine and clozapine: *hunger, weight, sugar, fats*. **People with schizophrenia die some 15 years earlier, mostly of the heart.**

**What nobody says of his own accord**: periods stop, breasts, *sex*. **Ask.**

*He has reasons for not taking them. Find out what they are.*`,
"Cramps, can't sit, can't move, can't stop. *Hours, days, weeks, years.*", "‘He's getting more restless, he needs more’", `
Jabu, 23, in hospital for nine days. The ward report: ‘Increasingly agitated. Paces all night. Haloperidol increased.’ Next day: ‘More agitated. Increased again.’

You sit down with him. He stands up. Sits down. Stands up. His legs are cycling. ‘Is it the voices, Jabu?’ ‘*No!* They're quieter!’ ‘What is it then?’ ‘It's in my **legs**. As if there were ants *in* them. If it doesn't stop, I don't want to live any more.’

*Take that last sentence seriously.* **Akathisia.** It isn't the illness. It's the tablet. And every ‘more’ makes it worse. It's a circle that looks quite reasonable on the chart.

‘Since when?’ ‘Since Thursday.’ On Wednesday: first dose. *Put the dates side by side.*

You go to the doctor. Not: ‘You've made a mistake.’ But: ‘Could I show you something? He says that the voices are *better*, and the restlessness is in his legs. It began the day after. **Could it be akathisia?**’ She looks at the chart. ‘Oh. Yes. *Damn.*’

Lower dose, something against it. The next night he sleeps. In the morning he's sitting, quite still, and eating porridge. It's one of the finest sights in psychiatry.`, "Barnes (1989); Hjorthøj et al. (2017) on years of life lost; Leucht et al. (2013)");
H("res-proposal", "assessment", "A referral that gets read", `
**One page. The most important thing first.**

1. **What do I want from you?** *(first line!)*
2. **How urgent?** Today · this week · this month
3. **Who**: name, age, language, number, *who to ring*
4. **What**: three sentences. Since when, how bad, what's *new*.
5. **Risk**: named, *or* expressly none
6. **What we've tried**, tablets, allergies
7. **What he and the family want and fear**
8. **He's agreed to it.** My name, my number, *when I can be reached*

**Leave out** what isn't needed there (*affairs, quarrels, rumours*).

**Then ring.** And tell him what's going to happen.`,
"Want, when, who, what, risk, tried, hope, yes.", "The sixteenth letter", `
Dr Naicker, neurologist, has 40 letters on her desk. She reads the first two lines of each.

**Letter 15.** ‘Dear Colleague, thank you for seeing this pleasant 58-year-old gentleman, whom I have been seeing since March of last year in the context of an adjustment difficulty after his retirement from the municipality, where he …’ *Pile on the right.* In February, perhaps.

**Letter 16.** ‘**Question: early frontotemporal dementia? Please within two weeks.** Mr Daniel Hartley, 58, minister. For 12 months *changed in character*: tactless, no longer notices when his wife weeps, eats sweets compulsively. Memory good (MoCA 27). No alcohol. No thoughts of suicide. **New: on Sunday he drove against the traffic.** His wife knows of this letter and is frightened of the word. Please ring *her*: 082 … I'm on 012 … between one and two.’

She picks up the phone *before* she's finished reading.

The same man. Letter 15 was yours too, in the first draft. You'd been proud of the tone.

**Politeness is that she gets what she needs in ten seconds.** And that Mrs Hartley hears a voice on Thursday that says, ‘I've read about your husband. Shall we begin with how *you* are?’`, "HPCSA Booklet 9; NICE NG97 on referral for suspected dementia. The number in the example is left blank on purpose");
/* ---------- INT 401 ---------- */
H("int-metamodel", "assessment", "Whom do I send him to?", `
- **Psychiatrist**: psychosis, mania, severe depression, danger, medication
- **GP, clinic**: *always* for something new in the body
- **Neurologist**: fits, memory, sudden loss, a changed personality
- **Social worker**: child in danger, money, a roof
- **Occupational therapist**: daily life, hands, school, work
- **Speech therapist, audiologist**: *before every learning diagnosis*
- **Dietitian** (eating), **physiotherapist** (pain)
- **Lawyer, Legal Aid**
- **Priest, pastor**: guilt that needs *absolution* and not therapy; the questions of God

**Ask yourself**: *Is this mine? Can I do it? Would he be better off with someone else?*

**To refer isn't to be rid of him.** Ring in two weeks' time.`,
"Not ‘Who's to blame?’ but ‘Whose is it?’", "One man, five doors", `
Mr Fortuin, 47. ‘I'm no use any more.’ You could keep him: an hour a week, depression, protocol, 16 sessions. *It'd even be billable.*

But listen. ‘My back's been gone since the accident at the harbour.’ (**Physiotherapist.** *And was the accident ever reported? Compensation?* → **Legal Aid.**) ‘I can't hold a pen any more.’ (**Occupational therapist.** *Or is it a nerve?* → **doctor**.) ‘My wife's on night shift, the little one's alone.’ (**Social worker.** Not as a threat, *as help*.) ‘In '99 I did something. I've never told anybody. Not a crime. A *sin*.’

There's a silence.

You could work on his ‘dysfunctional guilt’. But you hear that he's using the word exactly, as somebody does who knows what it means. ‘You're Catholic, Mr Fortuin?’ ‘I used to be.’ ‘What you're telling me doesn't sound like an illness. It sounds as if you've been standing in front of a door for a long time. I can't open that one. **But I know who can.**’

He goes on Saturday. On Monday his back hurts just as before. He says, ‘But I'm carrying *less*.’

And you? You're still there. For the fifth door: the sadness that remains.`, "HPCSA scope of the professions; CCC 1422–1424, 1453");
H("int-pioneers", "safety", "It looks spiritual, and it's an emergency", `
**To hospital, not (only) to prayer**

- **Days after a birth**, sleepless, ideas about the child: *postpartum psychosis*
- **Doesn't move, doesn't speak, stays in strange positions, doesn't eat**: *catatonia*. Treatable, sometimes within hours. Untreated it can kill.
- **Young person, within weeks**: psychosis **+** fits **+** strange movements of the face: *brain inflammation* (anti-NMDA)
- **Fever and confused**: delirium, meningitis, malaria
- **Attacks**: short, always the same, afterwards confused: *epilepsy*

**The Church says the same**: before an exorcism it must be *ascertained that it isn't an illness* (CCC 1673), and only with the bishop's **express permission** (canon 1172).

**Pray *and* drive.** Grace doesn't need you to leave out the doctor.`,
"Birth, statue, fits, fever, attacks: *drive first*.", "The girl who stood there", `
Three days ago Nosipho, 19, stopped moving. She's standing in the kitchen with one arm half up. When her mother lowers it, it stays where she puts it. *Like wax.* She doesn't speak. She hasn't drunk anything since yesterday.

The house is full. A deacon, two aunts, candles. They're praying the third rosary. Somebody says, ‘It's a spirit.’ They've rung you because you ‘know both’.

You kneel down for one decade. You mean it. Then you get up and take the deacon aside. ‘I know this. It's called *catatonia*. It's an illness of the body, and she's drying out. She'll die of that before we get to know anything about a spirit.’

He hesitates. ‘And if it *is* one?’ ‘Then the hospital won't hurt her. But if it's an illness, and we wait …’ You add, ‘The Catechism itself says: first make sure that it isn't an illness.’ He's silent. Then he blows out the candle, very carefully, and says, ‘**I'll fetch the car.**’

He carries her. In the back seat the aunts go on praying.

In casualty the doctor gives her lorazepam through a drip. *After forty minutes* she turns her head, sees all those people, and says, ‘Why are you all *here*?’

The deacon weeps like a child. ‘That,’ he says, ‘was a miracle.’ You think of Aquinas, ST I q. 105 a. 5, *God works in every worker*. ‘Yes,’ you say.`, "Rogers et al. (2023), catatonia guideline; Bergink et al. (2016); CCC 1673; CIC can. 1172; ST I q. 105 a. 5");
H("int-virtue", "people", "Burning out, and how one notices", `
**Three signs** (ICD-11: from *work*, not an illness)

1. **Empty**: tired, and sleep doesn't help
2. **Cold**: ‘the borderline from three o'clock’
3. **Useless**: nothing I do does anything

**Differs from depression**: on holiday it's *better*.
**Differs from compassion fatigue**: that comes from *their* stories, pictures as well.

**What protects**: supervision (*not a luxury*) · a manageable number · varied work · colleagues who laugh · sleep · **something that has no use** · prayer, Sunday

*Aquinas:* **acedia** is sadness at a *good* thing (ST II-II q. 35 a. 1). Ask yourself: am I tired **from** the good, or **of** the good?

**HPCSA**: whoever's impaired must do something about it. It's a duty.`,
"Empty, cold, useless.", "He'd forgotten her name", `
Thursday, the seventh one. She's crying. You notice that you're counting the ceiling tiles. *Fourteen across.* You nod in the right places. She says, ‘… and then he took the children.’ And you don't know **which** she is.

You save yourself with a sentence that always fits. She goes, grateful. You remain sitting in the dark.

You could say: *a long week*. You go through it, as you would with a client. **Empty?** Slept nine hours on Sunday, woke up tired. **Cold?** On Tuesday you said ‘my OCD’ and meant Mr Franken. **Useless?** You haven't told anyone about a success since April. Three out of three.

The hardest call of the week isn't about any of them. ‘Marlene? It's me. I counted ceiling tiles.’ Your supervisor doesn't laugh. ‘How many?’ ‘Fourteen.’ ‘I got to nineteen once. Come tomorrow.’

What she prescribes is humiliatingly simple. Seven clients a day → five. No trauma after four o'clock. The choir, *which you'd given up because of work*. And one sentence: ‘You aren't their saviour, my dear. *That position's been filled.*’

Two weeks later: ‘Mrs **Abrahams**,’ you say, ‘last time I wasn't quite there. I'm sorry. Tell me about the children again.’ She looks at you. ‘I noticed,’ she says. ‘I thought: *you too*.’`, "ICD-11, QD85; Maslach & Leiter (2016); ST II-II q. 35; HPCSA Booklet 2");
H("int-suffering", "assessment", "Asking about faith in two minutes", `
**FICA** (Puchalski)

- **F**aith: ‘Is there something that gives you strength, or a faith?’
- **I**mportance: ‘What part does it play in what we're talking about?’
- **C**ommunity: ‘Are there people who belong to it?’
- **A**ddress: ‘What would you like me to do with it here?’

**Listen: does it carry, or press?**

- *carries*: God's with me, I'm forgiven, people pray with me
- *presses*: God's punishing me, he's left me, *the congregation has dropped me*. **That goes with worse health.**

**Don't** preach. **Don't** explain it away. **Don't** pray unless he asks *and* it's true for you.

*‘Why, God?’ isn't a symptom.* It's Psalm 22.`,
"Faith, important, companions, and here? *Carries or presses?*", "Eleven sessions about nothing", `
Mr Lategan, 60, pancreatic cancer, polite. Eleven sessions about sleep, food, the will. Something's in the room and hasn't been named.

You've never asked. *You'd thought that he'd bring it up.* He'd thought that it wasn't allowed here.

‘Mr Lategan, I ought to have asked you this long ago. Is there something that carries you? A faith?’ He laughs, briefly, not kindly. ‘I was an elder for thirty years.’ **Was.** ‘And now?’ ‘Now I say my prayers, and it's like ringing a number that's been cut off.’

*It presses.* You don't say, ‘God hasn't left you.’ (You'd like to. It might even be true. It would close the door.) ‘What do you say when nobody picks up?’

Long silence. ‘I say: *What did I do?*’

He'd been carrying that since April. ‘Whom could you tell that to?’ ‘Not the minister. *I* used to be the one who comforted people.’ ‘What did you say to them?’ He looks out of the window. ‘I read them Psalm 88. It's the only one that ends in the dark. I used to say: *Look, even that's in the Bible.*’

You're both quiet for a while.

‘I'd forgotten that,’ says Mr Lategan.`, "Puchalski & Romer (2000); Exline et al. (2014) on spiritual struggle; Pargament et al. (2001)");
H("int-scrupulosity", "assessment", "Tender conscience, scruple, or delusion?", `
| | Tender conscience | Scrupulosity (OCD) | Delusion of guilt |
|---|---|---|---|
| Thought | I did wrong | *What if* I did? | I'm damned. **Certain.** |
| After Confession | **peace** | an hour, then doubt | nothing changes |
| Does he doubt it? | | all the time | never |
| Helps | sacrament | **ERP + one confessor** | *doctor, today* |

**OCPD** is something else again: rules, lists, being right. *It doesn't bother **him**. It bothers the others.*

**Rule for scruples** (St Alphonsus, St Ignatius): *obey one good confessor, and act against the scruple.* That **is** exposure, 300 years earlier.`,
"Peace? An hour? Never? *Look at what Confession does.*", "Four people in the queue", `
Saturday, four o'clock. Four people are waiting for Confession.

**Anna** has lied to her sister. It weighs on her. She confesses, comes out, *breathes*, rings her sister. **Conscience.** Nothing to treat. It works.

**Bruno** has confessed the same thing three times this week. ‘Perhaps I wasn't *really* sorry. Perhaps I left out a detail. Perhaps the priest didn't hear it properly.’ He's shaking. An hour after absolution it begins again. **Scrupulosity.** It isn't that he believes too much. It's an illness that's moved into his faith, because that's where he's most vulnerable. *Every further confession feeds it.*

**Clara** is quite calm. ‘I've committed the sin that can't be forgiven. I'm already dead. I only came to say so.’ She hasn't eaten for four days. She isn't asking anything. **Delusion.** Severe depression. *Hospital, now.* The priest leaves the queue standing.

**Dirk** isn't waiting for himself. He's telling the woman in front that one doesn't kneel like that, and has a list for the parish priest. He's fine. **OCPD, perhaps.** *His wife isn't fine.*

The same queue, the same word, *guilt*. Good that the priest and the psychologist have each other's number.`, "DSM-5-TR; Abramowitz & Jacoby (2014); St Alphonsus Liguori, Theologia Moralis I; St Ignatius, Spiritual Exercises 345–351");
H("int-direction", "law", "The seal of Confession and professional secrecy", `
**The seal** (canons 983, 1386; CCC 1467): **absolute**. No exception. Not to save a life, not for a court. Not even with a hint. *Whoever breaks it directly is excommunicated by that very act.*

**Professional secrecy**: strict, **with exceptions**: consent, law, court, danger

**Spiritual direction** outside Confession isn't under the seal, but is confidential, *and abuse of children must be reported*

**So**

- You can **never** ask a priest what was confessed
- A priest may never tell you, *not even that somebody was there*
- Say **clearly** to a client: ‘*I'm not a priest. With me there are limits.*’
- Never try to get at a secret by way of the *other* person`,
"The priest: never. You: hardly ever. *He has to know which of the two he's sitting with.*", "‘It's as if I were confessing to you’", `
Mr Pretorius, 51, devout, relieved. ‘With you I can say everything. It's as if I were confessing.’

A lovely compliment. **Stop him.** *Now*, before the next sentence. ‘Mr Pretorius, may I interrupt you for a moment? I'm glad that you trust me. But it's *not* like that, and it's important. What you tell your priest in Confession, he takes to his grave. **I can't promise that.** If a child's in danger, I have to report it. If somebody's life is at stake, too.’

He's gone very still. You wait. You can hear the clock.

It would've been easier not to interrupt him. You'd have found out more. *And he'd never have forgiven you, rightly.*

‘And if it was a long time ago?’ he says. ‘Then it depends on who's in danger **today**.’

He looks at his hands for a long time. He could go now. You've opened the door for him.

‘My nephew,’ he says, ‘is living with him now.’

*He knew what he was doing.* That's the difference between a trap and a decision. On Monday it's been reported, with his name, *because he wanted it so*. On Saturday he goes to Confession as well. What he says there you don't know. **You don't ask.**`, "CIC cann. 983–984, 1386 §1 (as revised in 2021); CCC 1467; Children's Act 38 of 2005, s 110");
H("int-clients", "treatment", "Ending well. And if you've forgotten everything", `
**Ending**: say it early (*‘about three more’*) · what's better? · **how did you do that?** · signs that it's coming back · plan · what was hard *between us*? · say goodbye, properly

**If you've forgotten everything else**

1. **Is he safe?**
2. **Is it the body?**
3. **What does he want?**
4. **What keeps it going?**
5. **Whom has he got?**
6. **What don't I know, and whom can I ask?**

*Aquinas:* the one who heals from within is nature itself; the doctor **helps** (ST I q. 117 a. 1). You aren't the cause of his getting well. *You were there.*`,
"Safe, body, wish, why still, who, ask.", "The last quarter of an hour", `
Refilwe, two years. Today's the last time. She's put on a dress.

You go through it. *‘What did you notice first, back then?’* ‘That I wasn't singing.’ *‘And if you notice it again?’* She takes the folded sheet from her bag. Quite soft by now. ‘Ring Palesa. Get up at seven. *Not wait until I feel like it.* And if it goes on for two weeks: you.’

*‘What was difficult with me?’* She thinks. ‘When you went on leave. And once, in March, you weren't really there.’ ‘I remember.’ ‘You *said* so, afterwards. My father never said anything like that.’

‘And how did you manage it?’ ‘*You* …’ ‘No. **You.** I was here for fifty minutes a week. The other 10,030 were yours.’ She laughs. She's crying as well. Both fit.

There's still a quarter of an hour. A beginner fills it. You leave it empty. The afternoon sun is on the carpet; it's green, she'd needed two years ago to be asked what colour it was.

‘I don't know what one says now,’ says Refilwe.

‘Nor do I. I've never learnt that by heart.’

She gets up. At the door she turns round, as they all do. You brace yourself. But it isn't a secret this time.

‘I sang in the car,’ she says. ‘*On the way here.*’`, "ST I q. 117 a. 1; Norcross et al. (2017) on ending therapy");
});
