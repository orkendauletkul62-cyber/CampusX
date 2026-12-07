import type { Section, Topic } from '@/types';

// SECTION 6 — Cognitive Biases and Decision Errors (13 topics)
export const section6: Section = {
  id: 's6',
  title: 'Cognitive Biases and Decision Errors',
  shortTitle: 'Decision Errors',
  description:
    'The specific, predictable ways human judgment goes wrong — and the practical corrections that reduce their damage in real decisions.',
  direction: 'strategic-thinking',
  icon: 'alert-triangle',
  color: '#e0574f',
  order: 6,
  topicIds: [],
};

export const section6Topics: Topic[] = [
  {
    id: 's6-t1',
    sectionId: 's6',
    title: 'The Anchoring Effect',
    subtitle: 'The first number you see bends every judgment after it',
    order: 1,
    estMinutes: 13,
    difficulty: 'intro',
    objectives: [
      'Define the anchoring effect',
      'Explain why anchors influence estimates even when arbitrary',
      'Describe how to reduce the effect of anchors',
    ],
    explanation: [
      'The anchoring effect is the tendency to rely too heavily on the first piece of information offered (the "anchor") when making decisions. Kahneman and Tversky demonstrated it dramatically: when people were asked to spin a rigged wheel of fortune and then estimate the percentage of UN members from Africa, their answers shifted toward the number on the wheel — even though the wheel was clearly random.',
      'Anchoring works because we adjust from a starting value but adjust insufficiently. The anchor can be completely irrelevant -- a suggested price, a random number, an overheard figure -- and still pull the estimate. Even experts are not immune: in one study, experienced judges gave longer sentences when presented with a larger (random) dice roll, because the roll served as an anchor for the sentence.',
      'The effect is especially dangerous in negotiation and valuation, where the first offer or the "list price" sets the range of discussion. The standard mitigation is to anchor deliberately with your own well-reasoned number, and to consider the anchor\'s relevance explicitly before deciding -- asking "would my answer change if the anchor were different?"',
    ],
    concepts: [
      'Anchoring as insufficient adjustment from a starting value',
      'The arbitrary anchor: even random numbers matter',
      'Anchoring in negotiation and pricing',
      'The anchor as a self-serving reference point',
      'Debiasing: consider the opposite, and set your own anchor',
    ],
    examples: [
      'A real estate agent sets a listing price, and every offer is negotiated down from it -- the listing price anchors the whole market\'s perception of value.',
      'Retail "was $199, now $99" pricing works because the original price anchors your sense of value, making $99 feel like a bargain.',
    ],
    applications: [
      'In any negotiation, open with your own reasoned anchor, not the counterparty\'s',
      'Before accepting a price, ask what it would be if you had not seen the anchor',
      'When estimating, write down your independent estimate before hearing anyone else\'s',
    ],
    takeaways: [
      'Anchors pull estimates toward a starting value',
      'Even irrelevant anchors affect judgments, including experts\'',
      'Set your own anchor and question the given one',
    ],
    questions: [
      'What is the anchoring effect?',
      'Why do arbitrary numbers still act as anchors?',
      'How can you reduce anchoring in a negotiation?',
    ],
    check: [
      {
        q: 'The anchoring effect is the tendency to…',
        options: [
          'Rely too heavily on the first piece of information offered',
          'Ignore the first piece of information offered',
          'Always choose the middle option',
          'Never be influenced by price tags',
        ],
        answer: 0,
        explain: 'The anchoring effect is the tendency to rely too heavily on the first piece of information offered.',
      },
    ],
  },
  {
    id: 's6-t2',
    sectionId: 's6',
    title: 'The Availability Heuristic',
    subtitle: 'Vivid or recent examples feel more common than they are',
    order: 2,
    estMinutes: 11,
    difficulty: 'intro',
    objectives: [
      'Define the availability heuristic',
      'Explain why vivid or recent instances feel more probable',
      'Describe how to counteract the availability heuristic',
    ],
    explanation: [
      'The availability heuristic is a mental shortcut that relies on immediate examples that come to a given person\'s mind when evaluating a specific topic, method, concept, or decision. The easier it is to recall something, the more likely we perceive it as common or probable. This heuristic is efficient for quick judgments but systematically distorts our perception of frequency and risk.',
      'Psychologists Tversky and Kahneman showed that people judge the frequency of death causes by the ease with which examples come to mind. Americans overestimate the risk of dramatic but rare events (shark attacks, lightning strikes) and underestimate common but less vivid ones (stomach disease, stroke). Media coverage amplifies this: highly publicized events feel more frequent than they are.',
      'The heuristic becomes dangerous in high-stakes domains: fear of flying after a crash, fear of investing after a crash, or support for punitive policies after a highly publicized crime. Recognizing the heuristic is the first step to more accurate judgment.',
    ],
    concepts: [
      'Availability as ease-of-recall frequency estimation',
      'Vividness and media amplification',
      'Dramatic vs. common risks',
      'Base rate neglect',
      'Counteracting: deliberate base-rate checking',
    ],
    examples: [
      'After a high-profile airplane crash, people temporarily avoid flying even though commercial aviation remains extremely safe statistically.',
      'People overestimate the likelihood of winning the lottery after seeing a recent winner on the news, even though the odds are unchanged.',
    ],
    applications: [
      'When assessing risk, check base rates rather than relying on what comes to mind',
      'In health decisions, look at actual statistics rather than anecdotal stories',
      'In policy debates, demand evidence on actual frequencies rather than vivid anecdotes',
    ],
    takeaways: [
      'The availability heuristic makes vivid events feel more common than they are',
      'Media coverage dramatically amplifies this effect',
      'Base-rate awareness is the primary corrective',
    ],
    questions: [
      'What is the availability heuristic?',
      'Why do vivid events feel more probable?',
      'How can you check base rates in everyday decisions?',
    ],
    check: [
      {
        q: 'The availability heuristic makes people judge frequency based on…',
        options: [
          'Official statistics',
          'Ease of recall',
          'Expert opinion',
          'Historical data',
        ],
        answer: 1,
        explain: 'The availability heuristic estimates frequency by how easily examples come to mind.',
      },
    ],
  },
  {
    id: 's6-t3',
    sectionId: 's6',
    title: 'The Halo Effect',
    subtitle: 'One positive trait colors overall perception',
    order: 3,
    estMinutes: 11,
    difficulty: 'intermediate',
    objectives: [
      'Define the halo effect',
      'Explain how a single positive trait influences overall judgment',
      'Describe how to recognize and counteract the halo effect',
    ],
    explanation: [
      'The halo effect is a cognitive bias in which an observer\'s overall impression of a person, company, brand, or product is positively influenced by one trait -- particularly attractiveness, success, or likeability. When someone is strong in one area, we tend to unconsciously assume they are strong in unrelated areas as well, even when there is no logical connection.',
      'This bias operates across domains: a CEO who is charismatic may be assumed to be a good financial strategist; an attractive job candidate may be assumed to be more competent; a successful brand may be assumed to have higher product quality. The halo effect is the mirror of the horns effect (one negative trait coloring everything negatively).',
      'The halo effect is especially powerful in hiring, performance reviews, and marketing. The corrective is structured evaluation with clear criteria, blind reviews, and explicit consideration of whether the admired trait is relevant to the judgment at hand.',
    ],
    concepts: [
      'Halo effect vs. horns effect',
      'Attractiveness and competence association',
      'Success breeds assumed competence',
      'Structured evaluation as a corrective',
      'Blind review to reduce bias',
    ],
    examples: [
      'A politician who is articulate and well-groomed is assumed to be capable in unrelated policy areas',
      'A luxury brand\'s products are assumed to be higher quality, even when the quality gap is minimal',
      'Job candidates who went to prestigious universities are assumed to be better performers, even when performance data is lacking',
    ],
    applications: [
      'In hiring, use structured interviews with rubrics unrelated to appearance or prestige',
      'In performance reviews, evaluate competencies separately rather than holistically',
      'In product design, test assumptions about customer perceptions with actual user research',
    ],
    takeaways: [
      'One admired trait creates a "halo" that influences all other judgments',
      'The halo effect operates unconsciously in hiring, reviews, and marketing',
      'Structured evaluation with clear criteria is the primary corrective',
    ],
    questions: [
      'What is the halo effect and how does it operate?',
      'What is the horns effect?',
      'How can structured evaluation reduce the halo effect?',
    ],
    check: [
      {
        q: 'The halo effect occurs when…',
        options: [
          'One negative trait colors overall perception',
          'One positive trait colors overall perception',
          'Multiple traits are evaluated independently',
          'A person is judged only on their worst quality',
        ],
        answer: 1,
        explain: 'The halo effect is one positive trait influencing overall perception.',
      },
    ],
  },
  {
    id: 's6-t4',
    sectionId: 's6',
    title: 'The Framing Effect',
    subtitle: 'How choices are presented matters as much as the choices themselves',
    order: 4,
    estMinutes: 12,
    difficulty: 'intermediate',
    objectives: [
      'Define the framing effect',
      'Explain how the same choice framed differently can produce different decisions',
      'Describe how to make framing work for rather than against you',
    ],
    explanation: [
      'The framing effect is the cognitive bias where people decide on options based on whether the options are presented with positive or negative connotative wording. The same information can be framed in different ways -- as a loss or a gain, as a probability or a frequency -- and these different frames systematically affect choice, even when the underlying facts are identical.',
      'Tversky and Kahneman\'s classic experiment showed that when a medical treatment was framed as saving 200 out of 600 patients vs. killing 400 out of 600, significantly more people chose the "saving" frame even though the outcomes are identical. Framing matters because people are loss-averse: losses loom larger than equivalent gains. The implications are enormous in medicine, politics, marketing, and negotiation.',
      'Understanding the framing effect allows you to make choices based on facts rather than presentation. You can also use framing strategically: presenting your proposal as a gain rather than avoiding a loss, or presenting risks as frequencies rather than probabilities, can make it more persuasive.',
    ],
    concepts: [
      'Loss aversion and framing',
      'Gain vs. loss frames',
      'Probability vs. frequency framing',
      'Framing in negotiation and medicine',
      'Reframing to align with your goals',
    ],
    examples: [
      'A surgery described as having "90% survival rate" is more acceptable than one described as having "10% mortality rate," even though they are statistically identical.',
      'Political campaigns frame their opponent\'s record as "crimes" vs. "mistakes," and supporters respond very differently.',
    ],
    applications: [
      'In negotiations, frame your proposal as gains the other party achieves, not losses they avoid',
      'In health communication, use positive frames (survival rates) rather than negative frames (mortality rates)',
      'When making important decisions, restate the options in your own words to strip away the framing',
    ],
    takeaways: [
      'The same choice can produce different decisions depending on how it is framed',
      'People are loss-averse: losses loom larger than equivalent gains',
      'Reframing helps you make choices based on facts, not presentation',
    ],
    questions: [
      'What is the framing effect?',
      'How does loss aversion interact with framing?',
      'How can you make framing work for you in negotiations?',
    ],
    check: [
      {
        q: 'When a medical treatment is framed as saving lives vs. causing deaths, people…',
        options: [
          'Make the same choice regardless of frame',
          'Are more likely to choose the "saving" frame',
          'Are more likely to choose the "death" frame',
          'Ignore the frame entirely',
        ],
        answer: 1,
        explain: 'People are more likely to choose the "saving" frame due to loss aversion.',
      },
    ],
  },
  {
    id: 's6-t5',
    sectionId: 's6',
    title: 'The Self-Serving Bias',
    subtitle: 'We credit ourselves for success and circumstances for failure',
    order: 5,
    estMinutes: 12,
    difficulty: 'intermediate',
    objectives: [
      'Define the self-serving bias',
      'Explain how success and failure are attributed differently',
      'Describe the consequences and how to correct for it',
    ],
    explanation: [
      'The self-serving bias is the tendency to attribute positive outcomes to our own character or actions while attributing negative outcomes to external factors. When we succeed, we take personal credit; when we fail, we blame the market, the team, the economy, or bad luck. This bias protects self-esteem but systematically blocks learning from failure. In organizational settings, it manifests as leadership that takes credit for wins and scapegoats subordinates for losses, preventing the kind of honest post-mortem that could actually improve future performance.',
      'Psychologists demonstrate the self-serving bias across domains: students attribute good grades to ability and bad grades to easy teachers; athletes credit skill for wins and officiating for losses; investors credit skill for gains and market manipulation for losses. The bias is particularly strong when outcomes are uncertain and when the individual\'s ego is invested in the result. The corrective is structured evidence-based attribution, asking "what did I actually control, and what was outside my influence?"',
    ],
    concepts: [
      'Internal vs. external attribution',
      'Ego protection and self-enhancement',
      'The boundary conditions of the bias',
      'Structured evidence-based attribution',
      'The mirror: the fundamental attribution error',
    ],
    examples: [
      'A trader attributes a profitable year to skill and a losing year to an "irrational market," never examining the strategy itself.',
      'A student who gets an A credits their intelligence, but a C is blamed on the teacher\'s unfair grading -- the bias in action.',
    ],
    applications: [
      'In performance reviews, explicitly ask what each party contributed to the outcome',
      'In investment decision-making, maintain a trade journal that records not just P&L but the reasoning process',
      'In team retrospectives, use data on actual contributions rather than narrative recollections',
    ],
    takeaways: [
      'The self-serving bias credits ourselves for success and circumstances for failure',
      'It protects self-esteem but blocks learning from failure',
      'Structured evidence-based attribution is the corrective',
    ],
    questions: [
      'What is the self-serving bias?',
      'Why does it hurt learning?',
      'How can you correct for it?',
    ],
    check: [
      {
        q: 'The self-serving bias is the tendency to…',
        options: [
          'Attribute success internally and failure externally',
          'Attribute success externally and failure internally',
          'Blame oneself for everything',
          'Ignore outcomes entirely',
        ],
        answer: 0,
        explain: 'Self-serving bias credits internal factors for success and external factors for failure.',
      },
    ],
  },
  {
    id: 's6-t6',
    sectionId: 's6',
    title: 'The Bandwagon Effect',
    subtitle: 'We tend to believe and do what others are doing',
    order: 6,
    estMinutes: 11,
    difficulty: 'intro',
    objectives: [
      'Define the bandwagon effect',
      'Explain why social proof influences our beliefs and behaviors',
      'Describe how to resist the bandwagon effect',
    ],
    explanation: [
      'The bandwagon effect is the tendency to adopt beliefs, attitudes, or behaviors because many other people hold or perform them. It is a form of social proof: if everyone else is doing it, it must be correct (or at least worth trying). The effect is strongest when people are uncertain, when the behavior is visible, and when group identity is at stake. The bandwagon effect drives fashion trends, viral content, speculative bubbles, and mass political support -- and it can be harnessed for good or exploited for manipulation.',
      'Social psychology experiments show that people are dramatically more likely to agree with a majority opinion even when the majority is clearly wrong. The effect compounds: as more people join, each new person finds it easier to conform. In investing, the bandwagon effect fuels bubbles; in politics, it explains landslide victories built on shifting coalitions.',
    ],
    concepts: [
      'Social proof and conformity',
      'Uncertainty amplification',
      'Group identity and the bandwagon',
      'Bubbles and viral trends',
      'Resisting: independent evidence evaluation',
    ],
    examples: [
      'The dot-com bubble of the late 1990s: investors poured into any tech stock because everyone else was doing it.',
      'Political polls that show a candidate with momentum attracting yet more supporters, creating a "bandwagon" effect.',
    ],
    applications: [
      'In marketing, recognize that social proof is most effective when it is specific and credible, not just "everyone is doing it"',
      'In investing, beware of assets that have risen solely because of recent popularity',
      'In political analysis, look beyond headline polling to underlying coalition data',
    ],
    takeaways: [
      'The bandwagon effect makes us more likely to follow the crowd',
      'It is strongest under uncertainty and when group identity is involved',
      'Resistance requires independent evidence evaluation',
    ],
    questions: [
      'What is the bandwagon effect?',
      'Why does uncertainty amplify it?',
      'How can you resist following the crowd?',
    ],
    check: [
      {
        q: 'The bandwagon effect refers to the tendency to…',
        options: [
          'Avoid doing what others are doing',
          'Adopt beliefs or behaviors because many others hold them',
          'Judge others by their conformity',
          'Resist peer pressure',
        ],
        answer: 1,
        explain: 'The bandwagon effect is adopting beliefs or behaviors because many others hold them.',
      },
    ],
  },
  {
    id: 's6-t7',
    sectionId: 's6',
    title: 'Hindsight Bias',
    subtitle: 'I knew it all along -- even when I didn\'t',
    order: 7,
    estMinutes: 11,
    difficulty: 'intro',
    objectives: [
      'Define hindsight bias',
      'Explain why events feel predictable after they have occurred',
      'Describe how to guard against it',
    ],
    explanation: [
      'Hindsight bias (also known as the "I-knew-it-all-along" effect) is the inclination to see past events as having been predictable at the time they actually happened. After learning the outcome, people routinely inflate the likelihood that they would have predicted it, and they forget the uncertainty that surrounded the event beforehand. The bias operates because once we know the answer, the steps that led to it seem logical and inevitable -- a phenomenon psychologists call "creative reconstruction." Hindsight bias is dangerous because it distorts our learning: we walk away from experiences thinking we are better at prediction than we actually are, and we fail to appreciate the role of luck, uncertainty, and unknown unknowns in past outcomes.',
      'In one study, after learning the outcome of a judicial decision, participants routinely claimed the judge\'s reasoning was obvious -- even though at the time of the ruling, reasonable people could disagree. In business, hindsight bias leads teams to claim a strategy was "obvious" after it succeeds, discouraging the kind of rigorous pre-mortem analysis that could prevent future failures.',
    ],
    concepts: [
      'Creative reconstruction of the past',
      'Memory distortion and outcome dependence',
      'The "I-knew-it-all-along" effect',
      'Distorted self-assessment of prediction ability',
      'Pre-mortem as a corrective',
    ],
    examples: [
      'After a company\'s stock price crashes, analysts claim "it was obvious the model was flawed," even though few predicted it beforehand.',
      'In sports, fans routinely say "I knew that team would lose" after the final score, ignoring the pre-game uncertainty.',
    ],
    applications: [
      'In post-project reviews, document original predictions and assumptions before knowing the outcome',
      'In legal decision-making, require written deliberations before the verdict is known',
      'In strategy sessions, conduct "pre-mortems" -- imagine potential failures before they happen',
    ],
    takeaways: [
      'Hindsight bias makes past events seem more predictable than they were',
      'It distorts self-assessment of predictive ability',
      'Documenting pre-decision thinking is the primary corrective',
    ],
    questions: [
      'What is hindsight bias?',
      'Why do events feel predictable after they occur?',
      'How can you guard against it?',
    ],
    check: [
      {
        q: 'Hindsight bias makes people…',
        options: [
          'Underestimate how predictable past events were',
          'Overestimate how predictable past events were',
          'Remember their pre-decision uncertainty accurately',
          'Lose all confidence in their predictive ability',
        ],
        answer: 1,
        explain: 'Hindsight bias makes people overestimate how predictable past events were.',
      },
    ],
  },
  {
    id: 's6-t8',
    sectionId: 's6',
    title: 'The Sunk Cost Fallacy',
    subtitle: 'We continue investing in losing propositions',
    order: 8,
    estMinutes: 12,
    difficulty: 'intermediate',
    objectives: [
      'Define the sunk cost fallacy',
      'Explain why we continue investing in losing propositions',
      'Describe how to make rational abandonment decisions',
    ],
    explanation: [
      'The sunk cost fallacy is the tendency to continue investing in a losing proposition because of the resources already committed -- time, money, effort, reputation -- even when future returns no longer justify it. The fallacy arises because people treat sunk costs (costs that cannot be recovered) as if they were relevant to future decisions, when in fact they are gone regardless of what is done next. The rational approach is to evaluate only forward-looking costs and benefits, ignoring what has already been spent. The fallacy is particularly powerful when public commitment is involved: no one wants to "waste" the investment already made, even when the wisest course is to cut losses and redirect resources.',
      'Classic examples include continuing to repair an old car when the repair cost exceeds the car\'s value, sticking with a failing business project because millions have already been spent, or staying in an unsatisfying relationship because of years invested. The corrective is to ask, "if I were starting fresh today, with no prior investment, would I still do this?" -- and then honestly answer.',
    ],
    concepts: [
      'Sunk costs vs. relevant costs',
      'Loss aversion and commitment',
      'The "fresh start" frame',
      'Escalation of commitment',
      'Rational abandonment as a skill',
    ],
    examples: [
      'A small business owner pours additional capital into a product line that has consistently lost money for two years, because "we\'ve already invested so much."',
      'A moviegoer sits through a terrible film to the end because they already paid for the ticket.',
    ],
    applications: [
      'In business, evaluate projects on their projected future returns, not cumulative spending to date',
      'In personal finance, distinguish between costs already spent and costs you are about to incur',
      'In relationships, assess whether the future is promising regardless of the past',
    ],
    takeaways: [
      'Sunk costs are unrecoverable and should not drive future decisions',
      'The fallacy is particularly strong when public commitment is involved',
      'Ask "if I were starting fresh today" to expose the fallacy',
    ],
    questions: [
      'What is the sunk cost fallacy?',
      'Why do we continue investing in losing propositions?',
      'How can you make rational abandonment decisions?',
    ],
    check: [
      {
        q: 'The sunk cost fallacy is the tendency to…',
        options: [
          'Underestimate future costs',
          'Continue investing in losing propositions because of prior investment',
          'Overestimate future benefits',
          'Ignore opportunity costs',
        ],
        answer: 1,
        explain: 'Sunk cost fallacy continues investment because of prior, unrecoverable costs.',
      },
    ],
  },
  {
    id: 's6-t9',
    sectionId: 's6',
    title: 'The Negativity Bias',
    subtitle: 'Bad experiences loom larger than good ones',
    order: 9,
    estMinutes: 10,
    difficulty: 'intro',
    objectives: [
      'Define the negativity bias',
      'Explain why negative experiences outweigh positive ones',
      'Describe how to balance the negativity bias',
    ],
    explanation: [
      'The negativity bias is the tendency to give more weight to negative experiences, information, or evaluations than positive ones of equivalent intensity. Evolutionarily, this made sense: for our ancestors, missing a positive opportunity (a rare fruit) was less costly than missing a negative threat (a predator). In modern life, the bias means that a single critical review outweighs dozens of positive ones, a single financial loss stings more than an equivalent gain feels good, and news media leads with fear and conflict rather than progress and cooperation. Recognizing the bias allows you to give positive feedback and successes their due weight, and to not let a single negative event color your overall assessment.',
      'Roy Baumeister\'s research found that bad is stronger than good: across dozens of studies, negative events typically have two to four times the impact of equivalent positive events. The bias operates at individual, relationship, and societal levels -- from couple\'s therapy to international diplomacy.',
    ],
    concepts: [
      'Evolutionary threat detection',
      'Bad is stronger than good (2-4x impact)',
      'Individual, relational, and societal levels',
      'Positive offsetting',
      'Mindful balancing',
    ],
    examples: [
      'A restaurant with 100 five-star reviews and one one-star review has its overall rating disproportionately affected by the single negative.',
      'In negotiations, a single "no" or criticism can outweigh multiple "yes"es and agreements.',
    ],
    applications: [
      'In performance management, balance critical feedback with explicit positive recognition',
      'In relationships, consciously catalog positive interactions to counter the natural negative skew',
      'In media consumption, intentionally seek out positive and solutions-focused sources',
    ],
    takeaways: [
      'Bad experiences loom larger than good ones of equivalent intensity',
      'The bias operates at individual, relationship, and societal levels',
      'Conscious balancing and positive offsetting counteracts the skew',
    ],
    questions: [
      'What is the negativity bias?',
      'Why do bad experiences outweigh good ones?',
      'How can you balance the negativity bias?',
    ],
    check: [
      {
        q: 'The negativity bias means that…',
        options: [
          'Good experiences outweigh bad ones',
          'Bad experiences have 2-4x the impact of equivalent good ones',
          'Negative information is ignored',
          'Positive experiences are remembered better',
        ],
        answer: 1,
        explain: 'Bad is typically 2-4x stronger in impact than equivalent good experiences.',
      },
    ],
  },
  {
    id: 's6-t10',
    sectionId: 's6',
    title: 'The Overconfidence Effect',
    subtitle: 'We overestimate our own accuracy and ability',
    order: 10,
    estMinutes: 12,
    difficulty: 'intermediate',
    objectives: [
      'Define the overconfidence effect',
      'Explain why people overestimate their knowledge, skill, and prediction accuracy',
      'Describe the three forms of overconfidence and how to correct each',
    ],
    explanation: [
      'The overconfidence effect is the pervasive tendency to overestimate our own accuracy, skill, or the precision of our predictions. It manifests in three distinct forms: (1) overestimation -- believing we are better at something than we actually are; (2) overplacement -- believing we are better than others; and (3) overprecision -- being too sure our specific estimates are correct. The effect is remarkably robust: in study after study, the majority of people rate themselves above average on virtually every trait, from driving skill to leadership ability -- a statistical impossibility. Overconfidence leads to excessive risk-taking, inadequate preparation, and failure to build safeguards. The corrective is calibrated Forecasting: track predictions and outcomes, seek disconfirming evidence, and explicitly quantify uncertainty rather than expressing certainty.',
    ],
    concepts: [
      'Overestimation, overplacement, and overprecision',
      'The above-average effect',
      'Domain-specificity of overconfidence',
      'Calibrated forecasting',
      'Seeking disconfirming evidence',
    ],
    examples: [
      '84% of French drivers rate themselves as above-average in skill -- a statistical average.',
      'Investors who trade frequently earned lower returns than passive investors, yet each believed their strategy was superior.',
    ],
    applications: [
      'In forecasting, always specify confidence intervals rather than point estimates',
      'In hiring, use structured assessments rather than "gut feel"',
      'In strategy planning, assume your key assumptions are wrong and plan for that',
    ],
    takeaways: [
      'The majority of people rate themselves above average on virtually every trait',
      'Overconfidence leads to excessive risk-taking and inadequate preparation',
      'Calibrated forecasting and disconfirmation are the primary correctives',
    ],
    questions: [
      'What is the overconfidence effect?',
      'What are its three forms?',
      'How can you correct for it?',
    ],
    check: [
      {
        q: 'The overconfidence effect involves…',
        options: [
          'Underestimating our own abilities',
          'Overestimating our own abilities',
          'Accurately assessing our abilities',
          'Delegating our decisions to others',
        ],
        answer: 1,
        explain: 'Overconfidence is the pervasive tendency to overestimate our own accuracy, skill, or the precision of our predictions.',
      },
    ],
  },
  {
    id: 's6-t11',
    sectionId: 's6',
    title: 'The Negotiator\'s Dilemma',
    subtitle: 'Cooperation vs. competition in resource allocation',
    order: 11,
    estMinutes: 13,
    difficulty: 'advanced',
    objectives: [
      'Define the negotiator\'s dilemma',
      'Explain the tension between claiming value and creating value',
      'Describe strategies that expand the pie while protecting interests',
    ],
    explanation: [
      'The negotiator\'s dilemma is the tension between claiming as much value as possible for oneself (competitive/claiming value) and working with the counterparty to create more total value (cooperative/creating value). Pure competition tends to produce a larger pie but a smaller share for each side; pure cooperation can expand the pie but risks giving away too much. The most effective negotiators balance both: they prepare thoroughly to identify trade-offs the counterparty values less, they ask exploratory questions to uncover hidden interests, and they make strategic concessions on low-priority issues in exchange for high-priority gains. The key insight is that most negotiations are not zero-sum -- there are usually combinations of issues where each side can win, if both are willing to explore beyond their opening positions.',
    ],
    concepts: [
      'Claiming value vs. creating value',
      'Integrative negotiation',
      'Trade-offs and logrolling',
      'BATNA and reservation price',
      'Anchoring and information asymmetry',
    ],
    examples: [
      'A salary negotiation where the employer values flexible hours more than the salary increase, and the candidate values the salary more -- both can win by trading across these preferences.',
      'A merger discussion where one company has complementary technology and the other has complementary market access -- each gives up less than they gain.',
    ],
    applications: [
      'In any negotiation, prepare a list of the counterparty\'s likely priorities before the session',
      'Use logrolling -- trading across issues where each side has different valuations',
      'Always know your BATNA (best alternative to a negotiated agreement)',
    ],
    takeaways: [
      'The negotiator\'s dilemma is claiming value vs. creating value',
      'Integrative negotiation expands the pie for both sides',
      'Know the counterparty\'s priorities and trade across them',
    ],
    questions: [
      'What is the negotiator\'s dilemma?',
      'What is logrolling?',
      'Why is knowing your BATNA essential?',
    ],
    check: [
      {
        q: 'The negotiator\'s dilemma centers on…',
        options: [
          'Whether to compete or cooperate',
          'How to maximize individual profit',
          'The optimal time to walk away',
          'The best opening offer',
        ],
        answer: 0,
        explain: 'The dilemma is the tension between claiming value and creating value.',
      },
    ],
  },
  {
    id: 's6-t12',
    sectionId: 's6',
    title: 'Choice Overload',
    subtitle: 'More options paralyze decision-making',
    order: 12,
    estMinutes: 11,
    difficulty: 'intermediate',
    objectives: [
      'Define choice overload',
      'Explain why too many options reduce satisfaction and increase abandonment',
      'Describe how to design choices that facilitate rather than frustrate',
    ],
    explanation: [
      'Choice overload occurs when the number of available options exceeds the decision-maker\'s ability to evaluate them effectively. While conventional wisdom holds that more choice is always better (the "paradox of choice"), research consistently shows that beyond a certain threshold -- typically 6 to 10 meaningful options -- additional choices decrease the likelihood of choice, increase decision difficulty, and reduce post-decision satisfaction. The effect occurs because each additional option requires evaluation, comparison, and the anticipation of regret if a better unchosen option exists. The corrective is to reduce the viable set, use decision aids, or employ heuristics such as "good enough" rather than "optimal."',
      'A classic study found that shoppers offered 24 varieties of jam were much less likely to purchase than those offered 6 varieties -- even though the 24-jam group said they would be happier with more choice. The effect replicates across domains from 401(k) plans to consumer electronics. The bias is particularly strong when options are complex, when the decision has lasting consequences, and when the decision-maker feels responsible for the "perfect" choice.',
    ],
    concepts: [
      'The paradox of choice',
      'Evaluation complexity',
      'Anticipated regret',
      'Choice architecture and design',
      'Heuristics: "good enough" vs. "optimal"',
    ],
    examples: [
      'A 401(k) plan with 50+ investment funds has significantly lower participation rates than one with 5–10 thoughtfully curated options.',
      'A consumer electronics store with 200 TV models sees lower sales than one with 8 clearly differentiated models.',
    ],
    applications: [
      'In product design, curate the choice set and highlight the best-fit options',
      'In hiring, present a shortlist of 3–5 strong candidates rather than two dozen',
      'In investing, limit the mutual fund selection to a focused, high-quality lineup',
    ],
    takeaways: [
      'More choices do not always mean better choices',
      'Beyond 6–10 meaningful options, decision rates drop and satisfaction declines',
      'Curating the choice set and using decision aids facilitates better choices',
    ],
    questions: [
      'What is choice overload?',
      'Why does too much choice reduce satisfaction?',
      'How can you design choices that facilitate decision-making?',
    ],
    check: [
      {
        q: 'Choice overload is most likely when…',
        options: [
          'There are only 2–3 options',
          'There are 6–10 meaningful options',
          'There are more than 10 meaningful options',
          'The options are very simple',
        ],
        answer: 2,
        explain: 'Beyond 6–10 meaningful options, decision rates drop and satisfaction declines.',
      },
    ],
  },
  {
    id: 's6-t13',
    sectionId: 's6',
    title: 'The Peak-End Rule',
    subtitle: 'We judge experiences by their peak and end, not the average',
    order: 13,
    estMinutes: 10,
    difficulty: 'intermediate',
    objectives: [
      'Define the peak-end rule',
      'Explain why we judge past experiences by their peak and end rather than the average',
      'Describe how to apply the peak-end rule in experience design',
    ],
    explanation: [
      'The peak-end rule is the tendency to judge a past experience primarily by its most intense point (the "peak") and its end, rather than by the total average or cumulative duration. This happens because our remembering self evaluates experiences through these two lenses, while our experiencing self lives through the entire duration. The rule has profound implications for experience design: a long vacation with one spectacular day and a stressful last day is remembered more favorably than a moderately pleasant vacation of the same length with no extreme peaks or a bad ending.',
      'Nobel laureate Daniel Kahneman and colleagues demonstrated this with colonoscopy patients: a longer procedure with a less painful final minute was remembered more favorably than a shorter one with a painful final minute. The implications span vacations, customer service encounters, medical procedures, and product design. By engineering memorable peaks and pleasant endings, you can shape how experiences are remembered -- even if the total duration or average quality remains the same.',
    ],
    concepts: [
      'Peak and end as the two evaluation dimensions',
      'Remembering self vs. experiencing self',
      'Duration neglect',
      'Engineering peaks and endings',
      'The remembered vs. lived experience gap',
    ],
    examples: [
      'A 2-week vacation with one spectacular day and a stressful final day at the airport is remembered more fondly than a consistently pleasant 2-week vacation.',
      'A colonoscopy that is longer but has a less painful final minute is remembered more favorably than a shorter one with a painful final minute.',
    ],
    applications: [
      'In product design, create a strong positive peak (aha moment, major breakthrough) and a smooth, pleasant finish',
      'In customer service, ensure the final interaction is positive even if the issue took time to resolve',
      'In event planning, end with a positive note rather than letting the event peter out',
    ],
    takeaways: [
      'We judge experiences by their peak and end, not the average',
      'Duration is often neglected in favor of peak and end',
      'Engineering memorable peaks and pleasant endings shapes how experiences are remembered',
    ],
    questions: [
      'What is the peak-end rule?',
      'Why do we judge experiences this way?',
      'How can you apply it in experience design?',
    ],
    check: [
      {
        q: 'According to the peak-end rule, we judge past experiences by…',
        options: [
          'Their total average across the duration',
          'Their most intense point and their end',
          'Their longest continuous segment',
          'Their earliest and latest moments',
        ],
        answer: 1,
        explain: 'We judge by their most intense point (peak) and their end.',
      },
    ],
  },
];