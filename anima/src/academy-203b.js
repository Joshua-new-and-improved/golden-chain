A.pack("academy", A => {
/* PSY 203 at degree depth, second half: helping, aggression, love and prejudice. */
const L = o => { const p = A.lessons[o.id] || {}; A.lessons[o.id] = Object.assign({track:p.track || "core", quiz:p.quiz || []}, o); };
const S = (id, h, x) => { const s = A.lessons[id].sections.find(y => y.h.startsWith(h)); if(!s) throw new Error("no section " + id + " / " + h); return Object.assign({h:s.h, kind:s.kind, body:s.body}, x || {}); };

L({id:"soc-helping", title:"Helping and the bystander effect", refs:"Darley & Latané (1968) · Fischer et al. (2011) · Philpot et al. (2020) · Aknin et al. (2013) · ST II-II q.30 a.1–2; q.31 a.2–3; q.32 a.2, a.5", mins:22,
outcomes:["Compare evolutionary, social and psychological explanations of helping","Describe the five steps from noticing to acting","Explain the bystander effect and its limits","Correct the story of the thirty-eight witnesses","Explain what giving does for the giver, and when helping harms","Explain mercy, its works and its order in Aquinas"],
sections:[
 S("soc-helping", "Why help"),
 S("soc-helping", "Diffusion", {body:`**The story.** New York, 1964. Kitty Genovese is murdered at night outside her building, while *38 neighbours watch and do nothing*. So it said in the newspaper, and so it stood in the textbooks for forty years.

**What the archives show.** There's no evidence for 38 witnesses, or that those there were *watched* the murder, or that they all did nothing (Manning, Levine & Collins, 2007). Someone shouted from a window and drove the attacker off for a while. A neighbour, Sophia Farrar, ran down and held her while she died. The lie spoke of what people are like. The truth had a name.

**The story did inspire good research.** Students talking over an intercom heard someone apparently having a seizure. The more others they thought were listening, the **fewer** went for help, and the **more slowly** (Darley & Latané, 1968).

**Five steps**, and one can get stuck at any of them:

1. **Notice** that something is happening.
2. **Interpret** it as an emergency.
3. **Take responsibility**.
4. **Know** what to do.
5. **Do it.**

**What groups do to them**: at step 2 we look at the others, who look calm because they're looking at us (**pluralistic ignorance**). At step 3 someone else will surely... (**diffusion of responsibility**). At step 5 we're afraid of looking foolish (**audience inhibition**).`}),
 S("soc-helping", "What the meta-analysis", {kind:"ev"}),
 S("soc-helping", "Real life"),
 {h:"What giving does to the giver", body:`Students were given a small sum in the morning. Half were to spend it on themselves, half on someone else. In the evening the second group were *happier* (Dunn, Aknin & Norton, 2008). Most people predict the opposite.

**Is that only so where people have enough?** In a survey covering **136 countries** giving went with greater happiness in poor countries and rich ones. In an experiment in Canada *and South Africa*, people who bought a small treat for a sick child whom they'd never meet felt better than those who bought the same one for themselves (Aknin et al., 2013). These are modest effects on mood. They don't show that giving cures depression.

**It works best** when one gives *freely*, can *see* what difference it makes, and feels *connected* to the other.

**When helping harms**

- **The helper**: those who feel everyone's pain *as their own* burn out. Compassion, *feeling for* without *drowning in*, lasts longer.
- **The helped**: help that says 'You can't do it' weakens. Ask: 'What would be useful?' Leave him something to do.
- **Both**: rescuing someone again and again from what he does himself may keep it going. In families of people with an addiction this needs talking through, without calling love a disorder.`},
 S("soc-helping", "Applying it", {h:"You, in the blue shirt", body:`**If you need help** in a crowd, don't shout 'Help!' Choose *one* person. 'You, in the blue shirt. Phone 112. Then come back and tell me.' With one sentence you've dealt with steps 1 to 4.

**If you see something**, four ways that don't need a hero:

- **Direct**: 'Leave her alone.' (Only when it's safe.)
- **Distract**: ask the person for directions; spill your coffee.
- **Delegate**: fetch security, a bouncer, two friends.
- **Delay**: afterwards, 'I saw that. Are you all right? Can I walk with you?'

The last is the most underrated. Many people say that what they remember isn't only what was done to them, but that *nobody said anything*.

**Decide beforehand.** 'When I'm the first to notice something, I ask.' Ask! 'Are you all right?' costs nothing, and at worst you'll look foolish for four seconds.

In South Africa: emergencies 112 or 10111; ambulance 10177. UP students can also use the 24-hour UP Student Careline, 0800 747 747.`}),
 S("soc-helping", "Mercy", {h:"The Thomistic lens", body:`Aquinas takes over Augustine's definition: mercy is 'heartfelt sympathy for another's distress, impelling us to succor him if we can' (ST II-II q.30 a.1). Both halves count. Sympathy that impels nothing is a mood. Help without sympathy is a service.

Why are some moved and others not? Because we feel another's trouble as *ours* through love, or since it might *happen to us* (q.30 a.2). So he observes, long before Batson, that the old and the wise pity readily, as do the weak and the timid, while those who think themselves so happy and strong that nothing can touch them don't. Privilege dulls. Having suffered can open the eyes.`})
],
theo:{h:"Who is my neighbour?", body:`A lawyer asks Jesus for a *definition*: 'And who is my neighbour?' (Luke 10:29). He'd like to know where the line runs. He gets a story, which is a field study of the five steps.

**The road.** A man lies half dead between Jerusalem and Jericho. A priest *sees him* and passes by on the other side. So does a Levite. They noticed. Somewhere between steps two and three they found a reason. Perhaps: *he's dead, and I'd become unclean*. Perhaps: *the robbers are still there*. Perhaps: *someone else will come*. Diffusion of responsibility works even with *one* other person, whom one merely imagines.

**The Samaritan** 'seeing him, was moved with compassion' (10:33). He goes *up to* him. Oil and wine, his own animal, an inn, two pence, and 'whatsoever thou shalt spend over and above, I, at my return, will repay thee'. Observe what he does *not* do: he doesn't move in. He uses what he has, hands over to someone competent, pays, and goes about his business. And he comes back. It's the best model of sustainable care in the literature.

**The question is turned round.** Jesus doesn't ask, 'Who was the *Samaritan's* neighbour?' but 'Which of these three *was neighbour* to him?' (cf. 10:36). A neighbour isn't something people *are* to me. It's something I *become*, by crossing the road.

**In 1973** Darley and Batson gave this very story to students for the priesthood. Some were to prepare a talk on it. On the way over there, a man was slumped in a doorway, groaning. What decided who stopped? Not how religious they were, nor whether they had the Good Samaritan in their heads. **Hurry.** Of those with time, 63% helped; of those who were late, 10%. Some literally stepped over him on their way to speak about the Good Samaritan. If you take one thing from this module: *leave ten minutes early*. It's an unglamorous means of holiness.

**How much must I do?** There's no end to need. Aquinas is a relief here.

- *Absolutely speaking* one can't do good to every single person (ST II-II q.31 a.2 ad 1). But one should be *ready* to, and there's nobody of whom it's certain that he'll never be my business.
- There's an **order**: first to those most closely connected with us (q.31 a.3). But he adds at once that this can change with the need: in some cases one should help a *stranger* in extreme want before one's own father who isn't in such need.
- There's a **duty**, not only a counsel, when the need is *evident and urgent*, no one else is likely to help, and I have more than I need (q.32 a.5 ad 3). Then to pass by is grave.

**Sins of omission.** At Mass we confess what we've done *and what we have failed to do*. At the judgement in Matthew 25 nobody is accused of *doing* anything. 'I was hungry, and you gave me not to eat.' They're surprised: 'Lord, when did we see thee?' It's step one. *They hadn't noticed.*

**The works of mercy** (CCC 2447) are the Church's list of helping skills, seven for the body and seven for the soul. Aquinas remarks that the spiritual ones are the higher, but that a man in hunger must be fed *before he is instructed* (q.32 a.3). Every psychologist who has tried to do cognitive therapy with a client who hasn't eaten will agree.`,
 terms:[["Mercy (*misericordia*)","Heartfelt sympathy for another's distress that impels one to help (II-II q.30 a.1)."],["Works of mercy","Seven corporal and seven spiritual ways of helping (CCC 2447)."],["Order of charity","Loving all, and doing more for those more closely bound to us or in greater need."],["Sin of omission","Failing to do the good that one ought to do (CCC 1853)."]],
 read:"Luke 10:25–37; Matthew 25:31–46; ST II-II q.30 a.1–2; q.31 a.2–3; q.32 a.2–3, a.5; CCC 1932, 2443–2449"},
terms:[["Prosocial behaviour","Acting for the good of others."],["Kin selection","Helping relatives, with whom one shares genes."],["Empathy–altruism hypothesis","Empathic concern produces a wish for the other's good (Batson)."],["Bystander effect","Each person is less likely to help when others are present."],["Diffusion of responsibility","The feeling that someone else will act."],["Pluralistic ignorance","Everyone takes others' calm to mean that nothing is wrong."],["Audience inhibition","Not acting for fear of looking foolish."],["Compassion fatigue","Exhaustion from constant exposure to suffering."]],
sources:A.lessons["soc-helping"].sources + `

Aknin, L.B. et al. (2013) Prosocial spending and well-being: cross-cultural evidence for a psychological universal. *Journal of Personality and Social Psychology*, 104(4), 635–652. doi:10.1037/a0031578.

Dunn, E.W., Aknin, L.B. & Norton, M.I. (2008) Spending money on others promotes happiness. *Science*, 319(5870), 1687–1688. doi:10.1126/science.1150952.

Manning, R., Levine, M. & Collins, A. (2007) The Kitty Genovese murder and the social psychology of helping: the parable of the 38 witnesses. *American Psychologist*, 62(6), 555–562. doi:10.1037/0003-066X.62.6.555.`,
mem:{keys:[["Five steps","Notice, interpret, take responsibility, know how, act"],["Nine in ten","In 219 filmed conflicts, someone stepped in"],["Leave early","63% of the unhurried helped, 10% of the hurried"]],
 cards:[["What does the evidence say about the 38 witnesses to the Genovese murder?","There's no evidence that 38 people watched, or that they did nothing."],["How can each person be less likely to help while someone is more likely to?","Each one's chance falls in a group, but there are more people who might act."],["How do you ask for help in a crowd?","Choose one person, name him by something visible, and give him one task."],["When is helping a grave duty, according to II-II q.32 a.5?","When the need is evident and urgent, nobody else is likely to help, and I have more than I need."]]}});

L({id:"soc-aggression", title:"Aggression, anger and violence", refs:"Berkowitz (1989) · Anderson & Bushman (2002) · Kjærvik & Bushman (2024) · Matzopoulos et al. (2014) · ST I-II q.46–48; II-II q.158 a.1–2; q.108 a.1; CCC 2302–2304", mins:24,
outcomes:["Distinguish aggression, violence, and reactive and proactive forms","Explain frustration, learning and social-information models","Explain why letting off steam doesn't work and what does","Evaluate the debate about violent games","Describe violence in South Africa and what reduces it","Explain just and unjust anger, vengeance and forgiveness"],
sections:[
 S("soc-aggression", "Defining"),
 S("soc-aggression", "Frustration"),
 {h:"Learnt, remembered, set off", body:`**By watching.** In Albert **Bandura's** studies children saw an adult hit an inflatable *Bobo doll*, and copied him down to the words he'd used, above all when he was rewarded. We learn *how* by seeing it, and *whether* from what comes of it.

**By misreading.** Kenneth **Dodge** found that aggressive children, when someone bumps into them in a queue, assume it was *on purpose*. This **hostile attribution bias** makes the world the way they fear it is: they hit, are hit back, and were right.

**By honour.** In a famous study students were jostled in a corridor and called a rude name. Those from the American North mostly shrugged. Those from the *South* showed a rise in stress hormones and testosterone and behaved more aggressively afterwards (Cohen et al., 1996). In a **culture of honour** an insult that isn't answered costs you your standing. Such cultures grow up where the law was far away and one had to protect one's own cattle. It's worth thinking about in our own case.

**All together**: the **General Aggression Model** (Anderson & Bushman, 2002). *Person* (traits, beliefs, scripts) and *situation* (heat, alcohol, insult, weapon) act on what one feels, thinks and how aroused one is. Then comes a *judgement*, quick or considered. And each episode makes the next one easier.`},
 {h:"Letting off steam", kind:"ev", body:`*Punch a pillow. Scream in the car. Get it out!* It sounds like common sense, and like Freud. It has been tested many times.

A review of **154 studies** with 10,189 participants compared two kinds of activity (Kjærvik & Bushman, 2024).

- Those that bring arousal **down** (slow breathing, relaxation, mindfulness, prayerful quiet of that sort) reduced anger clearly: g = **−0.63**.
- Those that drive it **up** (hitting a bag, jogging) did *nothing* overall: g = **−0.02**.

It held for men and women, for students and offenders. Running is good for your heart. It isn't a treatment for rage.

**Why?** Anger is a *fire*. Rehearsing it feeds it. A smashed plate feels good for a moment, and *that's the trouble*: a relief that rewards smashing.

**So**: turn the heat down first. Then *say it*: 'When you came in an hour late, I felt that I didn't count.' **Assertiveness** is the third way between exploding and swallowing.`},
 S("soc-aggression", "The media-violence", {kind:"ev"}),
 {h:"Violence in South Africa", body:`In the year to March 2026 the police recorded about **23,000 murders**, some 63 a day. That's fewer than two years earlier, and still among the highest rates anywhere. Most victims are young men, killed by other men, often at weekends, often after an argument with drink involved. The rate at which women are killed by their partners is almost five times the world average (Abrahams et al., 2025).

**No single cause.** The *Lancet* review names several that feed one another: poverty and *inequality*, joblessness, notions of manhood that prize toughness and honour, violence suffered in childhood, firearms, alcohol, and weak policing (Seedat et al., 2009). Most poor people never hurt anyone. That matters, and it should be said.

**What reduces it?**

- **Guns.** After stricter firearms law, gun homicide in five cities fell by almost 14% *a year* from 2001 to 2005; the authors estimate 4,585 lives saved (Matzopoulos et al., 2014).
- **Alcohol.** During the strictest lockdown weeks, with no sale of alcohol *and* no going out, 63% fewer women were murdered than in unrestricted weeks (Abrahams et al., 2025, *Lancet Global Health*). One can't separate the two entirely.
- **Changing what a man is.** *Stepping Stones* works with young people in groups. In trials fewer *men* reported having been violent to a partner. But *women* didn't report suffering less (Jewkes et al., 2008; Gibbs et al., 2020). An honest result: hopeful, and not finished.
- **Early**: support for parents. See *Adversity and resilience*.`},
 {h:"If this is close to home", kind:"cl", body:`**If you're angry**

1. *Name it.* 'I'm at seven out of ten.' Above six, don't settle anything.
2. *Leave*, and say that you're coming back: 'I need twenty minutes. Then I'll listen.'
3. *Breathe out longer than you breathe in*, for five minutes.
4. *Look for the slight.* What did I think he was saying about my worth? Is it true? Did he mean it?
5. *Say one thing*, beginning with 'I'.

**If you've hurt someone**, don't wait until it happens again. Say it to someone who won't excuse it. There's help for men who want to stop.

**If someone is hurting you**: it isn't your fault, and it isn't your job to make him gentle. Forgiveness doesn't oblige you to stay within reach. Couple counselling isn't advised while there's violence. In South Africa: **GBV Command Centre 0800 428 428** (24 hours, free). Emergencies 10111 or 112. You can apply for a protection order free of charge at any magistrate's court.`},
 {h:"The Thomistic lens", kind:"th", body:`Aquinas traces *all* causes of anger back to one: a **slight** (ST I-II q.47 a.2). We're angry at whoever treats as *nothing* something of ours that matters, above all ourselves. Hence we're *less* angry with someone who did it unknowingly, or in the grip of passion, and most of all with one who did it on purpose. It's Berkowitz's *illegitimate* frustration and Dodge's hostile attribution, on half a page of the 13th century.

It follows that the first question in anger isn't 'How do I calm down?' but 'What do I believe he said about me?'`}
],
theo:{h:"Be angry, and sin not", body:`Christians often think that anger is a sin and so call it something else. 'I'm not angry. I'm just *disappointed*.' Aquinas is more honest.

**Anger is a passion**, and passions as such are neither good nor bad. What's peculiar about it is that it's made up of two movements: against *someone*, and towards *something good*, namely that justice should be done (ST I-II q.46 a.2). Hence it's nearer to reason than desire is. 'Anger listens to reason somewhat,' he quotes from Aristotle (q.46 a.4), who compares it with a hasty servant who runs off before he has heard the whole order. It got the message: *something's wrong!* It just didn't wait for the rest.

**So it can be right.** 'If one is angry in accordance with right reason, one's anger is deserving of praise' (II-II q.158 a.1). Jesus looked round at them *with anger*, being grieved for the blindness of their hearts (Mark 3:5). There's even a sin of *too little* (II-II q.158 a.8). Someone who feels nothing when a child is beaten isn't meek. He's asleep.

**When is it wrong?** (II-II q.158 a.2)

- In its **object**: wanting to punish someone who doesn't deserve it, or more than he deserves, or for the wrong reason.
- In its **measure**: too fierce, inside or out.

Test: *Do I want things put right, or do I want him to suffer?* If my mind comes to rest in *his pain*, that is hatred, and no excuse helps, not even that he did it to me first (II-II q.108 a.1).

**Hatred isn't great anger.** It's something else (I-II q.46 a.6). The angry person wants the other to *feel* it and to know why. When it's enough, he can have mercy. The hater wants him simply not to be well, and there's no 'enough'. Clinically that matters. With anger one can work. In hatred, first ask what it's keeping warm.

**Meekness** isn't mildness by temperament. It's the strength that keeps anger in the hand of reason (II-II q.157). Moses was called the meekest of men (Numbers 12:3), and he broke two tablets of stone.

**Turn the other cheek?** (Matthew 5:39). It forbids *revenge*. It doesn't forbid protecting oneself, still less protecting others. Jesus himself, when struck at his trial, didn't offer the other cheek but asked: 'If I have spoken evil, give testimony of the evil; but if well, why strikest thou me?' (John 18:23). It's perfect assertiveness. The Church permits, and for those responsible for others *requires*, defence against an attacker (CCC 2264–2265).

**Forgiveness** means giving up the claim to *his harm*. It doesn't mean:

- that it wasn't bad (then there'd be nothing to forgive);
- that I feel nothing any more. It isn't in our power not to feel an injury or to forget it, says the Catechism; but the heart that offers itself to the Holy Spirit 'turns injury into compassion' (CCC 2843);
- that he needn't face the law;
- that I trust him again. Forgiveness is *given*. Trust is *earned*.

**'Let not the sun go down upon your anger'** (Ephesians 4:26). It doesn't say: solve it by tonight. It says: *don't take it to bed*. Tonight you might say to God exactly what you'd like to do to that person. The psalms do. He's heard worse. And then: *Deal with him. I'm going to sleep.*`,
 terms:[["Slight","Treating as nothing what matters to someone; the cause of anger (I-II q.47 a.2)."],["Zealous anger","Anger that serves justice according to reason."],["Meekness","The virtue that moderates anger (II-II q.157)."],["Vengeance (*vindicatio*)","Punishment for the sake of a good, by one with the right to impose it (II-II q.108)."],["Forgiveness","Giving up the wish for another's harm; not the same as trust or as excusing."]],
 read:"ST I-II q.46 a.2, a.4, a.6; q.47 a.2; ST II-II q.108 a.1; q.157 a.1; q.158 a.1–2, a.8; CCC 2262–2265, 2302–2304, 2842–2845"},
terms:[["Aggression","Behaviour meant to harm someone who doesn't want it."],["Reactive and proactive","Out of anger; as a means to an end."],["Frustration–aggression","Frustration leads to aggression in so far as it feels bad (Berkowitz)."],["Hostile attribution bias","Reading unclear acts as intended."],["Culture of honour","One in which insults must be answered."],["General Aggression Model","Person and situation, inner state, appraisal, act."],["Catharsis","The idea that venting drains anger; not supported."],["Assertiveness","Saying clearly what one needs without attacking."]],
sources:A.lessons["soc-aggression"].sources + `

Abrahams, N. et al. (2025) Association between alcohol use and femicide in South Africa during the COVID-19 pandemic. *Lancet Global Health*, 13(7), e1291–e1300. doi:10.1016/S2214-109X(25)00115-9.

Abrahams, N. et al. (2025) Two decades of tracking femicide in South Africa. *Global Public Health*, 20(1), 2576753. doi:10.1080/17441692.2025.2576753.

Cohen, D., Nisbett, R.E., Bowdle, B.F. & Schwarz, N. (1996) Insult, aggression, and the southern culture of honor. *Journal of Personality and Social Psychology*, 70(5), 945–960. doi:10.1037/0022-3514.70.5.945.

Gibbs, A. et al. (2020) Stepping Stones and Creating Futures intervention to prevent intimate partner violence among young people. *Journal of Adolescent Health*, 66(3), 323–335. doi:10.1016/j.jadohealth.2019.10.004.

Jewkes, R. et al. (2008) Impact of Stepping Stones on incidence of HIV and HSV-2 and sexual behaviour in rural South Africa. *BMJ*, 337, a506. doi:10.1136/bmj.a506.

Kjærvik, S.L. & Bushman, B.J. (2024) A meta-analytic review of anger management activities that increase or decrease arousal. *Clinical Psychology Review*, 109, 102414. doi:10.1016/j.cpr.2024.102414.

Matzopoulos, R.G., Thompson, M.L. & Myers, J.E. (2014) Firearm and nonfirearm homicide in 5 South African cities. *American Journal of Public Health*, 104(3), 455–460. doi:10.2105/AJPH.2013.310650.

Seedat, M. et al. (2009) Violence and injuries in South Africa: prioritising an agenda for prevention. *Lancet*, 374(9694), 1011–1022. doi:10.1016/S0140-6736(09)60948-X.

South African Police Service (2025–2026) *Quarterly Crime Statistics 2025/2026*. Pretoria: SAPS. (Yearly total added up from the four quarters.)`,
mem:{keys:[["Turn the heat down","Calming works (g = −0.63); venting doesn't (g = −0.02)"],["Look for the slight","Every anger believes it was treated as nothing (I-II q.47 a.2)"],["Forgiveness is given, trust is earned","You may forgive from a safe distance"]],
 cards:[["How did Berkowitz correct the frustration–aggression hypothesis?","Frustration produces aggression only in so far as it produces negative feeling."],["What did the 2024 review of 154 studies find about venting?","Arousing activities had no effect overall; calming ones clearly reduced anger."],["What two things make anger sinful in II-II q.158 a.2?","A wrong object (undeserved or excessive punishment) and lack of measure."],["How does hatred differ from anger?","Anger wants evil for someone as just, and can be satisfied; hatred wants it simply as evil (I-II q.46 a.6)."]]}});

L({id:"soc-relationships", title:"Attraction, love and belonging", refs:"Baumeister & Leary (1995) · Holt-Lunstad et al. (2010) · Hazan & Shaver (1987) · Joel et al. (2020) · ST I-II q.26–28; II-II q.23 a.1; CCC 1604, 2347", mins:24,
outcomes:["Explain the need to belong and the harm that exclusion does","Explain loneliness and what helps","Explain what draws people to each other","Explain love as attachment and Sternberg's triangle","Evaluate what predicts lasting relationships","Explain friendship, the effects of love and charity in Aquinas"],
sections:[
 {h:"The need to belong", body:`Roy Baumeister and Mark Leary (1995) gathered the evidence for a plain claim: people need *a few stable relationships in which they're cared for*, almost as they need food. We make bonds readily, break them reluctantly, and fall ill without them.

**How ill?** 148 studies followed 308,849 people. Those with stronger relationships had a **50% greater chance** of still being alive at the end (Holt-Lunstad et al., 2010). That's an effect like that of giving up smoking. (These are observations, and healthy people also find it easier to keep friends.)

**Exclusion hurts at once.** In **Cyberball** you throw a ball about on a screen with two others. After a few throws they stop throwing it to you. They're strangers. It's a computer game. In 120 studies the effect on mood and the feeling of belonging was *large* (d over 1.4; Hartgerink et al., 2015). It even hurts when people are told that it's only a program. Think about that the next time you leave someone's message on 'read'.`},
 {h:"Loneliness", kind:"cl", body:`**Being alone isn't loneliness.** Loneliness is the gap between the closeness one *has* and the closeness one *wants*. One can feel it at a party or in a marriage. It's common in first-years, young mothers, carers, the widowed, migrants and priests.

**Why it feeds itself.** John **Cacioppo** showed that the lonely are on the look-out for danger. They notice rejection faster, expect it, hold back, and seem cold. And so it comes. Loneliness isn't a lack of social skill as a rule. It's *hunger with its guard up*.

**What helps?** One would think: more people. In the randomised trials the most effective programmes worked on *how one reads others* ('They don't want me here'), more than on social skills or opportunities (Masi et al., 2011). So:

- Go where the **same people come back** each week. (Choir, sports club, a course, Mass at the *same* time.)
- Take a *small job*. Someone who puts out the chairs is asked his name.
- **Doubt your reading**: people like you more after a first talk than you think.
- **Be the one who asks.** Most are waiting.
- Quality before number: *one* person who'd notice if you didn't come.`},
 S("soc-relationships", "What draws us"),
 S("soc-relationships", "Love as attachment"),
 {h:"What makes it last?", kind:"ev", body:`**Three sides** (Robert **Sternberg**): *intimacy* (warmth, trust), *passion* (attraction), *commitment* (the decision). Passion alone is **infatuation**, commitment alone **empty love**, and all three **consummate love**. Passion usually calms down in the first years. Intimacy and commitment can go on growing.

**What do the data say?** Researchers pooled **43 studies** of couples from 29 laboratories, over 11,000 couples, and let a computer look for what best predicts the quality of a relationship (Joel et al., 2020). At the top: whether one feels that the partner is **committed**; **appreciation**; a satisfying sexual life; whether the partner seems satisfied; and how one deals with **conflict**. Partners' separate *personalities* added almost nothing to that. *Who* you both are matters less than *what you've built*. And no one could predict well how it would *change*. Beware of tests that promise to find your match.

**John Gottman** watched couples quarrel and named four horsemen: *criticism* ('You always...'), **contempt** (rolling one's eyes), *defensiveness* and *stonewalling*. Contempt is the worst. (His claims to foretell divorce with 90% accuracy came from fitting the data afterwards; don't quote them.) The antidotes stand up well: begin gently, ask for what you need, take a part of the blame, and repair soon.

**Appreciation** costs nothing. Say one thing tonight, and make it *exact*.`},
 S("soc-relationships", "Love's causes", {h:"The Thomistic lens", body:`Aquinas distinguishes **love of friendship**, in which I will good *to someone*, from **love of concupiscence**, in which I want something good *for* someone, usually me (ST I-II q.26 a.4). We love a friend in the first way and wine in the second. The trouble begins when we love a friend like wine.

What causes love? The *good*; *knowing* it (nobody loves what he hasn't in some way met); and *likeness* (I-II q.27 a.1–3). 'Similarity–attraction' is thus an old acquaintance. But he sees *two* kinds of likeness. One: we both *have* the same thing. The other: you have what I *lack and long for*. The first makes friends. The second makes admirers, and sometimes rivals: potters quarrel with potters.`})
],
theo:{h:"I have called you friends", body:`**What love does** (ST I-II q.28). It's worth reading slowly, with one person in mind.

1. **Union** (a.1). Love wants to be *with*. It's already a kind of being one: the friend is 'another self'.
2. **Mutual indwelling** (a.2). 'I have you in my heart,' writes Paul (Philippians 1:7). A lover isn't satisfied with a *superficial* knowledge of the other. He wants to know everything, down to the soul. It's a good definition of the difference between a contact and a friend.
3. **Ecstasy** (a.3). Literally: *standing outside oneself*. In love of friendship one's affection really *goes out*, wants the other's good, and looks after him *for his own sake*.
4. **Zeal** (a.4). It resists what would harm him. The jealous kind wants to keep. The good kind wants to protect.
5. It **shapes the lover** (a.5). 'Love of a suitable good perfects and betters the lover; but love of a good which is unsuitable to the lover, wounds and worsens him.' *We become like what we love.* Choose with care.

**Friendship** needs three things (II-II q.23 a.1): that I wish you *good*, that it's *mutual*, and that we *share something*. The third is neglected. Friends aren't chiefly people who look at one another. They're people who look at the same thing.

**Marriage.** The Church takes romance seriously, and isn't satisfied with it. Conjugal love wants to be *whole*: body and instinct, feeling, spirit and will (CCC 1643). The vow isn't there because feeling is worthless. It's there because it's *precious* and changeable, as one builds a wall round a garden. *Commitment protects intimacy while passion comes and goes.* What Sternberg draws as a side of a triangle is there a sacrament.

**And whoever isn't married?** He has no less of a claim to love, and no less a call to it. Chastity 'blossoms in *friendship*' (CCC 2347). A Church that talks only about couples forgets that its founder wasn't in one. He had friends, one of whom leaned on his breast at supper.

**Now the boldest sentence in the treatise.** Can God and man be *friends*? Aristotle had thought it absurd. The distance is too great; friends need something in common. Aquinas agrees that they do. But *God has shared something with us*: his own happiness. On that a friendship can be founded, and *this friendship is charity* (II-II q.23 a.1). Not a feeling. Not obedience. 'I will not now call you servants... But I have called you friends' (John 15:15).

**For the lonely.** It would be cheap to say, 'You have Jesus, so you don't need anybody.' God himself said that it wasn't good for man to be alone, and he said it to someone who had *God* for company. Prayer isn't a substitute for people. But there's a loneliness at the bottom of the best marriage and the closest friendship that no one can fill, since it isn't a defect in the other person. Augustine knew it: our heart is restless until it rests in him. Knowing this *takes a burden off one's friends*. They needn't be God. They can just be friends.

**In Gethsemane** he asked three friends to stay awake with him. They fell asleep. He knows this one from the inside.`,
 terms:[["Love of friendship","Willing good to someone for his own sake (I-II q.26 a.4)."],["Love of concupiscence","Wanting something as good for oneself or another."],["Mutual indwelling","The beloved in the lover's mind and will, and the reverse (I-II q.28 a.2)."],["Charity","Friendship with God, founded on his sharing his happiness with us (II-II q.23 a.1)."]],
 read:"ST I-II q.26 a.4; q.27 a.1–3; q.28 a.1–5; ST II-II q.23 a.1; John 15:9–17; CCC 1604, 1643–1644, 1822–1829, 2347"},
terms:[["Need to belong","The need for a few stable, caring relationships."],["Loneliness","The felt gap between wanted and actual closeness."],["Ostracism","Being ignored and excluded."],["Mere exposure","Liking grows with familiarity."],["Matching","Pairing with those of similar attractiveness."],["Adult attachment","Secure, or marked by anxiety or avoidance in closeness."],["Triangular theory","Intimacy, passion, commitment."],["Four horsemen","Criticism, contempt, defensiveness, stonewalling."]],
sources:A.lessons["soc-relationships"].sources + `

Cacioppo, J.T. & Hawkley, L.C. (2009) Perceived social isolation and cognition. *Trends in Cognitive Sciences*, 13(10), 447–454.

Hartgerink, C.H.J. et al. (2015) The ordinal effects of ostracism: a meta-analysis of 120 Cyberball studies. *PLoS ONE*, 10(5), e0127002. doi:10.1371/journal.pone.0127002.

Holt-Lunstad, J., Smith, T.B. & Layton, J.B. (2010) Social relationships and mortality risk. *PLoS Medicine*, 7(7), e1000316. doi:10.1371/journal.pmed.1000316.

Joel, S. et al. (2020) Machine learning uncovers the most robust self-report predictors of relationship quality across 43 longitudinal couples studies. *PNAS*, 117(32), 19061–19071. doi:10.1073/pnas.1917036117.

Masi, C.M. et al. (2011) A meta-analysis of interventions to reduce loneliness. *Personality and Social Psychology Review*, 15(3), 219–266. doi:10.1177/1088868310377394.`,
mem:{keys:[["Hunger with its guard up","Loneliness makes us expect rejection; doubt that reading"],["What you've built","Commitment, appreciation and handling conflict beat personality (43 studies)"],["Friends look at the same thing","Good will, mutual, and something shared (II-II q.23 a.1)"]],
 cards:[["Which programmes against loneliness worked best in randomised trials?","Those that changed how people interpret others, rather than skills or opportunities alone."],["What predicted relationship quality best in 43 studies of couples?","Feeling that the partner is committed, appreciation, sexual satisfaction, the partner's perceived satisfaction, and handling of conflict."],["Name the five effects of love in ST I-II q.28 a.1–5.","Union, mutual indwelling, ecstasy, zeal, and the shaping of the lover."],["Why can there be friendship between God and man, according to Aquinas?","Because God shares his own happiness with us, and friendship is founded on what is shared (II-II q.23 a.1)."]]}});

L({id:"soc-prejudice", title:"Prejudice, identity and reconciliation", refs:"Allport (1954) · Tajfel et al. (1971) · Pettigrew & Tropp (2006) · Paluck et al. (2021) · Swart et al. (2011) · ST II-II q.63 a.1; q.25 a.8; CCC 1931–1935", mins:25,
outcomes:["Distinguish stereotype, prejudice and discrimination","Explain social identity, realistic conflict and system justification","Evaluate implicit bias and bias training","Explain contact theory and its evidence, including in South Africa","Judge what does and doesn't reduce prejudice","Explain respect of persons, human dignity and love of enemies"],
sections:[
 S("soc-prejudice", "Stereotypes"),
 {h:"Why we do it", body:`**It takes almost nothing.** Henri **Tajfel**, who had lost his family in the Holocaust, wanted to know the *least* that's needed to make people favour their own. He divided boys by which of two abstract painters they supposedly preferred. They didn't know who else was in their group. They gained nothing. Still they gave more to *their own*, and often chose to have the other group get *less* even when it cost their own something (Tajfel et al., 1971).

**Social identity theory** (Tajfel & Turner). Part of who I am is *what I belong to*. I want that to be good. The cheapest way is to compare it with something worse.

**Realistic conflict** (Muzafer **Sherif**). Two groups of boys at a summer camp, one prize: within days they were burning each other's flags. Meeting over meals only gave them something to throw. What helped was a *shared problem*, a broken water supply that neither could mend alone. (The experimenters did a good deal of pushing, which the textbooks leave out.)

**'They're all alike.'** In our own group we see persons, in the other a type (**out-group homogeneity**).

**Threat, and the wish that the world be fair.** Prejudice rises when people fear for their jobs, safety or way of life. And we'd like to believe that people get what they deserve. It's comforting, and so we find reasons why the poor are poor (**just-world belief**). Sometimes those at the bottom believe it too (**system justification**).`},
 {h:"Contact", body:`Gordon **Allport** (1954): contact reduces prejudice when there's **equal status**, a **common goal**, **cooperation**, and **support** from those in charge.

**515 studies** later: contact does usually reduce prejudice, across many kinds of group, and more so in the more rigorous studies. Allport's conditions help, but aren't indispensable (Pettigrew & Tropp, 2006). It works less through *knowledge* than through *feeling*: less anxiety, more empathy. Above all it takes **friends**.

**In South Africa.** Hermann **Swart** followed 465 Coloured pupils over a year. Those who had white friends became less anxious, more able to feel with them, and more favourable to white people *in general*. And the arrow ran from friendship to attitude (Swart et al., 2011).

**How far does it reach?** In Iraq, after the war with ISIS, Christian footballers were assigned by lot to mixed or all-Christian teams. Those with Muslim team-mates later trained with Muslims more and voted for them for prizes. But outside football, in a restaurant or at a mixed event, little changed (Mousa, 2020). Contact makes *team-mates*. Making *neighbours* takes more.

**The jigsaw classroom** (Elliot **Aronson**): every child holds one piece of the material that all the others need. Nobody can be left out without everybody losing.`},
 {h:"Does bias training work?", kind:"ev", body:`Companies and universities spend millions on it. What do we know?

- **418 experiments** from 2007 to 2019 were reviewed. **76%** tested something short and light, a video or an exercise, and measured the effect at once. How long it lasts is mostly unknown, and there are signs that failures weren't published. The authors call much of this work *ill-suited* to giving practical advice (Paluck et al., 2021).
- **Implicit bias** can be shifted a little, for a short time. In 492 studies with 87,418 people, changes in the implicit measure didn't bring changes in *behaviour* (Forscher et al., 2019). And the test itself predicts poorly what a particular person will do (Oswald et al., 2013). Don't use it to judge anyone, including yourself.
- **What looks better**: *friendship* over time; *working together* on something real; and *talking*. In one field experiment a ten-minute conversation at the door, in which people were asked to think of a time when *they* had been treated as different, reduced prejudice against transgender people, and it still showed three months later (Broockman & Kalla, 2016).
- And **rules**: anonymous marking, fixed interview questions, clear criteria. They don't change the heart. They keep it from the paperwork.

*Shaming* seldom persuades. Someone who's called a racist defends himself. Someone who is *asked* may think.`},
 {h:"South Africa, thirty years on", body:`Apartheid was Allport's hypothesis *in reverse*, by law: unequal status, competition, no cooperation, and authority on the side of separation. One was even to be buried apart.

**What has remained.** John **Dixon** and Kevin **Durrheim** watched beaches, lecture halls and dining rooms. Everyone may sit anywhere, and people sit apart. Often no one intends it. *Everybody is waiting to be asked* (cf. pluralistic ignorance).

**What people say** (South African Reconciliation Barometer, 2025; 2,006 interviews). Only **23%** say that they trust people of other races. The share who often or always *socialise* across racial lines is 23% among black, 46% among Coloured, 44% among Indian and 44% among white respondents. (With four in five South Africans black, the chances of meeting differ too.) And yet **76%** want a more united country, and 72% think it's possible. Asked what stands most in the way, most name *poverty and inequality* before racism.

**So**: contact *alone* will not do it. Where one side cleans the other's house, that's contact, and it isn't of equal status. Steve Biko's warning belongs here: integration in which one side always teaches and the other always learns isn't integration.

**In the consulting room.** Discrimination, above all when it's *chronic*, goes with more mental disorder (Moomal et al., 2009). Ask about it. Believe it. And mind that you don't turn a *wound* into a 'thinking error'.`},
 {h:"This week", kind:"pr", body:`1. **Count.** With whom did I eat this month? Who'd come if I had a birthday? No shame, only counting.
2. **Learn one name properly**: what it means, and the click if it has one.
3. **Learn to greet.** *Dumela. Sawubona. Molo. Goeiemôre.* And wait for the answer.
4. **Sit somewhere else**: in the lecture, at Mass.
5. **Do something together** that has nothing to do with race: a choir, a team, a house to paint.
6. When someone tells you how it was for him: *don't explain*. Say, 'Tell me more.'
7. When *you* put your foot in it, and you will: 'I'm sorry. Thank you for telling me.' Then carry on. Withdrawing out of embarrassment only puts the distance back.`},
 S("soc-prejudice", "Rash judgement", {h:"The Thomistic lens", body:`Aquinas deals with prejudice under **justice**, not under feelings. That's a great help. I needn't first *feel* warmly about you in order to owe you what's yours.

- **Rash judgement** wrongs a person even if I never say it aloud, since I hold him cheap *in my mind* without good reason (ST II-II q.60 a.3–4).
- **Respect of persons** sounds like a virtue and is a sin: giving someone something not for a reason that *makes him worthy of it* but because of *who he is*: rich, a relative, one of ours. He gives the example of a *professorship* (q.63 a.1).

The test is precise, and useful on any selection committee: *is this circumstance a reason for this good?* Being someone's son is a reason to inherit. It's no reason to be appointed.`})
],
theo:{h:"There is neither Jew nor Greek", body:`**The ground.** The Church teaches the equality of human beings not because they're equally clever, useful or good. They plainly aren't. It's because all have the same nature and origin, are made in God's image, are redeemed by the same sacrifice and called to the same happiness (CCC 1934). Hence every form of discrimination in fundamental rights on grounds of sex, race, colour, social condition, language or religion must be *curbed and eradicated* as contrary to God's design (1935).

**James** sees it happening *in church*. A man comes in with a gold ring, and another in shabby clothing. 'Sit thou here well,' they say to the first; to the other, 'Stand thou there.' *Do you not judge within yourselves, and are become judges of unjust thoughts?* (James 2:2–4). The apostle has observed a seating experiment.

**Peter** needed a vision three times and a visit to a Roman officer before he said, 'In very deed I perceive, that God is not a respecter of persons' (Acts 10:34). He'd spent three years with Jesus. *It can take that long.* And later he fell back, and stopped eating with Gentiles when certain people came to visit, 'fearing them'. Paul told him to his face (Galatians 2:11–12). The first pope had an out-group problem and was corrected in public. It's consoling.

**Our own history.** In July 1957 South Africa's Catholic bishops condemned the principle of apartheid as something 'intrinsically evil', and spoke of the *blasphemy* of attributing it to God. It was brave and early. Then came the part that makes it great. They admitted that segregation also marked many of the Church's *own* societies, schools, seminaries, convents and hospitals, and called it hypocrisy to condemn outside what one puts up with at home. It took a long time before it was put right, and it isn't finished. A repentance that starts at home is the only kind that is believed.

**Is it wrong to love my own people more?** No. Aquinas holds that we *should* love those closer to us more, in what pertains to that closeness (II-II q.26 a.7–8). Language, songs and graves are goods. *Piety* towards one's country is a virtue (II-II q.101 a.1). The line is crossed where love of my own needs somebody to look *down* on, or where I withhold from another what I *owe* him.

**The stranger.** The Old Law, he says, provided kindly for foreigners (I-II q.105 a.3): 'Thou shalt not molest a stranger, nor afflict him: for yourselves also were strangers' (Exodus 22:21). God tells them to *remember*. It's the same thing that worked at the door in the experiment.

**Enemies.** Must I *like* them? No. To love someone *as* an enemy, for the evil in him, would be perverse. What's required is that I don't *exclude* him from the love that I owe everyone, and that I be *ready* to help him if he needs it. To do more than is needed, to seek him out, belongs to perfection (II-II q.25 a.8).

**Reconciliation** isn't forgetting, and it isn't the victim's job alone. In the Church's own sacrament there are *contrition*, *confession*, *satisfaction*, and then peace. The Truth and Reconciliation Commission heard a great deal of the second. There was less of the third. Many still wait for it.

**'He is our peace, who hath made both one, and breaking down the middle wall of partition'** (Ephesians 2:14). Every Sunday people who'd never have invited one another go up in one queue and are given the same thing. It's the most integrated table in the country. What happens afterwards at the *tea* table is up to us.`,
 terms:[["Respect of persons (*acceptio personarum*)","Giving goods because of who someone is and not because of what is due (II-II q.63)."],["Human dignity","The worth of every person as image of God, redeemed and called to God (CCC 1934)."],["Piety","The virtue of honouring one's parents and country (II-II q.101)."],["Love of enemies","Not excluding them from the love owed to all, and being ready to help (II-II q.25 a.8)."],["Satisfaction","Making good the harm done, as part of reconciliation."]],
 read:"James 2:1–9; Acts 10; Galatians 2:11–14; ST II-II q.63 a.1; q.25 a.8; q.26 a.7–8; I-II q.105 a.3; CCC 1929–1938"},
terms:[["Stereotype, prejudice, discrimination","Belief, feeling, behaviour."],["Social identity theory","We seek a good identity by comparing our groups with others."],["Minimal group","A group formed on trivial grounds that still produces favouritism."],["Realistic conflict theory","Competition for scarce goods breeds hostility."],["Superordinate goal","One that groups can reach only together."],["Out-group homogeneity","'They're all alike.'"],["System justification","Defending the present order, even against one's own interest."],["Contact hypothesis","Contact reduces prejudice, best under equal status and cooperation."],["Informal resegregation","Sharing a space without mixing."]],
sources:A.lessons["soc-prejudice"].sources + `

Broockman, D. & Kalla, J. (2016) Durably reducing transphobia: a field experiment on door-to-door canvassing. *Science*, 352(6282), 220–224. doi:10.1126/science.aad9713.

Forscher, P.S. et al. (2019) A meta-analysis of procedures to change implicit measures. *Journal of Personality and Social Psychology*, 117(3), 522–559. doi:10.1037/pspa0000160.

Lefko-Everett, K. (2025) *SA Reconciliation Barometer: 2025 Report*. Cape Town: Institute for Justice and Reconciliation.

Mousa, S. (2020) Building social cohesion between Christians and Muslims through soccer in post-ISIS Iraq. *Science*, 369(6505), 866–870. doi:10.1126/science.abb3153.

Paluck, E.L., Porat, R., Clark, C.S. & Green, D.P. (2021) Prejudice reduction: progress and challenges. *Annual Review of Psychology*, 72, 533–560. doi:10.1146/annurev-psych-071620-030619.

Southern African Catholic Bishops' Conference (1957) *Statement on Apartheid*. Pretoria: SACBC.

Swart, H., Hewstone, M., Christ, O. & Voci, A. (2011) Affective mediators of intergroup contact: a three-wave longitudinal study in South Africa. *Journal of Personality and Social Psychology*, 101(6), 1221–1238. doi:10.1037/a0024450.`,
mem:{keys:[["Friends, not facts","Contact works through less anxiety and more empathy"],["76% light touch","Most prejudice research tests something short and measures at once"],["A sin with a polite name","Respect of persons: giving for who he is, not for what's due"]],
 cards:[["What are Allport's four conditions for good contact?","Equal status, common goals, cooperation, and support from authority."],["What did Tajfel's minimal groups show?","Mere division into groups is enough for people to favour their own."],["What did the study of South African pupils find (Swart et al., 2011)?","Cross-group friendship led over time to less anxiety, more empathy and better attitudes to the whole group."],["What does love of enemies strictly require, according to Aquinas?","Not excluding them from the love owed to all, and being ready to help in need (II-II q.25 a.8)."]]}});
});
