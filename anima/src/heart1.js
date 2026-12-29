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
