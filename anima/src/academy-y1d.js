A.pack("academy", A => {
/* Year 1 at degree depth, part 4: PSY 102 memory, thinking, language, intelligence (Weiten chs 7–9). */
const L = o => { A.lessons[o.id] = Object.assign({track:"core"}, o); };

L({id:"core-memory", title:"Memory: encoding, storage, retrieval and forgetting", refs:"Weiten ch. 7 · Atkinson & Shiffrin (1968) · Baddeley & Hitch (1974) · Loftus & Palmer (1974) · Roediger & Karpicke (2006) · ST I q.79 a.6–7", mins:25,
outcomes:["Explain encoding, storage and retrieval, and levels-of-processing theory","Describe the multi-store model and Baddeley's working-memory model","Distinguish explicit (episodic, semantic) and implicit (procedural, priming) memory","Explain theories of forgetting: decay, interference, retrieval failure, motivated forgetting","Explain memory as reconstructive, including misinformation and false memories","Describe the biology of memory and types of amnesia","Apply evidence-based study techniques","Explain Aquinas's distinction between sensory and intellectual memory, and memory in the liturgy"],
sections:[
 {h:"Three processes", body:`Memory involves three basic processes:

- **Encoding**: forming a memory code, usually requiring attention.
- **Storage**: maintaining encoded information over time.
- **Retrieval**: recovering stored information when needed.

Failure at any stage feels like 'forgetting'. Much forgetting is really failure to encode: you cannot remember the design of a coin you handle daily because you never attended to it.

**Levels-of-processing theory** (Craik and Lockhart, 1972) proposed that deeper processing produces more durable memory. Processing can be **structural** (what a word looks like), **phonemic** (how it sounds) or **semantic** (what it means). Semantic processing yields the best recall. Encoding is further enriched by **elaboration** (linking new information to what you know), **visual imagery** (Paivio's dual-coding theory: concrete words that can be imagined are remembered better) and **self-reference** (relating information to yourself).`},
 {h:"Memory stores", body:`Richard Atkinson and Richard Shiffrin's (1968) **multi-store model** proposed three stores:

- **Sensory memory** holds sensory information very briefly: visual traces (iconic memory) for a fraction of a second, auditory traces (echoic) for a few seconds.
- **Short-term memory (STM)** holds a limited amount of information for about 20 seconds without rehearsal. George Miller described its capacity as 'the magical number seven, plus or minus two' items, though later work suggests about four **chunks**. **Chunking** (grouping items into meaningful units, like 083 287 7582) expands effective capacity, and **rehearsal** keeps items active.
- **Long-term memory (LTM)** stores information for long periods with apparently unlimited capacity.

Alan Baddeley and Graham Hitch (1974) replaced the idea of a single STM with **working memory**, a system for temporarily holding and manipulating information while we think. It has a **phonological loop** (verbal and auditory information), a **visuospatial sketchpad**, a **central executive** that directs attention, and later an **episodic buffer** linking them with long-term memory. Working-memory capacity predicts reasoning and reading comprehension, and is often impaired in ADHD.`},
 {h:"Kinds of long-term memory", body:`Long-term memory is not one system:

- **Explicit (declarative) memory**: memories we can consciously recall and state.
  - **Episodic memory**: personal experiences tied to time and place (your first day at university).
  - **Semantic memory**: general knowledge and facts (Pretoria is the administrative capital).
- **Implicit (non-declarative) memory**: memories expressed in performance without conscious recall.
  - **Procedural memory**: skills and habits (riding a bicycle, typing).
  - **Priming**: prior exposure making later processing easier, without awareness.
  - **Classically conditioned** responses.

Knowledge in semantic memory is organised in networks: **schemas** (organised clusters of knowledge about objects or events) and **semantic networks**, in which concepts are linked so that activating one spreads activation to related ones.

Retrieval is helped by **cues**. The **encoding specificity principle** (Tulving) states that memory is best when retrieval conditions match encoding conditions: **context-dependent** memory (divers who learned words underwater recalled them better underwater) and **state-dependent** memory (mood or physiological state at encoding and retrieval). The **tip-of-the-tongue** phenomenon shows information can be stored but temporarily inaccessible.`},
 {h:"Forgetting", body:`Hermann Ebbinghaus, testing himself on nonsense syllables in the 1880s, produced the **forgetting curve**: forgetting is rapid at first and then levels off.

Why do we forget?

- **Ineffective encoding**: the information was never properly stored.
- **Decay**: memory traces fade with time; hard to test, and probably a minor factor in long-term memory.
- **Interference**: other learning competes. **Proactive interference**: old learning disrupts new (calling a new partner by an old partner's name). **Retroactive interference**: new learning disrupts old.
- **Retrieval failure**: the memory is there but cues are inadequate.
- **Motivated forgetting**: Freud's **repression**, the pushing of painful memories out of awareness. The idea of fully repressed and later 'recovered' memories of trauma is controversial: most people remember traumatic events all too well, and some 'recovered' memories have been shown to be false.

How memory is measured matters: **recognition** (multiple choice) is easier than **recall** (essay), and **relearning** something you have 'forgotten' is faster than learning it the first time, which shows that something was retained.`},
 {h:"Memory is reconstructive", body:`Memory is not a video recording. We **reconstruct** events from fragments, filling gaps with schemas and later information.

- In Elizabeth Loftus and John Palmer's (1974) study, participants watched a film of a car accident. Those asked how fast the cars were going when they 'smashed' into each other estimated higher speeds than those asked about cars that 'hit', and a week later were more likely to falsely remember broken glass. This is the **misinformation effect**.
- **Source monitoring errors**: remembering information but misattributing its source (was it something you saw, read or were told?).
- **False memories** can be implanted: in 'lost in the mall' studies, a minority of participants came to recall a fictitious childhood event suggested by a relative.
- **Flashbulb memories** of dramatic events feel vivid and certain, but studies show they change substantially over time while confidence stays high.

The implications are serious. In South Africa and elsewhere, mistaken eyewitness identification is a leading factor in wrongful convictions. Interviewers of children and trauma survivors must avoid leading questions, a lesson you will meet again in forensic and clinical work.`},
 {h:"The biology of memory and amnesia", body:`- **Synaptic changes**: **long-term potentiation (LTP)**, a lasting increase in synaptic strength after repeated stimulation, is a leading candidate for the cellular basis of learning. 'Neurons that fire together wire together' (Hebb).
- **The hippocampus** and surrounding medial temporal lobe are crucial for **consolidating** new explicit memories. The patient **H.M.** (Henry Molaison), whose medial temporal lobes were removed in 1953 to control epilepsy, could no longer form new explicit long-term memories, though he could learn new motor skills (procedural memory), showing that memory systems are separate.
- Long-term memories are thought to be stored across the **cortex**, while the **cerebellum** and **basal ganglia** support procedural memory, and the **amygdala** strengthens emotional memories.

Types of amnesia:

- **Retrograde amnesia**: loss of memories from before an injury.
- **Anterograde amnesia**: inability to form new memories after it, as in H.M.
- In **Alzheimer's disease**, anterograde problems come first, with older memories lost later.`},
 {h:"Study like a psychologist", kind:"pr", body:`The research translates directly into how to study:

- **Retrieval practice**: Roediger and Karpicke (2006) found that students who tested themselves on prose passages remembered far more after a week than those who reread, even though rereaders felt more confident. Test yourself; don't just reread.
- **Spacing**: distribute study over days rather than cramming.
- **Deep processing**: explain ideas in your own words and link them to examples (elaboration and self-reference).
- **Sleep**: sleep after learning consolidates memory.
- **Interleaving**: mix topics during practice.
- **Minimise interference**: avoid studying very similar material back to back.

This is exactly how Anima's three daily readings are built. **Self-test:** what is the difference between proactive and retroactive interference?`},
 {h:"Two kinds of memory", kind:"th", body:`Aquinas distinguished the **sensitive memory**, an internal sense that retains particular experiences and recognises them **as past**, from the **intellect's** capacity to retain the concepts and knowledge it has acquired (ST I q.79 a.6). Animals have the first; only rational beings have the second.

The distinction anticipates the modern contrast between episodic memory, tied to particular times and places, and semantic memory, our store of general knowledge.`}
],
theo:{h:"Memory in Aquinas, Augustine and the liturgy", body:`**Is memory in the intellect? (ST I q.79 a.6).** Some argued that memory belongs only to the senses, since it concerns past particulars. Aquinas answers with a distinction. If memory means the power to **retain** what has been received, then the intellect has memory, because once it understands something, the intelligible species remains in it, even when we are not actively thinking about it, which is why we can think of it again at will. But if memory means grasping the past **as past**, it belongs properly to the sensitive part, which perceives particulars in time. Even so, the intellect understands that it has understood, and so knows its own past acts.

**Is intellectual memory a separate power? (ST I q.79 a.7).** No: it is the same intellect, retaining as well as understanding. Aquinas would have found the idea of multiple memory 'systems' congenial, but would insist they serve one knowing person.

**Memory as an image of God.** St Augustine, in *De Trinitate*, found an image of the Trinity in the mind's **memory, understanding and will**: the mind remembers itself, understands itself and loves itself. Aquinas adopts and refines this, holding that the image of the Trinity in us is found chiefly in our acts of knowing and loving, especially when we know and love God (ST I q.93 a.7).

**Memory in worship.** In the liturgy the Church 'remembers' Christ's saving acts. The *Catechism* explains that this **anamnesis** (memorial) is not merely recalling past events: in the liturgy these events become present and actual (CCC 1103, 1363). 'Do this in memory of me' (Luke 22:19). Memory, for the Christian, is not only reconstruction of the past but participation in a living reality.

**Why it matters.** The reconstructive nature of memory is a call to humility in judging others and in clinical interviews. It also explains why the Church repeats the same truths and feasts every year: memory is strengthened by spaced, repeated retrieval, as the liturgical year has always known.`,
 terms:[["Intelligible species","The form of a thing as received and retained in the intellect, by which it understands."],["Sensitive memory","The internal sense that retains particular experiences and recognises them as past."],["Imago Trinitatis","The image of the Trinity in the human mind: memory, understanding and will (Augustine; ST I q.93)."],["Anamnesis","The liturgical memorial by which Christ's saving acts are made present (CCC 1103, 1363)."]],
 read:"ST I q.79 a.6–7; ST I q.93 a.7; CCC 1103, 1362–1366"},
terms:[["Encoding, storage, retrieval","Forming, maintaining and recovering memories."],["Levels of processing","Deeper (semantic) processing produces more durable memory."],["Working memory","Baddeley's system for holding and manipulating information: phonological loop, visuospatial sketchpad, central executive, episodic buffer."],["Chunking","Grouping items into meaningful units to expand short-term capacity."],["Episodic and semantic memory","Memory for personal events versus general knowledge."],["Procedural memory","Implicit memory for skills and habits."],["Encoding specificity","Memory is best when retrieval conditions match encoding conditions."],["Proactive and retroactive interference","Old learning disrupting new, and new disrupting old."],["Misinformation effect","Misleading post-event information distorting memory."],["Anterograde and retrograde amnesia","Inability to form new memories, versus loss of old ones."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 7. Atkinson, R.C. & Shiffrin, R.M. (1968) Human memory: a proposed system and its control processes. In K.W. Spence & J.T. Spence (eds) *The Psychology of Learning and Motivation*, vol. 2. New York: Academic Press. Baddeley, A.D. & Hitch, G. (1974) Working memory. In G.H. Bower (ed.) *The Psychology of Learning and Motivation*, vol. 8. New York: Academic Press. Craik, F.I.M. & Lockhart, R.S. (1972) Levels of processing. *Journal of Verbal Learning and Verbal Behavior*, 11(6), 671–684. Loftus, E.F. & Palmer, J.C. (1974) Reconstruction of automobile destruction. *Journal of Verbal Learning and Verbal Behavior*, 13(5), 585–589. Roediger, H.L. & Karpicke, J.D. (2006) Test-enhanced learning. *Psychological Science*, 17(3), 249–255. doi:10.1111/j.1467-9280.2006.01693.x. Augustine, *De Trinitate*, Books X and XIV. *Catechism of the Catholic Church*, 1103, 1362–1366. Aquinas, *Summa Theologiae* I q.79 a.6–7; I q.93 a.7.`,
quiz:[
 {q:"Which processing produces the best recall?", o:["Structural","Phonemic","Semantic","Visual only"], a:2, why:"Levels-of-processing theory."},
 {q:"Grouping digits as 083 287 7582 is an example of:", o:["Priming","Chunking","Decay","Interference"], a:1, why:"Expands effective STM capacity."},
 {q:"In Baddeley's model, the component that directs attention is the:", o:["Phonological loop","Visuospatial sketchpad","Central executive","Iconic store"], a:2, why:"It coordinates the subsystems."},
 {q:"Knowing that Pretoria is the administrative capital is:", o:["Episodic memory","Semantic memory","Procedural memory","Priming"], a:1, why:"General knowledge."},
 {q:"Divers recalling words better underwater, where they learned them, illustrates:", o:["Retroactive interference","Context-dependent memory","Flashbulb memory","Decay"], a:1, why:"Encoding specificity."},
 {q:"Calling a new partner by an old partner's name reflects:", o:["Retroactive interference","Proactive interference","Repression","Priming"], a:1, why:"Old learning interferes with new."},
 {q:"In Loftus and Palmer (1974), the word 'smashed' led to:", o:["Lower speed estimates","Higher speed estimates and false memories of broken glass","No effect","Better accuracy"], a:1, why:"The misinformation effect."},
 {q:"After surgery, H.M. could not:", o:["Remember his childhood","Form new explicit long-term memories","Learn motor skills","Speak"], a:1, why:"Anterograde amnesia; procedural learning was spared."},
 {q:"Roediger and Karpicke (2006) found that, after a week, students who:", o:["Reread the passages remembered most","Tested themselves remembered more","Did both equally well","Slept less remembered more"], a:1, why:"The testing effect."},
 {q:"Long-term potentiation is:", o:["A lasting increase in synaptic strength","A type of amnesia","A sleep stage","A memory test"], a:0, why:"A cellular basis of learning."},
 {q:"For Aquinas (ST I q.79 a.6), grasping the past as past belongs properly to:", o:["The intellect","The sensitive memory","The will","The external senses"], a:1, why:"The intellect retains concepts."}],
mem:{keys:[["Memory stores","Sensory → short-term/working memory (about 4 chunks) → long-term."],["Reconstruction","Memory is rebuilt from fragments; misinformation and false memories (Loftus)."],["Memory in Aquinas","Sensitive memory recognises the past as past; the intellect retains concepts (ST I q.79 a.6)."]],
 cards:[["Distinguish explicit and implicit memory.","Explicit: consciously recalled (episodic, semantic). Implicit: shown in performance (procedural, priming)."],["Name four theories of forgetting.","Ineffective encoding, decay, interference, retrieval failure (and motivated forgetting)."],["What does H.M. show about memory systems?","Explicit and procedural memory are separate; the hippocampus is needed to consolidate new explicit memories."],["What is liturgical anamnesis?","A memorial in which Christ's saving acts are made present (CCC 1103, 1363)."]]}
});

L({id:"core-thinking", title:"Thinking: problem solving, reasoning and decision making", refs:"Weiten ch. 8 · Tversky & Kahneman (1974, 1981) · Simon · Kahneman (2011) · ST I q.79 a.8 · ST II-II q.49", mins:24,
outcomes:["Describe types of problems and common barriers to problem solving (functional fixedness, mental set, irrelevant information)","Compare algorithms, heuristics and insight as strategies","Explain bounded rationality and theories of decision making","Explain the availability, representativeness and anchoring heuristics, framing effects and confirmation bias","Describe dual-process theory (System 1 and System 2) and its limits","Explain Aquinas's distinction between understanding and reasoning, and the integral parts of prudence"],
sections:[
 {h:"Problem solving", body:`**Problem solving** is active effort to discover what must be done to achieve a goal that is not readily attainable. Problems differ in kind:

- **Problems of inducing structure**: discovering relations among elements (analogies, series completion).
- **Problems of arrangement**: arranging elements to satisfy a criterion (anagrams, puzzles).
- **Problems of transformation**: carrying out a sequence of steps to reach a goal (the Tower of Hanoi).

Common barriers:

- **Irrelevant information**: we assume all given information must be used.
- **Functional fixedness**: seeing objects only in terms of their usual function. In Karl Duncker's candle problem, people struggle to see that the box holding the tacks can be pinned to the wall as a shelf.
- **Mental set**: persisting with strategies that worked before. In Luchins's water-jar problems, people continued using a complex formula when a simpler one would do.
- **Unnecessary constraints**: assuming limits that are not there, as in the nine-dot problem, solvable only by drawing lines outside the imagined square.`},
 {h:"Strategies", body:`- **Trial and error**: trying possible solutions until one works; feasible only when options are few.
- **Algorithms**: step-by-step procedures that guarantee a solution if followed, such as a formula; reliable but sometimes slow.
- **Heuristics**: rules of thumb that are efficient but do not guarantee success. Useful heuristics include **forming subgoals**, **working backwards** from the goal, **searching for analogies** with problems already solved, and **changing the representation** of the problem (drawing a diagram).
- **Insight**: the sudden reorganisation of a problem, the 'aha' experience, studied by Gestalt psychologist Wolfgang Köhler in chimpanzees. **Incubation**, setting a problem aside for a while, sometimes helps, possibly by releasing a mental set.

Culture shapes problem solving too: research suggests people from cultures with holistic styles attend more to context and relationships, while those from analytic cultures focus on objects and rules.`},
 {h:"Decision making", body:`Classical economics assumed people make **rational** choices that maximise their expected benefit. Herbert Simon argued instead for **bounded rationality**: people are only partly rational, limited by time, information and cognitive capacity, so they often **satisfice**, choosing the first option that is good enough rather than the best.

Strategies for choosing among alternatives include:

- **Additive strategies**: rating each option on each attribute and adding the scores.
- **Elimination by aspects**: discarding options that fail on an important attribute, one attribute at a time.

Risky decisions involve probabilities. People rely on **expected value** less than theory predicts, and their choices are shaped by how options are presented. Barry Schwartz and others have argued that too much choice can reduce satisfaction, though the size of the 'choice overload' effect is debated.`},
 {h:"Heuristics and biases", body:`Amos Tversky and Daniel Kahneman (1974) showed that people use shortcuts that work much of the time but produce systematic errors:

- **Availability heuristic**: judging how likely something is by how easily examples come to mind. After news coverage of a plane crash, people overestimate flying's danger, though driving is far riskier.
- **Representativeness heuristic**: judging probability by similarity to a prototype, neglecting **base rates**. Told that Linda is bright, outspoken and concerned with social justice, most people judge 'Linda is a bank teller and active in the feminist movement' more probable than 'Linda is a bank teller', which is logically impossible (the **conjunction fallacy**).
- **Anchoring and adjustment**: starting from an initial value and adjusting too little. Arbitrary numbers can influence estimates and even sentencing decisions.
- **Gambler's fallacy**: believing that after a run of reds, black is 'due'.

Other well-documented biases:

- **Framing effects** (Tversky and Kahneman, 1981): in the 'Asian disease' problem, people prefer a sure option when outcomes are framed as **lives saved**, but a risky option when the same outcomes are framed as **lives lost**. Losses loom larger than equivalent gains (**loss aversion**, part of Kahneman and Tversky's prospect theory).
- **Confirmation bias**: seeking and favouring evidence that supports what we already believe.
- **Overconfidence**: being more certain than our accuracy warrants.
- **Sunk-cost effect**: continuing an investment because of what has already been spent.

Gerd Gigerenzer has argued that heuristics are often 'ecologically rational': in real environments with limited information, simple rules can outperform complex calculation. Both views are partly right.`},
 {h:"Two systems", body:`Kahneman popularised **dual-process theory**: **System 1** is fast, automatic, intuitive and effortless; **System 2** is slow, deliberate, analytical and effortful. Most biases arise when System 1 answers quickly and System 2 fails to check it. ('A bat and ball cost R110 together; the bat costs R100 more than the ball. How much is the ball?' System 1 says R10; the answer is R5.)

The framework is useful but simplified: intuition can be highly accurate when it is trained by experience in a regular environment with good feedback (expert chess players, experienced nurses), and deliberation is not always better. Some striking dual-process findings, such as claims that unconscious thought produces better complex decisions, have not replicated well.

**Clinical relevance**: cognitive therapy targets biased thinking such as **catastrophising** (an availability-like overestimate of disaster), **overgeneralisation** and **mind reading**. Clinicians themselves are vulnerable to biases, such as anchoring on a first diagnosis, which is why structured assessment matters.`},
 {h:"Applying it", kind:"pr", body:`Identify the heuristic or bias:

- After a friend is mugged, you believe your neighbourhood is far more dangerous than crime statistics suggest. (**Availability**.)
- A doctor, after seeing three flu cases this morning, diagnoses the fourth patient's fever as flu without further questions. (**Anchoring / availability**; a premature closure error.)
- A surgery with '90% survival' is chosen more often than one with '10% mortality'. (**Framing**.)
- You keep watching a bad film because you paid for the ticket. (**Sunk cost**.)

**Self-test:** what is the base-rate fallacy, and which heuristic produces it?`},
 {h:"Understanding and reasoning", kind:"th", body:`Aquinas distinguishes **understanding** (*intellectus*), the simple grasp of an intelligible truth, from **reasoning** (*ratio*), moving step by step from one truth to another (ST I q.79 a.8). They are not two powers but one intellect acting in two ways: at rest in insight, in motion in discursive thought.

The insight experience, the sudden 'seeing' of a solution, is close to what Aquinas calls understanding. Reasoning is the slower path that checks and extends it.`}
],
theo:{h:"Reason, counsel and the parts of prudence", body:`**One intellect, two acts (ST I q.79 a.8).** Aquinas asks whether reason is a power distinct from intellect. He answers no. Understanding is grasping intelligible truth simply; reasoning is advancing from one thing understood to another. Reasoning begins from understanding (first principles) and ends in understanding (the conclusion now seen). Humans, as embodied knowers, must reason, while angels, he says, understand without discursive steps.

**Deliberation (ST I-II q.14).** In practical matters, uncertainty calls for **counsel** (*consilium*), an inquiry into the means to an end. Aquinas notes that counsel is needed in matters that are uncertain and important, and that it proceeds by analysis, working backwards from the end to the first step to be taken (q.14 a.5), the very 'working backwards' heuristic of problem-solving research.

**The integral parts of prudence (ST II-II q.49).** Aquinas lists eight components of good practical reasoning:

- **Memory** (*memoria*) of past experience, which must be true to what happened.
- **Understanding** (*intellectus*) of the present situation and principles.
- **Docility** (*docilitas*): openness to being taught by others.
- **Shrewdness** (*solertia*): quick, accurate conjecture about means.
- **Reasoning** (*ratio*): drawing conclusions well.
- **Foresight** (*providentia*): ordering means to a future end.
- **Circumspection**: attending to all the circumstances.
- **Caution**: avoiding obstacles and evils.

Read against heuristics research, this list is strikingly practical: docility counters overconfidence, circumspection counters framing and irrelevant information, caution counters the planning fallacy, and true memory counters hindsight bias.

**Faith and reason.** The *Catechism* teaches that faith seeks understanding (CCC 158) and that human reason can know God from created things (CCC 36, from Vatican I). Thinking well is therefore not opposed to faith; it is a form of reverence for truth.`,
 terms:[["Intellectus and ratio","Understanding (simple grasp) and reasoning (step-by-step movement); one intellect in two modes."],["Counsel (consilium)","Inquiry into the means to an end in uncertain matters."],["Integral parts of prudence","Memory, understanding, docility, shrewdness, reasoning, foresight, circumspection, caution."],["Docility","Readiness to learn from others; a part of prudence."]],
 read:"ST I q.79 a.8; ST I-II q.14 a.1–5; ST II-II q.49 a.1–8; CCC 36, 158"},
terms:[["Functional fixedness","Seeing objects only in their usual function."],["Mental set","Persisting with previously successful strategies."],["Algorithm / heuristic","A procedure that guarantees a solution, versus a rule of thumb."],["Insight","Sudden reorganisation leading to a solution."],["Bounded rationality","Rationality limited by time, information and capacity; satisficing."],["Availability heuristic","Judging likelihood by how easily examples come to mind."],["Representativeness heuristic","Judging probability by similarity to a prototype, neglecting base rates."],["Anchoring","Insufficient adjustment from an initial value."],["Framing effect","Choices change with how equivalent options are described."],["Dual-process theory","Fast intuitive System 1 and slow deliberate System 2."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 8. Tversky, A. & Kahneman, D. (1974) Judgment under uncertainty: heuristics and biases. *Science*, 185(4157), 1124–1131. Tversky, A. & Kahneman, D. (1981) The framing of decisions and the psychology of choice. *Science*, 211(4481), 453–458. Kahneman, D. (2011) *Thinking, Fast and Slow*. New York: Farrar, Straus & Giroux. Simon, H.A. (1957) *Models of Man*. New York: Wiley. Gigerenzer, G. & Gaissmaier, W. (2011) Heuristic decision making. *Annual Review of Psychology*, 62, 451–482. *Catechism of the Catholic Church*, 36, 158. Aquinas, *Summa Theologiae* I q.79 a.8; I-II q.14; II-II q.49.`,
quiz:[
 {q:"Failing to see a box as a possible shelf is:", o:["Mental set","Functional fixedness","Insight","Anchoring"], a:1, why:"Duncker's candle problem."},
 {q:"A step-by-step procedure guaranteed to solve a problem is a(n):", o:["Heuristic","Algorithm","Insight","Schema"], a:1, why:"Reliable but sometimes slow."},
 {q:"Simon's concept of choosing the first good-enough option is:", o:["Maximising","Satisficing","Anchoring","Framing"], a:1, why:"Bounded rationality."},
 {q:"Overestimating the danger of flying after a crash is in the news reflects:", o:["Representativeness","Availability","Anchoring","Sunk cost"], a:1, why:"Ease of recall."},
 {q:"Judging 'feminist bank teller' as more likely than 'bank teller' is the:", o:["Gambler's fallacy","Conjunction fallacy","Framing effect","Confirmation bias"], a:1, why:"From the representativeness heuristic."},
 {q:"Preferring a sure option when framed as lives saved, but a risky one when framed as lives lost, shows:", o:["Anchoring","Framing effects and loss aversion","Availability","Insight"], a:1, why:"Tversky and Kahneman (1981)."},
 {q:"Seeking only evidence that supports your belief is:", o:["Confirmation bias","Overconfidence","Satisficing","Incubation"], a:0, why:"A pervasive bias."},
 {q:"In dual-process theory, System 1 is:", o:["Slow and deliberate","Fast and intuitive","Always accurate","Only used by experts"], a:1, why:"System 2 is slow and effortful."},
 {q:"A bat and ball cost R110; the bat costs R100 more than the ball. The ball costs:", o:["R10","R5","R1","R100"], a:1, why:"R5 + R105 = R110."},
 {q:"For Aquinas (ST I q.79 a.8), understanding and reasoning are:", o:["Two separate powers","One intellect acting in two ways","Both sensory","Unrelated"], a:1, why:"Rest and motion of one power."},
 {q:"Which part of prudence most directly counters overconfidence?", o:["Shrewdness","Docility","Foresight","Caution"], a:1, why:"Openness to being taught."}],
mem:{keys:[["Barriers","Irrelevant information, functional fixedness, mental set, unnecessary constraints."],["Heuristics","Availability, representativeness (base-rate neglect), anchoring; framing and loss aversion."],["Prudence's parts","Memory, understanding, docility, shrewdness, reasoning, foresight, circumspection, caution (ST II-II q.49)."]],
 cards:[["Name four problem-solving heuristics.","Subgoals, working backwards, analogies, changing the representation."],["What is the base-rate fallacy?","Ignoring how common something is in favour of similarity; from representativeness."],["When is intuition trustworthy?","When trained by experience in a regular environment with good feedback."],["How does Aquinas describe counsel?","Inquiry into means for an end in uncertain matters, working back from the end (ST I-II q.14)."]]}
});

L({id:"core-language", title:"Language: structure, development and thought", refs:"Weiten ch. 8 · Chomsky (1959) · Berlin & Kay (1969) · Bialystok · ST I q.13 a.1 · ST I q.34 a.1", mins:24,
outcomes:["Describe the properties and structure of language: phonemes, morphemes, semantics and syntax","Outline milestones of language development from babbling to sentences","Compare behaviourist, nativist and interactionist theories of language acquisition","Discuss critical periods, bilingualism and multilingual education in South Africa","Evaluate linguistic relativity","Explain Aquinas's account of how words signify things through concepts, and the theology of the Word"],
sections:[
 {h:"What language is", body:`**Language** is a system of symbols and rules for combining them that is used to communicate thoughts and feelings. It has four key properties:

- **Symbolic**: words stand for objects, actions, events and ideas.
- **Semantic**: it conveys meaning.
- **Generative**: a limited number of symbols can be combined into an infinite number of messages.
- **Structured**: rules govern how symbols are arranged.

Its building blocks form a hierarchy:

- **Phonemes**: the smallest units of sound (English has about 40; isiXhosa and isiZulu include click consonants absent in English).
- **Morphemes**: the smallest units of meaning ('un-happi-ness' has three).
- **Semantics**: the meanings of words and sentences.
- **Syntax**: the rules for combining words into sentences. 'Dog bites man' and 'man bites dog' use the same words with different meanings.
- **Pragmatics**: using language appropriately in social context, such as knowing when to be formal.

Noam Chomsky distinguished a sentence's **surface structure** (its actual words and order) from its **deep structure** (its underlying meaning): 'The shooting of the hunters was terrible' has one surface structure and two possible deep structures.`},
 {h:"How children learn language", body:`Children everywhere follow a similar timetable:

- **Prelinguistic period**: newborns can distinguish the phonemes of all languages, but by about 10 to 12 months they lose sensitivity to sounds not used in their native language. **Babbling** begins around 6 months, gradually narrowing to the sounds of the surrounding language.
- **One-word stage** (around 12 months): first words, often names of familiar people, animals and objects. **Holophrases** express whole ideas ('Up!').
- **Vocabulary spurt** (18 to 24 months): children learn new words rapidly, using **fast mapping**, attaching a word to a concept after a single exposure.
- **Two-word stage** (around 18 to 24 months): **telegraphic speech** that omits non-essential words ('Daddy go').
- **Combining words into sentences**: grammar develops rapidly from age 2 to 5.

Children make characteristic errors: **overextensions** (calling all four-legged animals 'dog'), **underextensions** (using 'dog' only for the family pet), and **overregularisations** ('I goed', 'two mouses'). Overregularisations are revealing: children have never heard 'goed', so they must be applying rules, not just imitating. **Metalinguistic awareness**, the ability to reflect on language itself (understanding puns, for example), develops later in childhood.`},
 {h:"Theories of acquisition", body:`- **Behaviourist theory** (Skinner, 1957): children learn language through imitation, reinforcement and shaping. This cannot explain overregularisations, the speed of learning, or the generation of entirely new sentences.
- **Nativist theory** (Chomsky, whose 1959 review of Skinner was a landmark of the cognitive revolution): humans have an innate **language acquisition device (LAD)**, an inborn capacity to learn the rules of any language, with a **universal grammar** underlying all languages. Children need only exposure to trigger it. Critics argue that the LAD is vague and that children receive more structured input than Chomsky allowed.
- **Interactionist theories**: biology and experience both matter. **Cognitive** theories link language to general cognitive development; **social communication** theories emphasise children's motivation to communicate and the role of caregivers who simplify and expand their speech (**child-directed speech**, 'motherese').

Most researchers now accept an interactionist view: humans are biologically prepared for language, but rich social interaction is needed to realise it.

**Critical periods**: tragic cases of severely neglected children, such as 'Genie', who was isolated until age 13, suggest that grammar is hard to acquire fully if language exposure begins very late. Second-language learning is also typically easier and more native-like when it begins early, though adults can learn languages well.`},
 {h:"Bilingualism and South Africa", body:`Most of the world's people, and most South Africans, use more than one language. South Africa has twelve official languages since **South African Sign Language** was added in 2023.

Older research claimed bilingualism caused confusion; better-designed studies show bilingual children develop language normally, though they may know fewer words in each language at first while having as many or more words overall. Claims of a general **cognitive advantage** of bilingualism in executive function (associated with Ellen Bialystok's research) are now contested: large studies and meta-analyses with corrections for publication bias have found small or no advantages. The safest conclusion is that bilingualism is a substantial benefit in itself and carries no cognitive cost.

Education research supports **mother-tongue-based bilingual education**: children learn to read and understand concepts best in a language they know well, and then add other languages. In South Africa, many learners switch to English as the medium of instruction in Grade 4, often before they are fluent, which contributes to low reading comprehension. Language is therefore an equity issue, not only a cognitive one.`},
 {h:"Language and thought", body:`Does the language we speak shape how we think? The **linguistic relativity hypothesis**, associated with Benjamin Lee Whorf, holds that it does. In its strong form, language **determines** thought; this has little support. A famous claim that Inuit languages have dozens of words for snow, implying different perception, was exaggerated.

Research on **colour** is the classic test. Brent Berlin and Paul Kay (1969) found that languages have between two and eleven basic colour terms, added in a predictable order, suggesting universal perceptual foundations. Eleanor Rosch found that the Dani of New Guinea, with only two colour terms, could still remember focal colours well.

Yet a **weak** form of relativity is supported: language can influence attention, memory and categorisation. Speakers of languages that distinguish light and dark blue with separate words discriminate those shades slightly faster; languages that describe space in absolute directions (north, south) rather than relative ones (left, right) shape how speakers remember spatial layouts. Language is a tool that makes some distinctions easier to notice and think about, without imprisoning thought.`},
 {h:"Applying it", kind:"pr", body:`- A two-year-old says 'I runned home'. Is this a problem? (No: an **overregularisation**, evidence that she is learning grammatical rules.)
- A Grade 4 learner in rural KwaZulu-Natal reads English words fluently but cannot explain what she read. What might be happening? (A switch to English instruction before adequate proficiency; decoding without comprehension. Mother-tongue literacy would help.)
- Does having no word for a concept mean a person cannot think it? (No: strong determinism is not supported, though language can make concepts more accessible.)

**Self-test:** how many morphemes are in 'rethinking'?`},
 {h:"Words, concepts and things", kind:"th", body:`Aquinas, following Aristotle, held that **words signify concepts, and concepts signify things** (ST I q.13 a.1). We name things as we know them. Language is therefore not a closed system of signs referring only to other signs: through concepts, it reaches reality.

This view sits between strong linguistic determinism and the idea that language is irrelevant to thought: the concept comes first, but naming helps us grasp, remember and share it.`}
],
theo:{h:"The semantic triangle and the Word of God", body:`**How names signify (ST I q.13 a.1).** In the question on the names of God, Aquinas begins with a principle from Aristotle's *On Interpretation*: words are signs of ideas, and ideas are likenesses of things. So words refer to things **through** the intellect's conception of them. We can name something only insofar as we understand it. This is why we can speak truly of God, though imperfectly: we name God from creatures, and our names signify divine perfections in a way that falls short of their reality. He develops this into the doctrine of **analogy** (ST I q.13 a.5): terms such as 'good' and 'wise' are said of God and creatures neither in exactly the same sense (univocally) nor in unrelated senses (equivocally), but analogically.

**The inner word.** For Aquinas, when the intellect understands, it forms within itself a **concept**, which Augustine and Aquinas call the **inner word** (*verbum mentis*): the mind 'speaks' what it understands to itself before any spoken word. Spoken language expresses this inner word to others.

**The Word in God (ST I q.34 a.1).** Aquinas uses this to explain the Trinity. Just as our intellect conceives an inner word in understanding, the Father, knowing himself perfectly, eternally 'speaks' a perfect Word, equal to himself: the Son. 'In the beginning was the Word, and the Word was with God, and the Word was God' (John 1:1). Aquinas argues that 'Word' is a personal name of the Son. And 'the Word became flesh' (John 1:14): God's self-expression entered human language and history.

**Why it matters.** Language is not a trivial tool. For the Christian, the human capacity to conceive and speak meaning reflects, however dimly, the life of God. It also grounds a respect for every language, since all can express truth: the Church celebrates the liturgy in many tongues, and Pentecost, when each heard the apostles 'in his own language' (Acts 2:6), reverses the confusion of Babel. A psychologist who honours a client's home language honours something close to the person's inner word.`,
 terms:[["Semantic triangle","Words signify concepts; concepts signify things (Aristotle; ST I q.13 a.1)."],["Analogy","Predicating terms of God and creatures in related but not identical senses (ST I q.13 a.5)."],["Verbum mentis","The inner word or concept the intellect forms in understanding."],["Logos","The Word of God, the second Person of the Trinity (John 1:1; ST I q.34)."]],
 read:"ST I q.13 a.1, a.5; ST I q.34 a.1; John 1:1–14; Acts 2:1–11"},
terms:[["Phoneme and morpheme","Smallest units of sound and of meaning."],["Syntax and semantics","Rules for combining words, and meanings."],["Pragmatics","Using language appropriately in social context."],["Telegraphic speech","Two-word utterances omitting non-essential words."],["Fast mapping","Linking a word to a concept after one exposure."],["Overregularisation","Applying grammatical rules to irregular words ('goed')."],["Language acquisition device","Chomsky's proposed innate capacity for learning grammar."],["Child-directed speech","Simplified, expressive speech adults use with children."],["Linguistic relativity","The hypothesis that language influences thought; strong form unsupported, weak form partly supported."],["Metalinguistic awareness","The ability to reflect on language itself."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 8. Chomsky, N. (1959) A review of B.F. Skinner's *Verbal Behavior*. *Language*, 35(1), 26–58. Berlin, B. & Kay, P. (1969) *Basic Color Terms*. Berkeley: University of California Press. Bialystok, E., Craik, F.I.M. & Luk, G. (2012) Bilingualism: consequences for mind and brain. *Trends in Cognitive Sciences*, 16(4), 240–250. Lehtonen, M. et al. (2018) Is bilingualism associated with enhanced executive functioning in adults? A meta-analytic review. *Psychological Bulletin*, 144(4), 394–425. Constitution Eighteenth Amendment Act (2023), recognising South African Sign Language. Aquinas, *Summa Theologiae* I q.13 a.1, a.5; I q.34 a.1.`,
quiz:[
 {q:"The smallest unit of meaning in language is a:", o:["Phoneme","Morpheme","Syllable","Syntax"], a:1, why:"Phonemes are units of sound."},
 {q:"'Dog bites man' versus 'man bites dog' shows the importance of:", o:["Phonemes","Syntax","Pragmatics","Fast mapping"], a:1, why:"Word order rules."},
 {q:"By about 10 to 12 months, infants:", o:["Distinguish all phonemes equally","Lose sensitivity to phonemes not in their native language","Speak in sentences","Stop babbling forever"], a:1, why:"Perceptual narrowing."},
 {q:"'Daddy go' is an example of:", o:["Babbling","Telegraphic speech","Overregularisation","Metalinguistic awareness"], a:1, why:"Two-word stage."},
 {q:"A child saying 'two mouses' shows:", o:["Imitation","Overregularisation of a rule","Overextension","A language disorder"], a:1, why:"Applying the plural rule to an irregular word."},
 {q:"Chomsky proposed that children acquire language through:", o:["Reinforcement only","An innate language acquisition device","Imitation only","Reading"], a:1, why:"Universal grammar."},
 {q:"Most researchers today favour which view of language acquisition?", o:["Pure behaviourist","Pure nativist","Interactionist","None"], a:2, why:"Biology plus social interaction."},
 {q:"Recent meta-analyses of the bilingual executive-function advantage suggest:", o:["A large advantage","Small or no advantage after correcting for bias","A large disadvantage","Advantage only in children"], a:1, why:"Bilingualism has no cognitive cost, though."},
 {q:"Berlin and Kay's research on colour terms suggested:", o:["Strong linguistic determinism","Universal foundations of colour perception","No colour terms in some languages","Colour is learned only"], a:1, why:"Terms added in a predictable order."},
 {q:"For Aquinas (ST I q.13 a.1), words signify things:", o:["Directly, without concepts","Through the intellect's concepts","Only by convention, with no link to reality","Not at all"], a:1, why:"The semantic triangle."},
 {q:"Aquinas uses the 'inner word' to explain:", o:["How animals communicate","The Son as the Word of the Father","Linguistic relativity","Grammar rules"], a:1, why:"ST I q.34 a.1."}],
mem:{keys:[["Structure","Phonemes → morphemes → words; semantics, syntax, pragmatics; surface vs deep structure."],["Acquisition","Behaviourist, nativist (LAD), interactionist; overregularisation shows rule learning."],["Words and the Word","Words signify things through concepts (ST I q.13 a.1); the Son as the Father's Word (ST I q.34)."]],
 cards:[["List the stages of language development.","Babbling (~6 mo), one-word (~12 mo), vocabulary spurt and two-word (18–24 mo), sentences (2–5 y)."],["Why does Grade 4 language switching matter in SA?","Learners switch to English before fluency, harming comprehension; mother-tongue literacy helps."],["What is the weak form of linguistic relativity?","Language influences attention, memory and categorisation without determining thought."],["What is analogy in naming God?","Terms like 'good' apply to God and creatures in related, not identical, senses."]]}
});

L({id:"core-intelligence", title:"Intelligence and psychological testing", refs:"Weiten ch. 9 · Binet · Wechsler · Spearman · Gardner · Pietschnig & Voracek (2015) · ST I q.85 a.7; q.93 a.4", mins:25,
outcomes:["Explain the principles of psychological testing: standardisation, norms, reliability and validity","Trace the history of intelligence testing from Binet to Wechsler and explain the deviation IQ","Describe what IQ scores predict and their limits","Compare theories of intelligence: g, fluid and crystallised, CHC, Gardner, Sternberg and emotional intelligence","Explain heredity and environment in intelligence, the Flynn effect and the ethics of group comparisons","Discuss intellectual disability, giftedness and fair testing in South Africa","Explain why human dignity does not depend on intelligence, from Aquinas and the Catechism"],
sections:[
 {h:"Psychological testing", body:`A **psychological test** is a standardised measure of a sample of a person's behaviour. Tests measure mental abilities (intelligence, aptitude, achievement) or personality.

Good tests share three features:

- **Standardisation**: uniform procedures for administering and scoring.
- **Norms**: information about where a score falls relative to a **standardisation group**. A test must be normed on people similar to those being tested; norms from another country or era can mislead badly.
- **Reliability and validity**, as studied in PSY 101.

In South Africa, the **Employment Equity Act** (section 8) prohibits psychological testing of employees unless the test is scientifically valid and reliable, can be applied fairly to all employees, and is not biased against any group. The HPCSA classifies tests, and only registered professionals may use most of them.`},
 {h:"From Binet to the deviation IQ", body:`- **Alfred Binet** and Théodore Simon (1905) developed the first useful intelligence test in France, to identify children who needed special education. Binet introduced the idea of **mental age**: the age level at which a child performs. He warned that intelligence was complex and could be improved, and that his test should not be used to rank children permanently.
- **Lewis Terman** at Stanford revised the test (the **Stanford-Binet**, 1916) and popularised the **intelligence quotient**: IQ = mental age ÷ chronological age × 100. A 10-year-old performing like a 12-year-old scores 120. This formula breaks down in adulthood.
- **David Wechsler** developed tests for adults and children (the WAIS and WISC) with separate **verbal** and **performance** (non-verbal) scales, now refined into index scores such as verbal comprehension, perceptual reasoning, working memory and processing speed. He introduced the **deviation IQ**: scores are based on the normal distribution, with a **mean of 100 and SD of 15**.

In the United States, early intelligence testing was misused to restrict immigration and to justify the sterilisation of people judged 'feeble-minded', a sobering reminder that tests are powerful tools that can be used unjustly.`},
 {h:"What IQ predicts", body:`IQ tests are among the most reliable psychological measures (reliability coefficients around .90) and have substantial validity:

- They correlate moderately to strongly with **school performance** (around .50).
- They predict **years of education**, **occupational attainment** and job performance, especially in complex jobs, and modestly predict health and longevity.

But they leave much unexplained. Motivation, conscientiousness, opportunity, health and social circumstances also matter. IQ tests measure a narrow, academically oriented form of intelligence, and do not directly assess creativity, practical wisdom, social skill or character.`},
 {h:"Theories of intelligence", body:`- **Charles Spearman** observed that scores on different mental tests are positively correlated and proposed a **general factor**, **g**, plus specific abilities. Factor analysis consistently finds a g factor.
- **Louis Thurstone** argued instead for several **primary mental abilities** (verbal comprehension, numerical ability, spatial ability and others).
- **Raymond Cattell** and John Horn distinguished **fluid intelligence** (Gf: reasoning with new problems, peaking in early adulthood) from **crystallised intelligence** (Gc: accumulated knowledge and skills, which can grow into old age). The **Cattell-Horn-Carroll (CHC)** model combines g with broad and narrow abilities and guides most modern tests.
- **Howard Gardner** proposed **multiple intelligences**: linguistic, logical-mathematical, spatial, musical, bodily-kinaesthetic, interpersonal, intrapersonal and naturalist. The theory has been popular in education, but there is little evidence that the 'intelligences' are independent or that teaching to 'learning styles' improves outcomes.
- **Robert Sternberg**'s **triarchic** (later 'successful intelligence') theory distinguishes **analytical**, **creative** and **practical** intelligence.
- **Emotional intelligence** (Salovey and Mayer; popularised by Goleman): the ability to perceive, understand, use and manage emotions. Ability measures show some validity; many popular claims are exaggerated.`},
 {h:"Heredity, environment and group differences", body:`- **Heredity**: twin and adoption studies indicate substantial heritability of IQ, increasing from childhood to adulthood. Remember from PSY 101 that heritability describes populations, depends on environments, and does not mean unchangeable.
- **Environment**: adoption into better-resourced homes raises IQ; schooling raises IQ; malnutrition, lead exposure, FASD and chronic stress lower it.
- **The Flynn effect**: IQ scores rose across the twentieth century. In a meta-analysis of 271 samples with nearly 4 million participants from 31 countries spanning 1909 to 2013, Pietschnig and Voracek (2015) estimated gains of about **0.28 full-scale IQ points per year**, larger for fluid than crystallised intelligence, and slowing in recent decades. Gains far too rapid to be genetic show the power of environment: nutrition, education, health and more complex environments are candidate causes.
- **Group differences**: average differences between groups in test scores exist in many societies, including South Africa, but they track differences in schooling quality, language of testing, poverty and historical injustice. Heritability within groups does not explain differences between them. Tests normed on one group may be invalid for another.
- **Stereotype threat**: Steele and Aronson (1995) found that reminding people of a negative stereotype about their group's ability could lower their test performance. The effect is real in some studies, but replications have been mixed and there is evidence of publication bias (Flore and Wicherts's 2015 meta-analysis of studies with schoolgirls found a small average effect, d about −0.22, likely inflated by bias).`},
 {h:"The extremes", body:`**Intellectual disability** (DSM-5-TR: intellectual developmental disorder) involves significant limitations in **intellectual functioning** (typically IQ around 70 or below, with measurement error considered) **and** in **adaptive functioning** in conceptual, social and practical domains, beginning in the developmental period. Severity (mild, moderate, severe, profound) is now judged by adaptive functioning, not IQ alone. Causes include genetic conditions (Down syndrome, fragile X), prenatal factors (FASD), birth complications and severe deprivation; in many cases the cause is unknown. You will study it in PSY 305.

**Giftedness** is usually defined as IQ above about 130 combined with outstanding achievement or potential. Terman's long-term study of gifted children found they were, on average, healthy and well adjusted, contrary to stereotypes, though high IQ alone did not guarantee eminence. Exceptional achievement also requires deliberate practice, motivation and opportunity.`},
 {h:"Applying it", kind:"pr", body:`A company in Pretoria plans to use an overseas-normed IQ test to screen job applicants. What would you advise?

- **Legal**: under section 8 of the Employment Equity Act, the test must be valid, reliable, fair to all employees and unbiased.
- **Norms**: overseas norms may not represent South African applicants; local norms and evidence of fairness are needed.
- **Language**: testing in a second language measures language proficiency as well as ability.
- **Validity**: does the test actually predict performance in this job?

**Calculate:** with a mean of 100 and SD of 15, approximately what percentage of people score above 130? (About 2%.)`},
 {h:"Why one person understands better", kind:"th", body:`Aquinas taught that one person can understand better than another, partly because of a better-disposed body and better-functioning imagination, memory and cogitative power (ST I q.85 a.7). He would accept that intelligence varies and is partly biological.

But for Aquinas this never touches **dignity**. Every human being has a rational nature and is made in God's image, whatever their measured ability.`}
],
theo:{h:"The image of God and the dignity of every mind", body:`**Differences in understanding (ST I q.85 a.7).** Aquinas asks whether one person can understand the same thing better than another. He distinguishes two senses. In the sense of grasping more or less truth about the object, no: understanding a thing as it is admits no degrees. But in the sense of understanding **more perfectly**, more clearly and penetratingly, yes, for two reasons: on the side of the intellect, because a better-disposed body receives a better-disposed soul (he notes that people of finer bodily constitution are often more able); and on the side of the lower powers, because imagination, memory and the cogitative power serve the intellect better in some than in others. This is a medieval account of individual differences grounded in biology.

**The image of God in all (ST I q.93 a.4).** Aquinas asks whether the image of God is found in every human being. He answers that it is, in three degrees: first, by **nature**, every human has a natural aptitude to know and love God, simply by having a rational nature; second, by **grace**, the just actually know and love God imperfectly; third, by **glory**, the blessed know and love him perfectly. The first degree belongs to **all** human beings. A person's dignity rests on what they are, a rational creature, not on what they can currently do.

**The Church on disability and dignity.** The *Catechism* teaches that 'those whose lives are diminished or weakened deserve special respect' and that sick or disabled persons should be helped to lead lives as normal as possible (CCC 2276). It condemns eugenics and practices that select human beings according to genetic qualities (CCC 2275; and the Congregation for the Doctrine of the Faith's *Dignitas Personae*, 2008, §27). Pope Francis's *Fratelli Tutti* (2020) warns against a 'throwaway' culture that discards those considered less useful. The Church's long tradition of schools and homes for people with intellectual disabilities, such as L'Arche, expresses this.

**Why it matters for a psychologist.** IQ testing is a valuable tool for understanding needs and planning support, and it was originally designed by Binet to help children, not to rank their worth. The history of eugenics shows what happens when ability is confused with value. A Thomist psychologist tests carefully, interprets humbly, and never forgets that the person in front of them bears the image of God.`,
 terms:[["Imago Dei","The image of God in human beings, found in the rational capacity to know and love (ST I q.93)."],["Three degrees of the image","By nature (all humans), by grace (the just), by glory (the blessed)."],["Eugenics","The attempt to 'improve' humanity by controlling reproduction according to traits; condemned by the Church."],["Dignitas Personae","The 2008 CDF instruction on bioethics, including genetic selection."]],
 read:"ST I q.85 a.7; ST I q.93 a.4; CCC 2276; Dignitas Personae 27; Fratelli Tutti 18–21"},
terms:[["Standardisation and norms","Uniform procedures, and comparison with a standardisation group."],["Mental age","The age level of a child's performance (Binet)."],["Deviation IQ","IQ based on the normal distribution, mean 100 and SD 15 (Wechsler)."],["g factor","Spearman's general intelligence underlying correlations among tests."],["Fluid and crystallised intelligence","Reasoning with new problems, versus accumulated knowledge."],["CHC model","Cattell-Horn-Carroll hierarchical model of abilities."],["Multiple intelligences","Gardner's theory of eight relatively independent intelligences."],["Flynn effect","Rising IQ scores across generations."],["Stereotype threat","Performance lowered by awareness of a negative group stereotype."],["Intellectual disability","Significant limitations in intellectual and adaptive functioning beginning in development."]],
sources:`Weiten, W. (2017) *Psychology: Themes and Variations*, 10th edn. Boston: Cengage, ch. 9. Pietschnig, J. & Voracek, M. (2015) One century of global IQ gains: a formal meta-analysis of the Flynn effect (1909–2013). *Perspectives on Psychological Science*, 10(3), 282–306. doi:10.1177/1745691615577701. Steele, C.M. & Aronson, J. (1995) Stereotype threat and the intellectual test performance of African Americans. *Journal of Personality and Social Psychology*, 69(5), 797–811. Flore, P.C. & Wicherts, J.M. (2015) Does stereotype threat influence performance of girls in stereotyped domains? A meta-analysis. *Journal of School Psychology*, 53(1), 25–44. doi:10.1016/j.jsp.2014.10.002. Foxcroft, C. & Roodt, G. (eds) (2018) *Introduction to Psychological Assessment in the South African Context*, 5th edn. Cape Town: Oxford University Press. Republic of South Africa (1998) *Employment Equity Act 55 of 1998*, s 8. *Catechism of the Catholic Church*, 2276. Aquinas, *Summa Theologiae* I q.85 a.7; I q.93 a.4.`,
quiz:[
 {q:"Binet's original purpose for intelligence testing was to:", o:["Rank adults for jobs","Identify children needing special education","Restrict immigration","Measure creativity"], a:1, why:"He warned against permanent ranking."},
 {q:"Using Terman's formula, a 10-year-old with a mental age of 12 has an IQ of:", o:["100","120","83","140"], a:1, why:"12 ÷ 10 × 100."},
 {q:"The deviation IQ uses a mean and SD of:", o:["50 and 10","100 and 15","100 and 10","0 and 1"], a:1, why:"Wechsler's approach."},
 {q:"IQ correlates with school performance at about:", o:[".10",".50",".95","0"], a:1, why:"Moderate to strong."},
 {q:"Spearman's g refers to:", o:["Musical intelligence","A general factor underlying different mental tests","Emotional intelligence","Gender differences"], a:1, why:"From positive correlations among tests."},
 {q:"Knowledge that continues to grow into old age is:", o:["Fluid intelligence","Crystallised intelligence","g","Practical intelligence"], a:1, why:"Cattell and Horn."},
 {q:"A major criticism of Gardner's theory is that:", o:["It includes too few intelligences","The intelligences are not well supported as independent","It was never applied in schools","It ignores language"], a:1, why:"And learning-styles teaching lacks support."},
 {q:"Pietschnig and Voracek (2015) estimated Flynn-effect gains of about:", o:["0.28 full-scale IQ points per year","10 points per year","0 points","3 points per year"], a:0, why:"271 samples, ~4 million people."},
 {q:"Heritability of IQ within groups:", o:["Explains differences between groups","Says nothing certain about differences between groups","Proves group differences are genetic","Is zero"], a:1, why:"A key logical point."},
 {q:"DSM-5-TR judges the severity of intellectual disability mainly by:", o:["IQ alone","Adaptive functioning","Age","Brain scans"], a:1, why:"Conceptual, social and practical domains."},
 {q:"For Aquinas (ST I q.93 a.4), the image of God by nature is found in:", o:["Only the intelligent","All human beings","Only the baptised","Only the saints"], a:1, why:"Every rational nature."}],
mem:{keys:[["Testing principles","Standardisation, norms, reliability, validity; EEA s 8 requires fair, valid, unbiased tests in SA."],["Theories","g (Spearman), primary abilities (Thurstone), Gf/Gc and CHC, Gardner, Sternberg, EI."],["Dignity","Understanding varies with bodily disposition (ST I q.85 a.7); the image of God by nature is in all (ST I q.93 a.4)."]],
 cards:[["What does the Flynn effect show?","IQ scores rose too fast to be genetic, showing environmental influence."],["Define intellectual disability.","Significant limits in intellectual and adaptive functioning, beginning in the developmental period."],["What did Terman find about gifted children?","On average healthy and well adjusted; IQ alone did not guarantee eminence."],["How does the Church respond to eugenics?","It condemns selecting humans by genetic qualities; disabled persons deserve special respect (CCC 2276)."]]}
});

});
