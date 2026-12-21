A.pack("academy", A => {
/* Year 1 at degree depth, part 2: PSY 101 biological bases (Weiten ch. 3) and the mind–brain question. */
const L = o => { A.lessons[o.id] = Object.assign({track:"core"}, o); };

L({id:"bio-neurons", title:"Neurons and neurotransmitters", refs:"Weiten ch. 3 · Azevedo et al. (2009) · Hodgkin & Huxley (1952) · ST I q.77 a.5", mins:24,
outcomes:["Describe the structure of a neuron and the roles of glial cells","Explain the resting potential, the action potential and the all-or-none law","Describe synaptic transmission, including excitatory and inhibitory potentials and reuptake","Name the main neurotransmitters, their functions and their links to disorders and drugs","Explain agonists and antagonists, and how SSRIs and other drugs act at the synapse","Explain Aquinas's distinction between powers of the soul alone and powers of the composite"],
sections:[
 {h:"The cells of the nervous system", body:`The nervous system is built from two kinds of cells. **Neurons** receive, integrate and transmit information. The adult human brain contains about **86 billion** neurons, according to careful counts by Azevedo et al. (2009), who also found roughly as many non-neuronal cells, overturning the old textbook claim of ten glia for every neuron.

A typical neuron has:

- **Dendrites**: branching fibres that receive signals from other neurons.
- The **soma** (cell body): contains the nucleus and integrates incoming signals.
- The **axon**: a long fibre that carries the signal away from the soma, sometimes over a metre in length.
- The **myelin sheath**: fatty insulation around many axons, made by glial cells, with gaps called **nodes of Ranvier**. Myelin greatly speeds transmission; its destruction in **multiple sclerosis** disrupts movement and sensation.
- **Terminal buttons**: knobs at the end of the axon that release chemicals into the **synapse**, the tiny gap between neurons.

**Glial cells** were long seen as mere 'glue' (the meaning of *glia*), but they do much more: they make myelin, nourish neurons, remove waste, regulate the chemical environment, and help form and prune synapses. They are implicated in conditions from Alzheimer's disease to chronic pain.`},
 {h:"The neural impulse", body:`Neurons communicate electrically within themselves and chemically between one another.

At rest, the inside of a neuron is negatively charged relative to the outside, about **−70 millivolts**: the **resting potential**. The neuron's membrane is semi-permeable, and ion channels and pumps keep more sodium ions (Na⁺) outside and more potassium ions (K⁺) inside.

When incoming stimulation pushes the voltage past a **threshold**, voltage-gated sodium channels open, Na⁺ rushes in, and the inside briefly becomes positive. This brief reversal is the **action potential**, the neural impulse. Potassium channels then open, K⁺ flows out, and the cell returns to its resting state. During the **absolute refractory period** that follows, the neuron cannot fire again, which limits firing rates and keeps impulses moving in one direction.

The action potential travels down the axon like a wave, jumping from node to node in myelinated axons (**saltatory conduction**). It obeys the **all-or-none law**: a neuron either fires at full strength or not at all. So how does the nervous system code intensity? By the **rate** of firing and the **number** of neurons firing. A strong pinch makes many neurons fire rapidly; a light touch, few and slowly. Alan Hodgkin and Andrew Huxley's work on the squid giant axon, published in 1952, explained these ionic events and earned a Nobel Prize.`},
 {h:"The synapse", body:`When the impulse reaches the terminal buttons, it triggers the release of **neurotransmitters**, chemicals stored in **synaptic vesicles**. They cross the **synaptic cleft** and bind to **receptor sites** on the receiving (postsynaptic) neuron. Each receptor accepts only certain transmitters, like a lock and key.

Binding produces a **postsynaptic potential**, a small voltage change, which can be:

- **Excitatory** (EPSP): making the receiving neuron more likely to fire.
- **Inhibitory** (IPSP): making it less likely to fire.

A single neuron may receive thousands of synaptic inputs at once, and whether it fires depends on the **summation** of all the excitatory and inhibitory signals arriving at that moment. The brain's computation lies in this integration.

Afterwards, the transmitter must be cleared, either by enzymes that break it down or by **reuptake**, in which the sending neuron reabsorbs it. Reuptake is the target of many medications.

Synapses are not fixed. Connections that are used are strengthened, while unused ones are weakened or pruned. This **synaptic plasticity** underlies learning and memory, and explains why experience literally changes the brain.`},
 {h:"Neurotransmitters and behaviour", body:`More than a hundred chemicals act as neurotransmitters or modulators. The ones every psychology student must know:

- **Acetylcholine (ACh)**: activates muscle movement at the neuromuscular junction, and contributes to attention, arousal and memory. ACh-producing neurons degenerate in **Alzheimer's disease**. The poison curare blocks ACh receptors, causing paralysis.
- **Dopamine (DA)**: involved in voluntary movement, motivation and reward learning (signalling that something is better than expected). Loss of dopamine neurons in the substantia nigra causes **Parkinson's disease**; overactivity in some pathways is linked to **psychosis**, and most antipsychotics block dopamine receptors. Addictive drugs such as cocaine and amphetamines increase dopamine activity.
- **Serotonin (5-HT)**: involved in mood, sleep, appetite and impulse control. Low serotonergic activity has been linked to depression and aggression, though the simple 'chemical imbalance' story of depression is now considered an oversimplification.
- **Norepinephrine (NE)**: arousal, alertness and the stress response.
- **GABA** (gamma-aminobutyric acid): the main **inhibitory** transmitter in the brain. Anti-anxiety drugs such as benzodiazepines and alcohol enhance GABA's effects.
- **Glutamate**: the main **excitatory** transmitter, crucial for learning and memory.
- **Endorphins**: the body's own opioids, which relieve pain and contribute to pleasure; morphine and heroin act on the same receptors.`},
 {h:"Drugs at the synapse", body:`Drugs alter behaviour largely by acting at synapses.

- An **agonist** mimics or enhances a neurotransmitter's action. Morphine is an endorphin agonist; benzodiazepines enhance GABA.
- An **antagonist** blocks or reduces a neurotransmitter's action. Many antipsychotics are dopamine antagonists; naloxone, which reverses opioid overdose, is an opioid antagonist.

**Selective serotonin reuptake inhibitors (SSRIs)**, such as fluoxetine, block the reuptake of serotonin, so it remains longer in the synapse. Their mood effects take weeks to appear, even though reuptake is blocked within hours, a clue that their therapeutic action involves slower changes such as receptor adaptation and neuroplasticity rather than simply 'topping up' serotonin.

Understanding synapses also explains **tolerance** (receptors adapt so a larger dose is needed) and **withdrawal** (the system, adapted to the drug, swings the other way when it is removed), which you will meet again in health psychology and psychopathology.`},
 {h:"Applying it", kind:"pr", body:`Explain each case at the level of the synapse:

- A patient with Parkinson's disease is given **L-dopa**, a precursor the brain converts into dopamine. Why does it help movement? (It replaces the dopamine lost from the substantia nigra.)
- Why can **alcohol and benzodiazepines** together be dangerous? (Both enhance GABA's inhibitory effect; combined, they can suppress breathing.)
- A friend says antidepressants 'just top up your serotonin'. What would you add? (SSRIs block reuptake within hours, but benefits take weeks, implying slower adaptive changes; and depression is not simply low serotonin.)

**Self-test:** sequence these events: threshold reached, Na⁺ rushes in, transmitter released, vesicles fuse with membrane, K⁺ flows out, EPSP in the next neuron.`},
 {h:"Powers that work through organs", kind:"th", body:`Aquinas would have been fascinated by the synapse. He taught that the **sensitive** powers of the soul, such as seeing, imagining and feeling emotion, are exercised **through bodily organs**, so that a damaged organ means an impaired power. Neurotransmission is the kind of organic basis he expected: emotion and perception are acts of the living body.

He also held that some powers, intellect and will, are not themselves acts of any organ, though in this life they depend on the senses for their material. That is the distinction to carry into the next lessons.`}
],
theo:{h:"Powers of the soul and their subjects", body:`**The question.** In ST I q.77 a.5 Aquinas asks whether all the powers of the soul are in the soul as their subject. A **power** (*potentia*) is a capacity for a kind of activity: the power to see, to imagine, to understand, to will. The 'subject' of a power is what possesses it and acts by it.

**The answer.** Aquinas distinguishes two kinds of powers. Some operations are performed **without a bodily organ**: understanding and willing. Their subject is the soul alone. Others are performed **through bodily organs**: seeing through the eye, hearing through the ear, imagining and remembering through the brain (he places the internal senses in the head), feeling passions with bodily changes. Their subject is the **composite** of soul and body. So when an organ is damaged, the power cannot act, even though the soul is present.

**Dependence without identity.** This explains why brain damage, drugs or illness can impair even thinking. Aquinas held that the intellect in this life always works by turning to images (phantasms) supplied by the sensitive powers (ST I q.84 a.7). If those powers are disordered, by drunkenness, sleep, or injury, reasoning is hindered. The intellect depends **extrinsically** on the brain for its material, as an eye depends on light, without being itself a bodily organ. You will see the argument for that claim in the lesson on the mind–brain question.

**Why it matters.** The Thomist can accept every finding about neurotransmitters. A patient whose depression lifts with medication has not been shown to be 'only chemistry'; the sensitive powers through which emotion is felt have been helped to work. Equally, the Thomist resists the opposite error of treating mental suffering as 'merely spiritual' and refusing medical help. Body and soul are one person, so care of one is care of the other.`,
 terms:[["Power (potentia)","A capacity of the soul for a kind of activity, such as sight or understanding."],["Subject of a power","What possesses the power and acts by it: the soul alone (intellect, will) or the soul–body composite (senses, passions)."],["Sensitive powers","External senses, internal senses and sensory appetite, all exercised through organs."],["Extrinsic dependence","The intellect's need for sense images supplied by the brain, without itself being an organ."]],
 read:"ST I q.77 a.5; ST I q.84 a.7"},
terms:[["Neuron","A cell that receives, integrates and transmits information."],["Glial cells","Supporting cells that make myelin, nourish neurons and shape synapses."],["Myelin sheath","Fatty insulation that speeds conduction along axons."],["Resting potential","The neuron's stable negative charge at rest, about −70 mV."],["Action potential","A brief reversal of charge that travels down the axon."],["All-or-none law","A neuron either fires completely or not at all; intensity is coded by rate and number."],["Synapse","The junction where neurotransmitters pass from one neuron to another."],["EPSP and IPSP","Excitatory and inhibitory postsynaptic potentials."],["Reuptake","Reabsorption of neurotransmitter by the sending neuron."],["Agonist / antagonist","A chemical that mimics or enhances, versus blocks, a neurotransmitter."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 3. Azevedo, F.A.C. et al. (2009) Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain. *Journal of Comparative Neurology*, 513(5), 532–541. doi:10.1002/cne.21974. Hodgkin, A.L. & Huxley, A.F. (1952) A quantitative description of membrane current and its application to conduction and excitation in nerve. *Journal of Physiology*, 117(4), 500–544. Kalat, J.W. (2019) *Biological Psychology*, 13th edn. Boston: Cengage. Aquinas, *Summa Theologiae* I q.77 a.5; I q.84 a.7.`,
quiz:[
 {q:"Which part of a neuron receives signals from other neurons?", o:["Axon","Dendrites","Terminal buttons","Myelin"], a:1, why:"Dendrites receive; the axon transmits."},
 {q:"Azevedo et al. (2009) estimated the adult brain contains about:", o:["8.6 billion neurons","86 billion neurons","860 billion neurons","1 trillion neurons"], a:1, why:"With roughly as many non-neuronal cells."},
 {q:"The resting potential of a neuron is about:", o:["+70 mV","−70 mV","0 mV","−7 V"], a:1, why:"Inside negative relative to outside."},
 {q:"The action potential begins when:", o:["Potassium rushes in","Sodium channels open and Na⁺ rushes in","The neuron rests","Myelin is removed"], a:1, why:"Depolarisation past threshold."},
 {q:"The all-or-none law means stimulus intensity is coded by:", o:["The size of each impulse","Firing rate and number of neurons firing","The length of the axon","Glial cells"], a:1, why:"Each impulse is the same size."},
 {q:"An IPSP makes the receiving neuron:", o:["More likely to fire","Less likely to fire","Die","Release myelin"], a:1, why:"Inhibitory."},
 {q:"Loss of dopamine neurons in the substantia nigra causes:", o:["Alzheimer's disease","Parkinson's disease","Multiple sclerosis","Epilepsy"], a:1, why:"Hence L-dopa treatment."},
 {q:"The main inhibitory neurotransmitter in the brain is:", o:["Glutamate","GABA","Dopamine","Acetylcholine"], a:1, why:"Enhanced by benzodiazepines and alcohol."},
 {q:"SSRIs work by:", o:["Destroying serotonin","Blocking serotonin reuptake","Blocking dopamine receptors","Mimicking endorphins"], a:1, why:"Serotonin stays longer in the synapse."},
 {q:"Naloxone, which reverses opioid overdose, is an opioid:", o:["Agonist","Antagonist","Precursor","Enzyme"], a:1, why:"It blocks opioid receptors."},
 {q:"For Aquinas (ST I q.77 a.5), the subject of the power of sight is:", o:["The soul alone","The soul–body composite","The intellect","God"], a:1, why:"Sensitive powers act through organs."}],
mem:{keys:[["Action potential","Threshold → Na⁺ in → depolarisation → K⁺ out → refractory period; all-or-none."],["Synaptic transmission","Vesicles release transmitter → receptor binding → EPSP/IPSP → summation → reuptake or breakdown."],["Powers and subjects","Intellect and will: soul alone. Senses and passions: the soul–body composite (ST I q.77 a.5)."]],
 cards:[["Name the function of acetylcholine and a disorder linked to it.","Muscle movement, attention and memory; Alzheimer's disease."],["What are dopamine's main functions?","Movement, motivation and reward learning; linked to Parkinson's and psychosis."],["Why do SSRIs take weeks to work?","Reuptake blocks quickly; benefits involve slower adaptations such as receptor changes and neuroplasticity."],["Why can brain injury impair reasoning for Aquinas?","The intellect depends on sense images supplied by bodily powers (ST I q.84 a.7)."]]}
});

L({id:"bio-brain", title:"The nervous system, the brain and the endocrine system", refs:"Weiten ch. 3 · Gazzaniga & Sperry · Damasio (1994) · ST I q.78 a.4", mins:25,
outcomes:["Describe the organisation of the nervous system: central, peripheral, somatic and autonomic (sympathetic and parasympathetic)","Locate and explain the functions of the hindbrain, midbrain, forebrain, limbic system and the four cortical lobes","Explain methods for studying the brain (lesions, EEG, CT, MRI, fMRI, PET, TMS) and their strengths","Describe hemispheric specialisation and the split-brain research","Explain the endocrine system and the HPA axis in stress","Explain Aquinas's four internal senses and compare them with modern brain functions"],
sections:[
 {h:"Organisation of the nervous system", body:`The nervous system has two main divisions:

- The **central nervous system (CNS)**: the brain and spinal cord. The spinal cord carries messages between the brain and body and handles simple **reflexes** on its own.
- The **peripheral nervous system (PNS)**: all the nerves outside the CNS. It divides into:
  - The **somatic nervous system**: nerves to voluntary skeletal muscles and sensory receptors. **Afferent** (sensory) nerves carry information in; **efferent** (motor) nerves carry commands out.
  - The **autonomic nervous system (ANS)**: nerves to the heart, blood vessels, glands and smooth muscles, which mostly operate automatically.

The ANS has two branches that usually work in opposition:

- The **sympathetic** division mobilises the body for emergencies: the **fight-or-flight response**, first described by Walter Cannon. Heart rate and breathing increase, pupils dilate, digestion slows, and glucose is released for energy.
- The **parasympathetic** division conserves energy and restores calm: 'rest and digest'.

Panic attacks are, in part, an over-activation of the sympathetic system; slow breathing techniques work partly by engaging the parasympathetic.`},
 {h:"Studying the brain", body:`Our knowledge of brain function comes from several methods, each with strengths and limits:

- **Lesion studies and case studies**: observing what is lost when a region is damaged by injury, stroke or surgery (Phineas Gage, H.M.).
- **Electrical stimulation and recording**: stimulating regions in surgery (Wilder Penfield's mapping of the motor and sensory cortex), or recording activity with the **EEG**, which picks up electrical activity through the scalp with excellent timing but poor spatial detail.
- **Structural imaging**: **CT** scans and **MRI** show brain structure in fine detail.
- **Functional imaging**: **PET** tracks metabolic activity using radioactive tracers; **fMRI** tracks changes in blood oxygenation, showing which areas are more active during a task, with good spatial but slower temporal resolution.
- **Transcranial magnetic stimulation (TMS)**: temporarily disrupting or stimulating a region with magnetic fields, which allows causal tests in healthy people and is also used to treat depression.

Imaging shows correlations between activity and tasks. A brain area 'lighting up' does not mean it is the seat of that function alone; most functions depend on networks spread across the brain.`},
 {h:"Hindbrain, midbrain and forebrain", body:`**The hindbrain**

- The **medulla** controls vital functions: breathing, heart rate, circulation.
- The **pons** ('bridge') connects brainstem and cerebellum, and is involved in sleep and arousal.
- The **cerebellum** ('little brain') coordinates movement, balance and timing, and contributes to some forms of learning. Alcohol affects it early, hence clumsy movements.

**The midbrain** integrates sensory processes and contains dopamine-producing neurons (the substantia nigra) that help control voluntary movement. Running through the brainstem, the **reticular formation** regulates arousal, attention and sleep.

**The forebrain** is the largest and most complex part:

- The **thalamus**: a relay station through which most sensory information (except smell) passes to the cortex.
- The **hypothalamus**: small but powerful, regulating hunger, thirst, temperature, sexual behaviour and the 'four Fs' of survival, and controlling the pituitary gland.
- The **limbic system**: a loosely defined network including the **hippocampus** (forming new long-term memories) and the **amygdala** (detecting threat, fear learning and emotional memory). The limbic system links emotion, motivation and memory.
- The **cerebrum**: the two cerebral hemispheres, covered by the wrinkled **cerebral cortex**, the seat of complex thought.`},
 {h:"The cerebral cortex", body:`Each hemisphere has four **lobes**:

- **Occipital lobe** (back): the **primary visual cortex**. Damage can cause blindness in part of the visual field even when the eyes are healthy.
- **Parietal lobe** (top): the **primary somatosensory cortex** for touch, pain and body position, and spatial processing. Damage to the right parietal lobe can produce **neglect** of the left side of space.
- **Temporal lobe** (sides): the **primary auditory cortex**, language comprehension in **Wernicke's area** (usually left), and object and face recognition.
- **Frontal lobe** (front): the **primary motor cortex**, speech production in **Broca's area** (usually left), and the **prefrontal cortex**, responsible for **executive functions**: planning, working memory, inhibition and judgement.

Phineas Gage, a railway foreman whose prefrontal cortex was pierced by an iron rod in 1848, survived but was reported to become impulsive and unreliable. Antonio Damasio (1994) studied modern patients with similar damage who reasoned well in the abstract but made disastrous real-life decisions, suggesting that emotion, signalled through the body, is essential to good practical judgement.

Damage to **Broca's area** produces halting, effortful speech with good comprehension; damage to **Wernicke's area** produces fluent but meaningless speech and poor comprehension.`},
 {h:"Two hemispheres", body:`The hemispheres are connected by the **corpus callosum**, a thick band of fibres. Each hemisphere mainly controls and senses the **opposite** side of the body.

In the 1960s, Roger Sperry and Michael Gazzaniga studied **split-brain** patients whose corpus callosum had been cut to control severe epilepsy. When an object was flashed only to the right hemisphere (in the left visual field), patients could not name it, because language is usually in the left hemisphere, but they could pick it out with their left hand. Such studies showed **hemispheric specialisation**: in most people the left hemisphere is dominant for language and the right for spatial and some emotional processing.

Popular claims about 'left-brained' logical and 'right-brained' creative people go far beyond the evidence. In the intact brain, the hemispheres work together constantly, and most tasks recruit both.

The brain is also **plastic**: it can reorganise after injury, especially in childhood. Learning changes synaptic connections throughout life, and in a few regions, such as the hippocampus, new neurons may continue to form (though how much this happens in adult humans is debated).`},
 {h:"The endocrine system", body:`The **endocrine system** is a network of glands that release **hormones** into the bloodstream. Hormones act more slowly than neurotransmitters but have widespread, longer-lasting effects.

- The **pituitary gland**, controlled by the hypothalamus, is the 'master gland' that regulates many others and releases growth hormone and oxytocin.
- The **adrenal glands** release **adrenaline** (epinephrine) and noradrenaline in emergencies, and **cortisol** during stress.
- The **gonads** (ovaries and testes) release sex hormones such as oestrogen and testosterone, crucial in puberty.
- The **thyroid** regulates metabolism; an underactive thyroid can mimic depression, which is why psychologists ask about medical conditions.

The **HPA axis** (hypothalamic–pituitary–adrenal) is the main hormonal stress pathway: the hypothalamus signals the pituitary, which signals the adrenal cortex to release cortisol. Short-term, cortisol mobilises energy. Chronic activation, however, is linked to suppressed immunity, memory problems and depression, which you will study in health psychology (PSY 103).`},
 {h:"Applying it", kind:"pr", body:`For each patient, which region is most likely affected?

- Can understand speech but speaks slowly and with great effort. (**Broca's area**, left frontal.)
- Speaks fluently but makes little sense and does not understand others. (**Wernicke's area**, left temporal.)
- Cannot form new long-term memories after surgery, though old memories remain. (**Hippocampus**.)
- Ignores food on the left side of the plate and shaves only the right side of the face. (**Right parietal lobe**, neglect.)
- Became impulsive and socially inappropriate after a car accident damaged the front of the brain. (**Prefrontal cortex**.)

**Self-test:** which division of the nervous system slows the heart after a fright has passed?`},
 {h:"The internal senses and the brain", kind:"th", body:`Medieval thinkers, following Avicenna, believed the internal senses worked through regions of the brain, and they even assigned them to the brain's ventricles. The details were wrong, but the core idea, that perception, imagination, memory and practical evaluation are bodily functions of the brain, was strikingly right.

Aquinas's **cogitative power**, which judges what is useful or harmful in a particular situation, resembles what modern neuroscience attributes to networks linking the prefrontal cortex and limbic system, the very circuits damaged in Damasio's patients.`}
],
theo:{h:"Aquinas's four internal senses", body:`**The question.** In ST I q.78 a.4 Aquinas asks whether the interior senses are suitably distinguished. Besides the five external senses, animals and humans need inner powers to unify, retain and evaluate what they sense.

**The four internal senses.**

- The **common sense** (*sensus communis*): unifies the reports of the external senses into one experience and makes us aware that we are sensing. It is not 'common sense' in the everyday meaning. Compare modern **multisensory integration** and **perceptual binding**.
- The **imagination** (*phantasia*): retains and recombines sensory images when the object is absent. Compare **mental imagery** and the visual cortex's role in imagining.
- The **estimative power** in animals, called the **cogitative power** (*vis cogitativa*) in humans: perceives what is beneficial or harmful in a particular thing, as when a sheep sees a wolf as dangerous. In humans it is guided by reason and can compare particular experiences, which is why Aquinas calls it 'particular reason'. Compare **threat appraisal** by the amygdala and **evaluative judgement** in the orbitofrontal cortex.
- The **memory** (*vis memorativa*): stores these evaluations and recognises the past as past. Compare **episodic memory** and the hippocampus.

**Why there are four.** Aquinas argues from the needs of a living animal: it must receive and unify forms (common sense), retain them (imagination), grasp their significance for life (estimative or cogitative), and retain that significance (memory).

**Why it matters for a psychologist.** Much of what CBT calls **appraisal** belongs to the cogitative power: not abstract reasoning, but the immediate sense that 'this is dangerous' or 'this person is rejecting me'. Because in humans the cogitative power is open to the influence of reason, Aquinas gives a philosophical basis for why changing one's thoughts can change one's emotions, the foundation of cognitive therapy.`,
 terms:[["Internal senses","Common sense, imagination, cogitative (estimative) power and memory: sensory powers working through the brain."],["Cogitative power","The human internal sense that perceives the particular significance of things for us; 'particular reason'."],["Common sense (sensus communis)","The internal sense that unifies the external senses' data into one perceptual experience."],["Phantasia","Imagination: the power to retain and form sense images."]],
 read:"ST I q.78 a.4; ST I q.81 a.3"},
terms:[["Central and peripheral nervous systems","Brain and spinal cord, versus all other nerves."],["Sympathetic / parasympathetic","ANS branches for fight-or-flight versus rest-and-digest."],["Hypothalamus","Regulates hunger, thirst, temperature and the pituitary gland."],["Hippocampus","Limbic structure essential for forming new long-term memories."],["Amygdala","Limbic structure for threat detection and fear learning."],["Prefrontal cortex","Front of the frontal lobe; executive functions such as planning and inhibition."],["Broca's and Wernicke's areas","Left-hemisphere regions for speech production and comprehension."],["Corpus callosum","Fibres connecting the two hemispheres; cut in split-brain surgery."],["HPA axis","Hypothalamus–pituitary–adrenal stress pathway releasing cortisol."],["fMRI","Functional imaging tracking blood-oxygen changes linked to neural activity."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 3. Gazzaniga, M.S. (2005) Forty-five years of split-brain research and still going strong. *Nature Reviews Neuroscience*, 6(8), 653–659. Damasio, A.R. (1994) *Descartes' Error: Emotion, Reason, and the Human Brain*. New York: Putnam. Cannon, W.B. (1932) *The Wisdom of the Body*. New York: Norton. Aquinas, *Summa Theologiae* I q.78 a.4; I q.81 a.3.`,
quiz:[
 {q:"The fight-or-flight response is produced by the:", o:["Parasympathetic division","Sympathetic division","Somatic system","Cerebellum"], a:1, why:"Mobilisation for emergencies."},
 {q:"Which structure regulates breathing and heart rate?", o:["Medulla","Hippocampus","Thalamus","Occipital lobe"], a:0, why:"A hindbrain vital centre."},
 {q:"Most sensory information passes to the cortex through the:", o:["Hypothalamus","Thalamus","Amygdala","Pons"], a:1, why:"Except smell."},
 {q:"Forming new long-term memories depends heavily on the:", o:["Hippocampus","Cerebellum","Medulla","Corpus callosum"], a:0, why:"H.M. lost this after its removal."},
 {q:"The primary visual cortex is in the:", o:["Frontal lobe","Temporal lobe","Occipital lobe","Parietal lobe"], a:2, why:"At the back of the brain."},
 {q:"Fluent but meaningless speech suggests damage to:", o:["Broca's area","Wernicke's area","The cerebellum","The thalamus"], a:1, why:"Comprehension is impaired."},
 {q:"Damasio's patients with prefrontal damage showed:", o:["Loss of IQ","Poor real-life decisions despite intact abstract reasoning","Blindness","Paralysis"], a:1, why:"Emotion supports practical judgement."},
 {q:"Split-brain patients could not name objects shown to the right hemisphere because:", o:["They were blind","Language is usually in the left hemisphere","The cerebellum was damaged","The right hemisphere cannot see"], a:1, why:"The hemispheres could not communicate."},
 {q:"Which imaging method has the best temporal (timing) resolution?", o:["fMRI","PET","EEG","CT"], a:2, why:"Millisecond timing, poor spatial detail."},
 {q:"The HPA axis ends with the release of:", o:["Dopamine","Cortisol","Insulin","Melatonin"], a:1, why:"From the adrenal cortex."},
 {q:"For Aquinas, the internal sense that perceives something as harmful or useful is the:", o:["Common sense","Imagination","Cogitative (estimative) power","Memory"], a:2, why:"ST I q.78 a.4."}],
mem:{keys:[["Nervous system","CNS (brain, cord) and PNS (somatic; autonomic: sympathetic vs parasympathetic)."],["Four lobes","Occipital vision; parietal touch and space; temporal hearing and language comprehension; frontal movement, speech and executive function."],["Internal senses","Common sense, imagination, cogitative power, memory (ST I q.78 a.4)."]],
 cards:[["What does the hypothalamus regulate?","Hunger, thirst, temperature, sexual behaviour and the pituitary gland."],["What did split-brain studies show?","Hemispheric specialisation: left usually language, right spatial; each hemisphere controls the opposite side."],["Why can't we say an area 'lighting up' is the seat of a function?","Imaging is correlational and functions depend on distributed networks."],["How does the cogitative power ground CBT?","Appraisals of particular significance are sensory but open to reason, so changing thoughts can change emotions."]]}
});

L({id:"bio-genes", title:"Heredity, evolution and behaviour", refs:"Weiten ch. 3 · Polderman et al. (2015) · Turkheimer (2000) · ST I q.85 a.7; q.118 a.2 · Humani Generis 36", mins:24,
outcomes:["Explain genes, chromosomes, genotype and phenotype, and polygenic inheritance","Describe family, twin and adoption studies and what heritability does and does not mean","Explain gene–environment interaction, correlation and epigenetics","Explain natural selection and how evolutionary psychology explains behaviour, with its critiques","Interpret Polderman et al.'s (2015) meta-analysis of twin studies","Explain the Church's teaching on evolution and on the creation of the soul"],
sections:[
 {h:"Genes and inheritance", body:`**Chromosomes** are strands of DNA in the nucleus of every cell; humans have 23 pairs, one of each pair from each parent. **Genes** are segments of DNA that carry instructions for building proteins. A person's genetic make-up is their **genotype**; their observable characteristics are their **phenotype**, which results from the genotype interacting with the environment.

Some traits follow simple **dominant–recessive** patterns. **Huntington's disease** is caused by a single dominant gene; **phenylketonuria (PKU)** by a pair of recessive genes, and PKU's intellectual disability can be prevented by a special diet, a striking example of environment altering a genetic outcome.

Almost all psychological traits, however, are **polygenic**: influenced by many genes, each with a tiny effect, interacting with each other and with the environment. There is no single 'gene for' intelligence, depression or extraversion. Genome-wide association studies have found that thousands of genetic variants each contribute a minute amount.`},
 {h:"How we study genetic influence", body:`Because we cannot experiment on human heredity, researchers use natural variation in relatedness:

- **Family studies**: do relatives resemble each other more than strangers do? Schizophrenia risk, for example, rises with genetic relatedness to an affected person. But families share environments as well as genes.
- **Twin studies**: **identical (monozygotic)** twins share virtually all their genes; **fraternal (dizygotic)** twins share about half, like ordinary siblings. If identical twins are more similar on a trait than fraternal twins, genetic influence is implied.
- **Adoption studies**: do adopted children resemble their biological parents (genes) or adoptive parents (environment)?

The largest synthesis, by Polderman et al. (2015), combined fifty years of twin studies: **17,804 traits** from 2,748 publications, involving over 14.5 million partly dependent twin pairs. Across all traits, the average reported **heritability was 49%**. For most traits, twin resemblance was consistent with additive genetic effects, and the data were inconsistent with substantial influence from the **shared** family environment. Eric Turkheimer (2000) summarised such findings as 'laws' of behavioural genetics: all human behavioural traits are heritable; the effect of being raised in the same family is smaller than the effect of genes; and a substantial portion of variation is not accounted for by either, but by **non-shared** experiences unique to each person.`},
 {h:"What heritability means, and doesn't", body:`**Heritability** is the proportion of **variation** in a trait **within a particular population** that is associated with genetic differences. It is easy to misunderstand:

- It describes **groups, not individuals**. A heritability of 50% does not mean half of your intelligence comes from your genes.
- It is **not fixed**. It depends on the population and environment studied. When environments are more equal, the remaining differences are more genetic, so heritability rises; in deprived environments, heritability of IQ can be lower because environmental differences dominate.
- **Heritable does not mean unchangeable.** Height is highly heritable, yet average height rose markedly over the twentieth century with better nutrition. PKU is genetic, yet preventable.
- Heritability **within** groups says nothing about the causes of average differences **between** groups. Using heritability to explain group differences in test scores, as apartheid-era and other race science did, is a logical error as well as a moral one.`},
 {h:"Genes and environment together", body:`Nature and nurture are not rivals but partners.

- **Gene–environment interaction**: the effect of genes depends on the environment, and vice versa. In a well-known New Zealand cohort, maltreated boys with a particular variant of the MAOA gene appeared more likely to develop antisocial behaviour (Caspi et al., 2002), though such single-gene interaction findings have often failed to replicate, so they should be treated cautiously.
- **Gene–environment correlation**: genes influence the environments we experience. Children inherit both genes and a home shaped by their parents' genes (**passive**); children's traits evoke responses (**evocative**: a cheerful baby elicits more smiles); and people choose environments that suit them (**active**: a musically gifted child seeks music).
- **Epigenetics**: chemical marks on DNA, such as methylation, that switch genes on or off without changing the DNA sequence. Experience, including stress and nutrition, can alter these marks. Animal research shows maternal care altering stress-related gene expression in rat pups; human evidence is growing but less clear-cut.

The **diathesis–stress model**, which you will meet throughout psychopathology, expresses this partnership: a genetic or biological vulnerability (diathesis) leads to disorder only when combined with sufficient stress.`},
 {h:"Evolution and behaviour", body:`Charles Darwin's theory of **natural selection** (1859) proposes that heritable traits that help organisms survive and reproduce become more common over generations. Traits that increase **reproductive fitness** are 'selected'. **Adaptations** are traits shaped this way.

**Evolutionary psychology** applies this to behaviour and mind, asking how mental mechanisms helped our ancestors solve recurring problems: avoiding predators, choosing mates, raising children, cooperating in groups. Examples include our readiness to fear snakes and heights (**preparedness**), preferences in mate selection, kin altruism and the detection of cheaters.

Evolutionary psychology is valuable but contested:

- Its hypotheses can become **'just-so stories'**, plausible but hard to test.
- The ancestral environment is poorly known.
- It risks justifying the status quo, for instance on sex differences, which critics say often reflect culture.
- Behaviour can have evolved roots and still be shaped strongly by culture and choice.

Good evolutionary work makes testable predictions, uses cross-cultural data, and treats evolved tendencies as **inclinations**, not destinies.`},
 {h:"Applying it", kind:"pr", body:`A newspaper writes: 'Scientists find intelligence is 50% genetic, so schools can't make much difference.' Correct it:

- Heritability describes variation within a population, not how much of any person's intelligence is 'genetic'.
- It depends on environment: improving schooling for disadvantaged children can raise scores and change heritability estimates.
- Heritable traits can change: height and PKU show this.
- And nothing about heritability within one group explains differences between groups.

**Self-test:** if identical twins correlate .80 on a trait and fraternal twins .50, does that suggest genetic influence? (Yes: identical twins are more alike. A rough estimate of heritability is twice the difference, 2 × (.80 − .50) = .60.)`},
 {h:"Bodily disposition and the gifts of nature", kind:"th", body:`Aquinas would not have been surprised that intelligence is partly heritable. He asked whether one person can understand better than another, and answered yes: partly because the **body is better disposed**, since the intellect depends on the senses and imagination, which work through organs (ST I q.85 a.7).

Yet for Aquinas the soul itself is not inherited but **created** by God for each person. Genes shape the instrument; they do not produce the knower. Heritability, rightly understood, is about the instrument.`}
],
theo:{h:"Evolution, the creation of the soul and human dignity", body:`**The soul is created, not inherited.** In ST I q.118 a.2, Aquinas asks whether the intellectual soul is produced from the parents' seed. He answers no: because the intellect operates without a bodily organ, it cannot be produced by a bodily power. Each human soul is **created immediately by God**. Parents truly generate a human being, but they cooperate with God's creative act. This is defined Catholic teaching: the Church teaches that 'every spiritual soul is created immediately by God, it is not "produced" by the parents' (CCC 366).

**Natural differences among people.** In ST I q.85 a.7, Aquinas holds that one person can understand better than another, both because of the better disposition of the body and because of the lower powers (imagination, memory, cogitative power) serving the intellect better. This is a medieval acknowledgement of something like individual differences in cognitive ability rooted in biology. It never implies unequal **dignity**, which belongs to every person as a rational creature made in God's image.

**The Church on evolution.** In *Humani Generis* (1950, §36), Pius XII taught that the Church does not forbid research and discussion about the evolution of the human **body** from pre-existing living matter, provided it is held that souls are immediately created by God. In 1996, St John Paul II told the Pontifical Academy of Sciences that new knowledge leads to recognising evolution as 'more than a hypothesis', while rejecting theories that treat the mind as merely emerging from matter, since these are incompatible with the truth about the person. Catholic doctrine also holds that the whole human race descends from our first parents and that original sin is transmitted by propagation (CCC 390, 404), a point theologians continue to relate carefully to evolutionary biology.

**Why it matters for a psychologist.** Evolutionary psychology describes inclinations shaped by our animal nature. Aquinas would call many of these **natural inclinations**, such as self-preservation, the rearing of offspring and life in society (ST I-II q.94 a.2), which reason should order rather than suppress or simply obey. Genes and evolution shape what we are drawn to; reason and grace shape what we become.`,
 terms:[["Immediate creation of the soul","The teaching that God directly creates each human soul; it is not produced by the parents (CCC 366; ST I q.118 a.2)."],["Humani Generis","Pius XII's 1950 encyclical, which permits inquiry into the evolution of the human body while affirming the creation of souls."],["Natural inclinations","Inclinations of human nature (to preserve life, to rear offspring, to know truth and live in society) that natural law orders (ST I-II q.94 a.2)."],["Dignity","The worth each person has as a rational creature made in God's image, independent of abilities."]],
 read:"ST I q.118 a.2; ST I q.85 a.7; ST I-II q.94 a.2; CCC 362–368; Humani Generis 36"},
terms:[["Genotype / phenotype","Genetic make-up versus observable characteristics."],["Polygenic","Influenced by many genes, each with a small effect."],["Monozygotic / dizygotic twins","Identical twins (nearly 100% shared genes) versus fraternal (about 50%)."],["Heritability","The proportion of trait variation in a population associated with genetic differences."],["Shared / non-shared environment","Experiences that make siblings alike versus those unique to each."],["Gene–environment correlation","Genes influencing which environments people experience (passive, evocative, active)."],["Epigenetics","Chemical marks that change gene expression without changing DNA sequence."],["Natural selection","Heritable traits that aid survival and reproduction become more common."],["Diathesis–stress model","Disorder arises from vulnerability combined with stress."]],
sources:`Polderman, T.J.C. et al. (2015) Meta-analysis of the heritability of human traits based on fifty years of twin studies. *Nature Genetics*, 47(7), 702–709. doi:10.1038/ng.3285. Turkheimer, E. (2000) Three laws of behavior genetics and what they mean. *Current Directions in Psychological Science*, 9(5), 160–164. Caspi, A. et al. (2002) Role of genotype in the cycle of violence in maltreated children. *Science*, 297(5582), 851–854. Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn, ch. 3. Pius XII (1950) *Humani Generis*. John Paul II (1996) Message to the Pontifical Academy of Sciences on evolution. *Catechism of the Catholic Church*, 362–368, 390, 404. Aquinas, *Summa Theologiae* I q.85 a.7; I q.118 a.2; I-II q.94 a.2.`,
quiz:[
 {q:"A person's observable characteristics are their:", o:["Genotype","Phenotype","Chromosomes","Alleles"], a:1, why:"Genotype interacting with environment."},
 {q:"Most psychological traits are:", o:["Caused by a single gene","Polygenic","Not influenced by genes","Sex-linked"], a:1, why:"Many genes of tiny effect."},
 {q:"Twin studies infer genetic influence when:", o:["Fraternal twins are more alike than identical twins","Identical twins are more alike than fraternal twins","All twins are equally alike","Twins are raised apart only"], a:1, why:"Identical twins share more genes."},
 {q:"Polderman et al. (2015) found average heritability across traits of about:", o:["10%","49%","80%","100%"], a:1, why:"17,804 traits."},
 {q:"A heritability of 60% for a trait means:", o:["60% of each person's trait comes from genes","60% of variation in that population is associated with genetic differences","The trait cannot change","Group differences are genetic"], a:1, why:"It describes populations, not individuals."},
 {q:"PKU shows that:", o:["Genetic conditions are always untreatable","Environment (diet) can prevent a genetic outcome","Heritability is fixed","Genes don't matter"], a:1, why:"A special diet prevents intellectual disability."},
 {q:"A musically gifted child seeking out music lessons is an example of:", o:["Passive gene–environment correlation","Active gene–environment correlation","Epigenetics","Natural selection"], a:1, why:"Choosing environments that fit one's traits."},
 {q:"Epigenetic changes alter:", o:["The DNA sequence","Gene expression without changing the sequence","The number of chromosomes","Only hair colour"], a:1, why:"For example, methylation."},
 {q:"A common critique of evolutionary psychology is that its hypotheses can become:", o:["Too mathematical","'Just-so stories' that are hard to test","Purely genetic","Too religious"], a:1, why:"Plausible but untestable explanations."},
 {q:"According to ST I q.118 a.2 and CCC 366, the human soul is:", o:["Produced by the parents","Created immediately by God","Inherited through genes","A product of evolution"], a:1, why:"The intellect cannot come from a bodily power."},
 {q:"Humani Generis (1950) permits Catholics to:", o:["Deny the soul","Investigate the evolution of the human body","Reject original sin","Ignore science"], a:1, why:"While holding that souls are created by God."}],
mem:{keys:[["Twin studies","MZ more alike than DZ implies genetic influence; Polderman (2015): average heritability 49%."],["Heritability's limits","Population-level, environment-dependent, not destiny, says nothing about group differences."],["Soul and evolution","Body may have evolved (Humani Generis 36); each soul created immediately by God (CCC 366)."]],
 cards:[["State Turkheimer's three laws.","All behavioural traits are heritable; shared family environment matters less than genes; much variation is due to neither (non-shared environment)."],["Explain the diathesis–stress model.","Disorder arises when a vulnerability combines with sufficient stress."],["Name the three kinds of gene–environment correlation.","Passive, evocative, active."],["Why can one person understand better than another for Aquinas?","Better bodily disposition and better-serving lower powers (ST I q.85 a.7), never greater dignity."]]}
});

L({id:"core-mindbrain", title:"Neuroscience and the mind–brain question", refs:"Libet et al. (1983) · Schurger et al. (2012) · Button et al. (2013) · ST I q.75 a.2; q.76 a.1; q.83 a.1", mins:24,
outcomes:["Describe the main positions on the mind–body problem: dualism, materialism (identity theory, functionalism) and hylomorphism","Explain what neuroscience shows about the dependence of mental life on the brain, and what it does not settle","Evaluate the Libet experiments and Schurger's reinterpretation of the readiness potential","Explain neuroplasticity and levels of explanation","Explain Aquinas's argument that the intellect is not a bodily organ, and his account of free choice","Apply these ideas to clinical questions about responsibility and treatment"],
sections:[
 {h:"The problem", body:`The **mind–body problem** asks how mental life (thoughts, feelings, choices, consciousness) relates to the physical body, especially the brain. Psychology inherits it from philosophy and cannot escape it, because every explanation of behaviour assumes some answer.

The main positions:

- **Substance dualism** (Descartes): mind and body are two different substances, a thinking thing and an extended thing, which interact. Its difficulty is explaining how an immaterial substance could push matter around, and why brain damage so thoroughly affects the mind.
- **Materialism (physicalism)**: only physical things exist; the mind is the brain or what the brain does. **Identity theory** says mental states simply are brain states. **Functionalism** says mental states are defined by their causal roles, like software running on hardware, so in principle a computer could have a mind.
- **Hylomorphism** (Aristotle, Aquinas): the human person is one substance, a living body whose form is a rational soul. Mental activities are activities of the whole person; most depend intrinsically on the brain, while intellect and will, Aquinas argues, do not use an organ though they depend on the brain for their material.

Many neuroscientists work with an implicit materialism, but the philosophical question is not settled by experiments alone.`},
 {h:"What neuroscience shows", body:`Neuroscience has shown, beyond reasonable doubt, that mental life depends closely on the brain:

- **Damage** to specific regions produces specific deficits: loss of language (aphasia), memory (amnesia), face recognition (prosopagnosia), or personality change.
- **Stimulation** of brain regions can produce sensations, movements, memories or emotions.
- **Drugs** that act on neurotransmitters change mood, perception and thought.
- **Imaging** shows that particular tasks are reliably accompanied by particular patterns of activity.
- **Development and decline**: cognitive abilities grow with brain maturation and decline with neurodegeneration.

A Thomist accepts all of this. Aquinas held that in this life we cannot think without images supplied by bodily powers, so a disordered brain impairs thought (ST I q.84 a.7). The question is not whether the mind depends on the brain, but whether that dependence shows that thinking simply **is** a brain process.`},
 {h:"What it does not settle", body:`Several things remain philosophically open:

- **Correlation and identity.** Finding that a brain state always accompanies a mental state shows dependence, not identity. A broken radio stops music, but that does not prove the radio composes it, though the analogy also has limits.
- **The 'hard problem' of consciousness** (David Chalmers): even a complete account of brain function seems to leave unexplained why there is **something it is like** to see red or feel pain.
- **Intentionality and meaning**: thoughts are **about** things and can be true or false. Physical states as such are not about anything.
- **Abstract and universal thought**: we understand universal concepts ('triangle', 'justice') that are not themselves particular physical things.

There are also scientific cautions. Many neuroimaging studies have been small and underpowered; Button et al. (2013) showed that the average power in neuroscience was very low, inflating effect sizes and lowering reproducibility. Popular claims ('the brain region for love', 'neuroscience proves free will is an illusion') often run far ahead of the data.`},
 {h:"The free will experiments", body:`In Benjamin Libet's experiments (Libet et al., 1983), participants made a simple, spontaneous wrist movement whenever they felt like it and reported, using a fast clock, when they first felt the urge to move. EEG showed a slow build-up of brain activity, the **readiness potential**, beginning several hundred milliseconds **before** the reported moment of conscious intention. Many concluded that the brain 'decides' before we are aware, so free will is an illusion.

The interpretation has been strongly challenged:

- The task involved no real reasons, alternatives or deliberation: an arbitrary flick, not a meaningful choice.
- Reporting the timing of an urge is itself imprecise.
- Libet himself argued that people retain a **veto**: the ability to stop the movement after the urge.
- Most importantly, **Schurger et al. (2012)** proposed that the readiness potential reflects **spontaneous fluctuations** in neural activity that accumulate towards a threshold. When people are told to move at an arbitrary moment, the movement happens when random noise happens to cross the threshold. Averaging trials time-locked to movement then produces what looks like a gradual build-up, but it is not a hidden decision. Their model predicted a new result, which they confirmed.

The experiments show that simple, unreasoned movements have unconscious neural precursors, which no one should find surprising. They do not show that deliberate, reasoned choices are illusions.`},
 {h:"Plasticity and levels of explanation", body:`**Neuroplasticity** is the brain's capacity to change its structure and function with experience. London taxi drivers who memorise the city's streets show changes in the hippocampus; musicians show enlarged cortical representations of their fingers; stroke patients can recover function through intensive rehabilitation. Psychotherapy also changes brain function: what we think and do reshapes the organ we think with.

This points to **levels of explanation**. The same event can be described at the level of molecules, neurons, circuits, psychological processes, persons and societies. 'Her neurons fired in the amygdala' and 'she was afraid because her child ran into the road' are both true, and neither replaces the other. Explaining a choice by reasons is not unscientific; it answers a different question from explaining the neurons involved. **Reductionism**, the claim that only the lowest level is real, is a philosophical position, not a finding of neuroscience.`},
 {h:"For clinicians", kind:"cl", body:`These questions are practical:

- **Responsibility.** In court and in therapy, people with brain injury or severe mental illness may have reduced capacity, but most behaviour remains the person's own. South African law assesses **criminal capacity** as the ability to appreciate wrongfulness and to act in accordance with that appreciation.
- **Stigma.** Purely biological explanations of mental illness ('it's a brain disease') can reduce blame, but research suggests they can also increase pessimism about recovery and social distance. Biopsychosocial explanations are both more accurate and more hopeful.
- **Treatment.** Medication and psychotherapy are not rival philosophies: both change the brain, and both treat a person. Psychoeducation can use the concept of plasticity to give clients realistic hope.`},
 {h:"The Thomistic lens", kind:"th", body:`For Aquinas, neither the dualist's ghost nor the materialist's machine captures the human person. We are rational animals: one being, whose thinking and loving are activities of a living body, yet whose intellect reaches what no body can contain.

He would have welcomed neuroscience as the study of the soul's instruments, and resisted only the claim that the instruments are the whole of the musician.`}
],
theo:{h:"Why the intellect is not a bodily organ, and why choice is free", body:`**The intellect's immateriality (ST I q.75 a.2).** Aquinas asks whether the human soul is something subsistent, that is, whether it has an activity of its own not shared with the body. His key argument: by the intellect we can know the natures of **all** bodies. But anything that knows certain things must not have those things in its own nature, since what is already present would block knowledge of others, as a sick person's tongue, coated with bitterness, tastes everything as bitter. If the intellect were itself a bodily organ, it would be limited to knowing bodies of a certain kind. Since it can in principle know all bodies, its operation is not the operation of a bodily organ. A thing that has an operation of its own has being of its own, so the human soul is **subsistent**: it can exist even after death.

Thomists today add related arguments: universal concepts are not particular; logical relations such as validity are not physical relations; and determinate meaning cannot be fixed by physical states alone (an argument developed by James Ross). These arguments are debated in philosophy of mind, but they show that the immateriality of intellect is a reasoned position, not a gap in science.

**One person (ST I q.76 a.1).** The same soul that understands is the form of the body. So the intellect, though not an organ, is the intellect of an embodied person, who must turn to brain-dependent images in order to think.

**Free choice (ST I q.83 a.1).** Aquinas asks whether humans have free choice (*liberum arbitrium*). He answers yes, 'otherwise counsels, exhortations, commands, prohibitions, rewards and punishments would be in vain'. Animals act from natural judgement: the sheep flees the wolf by instinct. Humans act from **judgement of reason**, comparing options that are not necessitated, because any particular good can be seen as good in one respect and lacking in another. Choice arises from the cooperation of **intellect**, which judges, and **will**, the rational appetite, which moves towards the good so judged. Passions and habits strongly incline us, and brain states condition us, but they do not by themselves determine reasoned choice.

**The Church's teaching.** The *Catechism* teaches that 'God created man a rational being, conferring on him the dignity of a person who can initiate and control his own actions' (CCC 1730), and that responsibility can be diminished or even nullified by ignorance, duress, fear, habits, inordinate attachments and other psychological or social factors (CCC 1735). That nuanced view, free but conditioned, is exactly what clinical psychology needs.`,
 terms:[["Subsistent","Having its own act of existence; Aquinas holds the human soul is subsistent because it has an operation (understanding) not exercised through an organ."],["Liberum arbitrium","Free choice: the power of intellect and will to choose among goods not necessitated."],["Will","The rational appetite: the power by which we tend towards the good as understood by reason."],["Reductionism","The claim that higher-level explanations are nothing but lower-level ones; a philosophical thesis, not an empirical result."]],
 read:"ST I q.75 a.2; ST I q.76 a.1; ST I q.83 a.1; CCC 1730–1738"},
terms:[["Mind–body problem","The question of how mental life relates to the physical body and brain."],["Substance dualism","Descartes's view that mind and body are distinct substances."],["Identity theory","The materialist view that mental states are brain states."],["Functionalism (philosophy of mind)","Mental states defined by causal roles, like software."],["Hard problem of consciousness","Why physical processes are accompanied by subjective experience."],["Readiness potential","Slow EEG build-up before spontaneous movements, studied by Libet."],["Neuroplasticity","The brain's capacity to change with experience."],["Levels of explanation","Describing the same event at molecular, neural, psychological and social levels."]],
sources:`Libet, B., Gleason, C.A., Wright, E.W. & Pearl, D.K. (1983) Time of conscious intention to act in relation to onset of cerebral activity (readiness-potential). *Brain*, 106(3), 623–642. Schurger, A., Sitt, J.D. & Dehaene, S. (2012) An accumulator model for spontaneous neural activity prior to self-initiated movement. *PNAS*, 109(42), E2904–E2913. doi:10.1073/pnas.1210467109. Button, K.S. et al. (2013) Power failure. *Nature Reviews Neuroscience*, 14(5), 365–376. doi:10.1038/nrn3475. Chalmers, D.J. (1996) *The Conscious Mind*. Oxford: Oxford University Press. Feser, E. (2006) *Philosophy of Mind*. Oxford: Oneworld. Ross, J. (1992) Immaterial aspects of thought. *Journal of Philosophy*, 89(3), 136–150. *Catechism of the Catholic Church*, 1730–1738. Aquinas, *Summa Theologiae* I q.75 a.2; I q.76 a.1; I q.83 a.1; I q.84 a.7.`,
quiz:[
 {q:"Descartes's view that mind and body are separate substances is:", o:["Identity theory","Substance dualism","Functionalism","Hylomorphism"], a:1, why:"Thinking thing and extended thing."},
 {q:"The view that mental states are defined by causal roles, like software, is:", o:["Functionalism","Dualism","Behaviourism","Hylomorphism"], a:0, why:"Mind as software on hardware."},
 {q:"Hylomorphism holds that the human person is:", o:["Two substances","One substance: a living body whose form is a rational soul","Only a brain","Only a soul"], a:1, why:"Aristotle and Aquinas."},
 {q:"Finding that a brain state always accompanies a mental state shows:", o:["Identity","Dependence, not necessarily identity","That the mind does not exist","Dualism is proven"], a:1, why:"Correlation is not identity."},
 {q:"The 'hard problem' of consciousness concerns:", o:["Measuring IQ","Why there is subjective experience at all","Brain surgery","Memory storage"], a:1, why:"Chalmers."},
 {q:"In Libet's experiments, the readiness potential:", o:["Followed the reported intention","Began before the reported intention to move","Was absent","Occurred only in decisions about money"], a:1, why:"Several hundred milliseconds earlier."},
 {q:"Schurger et al. (2012) reinterpreted the readiness potential as:", o:["A hidden unconscious decision","Spontaneous neural fluctuations accumulating to a threshold","An artefact of the clock","Evidence for dualism"], a:1, why:"An accumulator model."},
 {q:"London taxi drivers' hippocampal changes illustrate:", o:["Genetic determinism","Neuroplasticity","Split-brain effects","Libet's veto"], a:1, why:"Experience changes the brain."},
 {q:"Aquinas argues the intellect is not a bodily organ because:", o:["It is located in the heart","It can know the natures of all bodies","It never needs the senses","Animals have it"], a:1, why:"ST I q.75 a.2."},
 {q:"For Aquinas, free choice arises from:", o:["Instinct","The cooperation of intellect and will","Random neural noise","Passions alone"], a:1, why:"ST I q.83 a.1."},
 {q:"CCC 1735 teaches that responsibility can be diminished by:", o:["Nothing","Ignorance, duress, fear, habits and psychological factors","Only drunkenness","Only age"], a:1, why:"Free but conditioned."}],
mem:{keys:[["Mind–body positions","Dualism (two substances), materialism (identity, functionalism), hylomorphism (one person, soul as form)."],["Libet and Schurger","Readiness potential precedes urges to move; may reflect noise reaching threshold, not a hidden decision."],["Intellect and choice","Intellect not an organ (ST I q.75 a.2); free choice from intellect and will (ST I q.83 a.1); responsibility can be diminished (CCC 1735)."]],
 cards:[["What does neuroscience firmly show about the mind?","Mental life depends closely on the brain: damage, stimulation, drugs and imaging all demonstrate it."],["Give three limits of the Libet experiments.","Arbitrary movements, imprecise timing reports, veto possibility; plus Schurger's noise model."],["What are levels of explanation?","Describing one event at molecular, neural, psychological and social levels, none replacing the others."],["Why do biological-only explanations of mental illness have risks?","They can increase pessimism and social distance; biopsychosocial accounts are more accurate and hopeful."]]}
});

});
