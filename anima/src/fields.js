A.pack("readings", A => {
A.fields = [
 {id:"history", name:"History and philosophy of psychology", d:"Where psychology came from, and the questions about mind and soul it inherited."},
 {id:"methods", name:"Research methods and statistics", d:"How psychologists know what they claim: design, measurement, effect sizes, replication."},
 {id:"bio", name:"Biological psychology and neuroscience", d:"Brain, nervous system, hormones, genes and drugs."},
 {id:"sensation", name:"Sensation and perception", d:"How the senses turn light, sound and touch into experience."},
 {id:"consciousness", name:"Consciousness, sleep and attention", d:"Awareness, attention, sleep, dreams and free will."},
 {id:"learning", name:"Learning", d:"Conditioning, observation and habit."},
 {id:"cognition", name:"Cognition: memory and thinking", d:"Memory, reasoning, judgement and decision-making."},
 {id:"language", name:"Language", d:"How we acquire, understand and use language."},
 {id:"intelligence", name:"Intelligence and individual differences", d:"Abilities, their measurement and their limits."},
 {id:"motivation", name:"Motivation and emotion", d:"Why we act and what we feel: needs, goals, passions."},
 {id:"development", name:"Developmental psychology", d:"Change across the lifespan, from infancy to old age."},
 {id:"personality", name:"Personality", d:"Traits, character and the self."},
 {id:"social", name:"Social psychology", d:"How people influence one another: belonging, conformity, aggression, prejudice."},
 {id:"clinical", name:"Clinical psychology and psychopathology", d:"Mental disorders: description, causes and assessment."},
 {id:"therapy", name:"Psychotherapy and treatment", d:"What helps, and why."},
 {id:"health", name:"Health psychology", d:"Body, behaviour and wellbeing: stress, sleep, exercise, diet."},
 {id:"io", name:"Industrial and organisational psychology", d:"Work, motivation, leadership and selection."},
 {id:"forensic", name:"Forensic psychology", d:"Psychology and the law: crime, testimony, responsibility."},
 {id:"community", name:"Community, cultural and African psychology", d:"Context, culture and mental health in South Africa and beyond."},
 {id:"positive", name:"Positive psychology and virtue", d:"Flourishing, gratitude, meaning and character."},
 {id:"religion", name:"Psychology of religion", d:"Faith, prayer and religious coping studied scientifically."}
];
const F = {"fear-hope":"motivation","rumination":"cognition","waiting":"development","despair":"bio","self-efficacy":"personality",
 "belonging":"social","attachment":"development","gratitude":"positive","joy":"positive",
 "not-a-ghost":"history","libet":"consciousness","cogitative":"motivation","heuristics":"cognition","reappraisal":"motivation","learning":"learning","alliance":"therapy","food-movement":"health","religious-coping":"religion",
 "habits-made":"learning","if-then":"motivation","willpower":"methods","anger":"motivation","venting":"social","sorrow-remedies":"therapy","meaning":"positive",
 "antidepressants":"bio","adhd-not-lazy":"clinical","sa-minds":"community","panic-not-dying":"clinical","pentecost":"religion"};
A.readings.forEach(r => { if(F[r.id]) r.field = F[r.id]; });
});
