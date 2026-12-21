A.pack("academy", A => {
/* Year 1 at degree depth, part 3: PSY 102 sensation, perception, consciousness, learning (Weiten chs 4–6). */
const L = o => { A.lessons[o.id] = Object.assign({track:"core"}, o); };

L({id:"core-sensation", title:"Sensation: how the senses work", refs:"Weiten ch. 4 · Fechner · Hubel & Wiesel (1959) · Melzack & Wall (1965) · ST I q.78 a.3; q.17 a.2", mins:24,
outcomes:["Distinguish sensation from perception and explain transduction","Explain absolute and difference thresholds, Weber's law, signal-detection theory and sensory adaptation","Describe the eye, the retina (rods and cones) and visual pathways, including feature detectors","Explain trichromatic and opponent-process theories of colour vision","Describe hearing, including place and frequency theories, and the skin, chemical and body senses","Explain gate-control theory of pain","Explain Aquinas's account of the external senses and why the senses are not deceived about their proper objects"],
sections:[
 {h:"Sensation and perception", body:`**Sensation** is the stimulation of sense organs and the conversion of physical energy into neural signals. **Perception** is the selection, organisation and interpretation of those signals into meaningful experience. In practice they blend, but the distinction helps: your eyes register patterns of light (sensation); your brain sees a friend's face (perception).

Every sense performs **transduction**: converting one form of energy (light, sound waves, pressure, chemicals) into the electrochemical language of neurons. Specialised **receptor** cells do this, and each sense has its own pathway to the brain. Johannes Müller's 'doctrine of specific nerve energies' observed that what we experience depends on which nerve is stimulated, not on how: pressing on your closed eye produces flashes of light.`},
 {h:"Psychophysics: measuring the senses", body:`**Psychophysics**, founded by Gustav Fechner, studies how physical stimuli relate to psychological experience.

- The **absolute threshold** is the minimum stimulus intensity detected 50% of the time. Human senses are remarkably sensitive: on a clear dark night we could, in principle, see a candle flame far away.
- The **difference threshold** or **just noticeable difference (JND)** is the smallest change we can detect. **Weber's law** states that the JND is a constant **proportion** of the original stimulus. If you can notice adding 1 kg to 50 kg, you need about 2 kg to notice a change in 100 kg. We notice relative, not absolute, change.
- **Signal-detection theory** recognises that detection depends not only on sensitivity but on **decision criteria**: expectations, motivation and fatigue. A radiologist scanning X-rays makes **hits**, **misses**, **false alarms** and **correct rejections**; a cautious one makes more false alarms but fewer misses. The theory is widely used in medical diagnosis and security screening.
- **Sensory adaptation** is the gradual decline in sensitivity to unchanging stimulation: you stop noticing the smell of your own house. It frees attention for change, which is usually what matters.

**Subliminal perception**, the registration of stimuli below awareness, is real in the laboratory: very brief images can subtly influence judgements. But claims that hidden messages in advertising or music powerfully control behaviour are not supported.`},
 {h:"Vision", body:`Light enters through the **cornea** and **pupil**, whose size is adjusted by the **iris**. The **lens** focuses the image on the **retina**, the light-sensitive layer at the back of the eye, a process called **accommodation**. Nearsightedness and farsightedness arise when the image is focused in front of or behind the retina.

The retina contains two kinds of receptors:

- **Cones**: concentrated in the **fovea**, the centre of sharpest vision; responsible for colour and fine detail; work best in bright light.
- **Rods**: spread through the periphery; very sensitive in dim light, but not to colour. This is why you see faint stars better out of the corner of your eye, and why colours fade at dusk. **Dark adaptation** takes about 30 minutes as rods regain sensitivity.

Signals pass to **bipolar** and **ganglion cells**, whose axons form the **optic nerve**. Where it leaves the eye there are no receptors: the **blind spot**, which the brain fills in. At the **optic chiasm**, fibres from the inner half of each retina cross, so each hemisphere receives information from the opposite visual field. Signals travel via the **thalamus** to the **primary visual cortex** in the occipital lobe.

David Hubel and Torsten Wiesel (1959), recording from single cells in cats' visual cortex, discovered **feature detectors**: neurons responding selectively to lines of a particular orientation, movement or edges. Information then flows along two streams: a **'what' pathway** (to the temporal lobe, recognising objects) and a **'where/how' pathway** (to the parietal lobe, location and action).`},
 {h:"Colour vision", body:`Two theories, once seen as rivals, both turned out to be right at different stages:

- **Trichromatic theory** (Young and Helmholtz): the retina has three types of cones, most sensitive to short (blue), medium (green) and long (red) wavelengths; all colours arise from their combined activity. **Colour blindness**, usually red–green and far more common in males because the relevant genes are on the X chromosome, results from missing or abnormal cones.
- **Opponent-process theory** (Hering): colour is coded in opposing pairs, red versus green, blue versus yellow and black versus white. It explains **afterimages**: stare at a red patch and then look at a white wall, and you see green.

The modern synthesis: trichromatic coding happens in the cones; opponent coding happens later, in retinal ganglion cells and the thalamus.`},
 {h:"Hearing and the other senses", body:`**Sound** is vibration travelling through a medium as waves. **Amplitude** is experienced as **loudness** (measured in decibels); **frequency** as **pitch** (measured in hertz; humans hear roughly 20 to 20,000 Hz); and complexity of the wave as **timbre**.

Sound waves are funnelled by the outer ear to the **eardrum**, transmitted through three tiny bones (hammer, anvil, stirrup) to the **cochlea**, a fluid-filled coil in the inner ear. Waves in the fluid move the **basilar membrane**, bending **hair cells** that transduce vibration into neural signals. How is pitch coded? **Place theory** (Helmholtz, refined by Békésy) holds that different frequencies vibrate different places on the membrane. **Frequency theory** holds that the firing rate matches the sound's frequency. Both operate: frequency coding for low pitches, place coding for high. Prolonged exposure to loud noise damages hair cells permanently, a real risk with earphones.

**Taste** (gustation) has five basic qualities, sweet, sour, salty, bitter and umami, detected by taste buds, though flavour depends heavily on **smell** (olfaction), which is why food is bland with a cold. Smell is unusual in projecting directly to the limbic system, which may explain its strong links with memory and emotion.

The **skin senses** register pressure, temperature and pain. The **kinaesthetic** system monitors the position of body parts, and the **vestibular** system in the inner ear monitors balance; conflicts between vestibular and visual signals cause motion sickness.`},
 {h:"Pain", body:`Pain signals travel along two kinds of fibres: fast, myelinated **A-delta fibres** (sharp, immediate pain) and slow, unmyelinated **C fibres** (dull, aching pain). But pain is not a simple readout of tissue damage. Soldiers with severe wounds sometimes report little pain; people can feel pain in a limb that has been amputated (**phantom limb pain**); and anxiety, attention and meaning powerfully affect how much it hurts.

Ronald Melzack and Patrick Wall's **gate-control theory** (1965) proposed that incoming pain signals pass through a 'gate' in the spinal cord that can be opened or closed by other input: rubbing an injury stimulates other fibres that partly close the gate, and signals descending from the brain, shaped by attention, mood and expectation, can close or open it. The brain also releases **endorphins** that dampen pain. Gate-control theory transformed pain treatment, supporting psychological interventions such as CBT for chronic pain, and it shows clearly that pain is a biopsychosocial experience.`},
 {h:"Applying it", kind:"pr", body:`- Why does a hospital radiologist's error rate depend partly on how worried they are about missing a tumour? (**Signal-detection theory**: the decision criterion shifts; a cautious criterion means fewer misses but more false alarms.)
- Why do you notice a clock ticking only when it stops? (**Sensory adaptation** and our sensitivity to change.)
- A chronic pain patient says, 'If it's psychological, it isn't real.' How would you answer? (Gate-control theory: pain is always real and always involves the brain; psychological factors open or close the gate, so psychological treatment can genuinely reduce pain.)

**Self-test:** which receptors would you rely on to see a faint star, and where on the retina are they most concentrated?`},
 {h:"What the senses cannot get wrong", kind:"th", body:`Aquinas held that each sense has a **proper object**: colour for sight, sound for hearing. About its proper object a sense is not deceived, except by accident, as when the organ is diseased; error arises mainly in judgements about what the coloured thing is, or where it is (ST I q.17 a.2). Modern perception science largely agrees: most 'illusions' are errors of interpretation, not of raw sensation.

This is the root of Thomistic **realism**: through the senses we are really in contact with the world, not merely with our own sensations.`}
],
theo:{h:"The senses receive form without matter", body:`**The five external senses (ST I q.78 a.3).** Aquinas asks whether the five external senses are suitably distinguished. He answers that senses are distinguished by the kind of change (*immutatio*) the sense organ undergoes from its object. In sight, the change is most 'spiritual': the eye does not become coloured, yet it receives colour. In hearing and smell there is also a physical change in the object (sound requires vibration; smell some alteration in the body). Touch and taste involve the most physical change. He ranks sight as the most 'spiritual' and therefore the noblest sense, the one that shows us the most differences between things.

**Form without matter.** Following Aristotle, Aquinas teaches that a sense receives the **form** of a sensible object **without its matter**, as wax receives the shape of a signet ring without its gold or iron. When you see a red apple, the apple's redness is present in your seeing in a new way, called **intentional being** (*esse intentionale*), not as a physical coating on your eye. Transduction is a remarkable modern parallel: physical energy is turned into a neural code that carries information about the object without being the object.

**Truth and the senses (ST I q.17 a.2).** Aquinas asks whether falsity is in the senses. Because each sense is naturally ordered to its proper object, it is not deceived about it except by accident (a fevered tongue tastes sweet things as bitter). Falsity in the strict sense is found in **judgement**, the act of the intellect affirming or denying, which is why perception can be trained and corrected by reason.

**Why it matters.** The Church has consistently defended a **realist** philosophy that holds we can know reality, not only appearances. St John Paul II's *Fides et Ratio* calls for a philosophy of 'genuinely metaphysical range', capable of transcending empirical data to reach truth (§83). For a psychologist this is practical: clients are not trapped in their perceptions, because perception is open to correction by evidence and reason, the assumption behind every cognitive therapy.`,
 terms:[["Proper object (proper sensible)","What a single sense alone perceives: colour for sight, sound for hearing."],["Intentional being (esse intentionale)","The way a form exists in a knower, as information about the object, rather than physically."],["Immutatio","The change undergone by a sense organ in sensing; Aquinas distinguishes 'spiritual' and 'natural' changes."],["Realism","The view that we know the world as it is, through the senses and intellect, not just our ideas of it."]],
 read:"ST I q.78 a.3; ST I q.17 a.2; Fides et Ratio 83"},
terms:[["Sensation and perception","Converting energy into neural signals, versus organising and interpreting them."],["Transduction","Conversion of physical energy into neural impulses by receptors."],["Absolute threshold","The minimum stimulus detected 50% of the time."],["Weber's law","The JND is a constant proportion of the original stimulus."],["Signal-detection theory","Detection depends on sensitivity and decision criteria."],["Rods and cones","Receptors for dim light and peripheral vision, versus colour and detail."],["Feature detectors","Neurons responding to specific features such as lines and edges."],["Trichromatic and opponent-process theories","Three cone types; opposing colour pairs explain afterimages."],["Place and frequency theories","Pitch coded by location on the basilar membrane or by firing rate."],["Gate-control theory","Pain signals are modulated by a spinal 'gate' influenced by other input and the brain."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 4. Hubel, D.H. & Wiesel, T.N. (1959) Receptive fields of single neurones in the cat's striate cortex. *Journal of Physiology*, 148(3), 574–591. Melzack, R. & Wall, P.D. (1965) Pain mechanisms: a new theory. *Science*, 150(3699), 971–979. Goldstein, E.B. & Brockmole, J.R. (2017) *Sensation and Perception*, 10th edn. Boston: Cengage. John Paul II (1998) *Fides et Ratio*. Aquinas, *Summa Theologiae* I q.17 a.2; I q.78 a.3.`,
quiz:[
 {q:"Converting light into neural signals is called:", o:["Perception","Transduction","Adaptation","Accommodation"], a:1, why:"Performed by receptors."},
 {q:"Weber's law states that the JND is:", o:["A constant amount","A constant proportion of the stimulus","Zero for strong stimuli","Unrelated to intensity"], a:1, why:"Relative, not absolute, change."},
 {q:"Signal-detection theory adds which factor to sensitivity?", o:["Receptor type","Decision criteria such as expectation and motivation","Wavelength","Myelin"], a:1, why:"Hits, misses, false alarms, correct rejections."},
 {q:"Which receptors work best in dim light?", o:["Cones","Rods","Hair cells","Taste buds"], a:1, why:"Rods; cones need bright light."},
 {q:"Hubel and Wiesel discovered:", o:["The blind spot","Feature detectors in the visual cortex","Opponent cells","The cochlea"], a:1, why:"Neurons tuned to orientation and movement."},
 {q:"Seeing a green afterimage after staring at red supports:", o:["Trichromatic theory","Opponent-process theory","Place theory","Gate-control theory"], a:1, why:"Red–green opposition."},
 {q:"Pitch is mainly coded by:", o:["Amplitude","Frequency and place on the basilar membrane","The eardrum's colour","Timbre"], a:1, why:"Both frequency and place theories operate."},
 {q:"Which sense projects most directly to the limbic system?", o:["Vision","Hearing","Smell","Touch"], a:2, why:"Hence strong links with emotion and memory."},
 {q:"Gate-control theory proposes that pain:", o:["Is a direct readout of tissue damage","Is modulated by a spinal gate influenced by other input and the brain","Has no psychological component","Is only in the mind"], a:1, why:"Melzack and Wall (1965)."},
 {q:"For Aquinas (ST I q.17 a.2), the senses are not deceived about:", o:["Everything","Their proper objects, except by accident","Distances","What things are"], a:1, why:"Error is mainly in judgement."},
 {q:"Aquinas ranks which sense as most 'spiritual'?", o:["Touch","Taste","Sight","Smell"], a:2, why:"ST I q.78 a.3."}],
mem:{keys:[["Psychophysics","Absolute threshold, JND and Weber's law, signal detection, adaptation."],["Colour vision","Trichromatic in cones; opponent processes in ganglion cells and thalamus."],["Form without matter","Senses receive the form of objects in intentional being (ST I q.78 a.3)."]],
 cards:[["What is the fovea?","The centre of the retina, packed with cones, where vision is sharpest."],["Why is red–green colour blindness more common in males?","The relevant genes are on the X chromosome."],["Name the five basic tastes.","Sweet, sour, salty, bitter, umami."],["Where does falsity lie for Aquinas?","Mainly in judgement, not in the senses' grasp of their proper objects."]]}
});

L({id:"core-perception", title:"Perception: organising and interpreting the world", refs:"Weiten ch. 4 · Wertheimer · Gregory · Simons & Chabris (1999) · ST I q.16 a.2; q.85 a.6", mins:23,
outcomes:["Explain bottom-up and top-down processing and the role of perceptual sets","Describe Gestalt principles of organisation and figure–ground perception","Explain binocular and monocular depth cues","Describe perceptual constancies and explain classic illusions","Explain selective attention, inattentional blindness and change blindness","Discuss cultural influences on perception","Explain Aquinas's account of truth as conformity of intellect and reality"],
sections:[
 {h:"Bottom-up and top-down", body:`Perception combines two kinds of processing:

- **Bottom-up processing** builds perception from basic features: lines, edges and colours detected by feature detectors are assembled into objects.
- **Top-down processing** uses knowledge, expectations and context to interpret the input. You can read 'Th1s s3nt3nc3' because you expect English words.

A **perceptual set** is a readiness to perceive in a particular way. The same ambiguous figure is seen as a young woman or an old woman depending on what one was shown first; a smudge on an X-ray is read differently by a radiologist told to look for a tumour. Perceptual sets explain both expertise and prejudice: we tend to see what we expect.`},
 {h:"Gestalt organisation", body:`The Gestalt psychologists argued that perception is organised into wholes. Their principles still describe how the visual system groups elements:

- **Figure and ground**: we separate an object (figure) from its background (ground). Reversible figures, such as the vase that is also two faces, show the brain switching interpretations.
- **Proximity**: things close together are grouped.
- **Similarity**: similar things are grouped.
- **Continuity**: we follow smooth, continuous lines.
- **Closure**: we fill in gaps to perceive complete shapes.
- **Simplicity (Prägnanz)**: we perceive the simplest organisation that fits the input.
- **Common fate**: things that move together are grouped.

Designers use these principles constantly: a well-designed form or app groups related items by proximity and similarity.`},
 {h:"Depth perception", body:`The retina is a two-dimensional surface, yet we see a three-dimensional world. The brain uses cues:

**Binocular cues** (requiring both eyes):

- **Retinal disparity**: each eye sees a slightly different image; the greater the difference, the closer the object. 3D films exploit this.
- **Convergence**: the eyes turn inwards more for near objects.

**Monocular (pictorial) cues** (available to one eye, used by artists):

- **Linear perspective**: parallel lines appear to converge in the distance.
- **Texture gradient**: texture becomes finer with distance.
- **Interposition**: a nearer object partly blocks a farther one.
- **Relative size** and **height in the plane**: smaller objects and those higher in the visual field appear farther away.
- **Light and shadow**.
- **Motion parallax**: when you move, near objects pass quickly and far objects slowly.

Research with the **visual cliff** (Gibson and Walk) showed that crawling infants avoid an apparent drop, suggesting depth perception develops early, though experience with crawling sharpens it.`},
 {h:"Constancies and illusions", body:`**Perceptual constancy** is the tendency to experience a stable object despite changing sensory input. A door looks rectangular as it swings open even though its retinal image becomes a trapezoid (**shape constancy**); a friend walking away does not seem to shrink (**size constancy**); white paper looks white in shade or sunlight (**brightness and colour constancy**).

**Illusions** are revealing because they show the brain's normally useful assumptions misfiring:

- In the **Müller-Lyer illusion**, two equal lines look different lengths depending on whether their ends have inward or outward 'fins'. Richard Gregory proposed that we read the fins as depth cues, like the corners of a room or building, and apply size constancy. Cross-cultural research in the 1960s, including some in southern Africa, found that people raised in less 'carpentered' environments were less susceptible, though later studies complicate this.
- In the **Ponzo illusion**, converging lines make the upper of two equal bars look longer.
- The **moon illusion**: the moon looks larger near the horizon, probably because distance cues make it seem farther away.

Illusions do not show perception is unreliable; they show it relies on intelligent inference that is usually right.`},
 {h:"Attention", body:`We cannot process everything at once. **Selective attention** focuses on some inputs and filters out others, as at a noisy party where you follow one conversation, yet notice your own name spoken across the room (the **cocktail party effect**).

Two striking demonstrations show how much we miss:

- **Inattentional blindness**: in Simons and Chabris's (1999) study, about half of participants counting basketball passes failed to notice a person in a gorilla suit walking through the scene.
- **Change blindness**: people often fail to notice large changes in a scene, even a change in the person they are talking to, if the change happens during a brief interruption.

These findings matter far beyond the lab: eyewitness testimony, driving while using a phone (which impairs attention to the road even hands-free), and clinical observation all depend on what we attend to.

**Culture** also shapes perception and attention. Research suggests that people from East Asian cultures attend more to context and relationships in a scene, and people from Western cultures more to focal objects, a pattern linked to holistic and analytic styles of thought.`},
 {h:"Applying it", kind:"pr", body:`- An eyewitness is certain she saw a knife. What perceptual factors might have shaped her report? (**Top-down expectations**, **weapon focus** narrowing attention, stress, and possible **inattentional blindness** to other details.)
- Why is texting while driving dangerous even if your eyes return to the road quickly? (Attention is limited; inattentional and change blindness increase.)
- A client with social anxiety 'sees' disapproval on neutral faces. Which concept applies? (**Perceptual set** and top-down processing; therapy tests these interpretations.)

**Self-test:** name two binocular and four monocular depth cues.`},
 {h:"Seeing truly", kind:"th", body:`For Aquinas, the senses reach their proper objects reliably, but **truth and falsity** belong properly to the intellect's **judgement**: affirming that something is so. Most perceptual errors, from illusions to eyewitness mistakes, are errors of interpretation and inference, which can be corrected by better attention, evidence and reasoning.

That is an encouraging view for a psychologist: perception is not a sealed box but an activity we can learn to perform better.`}
],
theo:{h:"Truth as conformity of mind and reality", body:`**Where truth is (ST I q.16 a.2).** Aquinas asks whether truth resides only in the intellect composing and dividing, that is, in judgement. He answers that truth is the **conformity** (*adaequatio*) of intellect and thing. The senses and the simple grasp of what something is (apprehension) can be 'true' in a sense, but truth is properly **known** only in judgement, when the intellect affirms that things are as it understands them. Thus 'truth is the adequation of thing and intellect' (*veritas est adaequatio rei et intellectus*), a definition Aquinas takes from Isaac Israeli and develops throughout his works.

**Can the intellect be false? (ST I q.85 a.6).** About **what** a thing essentially is, the intellect is not deceived in itself, just as sight is not deceived about colour; but in **composing and dividing**, judging that this is that or attributing properties, it can be deceived, especially when it judges hastily or from appearances.

**Attention and the will.** Aquinas also recognises that the will directs the intellect's attention: we consider what we choose to consider. This is why he treats **curiosity** (in the bad sense) and **studiousness** as moral matters (ST II-II q.166–167). Where we look shapes what we come to believe.

**Why it matters.** Christianity treats truth as something we can and must seek. Jesus says, 'You will know the truth, and the truth will make you free' (John 8:32), and *Veritatis Splendor* (1993) teaches that freedom depends on truth. Perception research shows how expectation and attention distort judgement. The Thomistic answer is not scepticism but discipline: suspend hasty judgement, attend carefully, and test interpretations against reality, exactly the habits taught in good science and in cognitive therapy.`,
 terms:[["Adaequatio rei et intellectus","Truth as the conformity of the intellect to the thing known."],["Apprehension","The intellect's simple grasp of what something is, before judging."],["Judgement (composition and division)","Affirming or denying something of something; where truth and falsity properly lie."],["Curiosity (vitium curiositatis)","For Aquinas, a disordered desire to know, opposed to studiousness."]],
 read:"ST I q.16 a.1–2; ST I q.85 a.6; ST II-II q.167 a.1"},
terms:[["Bottom-up / top-down processing","Building perception from features, versus interpreting through expectations and knowledge."],["Perceptual set","A readiness to perceive in a particular way."],["Gestalt principles","Proximity, similarity, continuity, closure, simplicity, common fate, figure–ground."],["Retinal disparity","Difference between the two eyes' images, a binocular depth cue."],["Motion parallax","Near objects move faster across the visual field than far ones when we move."],["Perceptual constancy","Perceiving stable size, shape and colour despite changing input."],["Müller-Lyer illusion","Equal lines appear unequal because of inward or outward fins."],["Inattentional blindness","Failing to notice an unexpected object while attending elsewhere."],["Change blindness","Failing to notice large changes in a scene."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 4. Simons, D.J. & Chabris, C.F. (1999) Gorillas in our midst: sustained inattentional blindness for dynamic events. *Perception*, 28(9), 1059–1074. Gregory, R.L. (1997) *Eye and Brain*, 5th edn. Oxford: Oxford University Press. Segall, M.H., Campbell, D.T. & Herskovits, M.J. (1966) *The Influence of Culture on Visual Perception*. Indianapolis: Bobbs-Merrill. Nisbett, R.E. & Masuda, T. (2003) Culture and point of view. *PNAS*, 100(19), 11163–11170. Aquinas, *Summa Theologiae* I q.16 a.2; I q.85 a.6; II-II q.166–167.`,
quiz:[
 {q:"Reading 'Th1s s3nt3nc3' easily depends mainly on:", o:["Bottom-up processing","Top-down processing","Sensory adaptation","Retinal disparity"], a:1, why:"Expectations fill in the meaning."},
 {q:"Perceiving a complete circle despite gaps is the Gestalt principle of:", o:["Proximity","Closure","Similarity","Common fate"], a:1, why:"We fill in gaps."},
 {q:"Which is a binocular depth cue?", o:["Linear perspective","Retinal disparity","Interposition","Texture gradient"], a:1, why:"Requires two eyes."},
 {q:"When you move, near objects pass quickly and far ones slowly. This cue is:", o:["Convergence","Motion parallax","Relative size","Closure"], a:1, why:"A monocular cue."},
 {q:"A door looks rectangular as it opens. This is:", o:["Size constancy","Shape constancy","An illusion","Change blindness"], a:1, why:"Despite a trapezoid retinal image."},
 {q:"Gregory explained the Müller-Lyer illusion as:", o:["Damaged cones","Misapplied depth cues and size constancy","Colour opponency","Inattention"], a:1, why:"The fins are read as corners."},
 {q:"Missing a person in a gorilla suit while counting passes shows:", o:["Change blindness","Inattentional blindness","Sensory adaptation","Weber's law"], a:1, why:"Simons and Chabris (1999)."},
 {q:"The visual cliff studies suggested that depth perception:", o:["Is absent in infants","Is present early in crawling infants","Requires language","Is learned only in adulthood"], a:1, why:"Gibson and Walk."},
 {q:"Research on culture and perception suggests East Asian participants attend more to:", o:["Focal objects only","Context and relationships","Colour only","Nothing different"], a:1, why:"Holistic attention."},
 {q:"For Aquinas, truth is properly known in:", o:["Sensation","Judgement, when the intellect affirms conformity with reality","Imagination","Emotion"], a:1, why:"ST I q.16 a.2."},
 {q:"'Veritas est adaequatio rei et intellectus' means truth is:", o:["Whatever is useful","The conformity of intellect and thing","Agreement among people","Feeling certain"], a:1, why:"The classic Thomistic definition."}],
mem:{keys:[["Gestalt principles","Figure–ground, proximity, similarity, continuity, closure, simplicity, common fate."],["Depth cues","Binocular: disparity, convergence. Monocular: perspective, texture, interposition, size, height, shadow, motion parallax."],["Truth","Conformity of intellect and reality, known in judgement (ST I q.16 a.2)."]],
 cards:[["What is a perceptual set?","A readiness to perceive in a particular way, shaped by expectation and context."],["Explain size constancy.","Perceiving an object as the same size despite changes in its retinal image with distance."],["What does change blindness show?","We miss large changes when attention is interrupted; perception is selective."],["Why are most perceptual errors 'judgement' errors for Aquinas?","The senses grasp proper objects reliably; falsity arises in interpretation and affirmation."]]}
});

L({id:"core-consciousness", title:"Consciousness: sleep, dreams, hypnosis, meditation and drugs", refs:"Weiten ch. 5 · Walker & Stickgold (2006) · Hobson & McCarley (1977) · ST I q.84 a.8 · ST II-II q.150 a.2", mins:25,
outcomes:["Define consciousness and describe how it is studied with EEG","Explain circadian rhythms and the effects of disrupting them","Describe the stages of sleep, the sleep cycle and changes across the lifespan","Explain why we sleep, the effects of sleep deprivation and the main sleep disorders","Compare theories of dreaming","Evaluate hypnosis and meditation","Classify psychoactive drugs and explain their effects, risks and dependence","Explain Aquinas on sleep and judgement, and the Church's teaching on drunkenness and drug use"],
sections:[
 {h:"What consciousness is", body:`**Consciousness** is the awareness of internal and external stimuli: your surroundings, your body, your thoughts and feelings. William James described it as a continuous, shifting **stream**. Consciousness varies in **levels**, from alert attention through drowsiness to sleep, coma and anaesthesia.

Much mental processing happens **outside awareness**: we walk, drive a familiar route or understand grammar without conscious attention. The **electroencephalograph (EEG)** records brain-wave patterns that distinguish states: **beta** waves in alert thinking, **alpha** waves in relaxed wakefulness, **theta** in light sleep and **delta** in deep sleep. EEG made it possible to study sleep scientifically.`},
 {h:"Biological rhythms", body:`**Circadian rhythms** are roughly 24-hour cycles in body temperature, hormone release and alertness. They are regulated by the **suprachiasmatic nucleus** (SCN) in the hypothalamus, which responds to light through the retina and controls the release of **melatonin** from the pineal gland, rising in darkness and promoting sleep.

Disrupting circadian rhythms has costs:

- **Jet lag**: crossing time zones desynchronises the body clock; flying east is usually harder than flying west because the day is shortened.
- **Shift work**: associated with poorer sleep, accidents and long-term health risks.
- **Evening screen use**: bright, blue-enriched light can delay melatonin release and sleep onset.

Adolescents naturally shift to later sleep times, which is why very early school start times conflict with their biology.`},
 {h:"The architecture of sleep", body:`A night's sleep cycles through stages about every **90 minutes**:

- **Stage 1** (N1): light sleep, theta waves; you may experience sudden jerks (hypnic jerks).
- **Stage 2** (N2): sleep spindles and K-complexes appear; about half of total sleep.
- **Stage 3** (N3): **slow-wave sleep** (SWS), dominated by delta waves; deep, restorative sleep, hardest to wake from; more common early in the night.
- **REM sleep** (rapid eye movement): brain activity resembles wakefulness, the eyes dart, vivid dreaming is common, and the body's major muscles are paralysed (atonia). REM periods lengthen towards morning.

Across the lifespan, total sleep and REM decline: newborns sleep about 16 hours with half in REM; older adults have less slow-wave sleep and more awakenings. Sleep needs vary, but most adults need around 7 to 9 hours.`},
 {h:"Why we sleep, and what goes wrong", body:`Several functions are supported by evidence:

- **Restoration and energy conservation**.
- **Memory consolidation**: slow-wave sleep supports consolidation of facts and events, and REM may support emotional and procedural memory. Walker and Stickgold's (2006) review summarised evidence that sleep after learning strengthens and reorganises memories, which is why Anima's night readings and morning recall are spaced across sleep.
- **Brain clearance**: sleep may help clear metabolic waste from the brain.
- **Emotional regulation**: sleep loss heightens emotional reactivity.

**Sleep deprivation** impairs attention, memory, mood and immune function, and increases accident risk: severe sleepiness impairs driving in ways similar to alcohol. Chronic short sleep is linked to obesity, diabetes and depression.

**Sleep disorders**:

- **Insomnia**: chronic difficulty falling or staying asleep. The first-line treatment is **CBT for insomnia (CBT-I)**, which outperforms sleeping pills in the long term.
- **Narcolepsy**: sudden, irresistible sleep attacks, sometimes with cataplexy (loss of muscle tone triggered by emotion).
- **Sleep apnoea**: repeated pauses in breathing during sleep, linked to obesity and cardiovascular disease.
- **Nightmares**, **night terrors** (abrupt awakenings in terror from slow-wave sleep, mainly in children) and **sleepwalking** (also from slow-wave sleep).`},
 {h:"Dreams", body:`Dreams occur mainly, though not only, in REM sleep. Theories include:

- **Freud's wish-fulfilment theory**: dreams disguise unconscious wishes; the remembered **manifest content** conceals the hidden **latent content**. There is little empirical support for the specific claims.
- **Activation-synthesis theory** (Hobson and McCarley, 1977): dreams are the cortex's attempt to make sense of random activity from the brainstem during REM. Later versions give the forebrain a greater role.
- **Cognitive or threat-simulation theories**: dreams reflect our concerns, rehearse threats and help process emotion and memory. Content analyses show dreams often relate to waking worries (the **continuity hypothesis**).

Dreaming is also shaped by culture: in many African and other traditions, dreams are understood as meaningful communication, including from ancestors. A culturally competent psychologist asks what a dream means **to the client**.`},
 {h:"Hypnosis and meditation", body:`**Hypnosis** is a procedure in which a person responds to suggestions for changes in perception, memory or behaviour. People vary greatly in **hypnotic susceptibility**. Two views compete:

- **State theories** (Hilgard's neodissociation theory): hypnosis produces an altered state in which consciousness is split, with a 'hidden observer' aware of what the hypnotised part is not.
- **Social-cognitive theories**: hypnotised people are enacting a role, guided by expectations and motivation, without a special state.

Hypnosis can help with pain and some anxiety problems, but it does **not** reliably recover accurate memories; it increases confidence in false ones, so courts treat hypnotically 'refreshed' testimony with great caution.

**Meditation** refers to practices that train attention and awareness. **Mindfulness** training, in which attention is focused on present experience without judgement, has a substantial research base: meta-analyses report moderate benefits for anxiety, depression and stress, though effects are often smaller against active comparison treatments, and study quality varies.`},
 {h:"Psychoactive drugs", body:`**Psychoactive drugs** alter mental functioning. Main classes:

- **Depressants** slow central nervous system activity: **alcohol**, **sedatives** (benzodiazepines, barbiturates). Alcohol enhances GABA and impairs judgement, coordination and memory; it is involved in a large share of South African violence, road deaths and FASD.
- **Stimulants** increase activity: **caffeine**, **nicotine**, **cocaine**, **amphetamines** (including methamphetamine, 'tik', a serious problem in the Western Cape). Most increase dopamine and noradrenaline activity.
- **Opioids** relieve pain and produce euphoria: morphine, heroin (in South Africa often in the mixture called **nyaope** or whoonga), fentanyl. They act on endorphin receptors and carry a high overdose risk.
- **Hallucinogens** distort perception: LSD, psilocybin. Psychedelic-assisted therapy is under research but not established practice.
- **Cannabis** (dagga): relaxation, altered perception and appetite; private adult use was decriminalised by the Constitutional Court in 2018. Heavy use, especially in adolescence, is associated with greater risk of psychosis.

Key concepts: **tolerance** (needing more for the same effect), **withdrawal** (unpleasant symptoms when stopping), and **dependence**, physical and psychological. Drugs that act quickly and strongly on the brain's dopamine reward system carry the greatest risk of addiction.`},
 {h:"Applying it", kind:"pr", body:`A first-year student pulls all-nighters before tests and drinks energy drinks to cope. Using today's lesson:

- **Memory**: sleep after study consolidates learning; an all-nighter undermines the very memories she is trying to build.
- **Circadian rhythms and caffeine**: late caffeine delays sleep and reduces slow-wave sleep.
- **Better plan**: spaced study across days, sleep after each session, and recall practice in the morning.

**Self-test:** in which sleep stages do sleepwalking and vivid dreaming usually occur?`},
 {h:"Sleep and the suspension of judgement", kind:"th", body:`Aquinas asks whether the intellect's judgement is hindered when the senses are suspended, and answers yes: in sleep the senses are 'bound', so we cannot fully judge, which is why we accept absurd things in dreams as real (ST I q.84 a.8). As sleep lightens, judgement partly returns, and sometimes we even know we are dreaming.

His account fits the modern picture: in REM sleep, prefrontal regions involved in judgement are relatively less active, while emotional and visual areas are highly active.`}
],
theo:{h:"Reason, sleep and the moral use of substances", body:`**Sleep and judgement (ST I q.84 a.8).** Aquinas teaches that the intellect needs the senses not only for its material but also for **judgement**, since we judge things by comparing them with what the senses report. In sleep the external senses are suspended, so judgement is impaired. He notes that the more the senses are freed as sleep becomes lighter, the better the judgement, so that a sleeper may sometimes judge that what he sees is a dream. Dreams, being outside deliberate control, are not in themselves morally imputable.

**Rest as a good.** Sleep is part of the natural order God made. Aquinas lists sleep and bathing among remedies for sorrow (ST I-II q.38 a.5), and the Sabbath commandment teaches that rest is holy: 'Remember the Sabbath day, to keep it holy' (Exodus 20:8; CCC 2172, 2184–2185). Chronic sleep deprivation, often driven by overwork or screens, is not a badge of virtue.

**Drunkenness (ST II-II q.150 a.1–2).** Aquinas asks whether drunkenness is a sin. It is, when a person knowingly and willingly drinks to the point of losing the use of reason, because reason is what makes us human and directs us to the good. He distinguishes drinking without knowing the wine's strength (no sin) from knowingly drinking to excess. Drinking itself is not wrong; it falls under the virtue of **temperance** and the mean of reason.

**The Church on drugs and meditation.** The *Catechism* teaches that 'the use of drugs inflicts very grave damage on human health and life'; except on strictly therapeutic grounds, it is a grave offence, and clandestine production and trafficking are scandalous (CCC 2291). It also calls us to avoid every kind of excess in food, alcohol, tobacco or medicine (CCC 2290). Addiction, however, diminishes freedom and responsibility (CCC 1735), so the Church calls for treatment and compassion, not only condemnation.

On meditation, the Congregation for the Doctrine of the Faith's *Letter on Some Aspects of Christian Meditation* (1989) teaches that methods from other traditions may be used where they help, but Christian prayer is a personal dialogue with God, not merely a technique for producing a psychological state. A Christian psychologist can use mindfulness as a clinical skill while recognising that it is not the same as prayer.`,
 terms:[["Temperance","The virtue moderating desires for bodily pleasures, including food and drink, according to reason."],["Imputability","The degree to which an act can be attributed to a person as morally responsible."],["Sabbath rest","The commandment and gift of rest consecrated to God; for Christians, fulfilled on Sunday (CCC 2175)."],["Christian meditation","Prayerful reflection, especially on Scripture, as personal dialogue with God."]],
 read:"ST I q.84 a.8; ST II-II q.150 a.1–2; ST I-II q.38 a.5; CCC 2290–2291; CDF, Orationis Formas (1989)"},
terms:[["Consciousness","Awareness of internal and external stimuli."],["Circadian rhythm","A roughly 24-hour biological cycle regulated by the suprachiasmatic nucleus."],["Melatonin","Pineal hormone released in darkness that promotes sleep."],["Slow-wave sleep","Deep sleep (N3) dominated by delta waves."],["REM sleep","Sleep with rapid eye movements, wake-like brain activity, vivid dreams and muscle atonia."],["Activation-synthesis theory","Dreams as the cortex's interpretation of random brainstem activity."],["Hypnosis","A procedure in which a person responds to suggestions for changes in experience."],["Mindfulness","Attending to present experience without judgement."],["Tolerance / withdrawal","Needing more of a drug for the same effect / symptoms when stopping."],["Depressants, stimulants, opioids, hallucinogens","The main classes of psychoactive drugs."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 5. Walker, M.P. & Stickgold, R. (2006) Sleep, memory, and plasticity. *Annual Review of Psychology*, 57, 139–166. Hobson, J.A. & McCarley, R.W. (1977) The brain as a dream state generator. *American Journal of Psychiatry*, 134(12), 1335–1348. Hilgard, E.R. (1986) *Divided Consciousness*. New York: Wiley. Minister of Justice v Prince [2018] ZACC 30. Congregation for the Doctrine of the Faith (1989) *Letter on Some Aspects of Christian Meditation (Orationis Formas)*. *Catechism of the Catholic Church*, 2290–2291. Aquinas, *Summa Theologiae* I q.84 a.8; I-II q.38 a.5; II-II q.150.`,
quiz:[
 {q:"Circadian rhythms are regulated mainly by the:", o:["Hippocampus","Suprachiasmatic nucleus","Cerebellum","Amygdala"], a:1, why:"In the hypothalamus, responding to light."},
 {q:"Melatonin levels rise:", o:["In bright light","In darkness","During exercise","After meals"], a:1, why:"Promoting sleep."},
 {q:"A sleep cycle lasts about:", o:["30 minutes","90 minutes","3 hours","8 hours"], a:1, why:"Repeated through the night."},
 {q:"Delta waves dominate:", o:["REM sleep","Slow-wave sleep (N3)","Stage 1","Alert wakefulness"], a:1, why:"Deep sleep."},
 {q:"In REM sleep:", o:["Muscles are tense and active","Brain activity resembles wakefulness and major muscles are paralysed","There are no dreams","Delta waves dominate"], a:1, why:"Vivid dreams with atonia."},
 {q:"The first-line treatment for chronic insomnia is:", o:["Long-term sleeping pills","CBT for insomnia","Alcohol at bedtime","Hypnosis"], a:1, why:"CBT-I outperforms pills long term."},
 {q:"Activation-synthesis theory explains dreams as:", o:["Disguised wishes","The cortex interpreting random brainstem activity","Messages from the future","Memory deletion"], a:1, why:"Hobson and McCarley (1977)."},
 {q:"Hypnosis used to 'recover' memories tends to:", o:["Produce accurate memories","Increase confidence in false memories","Have no effect","Erase memories"], a:1, why:"Courts treat it cautiously."},
 {q:"Methamphetamine ('tik') is a:", o:["Depressant","Stimulant","Opioid","Hallucinogen"], a:1, why:"Increases dopamine and noradrenaline."},
 {q:"For Aquinas (ST I q.84 a.8), judgement is impaired in sleep because:", o:["The soul leaves the body","The senses are suspended","Dreams are sinful","The will is asleep"], a:1, why:"Judgement relies on the senses."},
 {q:"For Aquinas, drunkenness is sinful when:", o:["Any alcohol is drunk","Someone knowingly drinks to the point of losing reason","Wine is strong","It happens accidentally"], a:1, why:"ST II-II q.150."}],
mem:{keys:[["Sleep architecture","N1, N2, N3 (slow-wave), REM; ~90-minute cycles; REM lengthens towards morning."],["Drug classes","Depressants, stimulants, opioids, hallucinogens, cannabis; tolerance, withdrawal, dependence."],["Reason and substances","Judgement needs the senses (ST I q.84 a.8); drunkenness wrong when reason is knowingly lost (ST II-II q.150); drugs gravely harmful (CCC 2291)."]],
 cards:[["Why does flying east cause worse jet lag?","It shortens the day, which the body clock adjusts to less easily."],["Name three functions of sleep.","Restoration, memory consolidation, emotional regulation (and brain clearance)."],["Compare state and social-cognitive theories of hypnosis.","An altered, divided state (Hilgard) versus role enactment guided by expectations."],["How does the Church distinguish mindfulness from prayer?","Techniques may help, but Christian prayer is personal dialogue with God (CDF, 1989)."]]}
});

L({id:"core-learning", title:"Learning: conditioning and observation", refs:"Weiten ch. 6 · Pavlov · Watson & Rayner (1920) · Skinner · Bandura (1961) · Garcia & Koelling (1966) · ST I-II q.51 a.2–3", mins:25,
outcomes:["Define learning and explain classical conditioning, including acquisition, extinction, spontaneous recovery, generalisation and discrimination","Explain how phobias can be acquired and treated through conditioning","Explain operant conditioning: reinforcement, punishment, shaping and schedules of reinforcement","Distinguish positive and negative reinforcement and punishment, and avoidance learning","Explain biological constraints on learning, cognitive processes and observational learning","Apply learning principles to clinical and educational problems","Explain Aquinas's account of how habits are formed and strengthened by acts"],
sections:[
 {h:"What learning is", body:`**Learning** is a relatively durable change in behaviour or knowledge that is due to experience. Psychologists study three basic kinds: **classical conditioning** (learning associations between stimuli), **operant conditioning** (learning from consequences) and **observational learning** (learning by watching others). Together they explain much of how habits, fears, preferences and skills develop, and they underpin many therapies.`},
 {h:"Classical conditioning", body:`Ivan Pavlov, a Russian physiologist studying digestion, noticed that dogs began to salivate before food arrived, at the sight of the assistant or the sound of footsteps. He systematised this:

- An **unconditioned stimulus (UCS)**, such as food, naturally produces an **unconditioned response (UCR)**, salivation.
- A **neutral stimulus**, such as a tone, is repeatedly paired with the UCS.
- The tone becomes a **conditioned stimulus (CS)** that on its own produces a **conditioned response (CR)**, salivation.

Key processes:

- **Acquisition**: the CS–UCS association is formed; it is strongest when the CS comes just before the UCS.
- **Extinction**: when the CS is repeatedly presented without the UCS, the CR weakens.
- **Spontaneous recovery**: after a rest, an extinguished CR can briefly reappear. Extinction is new learning that suppresses the old, not erasure.
- **Generalisation**: responding to stimuli similar to the CS.
- **Discrimination**: learning to respond only to the CS and not to similar stimuli.
- **Higher-order conditioning**: a CS can itself be used to condition a new stimulus.

Classical conditioning shapes emotional responses: advertisers pair products with attractive images (evaluative conditioning); drug users can experience cravings and even withdrawal-like responses to drug-associated cues; and conditioned responses to cues may contribute to overdose when a drug is taken in an unfamiliar setting.`},
 {h:"Conditioned fear and its treatment", body:`In 1920, John Watson and Rosalie Rayner conditioned fear in an 11-month-old infant, 'Little Albert', by pairing a white rat with a loud noise. Albert came to fear the rat and generalised the fear to other furry objects. The study is ethically unacceptable today and methodologically weak, but it illustrated that **phobias** can be learned.

O. Hobart Mowrer's **two-factor theory** explains why fears persist: they are acquired by **classical conditioning** and maintained by **operant** avoidance, because avoiding the feared object brings relief (negative reinforcement) and prevents extinction.

This led to effective treatments:

- **Systematic desensitisation** (Joseph Wolpe, a South African psychiatrist working in Johannesburg in the 1950s): gradually pairing a hierarchy of feared stimuli with relaxation.
- **Exposure therapy**: repeated, prolonged confrontation with feared stimuli without escape, allowing new safety learning. It is among the most effective treatments in all of psychology for phobias, panic, OCD and PTSD (PSY 302).

Not all fears are equally easy to learn. Martin Seligman proposed **preparedness**: we are biologically prepared to fear things that threatened our ancestors, such as snakes, spiders and heights, more readily than cars or electrical sockets.`},
 {h:"Operant conditioning", body:`Edward Thorndike's **law of effect** stated that behaviours followed by satisfying consequences become more likely. B.F. Skinner developed this into **operant conditioning**, studying animals in an operant chamber (the 'Skinner box').

The four basic consequences:

- **Positive reinforcement**: adding a pleasant stimulus increases behaviour (praise for finishing homework).
- **Negative reinforcement**: removing an unpleasant stimulus increases behaviour (taking a painkiller removes a headache).
- **Positive punishment**: adding an unpleasant stimulus decreases behaviour (a scolding).
- **Negative punishment**: removing a pleasant stimulus decreases behaviour (losing phone privileges).

'Negative' means removal, not 'bad'. Negative reinforcement always **strengthens** behaviour; it is not punishment. It explains **escape** and **avoidance** learning, and why avoidance maintains anxiety.

Other key ideas:

- **Primary reinforcers** satisfy biological needs (food, warmth); **secondary reinforcers** acquire value through association (money, grades, praise).
- **Shaping**: reinforcing successive approximations of a target behaviour, used in teaching new skills and in therapy for autism.
- **Extinction**: a behaviour that is no longer reinforced declines, often after a temporary **extinction burst** (a tantrum gets worse before it stops when parents stop giving in).

**Punishment** can suppress behaviour, but it has drawbacks: it shows what not to do rather than what to do, can produce fear and aggression, models aggression, and often works only when the punisher is present. Reinforcing alternative behaviours is usually more effective.`},
 {h:"Schedules of reinforcement", body:`How often behaviour is reinforced matters as much as whether it is:

- **Continuous reinforcement**: every response is reinforced; learning is fast, but extinction is also fast.
- **Partial (intermittent) reinforcement**: only some responses are reinforced, producing greater **resistance to extinction**.

Four partial schedules:

- **Fixed ratio (FR)**: after a set number of responses (paid per item made). High rates, with pauses after reinforcement.
- **Variable ratio (VR)**: after an unpredictable number of responses (slot machines, social media likes). Very high, steady rates and extreme resistance to extinction; this is why gambling and some app designs are so compelling.
- **Fixed interval (FI)**: the first response after a set time (a weekly test). A 'scalloped' pattern: little effort early, a rush near the deadline.
- **Variable interval (VI)**: the first response after unpredictable times (checking for messages, pop quizzes). Slow, steady responding.`},
 {h:"Cognition, biology and observational learning", body:`Pure conditioning theories proved too simple.

- **Biological constraints**: John Garcia and Robert Koelling (1966) found that rats easily learned to avoid a taste paired with nausea, even with hours between them, but not a light or sound paired with nausea. **Conditioned taste aversion** shows that evolution prepares some associations. Wild coyotes have been deterred from attacking sheep by meat laced with nausea-inducing chemicals.
- **Instinctive drift**: trained animals drift back towards instinctive behaviours (raccoons 'washing' coins instead of depositing them).
- **Cognitive processes**: Robert Rescorla showed that conditioning depends on the CS **predicting** the UCS, not mere pairing. Edward Tolman found rats formed **cognitive maps** of mazes and showed **latent learning**, learning without reinforcement that appears when a reward is introduced.
- **Observational learning**: Albert Bandura's **Bobo doll** studies (1961) showed that children imitate aggression they watch. Bandura identified four processes: **attention**, **retention**, **reproduction** and **motivation**. Vicarious reinforcement (seeing a model rewarded) increases imitation. Observational learning explains how we acquire skills, norms and fears from parents, peers and media, and is central to Bandura's later social-cognitive theory and the concept of **self-efficacy**.`},
 {h:"Applying it", kind:"pr", body:`**Classify each example:**

- A child cleans her room to stop her mother's nagging. (**Negative reinforcement**.)
- A teenager loses data for a week after breaking curfew. (**Negative punishment**.)
- Checking your phone repeatedly because messages arrive at unpredictable times. (**Variable interval** schedule.)
- A learner who was stung develops a fear of all flying insects. (**Classical conditioning with generalisation**.)

**Clinical case:** a seven-year-old refuses school, cries until allowed to stay home, and then spends the day on a tablet. Analyse: crying is reinforced by escape from school (negative reinforcement) and access to screens (positive reinforcement). Intervention: graded return to school (exposure), praise and rewards for attendance, and making home on school days less rewarding.`},
 {h:"Habit and second nature", kind:"th", body:`What psychologists call learning, Aquinas largely discusses as the formation of **habits** (*habitus*): stable dispositions that make acting easier, more reliable and more pleasant. Habits are formed by **repeated acts**, and destroyed or weakened by contrary acts and by ceasing to act (ST I-II q.51–53).

Conditioning research gives this ancient idea experimental precision: practice, reinforcement and extinction are the mechanics of habituation. But for Aquinas, the most important habits, the virtues, are formed not by external reinforcement alone but by **acts chosen for their goodness**.`}
],
theo:{h:"How habits are caused and how virtue is formed", body:`**What a habit is (ST I-II q.49 a.1–2).** A habit is a quality that disposes a power to act well or badly, readily and with some stability. Aquinas calls it 'second nature': once formed, it inclines us almost as nature does.

**How habits are caused (ST I-II q.51 a.2–3).** Aquinas asks whether a habit can be caused by acts, and answers yes. When a power is moved by an active principle, it receives a disposition; repeated acts deepen that disposition until it becomes a habit. Some habits of the **sensitive** powers (such as the memory or the sensory appetite) need **many** acts, because these powers do not receive a stable form from a single act. A habit of the intellect, by contrast, can be caused by a single strong act: one clear demonstration can produce firm knowledge. This parallels the psychology of learning: emotional and motor habits require repetition, while understanding can arrive in a moment of insight.

**Where habits are (ST I-II q.50 a.3).** Habits can exist in the sensitive powers insofar as these act at the command of reason. That is why emotional habits can be educated: the passions are not blind mechanisms but can be trained to 'listen to reason', as Aquinas says following Aristotle.

**Acquired and infused virtue.** The *Catechism* teaches that human virtues 'are acquired by education, by deliberate acts and by a perseverance ever-renewed in repeated efforts' (CCC 1804), and are purified and elevated by grace (CCC 1810). The **theological** virtues of faith, hope and charity are **infused** by God, not acquired by practice (CCC 1813), and Aquinas teaches that God also infuses moral virtues with charity (ST I-II q.63 a.3).

**Why it matters for a psychologist.** Behaviour therapy changes habits by changing contingencies; virtue ethics adds that a person can choose acts for their goodness and so form character from within. In therapy, the two meet: exposure is a practice of courage, behavioural activation a practice of perseverance. Learning principles describe the path; the person, by grace and freedom, walks it.`,
 terms:[["Habitus","A stable disposition of a power to act readily in a certain way; virtues and vices are habits."],["Second nature","Aquinas's description of habit, which inclines us almost as nature does."],["Acquired virtue","Moral virtue formed by repeated good acts and education (CCC 1804)."],["Infused virtue","Virtue given by God's grace, notably faith, hope and charity (CCC 1813)."]],
 read:"ST I-II q.49 a.1–2; q.50 a.3; q.51 a.2–3; q.63 a.3; CCC 1803–1813"},
terms:[["Learning","A relatively durable change in behaviour or knowledge due to experience."],["UCS, UCR, CS, CR","Unconditioned stimulus and response; conditioned stimulus and response."],["Extinction and spontaneous recovery","Weakening of a response without reinforcement; its brief return after rest."],["Generalisation and discrimination","Responding to similar stimuli, versus responding only to the specific one."],["Positive / negative reinforcement","Adding a pleasant or removing an unpleasant stimulus to strengthen behaviour."],["Positive / negative punishment","Adding an unpleasant or removing a pleasant stimulus to weaken behaviour."],["Shaping","Reinforcing successive approximations of a target behaviour."],["Variable-ratio schedule","Reinforcement after an unpredictable number of responses; highly resistant to extinction."],["Conditioned taste aversion","Learned avoidance of a taste paired with illness, showing biological preparedness."],["Observational learning","Learning by watching models; attention, retention, reproduction, motivation."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 6. Watson, J.B. & Rayner, R. (1920) Conditioned emotional reactions. *Journal of Experimental Psychology*, 3(1), 1–14. Garcia, J. & Koelling, R.A. (1966) Relation of cue to consequence in avoidance learning. *Psychonomic Science*, 4(3), 123–124. Bandura, A., Ross, D. & Ross, S.A. (1961) Transmission of aggression through imitation of aggressive models. *Journal of Abnormal and Social Psychology*, 63(3), 575–582. Wolpe, J. (1958) *Psychotherapy by Reciprocal Inhibition*. Stanford: Stanford University Press. *Catechism of the Catholic Church*, 1803–1813. Aquinas, *Summa Theologiae* I-II q.49–53, q.63.`,
quiz:[
 {q:"In Pavlov's studies, the tone after conditioning is the:", o:["Unconditioned stimulus","Conditioned stimulus","Unconditioned response","Neutral response"], a:1, why:"It now elicits salivation."},
 {q:"The reappearance of an extinguished response after a rest is:", o:["Generalisation","Spontaneous recovery","Shaping","Discrimination"], a:1, why:"Extinction is new learning, not erasure."},
 {q:"Mowrer's two-factor theory says phobias are maintained by:", o:["Positive punishment","Avoidance that is negatively reinforced","Extinction","Shaping"], a:1, why:"Relief from avoidance prevents extinction."},
 {q:"Taking a painkiller to remove a headache is:", o:["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"], a:1, why:"Removing an unpleasant stimulus strengthens the behaviour."},
 {q:"Losing phone privileges for misbehaving is:", o:["Negative reinforcement","Negative punishment","Positive punishment","Extinction"], a:1, why:"Removing a pleasant stimulus to reduce behaviour."},
 {q:"Which schedule produces the most resistance to extinction?", o:["Continuous","Fixed interval","Variable ratio","Fixed ratio"], a:2, why:"Slot machines."},
 {q:"Garcia and Koelling showed that rats easily associate nausea with:", o:["Lights","Sounds","Tastes","Shocks"], a:2, why:"Biological preparedness."},
 {q:"Tolman's rats learning a maze without reward showed:", o:["Shaping","Latent learning","Extinction","Instinctive drift"], a:1, why:"And cognitive maps."},
 {q:"Bandura's four processes of observational learning are attention, retention, reproduction and:", o:["Punishment","Motivation","Extinction","Generalisation"], a:1, why:"Vicarious reinforcement affects motivation."},
 {q:"Systematic desensitisation was developed by:", o:["Skinner","Wolpe","Pavlov","Freud"], a:1, why:"Joseph Wolpe, working in Johannesburg."},
 {q:"For Aquinas (ST I-II q.51), habits of the sensitive powers are caused by:", o:["A single act","Many repeated acts","Nature alone","Grace alone"], a:1, why:"An intellectual habit can come from one strong act."}],
mem:{keys:[["Classical conditioning","UCS → UCR; CS paired with UCS → CR; extinction, spontaneous recovery, generalisation, discrimination."],["Operant consequences","Reinforcement (positive/negative) increases behaviour; punishment (positive/negative) decreases it."],["Habit","Formed by repeated acts, a second nature (ST I-II q.51); virtues acquired by deliberate repeated effort (CCC 1804)."]],
 cards:[["What did Little Albert show, and what is wrong with the study?","Fear can be conditioned and generalised; unethical and methodologically weak."],["Why is punishment often less effective than reinforcement?","It doesn't teach an alternative, can produce fear and aggression, and works mainly when the punisher is present."],["Describe the four partial reinforcement schedules.","FR (set number), VR (unpredictable number), FI (set time), VI (unpredictable time)."],["How do acquired and infused virtues differ?","Acquired by repeated acts and education; infused by God's grace (faith, hope, charity)."]]}
});

});
