A.pack("academy", A => {
/* The Academy as a degree: years → modules (code, credits, prerequisites, outcomes) → lessons.
   Lesson ids are unchanged, so saved progress carries over. */
A.programme = {
  title: "Psychology and the Person",
  award: "Anima certificate in Psychology and the Person",
  passMark: 50, distinction: 75, examPass: 60, examSize: 12,
  years: [
    {n:1, title:"Year 1", sub:"Foundations", modules:[
      {code:"PSY 101", title:"Psychology as a science: history, methods and biological bases", credits:16, color:"#5A2A55", prereq:[],
       desc:"Where psychology came from, how psychologists know what they know, the statistics to read research, and the biology of behaviour. Covers the ground of UP SLK 110 and the biological part of SLK 120 (Weiten, chapters 1–3).",
       outcomes:["Explain the main schools and perspectives in psychology and the biopsychosocial model","Evaluate research designs, reliability, validity and the replication crisis","Interpret descriptive statistics, p-values, effect sizes and confidence intervals","Explain neural transmission, brain structure and function, and the endocrine system","Explain heredity, heritability, gene–environment interplay and evolutionary approaches","Evaluate positions on the mind–brain question, including Aquinas's hylomorphism"],
       lessons:["psy-history","psy-methods","psy-stats","bio-neurons","bio-brain","bio-genes","core-mindbrain"]},
      {code:"PSY 102", title:"Mind, brain and behaviour: sensation, cognition and learning", credits:16, color:"#1F5F6B", prereq:["PSY 101"],
       desc:"How we sense, perceive, attend, sleep, learn, remember, think, speak and reason, and how intelligence is measured. Covers the cognitive part of UP SLK 120 and learning from SLK 110 (Weiten, chapters 4–9).",
       outcomes:["Explain sensation and perception, including psychophysics, vision, hearing, pain, Gestalt organisation and attention","Describe consciousness, sleep, dreams, hypnosis, meditation and psychoactive drugs","Explain classical and operant conditioning and observational learning, and apply them to clinical problems","Explain memory processes, systems, forgetting and reconstruction, and apply evidence-based study methods","Evaluate problem solving, heuristics and biases, and language acquisition and relativity","Evaluate intelligence testing, theories of intelligence and fair testing in South Africa"],
       lessons:["core-sensation","core-perception","core-consciousness","core-learning","core-memory","core-thinking","core-language","core-intelligence"]},
      {code:"PSY 103", title:"Motivation, emotion and health", credits:12, color:"#9C4A26", prereq:["PSY 101"],
       desc:"Why we act, what we feel, and how stress, coping and behaviour shape health. Covers Weiten, chapters 10 and 13 (UP SLK 110 and 120).",
       outcomes:["Compare theories of motivation and explain hunger, sexual and achievement motivation","Compare theories of emotion and evaluate evidence on emotion regulation and happiness","Explain stress, coping and health behaviour, including adherence in South African health care","Explain Aquinas's account of the last end and of the passions"],
       lessons:["core-motivation","core-emotion","core-health"]},
      {code:"PHI 101", title:"Philosophy of the person I: the soul, its powers and knowing", credits:16, color:"#6B4E16", prereq:[],
       desc:"Thomistic anthropology at university level: how to read Aquinas, the soul as form of the body, the powers, the inner senses and the intellect, with the Church's teaching at each step.",
       outcomes:["Read and cite the Summa Theologiae and explain its method and vocabulary","Explain the soul as form of the body, its subsistence and immortality, and the Church's teaching on death and resurrection","Map the powers of the soul and the inner senses, and relate them to modern psychology","Explain abstraction, realism, synderesis and conscience, with the Church's teaching on conscience"],
       lessons:["th-intro","th-soul","th-powers","th-inner","th-intellect"]}
    ]},
    {n:2, title:"Year 2", sub:"The person in development and society", modules:[
      {code:"PSY 201", title:"Developmental psychology", credits:16, color:"#34664A", prereq:["PSY 102"],
       desc:"The whole lifespan, from conception to death: prenatal life, attachment, family and school, conscience, adolescence, adversity, love and work, ageing, and grief.",
       outcomes:["Explain prenatal development, teratogens and FASD in South Africa, and temperament","Compare Piaget, Vygotsky and Erikson and evaluate the evidence for each","Explain attachment theory and its research base","Evaluate theories of moral development alongside Aquinas's account of conscience and prudence","Explain adolescent brain development, peer influence and the onset of disorder","Evaluate ACE and resilience research and apply the Children's Act 38 of 2005","Explain parenting, play and family life in South Africa","Explain love, work, ageing, dying and grief, with the Church's teaching on vocation, honour for the old and the resurrection"],
       lessons:["core-development","dev-prenatal","dev-theories","core-attachment","dev-middle","dev-moral","dev-adolescence","dev-adversity","dev-adult","dev-ageing","dev-death"]},
      {code:"PSY 202", title:"Theories of personality", credits:16, color:"#5A2A55", prereq:["PSY 101"],
       desc:"Freud and those who came after him, humanistic and existential, trait, social-cognitive and African theories of the person, the evidence for each, and how they fit together.",
       outcomes:["Explain and critique psychodynamic, humanistic, trait and social-cognitive theories","Explain African accounts of personhood, including ubuntu and Nwoye's theory","Integrate the theories in a sketch of a whole person","Evaluate personality research using replication and meta-analytic evidence","Relate personality theory to Aquinas on passions, temperament, virtue, person and the last end"],
       lessons:["pers-psychodynamic","pers-neofreud","pers-humanistic","pers-traits","pers-social-cognitive","pers-african","pers-whole"]},
      {code:"PSY 203", title:"Social psychology", credits:16, color:"#1F5F6B", prereq:["PSY 101"],
       desc:"The self, how we judge others, persuasion, obedience, groups, helping, violence, love and prejudice, with a hard look at which classic studies still stand.",
       outcomes:["Explain self-concept, self-esteem, self-compassion and self-regulation","Apply attribution theory and its biases across cultures","Apply theories of attitude, persuasion and dissonance","Explain conformity, obedience, crowds and leadership, and which studies still stand","Evaluate research on helping, violence and relationships","Judge what reduces prejudice in South Africa","Explain rash judgement, obedience to conscience, just anger, friendship and human dignity in Aquinas"],
       lessons:["soc-self","soc-cognition","soc-attitudes","core-social","soc-groups","soc-helping","soc-aggression","soc-relationships","soc-prejudice"]},
      {code:"PHI 201", title:"Philosophy of the person II: will, passions, virtue, law and grace", credits:16, color:"#7A5A1E", prereq:["PHI 101"],
       desc:"Thomistic moral psychology at university level: free choice and the human act, the morality of acts, the passions one by one, habits, virtue, natural law and grace.",
       outcomes:["Explain the will, free choice, the voluntary and the structure of the human act","Apply object, end and circumstances, intrinsic evil and double effect to ethical cases","Explain the eleven passions and their moral value, and apply Aquinas's remedies and categories clinically","Explain habit, virtue, the mean and the connection of the virtues, compared with positive psychology","Explain natural law and grace, and how grace and psychotherapy relate"],
       lessons:["th-will","th-act","th-passions","th-eleven","th-habits","th-virtue","th-law-grace"]}
    ]},
    {n:3, title:"Year 3", sub:"Psychopathology, intervention and research", modules:[
      {code:"PSY 301", title:"Adult psychopathology", credits:16, color:"#7A2E3A", prereq:["PSY 202"],
       desc:"What counts as a disorder, how disorders are classified, and the major adult conditions in depth, from anxiety to addiction and dementia, each with its theology.",
       outcomes:["Evaluate definitions and classification systems, including DSM-5-TR, ICD-11 and HiTOP","Describe the presentation and assessment of anxiety, OCD, depression, bipolar, psychotic, personality, eating, somatic, trauma-related, dissociative, substance use and neurocognitive disorders","Assess suicide risk and build a safety plan","Build a biopsychosocial formulation that includes culture","Use privation, habit, passion and the use of reason to think about illness, freedom and responsibility"],
       lessons:["path-models","anx-what","anx-assess","path-ocd","ptsd-what","path-dissociative","dep-what","dep-assess","path-suicide","bp-what","path-schizophrenia","path-personality","path-eating","path-somatic","path-substance","path-neurocog"]},
      {code:"PSY 305", title:"Child and adolescent psychopathology", credits:16, color:"#8A4B2A", prereq:["PSY 201"],
       desc:"How problems begin and change in childhood: ADHD, autism, conduct problems, learning and intellectual disability.",
       outcomes:["Describe the presentation and assessment of ADHD and autism across development","Explain ODD, conduct disorder and developmental pathways to antisocial behaviour","Plan school-based support and parent training in South African settings"],
       lessons:["dev-psychopath","adhd-what","adhd-assess","path-conduct","asd-what","asd-school","dev-idld"]},
      {code:"PSY 302", title:"Psychological interventions", credits:16, color:"#2C5A7A", prereq:["PSY 301","PSY 305"],
       desc:"How therapy works and what the evidence shows for each condition.",
       outcomes:["Explain the theory and methods of the main psychotherapies, from psychodynamic to third-wave","Weigh the treatment evidence for anxiety, depression, trauma, bipolar disorder and ADHD","Explain common factors, the alliance and outcome research","Explain how nature, clinical skill and grace work together in healing"],
       lessons:["tx-cbt","tx-ba","tx-exposure","tx-emdr","tx-third","tx-dynamic","tx-systems","tx-outcome","anx-treat","dep-treat","ptsd-treat","bp-treat","adhd-treat"]},
      {code:"PSY 303", title:"Assessment and professional ethics", credits:16, color:"#4A4A6A", prereq:["PSY 101"],
       desc:"Interviewing, formulation, testing and judgement, and the law and ethics of practice in South Africa.",
       outcomes:["Conduct and interpret a clinical interview, mental status examination and formulation","Evaluate tests for reliability, validity and fairness in South Africa","Recognise and reduce errors in clinical judgement","Apply the law, the HPCSA rules and moral principles to dilemmas in practice"],
       lessons:["ass-interview","tx-psychometrics","ass-testing","ass-judgement","tx-ethics","eth-dilemmas"]},
      {code:"PSY 304", title:"Community and critical psychology", credits:16, color:"#34664A", prereq:["PSY 203"],
       desc:"People in their settings: prevention, care for a whole country, poverty, research with people, and critical, liberation and African psychology, with Catholic social teaching.",
       outcomes:["Apply ecological and prevention frameworks to South African problems","Explain the treatment gap, task-sharing and the lessons of Life Esidimeni","Explain how poverty and mental illness cause each other","Plan a small participatory project with sound ethics","State and evaluate critical, liberation, decolonial and African psychologies fairly","Apply dignity, the common good, subsidiarity, solidarity and the universal destination of goods"],
       lessons:["com-community","com-prevention","com-services","com-poverty","com-par","com-critical","com-decolonial"]},
      {code:"PSY 306", title:"Research methodology", credits:16, color:"#5B6470", prereq:["PSY 101"],
       desc:"How psychology finds things out: paradigms, questions, sampling, designs, analysis, listening to people, judging evidence, ethics, and writing a proposal and dissertation.",
       outcomes:["Choose and defend a paradigm, a question and a design","Judge validity, sampling, measurement and statistical claims","Plan an interview study and a reflexive thematic analysis","Appraise single studies, reviews and meta-analyses, and apply them to one person","Meet the ethical and legal requirements for research in South Africa","Write a research proposal and see a dissertation through","Use studiousness, truthfulness, prudence and perseverance to think about good research"],
       lessons:["res-paradigms","res-question","res-sampling","res-designs","res-analysis","res-qual","res-appraisal","res-ethics","res-proposal"]}
    ]},
    {n:4, title:"Honours", sub:"Integration seminar", modules:[
      {code:"INT 401", title:"Psychology and the Catholic vision of the person", credits:32, color:"#B08A1E", prereq:["PHI 201","PSY 302"],
       desc:"Bringing it together: a Catholic picture of the person, its pioneers, virtue and suffering in therapy, scrupulosity, spiritual direction and work with clients of every faith.",
       outcomes:["Compare ways of relating faith and psychology, and explain the Catholic Christian Meta-Model","Assess the contributions of Allers, Stein, Arnold, Terruwe and Baars, and Vitz","Use virtue, forgiveness and gratitude in therapy without moralising or harm","Respond to suffering and religious struggle with evidence and with honest theology","Plan shared care for scrupulosity, and refer between therapy and direction","Work ethically with clients of any faith or none, on the Church\u2019s own principle of freedom of conscience"],
       lessons:["int-metamodel","int-pioneers","int-virtue","int-suffering","int-scrupulosity","int-direction","int-clients"]}
    ]}
  ]
};
const P = A.programme;
P.modules = [];
P.years.forEach(y => y.modules.forEach(m => { m.id = m.code.replace(/\s/g, "").toLowerCase(); m.year = y.n; P.modules.push(m); }));
P.byCode = Object.fromEntries(P.modules.map(m => [m.code, m]));
P.byId = Object.fromEntries(P.modules.map(m => [m.id, m]));
P.modOf = {}; P.modules.forEach(m => m.lessons.forEach(l => { P.modOf[l] = m; }));
});
