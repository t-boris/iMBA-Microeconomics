// Module 8: Market Failures - Exam Questions
// 100 questions: 30 Easy (30%), 50 Medium (50%), 20 Hard (20%)

import type { QuizQuestion } from '../../components/QuizModal';

export const marketFailuresQuestions: QuizQuestion[] = [
  // ==================== EASY QUESTIONS (1-30) ====================
  {
    id: 1,
    question: "What is a market failure?",
    options: [
      "When a company goes bankrupt",
      "When a market does not reach the efficient allocation without intervention",
      "When prices are too high",
      "When there are too many sellers"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A market failure occurs when the free market fails to allocate resources efficiently, meaning the outcome differs from the social optimum. This can happen due to information problems, externalities, or market power.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 2,
    question: "What is asymmetric information?",
    options: [
      "When everyone has the same information",
      "When some market participants have more or better information than others",
      "When information is free",
      "When the government controls information"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Asymmetric information occurs when some parties in a transaction have more or better information than others. This can lead to market failures like adverse selection and the lemons problem.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 3,
    question: "What is the Winner's Curse?",
    options: [
      "Winning a prize you didn't want",
      "The tendency for auction winners to overpay because winning signals over-optimism",
      "A curse on lottery winners",
      "When the best player loses"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The Winner's Curse occurs in auctions for items with uncertain value. The winner is often the most optimistic bidder, meaning winning itself is bad news - it suggests you overestimated the item's true value.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 4,
    question: "What is adverse selection?",
    options: [
      "Selecting the wrong product at a store",
      "When high-risk participants are more likely to participate at a given price",
      "A type of investment strategy",
      "Choosing between competing products"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Adverse selection occurs when one party in a transaction has private information that affects their decision to participate. In insurance, high-risk individuals are more likely to buy coverage at pooled prices.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 5,
    question: "What is an externality?",
    options: [
      "A cost or benefit imposed on others not reflected in the decision-maker's private costs/benefits",
      "An external consultant",
      "A foreign market",
      "An outside investor"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "An externality is a cost or benefit that affects parties who did not choose to incur it. Externalities can be positive (benefits to others) or negative (costs to others), and they cause market inefficiency.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 6,
    question: "What is a positive externality?",
    options: [
      "A good thing that happens by accident",
      "An external benefit on others not priced into the decision",
      "A profitable business deal",
      "A positive attitude"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A positive externality occurs when an action creates benefits for third parties who don't pay for them. Examples include education (benefits employers and society) and vaccinations (protects others through herd immunity).",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 7,
    question: "What is a negative externality?",
    options: [
      "A failed business venture",
      "An external cost on others not priced into the decision",
      "A pessimistic outlook",
      "A bad review"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A negative externality occurs when an action imposes costs on third parties who aren't compensated. Examples include pollution, noise, and traffic congestion. The decision-maker doesn't bear the full cost of their action.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 8,
    question: "What is the 'market for lemons'?",
    options: [
      "A fruit market",
      "A market where quality uncertainty drives good products out",
      "A market for used cars only",
      "A market with many sellers"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The 'market for lemons' is George Akerlof's model showing how asymmetric information about quality can cause good products to exit the market, leaving only 'lemons' (bad products). It was groundbreaking work that won a Nobel Prize.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 9,
    question: "What is cap-and-trade?",
    options: [
      "A type of baseball hat",
      "A system that sets total emissions cap and allows trading of permits",
      "A trade agreement between countries",
      "A stock market strategy"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Cap-and-trade is a market-based approach to controlling pollution. The government sets a cap on total emissions and issues permits. Firms can trade permits, ensuring emissions reductions happen where they're cheapest.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 10,
    question: "What causes externalities to arise?",
    options: [
      "Too many firms in the market",
      "Lack of well-defined property rights",
      "High taxes",
      "Perfect competition"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Externalities often arise when property rights are not well-defined or enforceable. If no one 'owns' clean air or water, polluters can use these resources for free, imposing costs on others.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 11,
    question: "What does MSB stand for in economics?",
    options: [
      "Maximum Social Budget",
      "Marginal Social Benefit",
      "Market Supply Balance",
      "Minimum Standard Budget"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "MSB stands for Marginal Social Benefit - the total benefit to society from producing one more unit. It equals the private benefit plus any external benefits: MSB = MPB + External Benefit.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 12,
    question: "What does MSC stand for in economics?",
    options: [
      "Market Supply Curve",
      "Marginal Social Cost",
      "Maximum Sales Cost",
      "Minimum Standard Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "MSC stands for Marginal Social Cost - the total cost to society from producing one more unit. It equals the private cost plus any external costs: MSC = MPC + External Cost (e.g., pollution).",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 13,
    question: "What is curbside depreciation?",
    options: [
      "When cars lose value from being parked outside",
      "The immediate drop in a new car's resale value due to information asymmetry",
      "Damage from hitting a curb",
      "Property value decline near roads"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Curbside depreciation refers to the immediate and significant drop in a new car's resale value once it leaves the dealership lot. This occurs because buyers suspect sellers may know something bad about the car's quality.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 14,
    question: "Education creates positive externalities because:",
    options: [
      "Schools are expensive",
      "Educated workers benefit employers and society, not just themselves",
      "Teachers earn high salaries",
      "Students pay tuition"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Education creates positive externalities because the benefits extend beyond the individual being educated. Society benefits from a more productive workforce, lower crime rates, better civic participation, and innovation.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 15,
    question: "What is 'internalizing the externality'?",
    options: [
      "Keeping costs secret",
      "Making the decision-maker face the external cost or benefit",
      "Hiring internal staff",
      "Reducing company size"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Internalizing an externality means making decision-makers face the full social costs or benefits of their actions. This can be done through taxes (for negative externalities), subsidies (for positive ones), or cap-and-trade systems.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 16,
    question: "What is a 'lemon' in the context of market failures?",
    options: [
      "A citrus fruit",
      "A defective or low-quality product",
      "A profitable investment",
      "A type of auction"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In economics, a 'lemon' refers to a defective or low-quality product, particularly used cars. The term comes from Akerlof's famous paper on asymmetric information.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 17,
    question: "Factory pollution is an example of:",
    options: [
      "A positive externality",
      "A negative externality",
      "Perfect competition",
      "A public good"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Factory pollution is a classic negative externality - the factory imposes costs on others (health damage, environmental degradation) that it doesn't pay for in its production decisions.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 18,
    question: "What does MPB stand for?",
    options: [
      "Maximum Possible Benefit",
      "Marginal Private Benefit",
      "Market Price Balance",
      "Minimum Production Budget"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "MPB stands for Marginal Private Benefit - the additional benefit the decision-maker receives from consuming one more unit. This is what drives individual consumer choices.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 19,
    question: "What does MPC stand for?",
    options: [
      "Maximum Production Cost",
      "Marginal Private Cost",
      "Market Price Control",
      "Minimum Price Ceiling"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "MPC stands for Marginal Private Cost - the additional cost the producer incurs from producing one more unit. This is what drives individual firm decisions.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 20,
    question: "What is a Pigouvian tax?",
    options: [
      "A tax named after a famous pig farmer",
      "A tax designed to correct a negative externality",
      "A tax on foreign goods",
      "A tax on luxury items"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A Pigouvian tax (named after economist Arthur Pigou) is a tax designed to correct negative externalities by making polluters pay the social cost of their actions.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 21,
    question: "Research and development creates positive externalities because:",
    options: [
      "Research is expensive",
      "Knowledge spillovers benefit other firms and society",
      "Researchers earn high salaries",
      "Equipment costs a lot"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "R&D creates positive externalities through knowledge spillovers - other firms can learn from and build upon innovations, and society benefits from technological progress.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 22,
    question: "In a common-value auction, the item being sold has:",
    options: [
      "Different values to different bidders",
      "The same true value to all bidders, but estimates differ",
      "No value to anyone",
      "A fixed government price"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In a common-value auction, the item has the same true value to all bidders (like oil in the ground), but bidders have different estimates of what that value is due to uncertainty.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 23,
    question: "What is a pollution permit?",
    options: [
      "Permission to buy a car",
      "A license allowing a firm to emit a certain amount of pollution",
      "A tax receipt",
      "A building permit"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A pollution permit (or emission allowance) is a license that allows the holder to emit a specified quantity of pollutant. In cap-and-trade systems, these permits can be bought and sold.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 24,
    question: "The lemons problem was first described by:",
    options: [
      "Adam Smith",
      "George Akerlof",
      "John Nash",
      "Milton Friedman"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "George Akerlof described the lemons problem in his famous 1970 paper 'The Market for Lemons: Quality Uncertainty and the Market Mechanism.'",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 25,
    question: "Traffic congestion is an example of:",
    options: [
      "A positive externality",
      "A negative externality",
      "Perfect competition",
      "A public good"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Traffic congestion is a negative externality - each additional driver imposes costs on others (delays, fuel waste) that they don't consider when deciding to drive.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 26,
    question: "Insurance companies use 'underwriting' to:",
    options: [
      "Write insurance policies by hand",
      "Assess and classify risk levels of applicants",
      "Advertise their products",
      "Pay out claims"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Underwriting is the process insurance companies use to evaluate applicants' risk levels. This helps them price policies appropriately and reduce adverse selection.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 27,
    question: "A sealed-bid auction means:",
    options: [
      "The auction is held in a sealed room",
      "Bidders submit bids without seeing others' bids",
      "Only sealed products are sold",
      "The winner is kept secret"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In a sealed-bid auction, bidders submit their bids privately without seeing other bids. This is common in government contracts and oil lease auctions.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 28,
    question: "A subsidy is typically used to address:",
    options: [
      "Negative externalities (to reduce them)",
      "Positive externalities (to increase production)",
      "Monopoly power",
      "Inflation"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Subsidies are used to encourage more production of goods with positive externalities. By lowering the cost to producers or consumers, output increases toward the social optimum.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 29,
    question: "What makes information 'asymmetric' in a market?",
    options: [
      "Information is expensive",
      "One party has more information than the other",
      "Information is symmetric and equal",
      "Information is publicly available"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Information is asymmetric when one party in a transaction has more or better information than another. For example, a used car seller knows more about the car than the buyer.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 30,
    question: "The 'death spiral' in insurance refers to:",
    options: [
      "Insurance companies dying",
      "A cycle where premiums rise, healthy people leave, costs rise, premiums rise further",
      "Dangerous insurance products",
      "Insurance fraud"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The insurance death spiral is a vicious cycle: premium increases cause healthier people to drop coverage, which raises average costs, which forces further premium increases, until the market collapses.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },

  // ==================== MEDIUM QUESTIONS (31-80) ====================
  {
    id: 31,
    question: "In a sealed-bid auction with uncertain asset value, what should a strategic bidder do?",
    options: [
      "Bid exactly their estimate of value",
      "Bid above their estimate to ensure winning",
      "Shade their bid down to account for the winner's curse",
      "Always bid the maximum amount"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Strategic bidders should shade their bids down because winning provides information - if you won, you likely had the highest estimate, suggesting you may have overestimated. The optimal bid accounts for E[Value | Win] being less than your standalone estimate.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 32,
    question: "In the market for lemons, what happens when buyers offer the average market value?",
    options: [
      "All sellers accept the offer",
      "Good car sellers reject (need more) while bad car sellers accept",
      "Only good car sellers accept",
      "No one accepts the offer"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "When buyers offer the average value, sellers of good cars (worth more than average) reject because the price is too low, while sellers of lemons (worth less than average) happily accept. This drives good products out of the market.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 33,
    question: "What is the adverse selection 'death spiral' mechanism in insurance?",
    options: [
      "Insurance companies going bankrupt suddenly",
      "Premium increases cause healthy people to leave, raising average cost, raising premiums further",
      "Insurance fraud increasing over time",
      "Government over-regulation of insurance markets"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The death spiral occurs when: premium rises → healthiest people drop out → average risk in pool increases → premium must rise further → more healthy people leave → repeat until market collapses.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 34,
    question: "With a positive externality, the market produces:",
    options: [
      "Too much relative to the social optimum",
      "Too little relative to the social optimum",
      "Exactly the right amount",
      "Zero output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With positive externalities, MSB > MPB. The market equilibrium (where MPB = MPC) produces less than the social optimum (where MSB = MPC). Private decision-makers ignore external benefits.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 35,
    question: "With a negative externality, the market produces:",
    options: [
      "Too much relative to the social optimum",
      "Too little relative to the social optimum",
      "Exactly the right amount",
      "Zero output"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With negative externalities, MSC > MPC. The market equilibrium (where MPB = MPC) produces more than the social optimum (where MPB = MSC). Private decision-makers ignore external costs.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 36,
    question: "The Individual Mandate in the Affordable Care Act was designed to:",
    options: [
      "Lower insurance company profits",
      "Prevent healthy people from leaving the insurance pool",
      "Increase healthcare costs",
      "Reduce the number of hospitals"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Individual Mandate required everyone to have insurance (or pay a penalty). This prevents the adverse selection death spiral by keeping healthy people in the pool, balancing out high-risk individuals.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 37,
    question: "Why did the Cuyahoga River catching fire in the 1960s-70s represent market failure?",
    options: [
      "Fire insurance was too expensive",
      "Property rights to clean water weren't defined, so pollution was 'free'",
      "There weren't enough firefighters",
      "The river was privately owned"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Cuyahoga River fires exemplified market failure from unpriced externalities. No one 'owned' the river, so factories could dump waste for free. The social cost of pollution wasn't borne by polluters.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 38,
    question: "What is the socially optimal output level for a good with positive externalities?",
    options: [
      "Where MPB = MPC (market equilibrium)",
      "Where MSB = MPC",
      "Where MSB = MSC",
      "Where MPB = MSC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The social optimum is where Marginal Social Benefit equals Marginal Private Cost (MSB = MPC). Since MSB > MPB with positive externalities, this is more output than the market provides.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 39,
    question: "What is the socially optimal output level for a good with negative externalities?",
    options: [
      "Where MPB = MPC (market equilibrium)",
      "Where MSB = MPC",
      "Where MPB = MSC",
      "Where MSC = 0"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The social optimum is where Marginal Private Benefit equals Marginal Social Cost (MPB = MSC). Since MSC > MPC with negative externalities, this is less output than the market provides.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 40,
    question: "Solutions to the lemons problem include: (Select all that apply)",
    options: [
      "Warranties from sellers",
      "Third-party certification",
      "Reputation and repeat business",
      "Eliminating all used car sales",
      "Government price controls"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "Market solutions to the lemons problem include: warranties (signal quality), certification (reduce information asymmetry), and reputation (incentivize quality). Price controls don't address the information problem.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 41,
    question: "In cap-and-trade, who ends up reducing emissions?",
    options: [
      "All firms equally",
      "Only the largest firms",
      "Firms with the lowest abatement costs",
      "Only government facilities"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In cap-and-trade, firms with low abatement costs reduce emissions and sell permits to firms with high abatement costs. This achieves the environmental goal at minimum total cost to society.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 42,
    question: "The optimal Pigouvian tax for a negative externality equals:",
    options: [
      "The total pollution damage",
      "The marginal external cost at the optimal output",
      "The firm's total profit",
      "The market price"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A Pigouvian tax should equal the marginal external cost (the external cost of one more unit). This makes firms 'see' the full social cost and naturally reduces output to the socially optimal level.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 43,
    question: "Why might more bidders in an auction increase the winner's curse?",
    options: [
      "More bidders mean lower prices",
      "The winning bid is more likely to be an extreme overestimate",
      "More bidders reduce competition",
      "Bidders can collude more easily"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With more bidders, the winning bid (the maximum) is more likely to be from someone who significantly overestimated the value. More bidders means the distribution's right tail (most optimistic estimate) wins.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 44,
    question: "What is the deadweight loss from a positive externality?",
    options: [
      "The triangle between MSB and MPC from market Q to optimal Q",
      "Total consumer surplus",
      "Total producer surplus",
      "Zero, positive externalities have no DWL"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "DWL from positive externalities is the triangle between MSB and MPC from Q_market to Q_optimal. This represents the social value of units that should be produced but aren't.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 45,
    question: "What is the deadweight loss from a negative externality?",
    options: [
      "The triangle between MSC and MPB from optimal Q to market Q",
      "Total pollution damage",
      "Total firm profits",
      "Zero, markets are efficient"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "DWL from negative externalities is the triangle between MSC and MPB from Q_optimal to Q_market. This represents the social cost of units that shouldn't be produced but are.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 46,
    question: "George Akerlof won the Nobel Prize for his work on:",
    options: [
      "Monetary policy",
      "Market for lemons and asymmetric information",
      "International trade",
      "Game theory"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "George Akerlof won the 2001 Nobel Prize in Economics for his analysis of markets with asymmetric information, particularly his famous 'Market for Lemons' paper showing how quality uncertainty can collapse markets.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 47,
    question: "The US Acid Rain Program (SO2 cap-and-trade) was successful because:",
    options: [
      "It banned all pollution",
      "It achieved emission reductions at much lower cost than traditional regulation",
      "It increased government revenue",
      "It eliminated all coal plants"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The 1990s SO2 cap-and-trade program reduced emissions by 50% at 75-90% lower cost than traditional command-and-control regulation would have. It let firms find the cheapest way to reduce pollution.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 48,
    question: "Why is insider trading economically harmful beyond fairness concerns?",
    options: [
      "It increases stock prices",
      "It reduces market liquidity because uninformed traders fear being exploited",
      "It creates too much competition",
      "It lowers company profits"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Insider trading reduces market efficiency because uninformed traders, fearing exploitation, demand larger bid-ask spreads or withdraw from the market entirely. This reduces liquidity and price discovery.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 49,
    question: "In the winner's curse formula E[Value|Win] < Your estimate, winning provides:",
    options: [
      "No new information",
      "Information that you were likely too optimistic",
      "Proof that your estimate was correct",
      "Information that the asset is worthless"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Winning an auction reveals that all other bidders (n-1 of them) valued the item lower than you did. This is bad news - it suggests your estimate was probably too high relative to the true value.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 50,
    question: "Policy options for negative externalities include: (Select all that apply)",
    options: [
      "Direct emissions control",
      "Output tax",
      "Emissions tax",
      "Cap-and-trade",
      "Ignoring the problem"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "All four are valid policy tools: direct regulation sets quantity limits, output taxes reduce production, emissions taxes target pollution directly, and cap-and-trade combines quantity limits with market efficiency.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 51,
    question: "The EPA (Environmental Protection Agency) addresses externalities by:",
    options: [
      "Encouraging more pollution",
      "Enforcing environmental standards, effectively pricing use of air/water",
      "Eliminating all industry",
      "Subsidizing polluters"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The EPA enforces environmental regulations that effectively create a 'price' for pollution through fines, required permits, and standards. This makes firms internalize some of the external costs they create.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 52,
    question: "With positive externalities, a benevolent dictator would want:",
    options: [
      "Less output than the market provides",
      "More output than the market provides",
      "The same output as the market",
      "Zero output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A benevolent dictator maximizes social welfare. With positive externalities, MSB > MPB, so the social optimum (where MSB = MPC) has more output than the market equilibrium (where MPB = MPC).",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 53,
    question: "With negative externalities, a benevolent dictator would want:",
    options: [
      "Less output than the market provides",
      "More output than the market provides",
      "The same output as the market",
      "Maximum output"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A benevolent dictator maximizes social welfare. With negative externalities, MSC > MPC, so the social optimum (where MPB = MSC) has less output than the market equilibrium (where MPB = MPC).",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 54,
    question: "Vaccinations have positive externalities because:",
    options: [
      "They are expensive",
      "Vaccinated individuals protect others through herd immunity",
      "Doctors earn money from them",
      "Pharmaceutical companies profit"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "When you get vaccinated, you not only protect yourself but also reduce the spread of disease to others (herd immunity). This external benefit isn't captured in your private decision to get vaccinated.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 55,
    question: "How does cap-and-trade create a 'price' for pollution?",
    options: [
      "Government sets the price directly",
      "The market price of permits equals the marginal cost of pollution for the marginal firm",
      "Firms vote on the price",
      "International agreements set the price"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In cap-and-trade, permit prices emerge from market trading. The equilibrium price equals the marginal abatement cost of the firm that is indifferent between abating and buying permits. This price signals the cost of pollution.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 56,
    question: "The Coase Theorem suggests that externalities can be resolved through:",
    options: [
      "Government intervention only",
      "Private bargaining if property rights are well-defined and transaction costs are low",
      "Higher taxes",
      "Market elimination"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Coase Theorem states that if property rights are well-defined and transaction costs are low, private parties can negotiate to reach an efficient outcome regardless of the initial allocation of property rights.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 57,
    question: "Why do used car buyers offer less than they would for equivalent new cars?",
    options: [
      "Used cars are always lower quality",
      "Buyers suspect sellers are selling because they know the car has problems",
      "Used cars have higher insurance costs",
      "New cars are more stylish"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Buyers rationally suspect that sellers have private information about car quality. If someone is selling, it might be because they know about hidden defects. This creates a 'lemons discount' on all used cars.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 58,
    question: "Risk pooling in insurance works best when:",
    options: [
      "All participants have the same risk level",
      "Participants have different risk levels but the insurer can't identify who is high-risk",
      "Participants have different risk levels and selection into the pool is random",
      "Only high-risk participants join"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Risk pooling works when the pool includes a mix of risk levels and participation isn't driven by private risk information. Mandatory insurance or random selection prevents adverse selection.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 59,
    question: "The Federal Deposit Insurance Corporation (FDIC) was created partly to address:",
    options: [
      "Inflation",
      "Bank runs caused by information asymmetry about bank solvency",
      "High interest rates",
      "Foreign competition"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Bank runs occur when depositors, uncertain about a bank's solvency, rush to withdraw. FDIC insurance removes the incentive to run because deposits are guaranteed, even if the bank fails.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 60,
    question: "A carbon tax and cap-and-trade differ primarily in:",
    options: [
      "Their environmental goals",
      "Whether price or quantity is fixed by policy",
      "Which industries they apply to",
      "Their administrative costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A carbon tax fixes the price of emissions (letting quantity adjust), while cap-and-trade fixes the quantity of emissions (letting price adjust). Both can achieve efficiency but with different uncertainty trade-offs.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 61,
    question: "Pre-existing condition exclusions in health insurance were related to:",
    options: [
      "Reducing administrative costs",
      "Preventing adverse selection by excluding predictably high-cost patients",
      "Improving customer service",
      "Increasing competition"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Pre-existing condition exclusions prevented adverse selection - without them, people could wait until they got sick to buy insurance, raising costs for everyone in the pool.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 62,
    question: "The 'market unraveling' in the lemons model occurs because:",
    options: [
      "All sellers leave at once",
      "Good sellers leave, lowering average quality, leading more good sellers to leave",
      "Buyers offer increasingly higher prices",
      "Government regulation closes the market"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Market unraveling is a cascade: buyers lower offers → best sellers exit → average quality drops → buyers lower offers further → more good sellers exit → until only lemons remain.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 63,
    question: "Command-and-control environmental regulation means:",
    options: [
      "Letting markets determine pollution levels",
      "Government directly mandating specific emissions limits or technologies",
      "International negotiations on pollution",
      "Voluntary industry agreements"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Command-and-control regulation directly specifies what firms must do (e.g., specific emission limits, required technology). It's less flexible than market-based approaches like cap-and-trade.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 64,
    question: "If a firm's marginal abatement cost is higher than the permit price, the firm should:",
    options: [
      "Reduce emissions anyway",
      "Buy permits instead of reducing emissions",
      "Exit the market",
      "Ignore the regulations"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "If it costs more to reduce pollution than to buy permits, the firm should buy permits. This is the efficiency of cap-and-trade: emissions reductions happen where they're cheapest.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 65,
    question: "Beekeeping and orchards represent which type of externality?",
    options: [
      "Negative - bees damage the fruit",
      "Positive - bees pollinate the orchard, orchard feeds bees",
      "No externality exists",
      "Negative - orchards harm bees"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "This is a classic example of mutual positive externalities: beekeepers' bees pollinate orchards (benefiting farmers), and orchards provide nectar for bees (benefiting beekeepers). Both benefit from proximity.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 66,
    question: "Second-hand smoke is an example of:",
    options: [
      "A positive externality from smoking",
      "A negative externality - smokers impose health costs on others",
      "No externality",
      "A public good"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Second-hand smoke imposes health costs on non-smokers who didn't choose to smoke. This is a negative externality - the smoker doesn't bear the full social cost of their decision.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 67,
    question: "Signaling in markets (like education signaling) helps address:",
    options: [
      "Negative externalities",
      "Information asymmetry by revealing private information",
      "Monopoly power",
      "Inflation"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Signaling helps solve information problems by allowing informed parties to credibly reveal information. For example, getting a degree signals ability to employers who can't directly observe it.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 68,
    question: "The optimal response to a positive externality is to:",
    options: [
      "Tax the activity to reduce it",
      "Subsidize the activity to increase it toward the social optimum",
      "Ban the activity",
      "Do nothing - markets are efficient"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With positive externalities, the market underproduces relative to the social optimum. A subsidy (or other incentive) encourages more production to capture the external benefits.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 69,
    question: "Experience-rated insurance premiums help reduce adverse selection by:",
    options: [
      "Charging everyone the same amount",
      "Charging higher premiums to those with higher observed risk",
      "Refusing to insure high-risk individuals",
      "Subsidizing low-risk individuals"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Experience rating bases premiums on observed risk factors (like driving history for car insurance). This reduces adverse selection by pricing risk more accurately.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 70,
    question: "The oil lease auctions that inspired winner's curse research showed that:",
    options: [
      "All bidders made money",
      "Companies that won auctions often paid more than the oil was worth",
      "Government set prices perfectly",
      "Auctions always lead to efficient outcomes"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Studies of federal offshore oil lease auctions found that many winning bids exceeded the actual value of oil deposits. Winners systematically overpaid, demonstrating the winner's curse in practice.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 71,
    question: "Warranties on used cars serve to:",
    options: [
      "Increase the price of all cars",
      "Signal quality by allowing sellers to bear risk if the car is defective",
      "Reduce car sales",
      "Help lemon sellers"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Warranties are costly for sellers of lemons (who will face claims) but cheap for sellers of quality cars. By offering a warranty, quality sellers can credibly distinguish themselves.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 72,
    question: "Carbon offsets allow companies to:",
    options: [
      "Ignore environmental regulations",
      "Pay for emissions reductions elsewhere to compensate for their own emissions",
      "Increase their emissions without limit",
      "Avoid all environmental costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Carbon offsets let entities fund emissions reductions elsewhere (like reforestation) to 'offset' their own emissions. This can be efficient if the offset reductions are cheaper than direct abatement.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 73,
    question: "In a private-value auction (unlike common-value), the winner's curse:",
    options: [
      "Is more severe",
      "Does not occur because each bidder knows their own value",
      "Is exactly the same",
      "Only affects the seller"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In private-value auctions, each bidder knows exactly what the item is worth to them (like art for personal enjoyment). There's no winner's curse because winning doesn't reveal information about value.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 74,
    question: "The 'lemons discount' refers to:",
    options: [
      "A discount on citrus fruits",
      "The lower price buyers pay for all products due to uncertainty about quality",
      "A sale at car dealerships",
      "Government subsidies for bad products"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Because buyers can't distinguish good products from lemons, they discount all products. Even quality sellers must accept lower prices due to the presence of low-quality items in the market.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 75,
    question: "An emissions tax is set at the 'right' level when:",
    options: [
      "It maximizes government revenue",
      "It equals the marginal external cost at the efficient output level",
      "It eliminates all pollution",
      "It equals the firm's total profit"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The optimal emissions tax equals the marginal external cost at the socially optimal output. This makes firms internalize the full social cost of their pollution.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 76,
    question: "Network effects (like social media platforms) create:",
    options: [
      "Negative externalities only",
      "Positive externalities - each user benefits others by joining",
      "No externalities",
      "Government failure"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Network effects are positive externalities: when you join a social network, you create value for existing users (more connections) that you don't capture in your decision to join.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 77,
    question: "Guaranteed issue requirements in health insurance prevent:",
    options: [
      "All forms of risk selection",
      "Insurers from denying coverage based on health status (adverse selection screening)",
      "Price discrimination",
      "Government regulation"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Guaranteed issue requirements prevent insurers from refusing to cover people with pre-existing conditions. This removes one tool insurers use to screen for adverse selection.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 78,
    question: "The tragedy of the commons is related to externalities because:",
    options: [
      "It has nothing to do with externalities",
      "Users of common resources impose negative externalities on other users",
      "Common resources create positive externalities",
      "Government always solves the problem"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In the tragedy of the commons, each user imposes costs on others (depletion of the resource) but doesn't bear these costs in their decision. This is a negative externality leading to overuse.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 79,
    question: "Bid shading in common-value auctions means:",
    options: [
      "Colluding with other bidders",
      "Deliberately bidding below your estimate to account for winner's curse",
      "Hiding your bid",
      "Bidding at the last moment"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Bid shading is the strategic practice of bidding below your estimate. Smart bidders account for the fact that winning means you likely overestimated, so they shade down their bids.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 80,
    question: "Community rating in health insurance means:",
    options: [
      "Rating insurance companies by quality",
      "Charging all members of a community the same premium regardless of health",
      "Government-set prices",
      "Rating hospitals"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Community rating requires insurers to charge the same premium to everyone in a geographic area, regardless of health status. This cross-subsidizes high-risk individuals but can encourage adverse selection without mandates.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },

  // ==================== HARD QUESTIONS (81-100) ====================
  {
    id: 81,
    question: "If MPB = 100 - Q, MPC = 20, and external benefit = 30 per unit, the market produces ___ units while the social optimum is ___ units.",
    options: [
      "80, 110",
      "80, 100",
      "60, 90",
      "100, 130"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Market: MPB = MPC → 100 - Q = 20 → Q = 80. Social optimum: MSB = MPC → (100 - Q + 30) = 20 → 130 - Q = 20 → Q = 110. Underproduction of 30 units.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 82,
    question: "If MPB = 100 - Q, MPC = 10 + 0.5Q, and external cost = 15, the market produces ___ units while the social optimum is ___ units.",
    options: [
      "60, 50",
      "50, 40",
      "70, 60",
      "45, 35"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Market: MPB = MPC → 100 - Q = 10 + 0.5Q → 90 = 1.5Q → Q = 60. MSC = MPC + 15 = 25 + 0.5Q. Social opt: 100 - Q = 25 + 0.5Q → 75 = 1.5Q → Q = 50. Overproduction of 10 units.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 83,
    question: "In the adverse selection insurance model, if low-risk people have expected costs of $200 and high-risk have $800, and there are equal numbers of each, the pooled premium must be at least:",
    options: [
      "$200",
      "$400",
      "$500",
      "$800"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The break-even pooled premium = average expected cost = (0.5 × $200 + 0.5 × $800) = $500. But at this price, low-risk individuals ($200 expected cost) may leave, starting the death spiral.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 84,
    question: "With 10 bidders in a common-value auction where the true value is $100M and estimates are normally distributed with std dev $20M, the expected winning bid is approximately:",
    options: [
      "Equal to $100M",
      "Significantly above $100M",
      "Significantly below $100M",
      "Exactly $120M"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The maximum of 10 normal random variables will be well above the mean. With many bidders, the winning bid is expected to significantly exceed the true value, demonstrating the winner's curse.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 85,
    question: "The deadweight loss from a positive externality with linear functions (MPB = a - bQ, MPC = c, external benefit = e) equals:",
    options: [
      "(a - c + e)² / (2b) - (a - c)² / (2b)",
      "e² / (2b)",
      "½ × e × (Q_opt - Q_market)",
      "Both B and C are equivalent expressions"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "DWL = ½ × base × height = ½ × (e/b) × e = e²/(2b). This also equals ½ × external benefit × quantity gap. With linear functions, these expressions are equivalent.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 86,
    question: "Why does the lemons model predict complete market unraveling with 50% good/50% bad cars, good worth $10k to buyers, bad worth $5k?",
    options: [
      "Buyers offer $7.5k, good car sellers accept",
      "Buyers offer $7.5k, good car sellers reject (need $10k), only lemons sold, buyers learn, offer $5k",
      "Sellers all charge $10k",
      "The market reaches a stable equilibrium"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "At the average offer ($7.5k), only lemon sellers accept (worth $5k to them). Buyers learn only lemons are sold. Market unravels to just lemons at $5k, losing all the gains from good car trades.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 87,
    question: "In cap-and-trade, if Firm A has abatement cost of $10/ton and Firm B has $30/ton, and the permit price settles at $20/ton:",
    options: [
      "Both firms abate equally",
      "Firm A abates and sells permits to Firm B",
      "Firm B abates and sells permits to Firm A",
      "Neither firm abates"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Firm A (low cost $10) can abate for less than the permit price ($20), so it abates and sells permits. Firm B (high cost $30) buys permits rather than abate. This achieves the cap at minimum total cost.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 88,
    question: "The optimal subsidy for a good with positive externalities should equal:",
    options: [
      "The total external benefit",
      "The marginal external benefit at the optimal quantity",
      "The market price",
      "The difference between MSB and MPC at market quantity"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The optimal subsidy equals the marginal external benefit at the social optimum. This shifts the effective demand curve up to MSB, leading firms to produce the socially optimal quantity.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  },
  {
    id: 89,
    question: "Information problems in markets include: (Select all that apply)",
    options: [
      "Winner's curse in auctions",
      "Adverse selection in insurance",
      "Market for lemons",
      "Moral hazard (hidden action)",
      "Perfect information"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'hard',
    explanation: "All four are information-related market failures: winner's curse (uncertain common value), adverse selection (hidden type), lemons (quality uncertainty), and moral hazard (hidden action after contracting).",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 90,
    question: "The relationship between Pigouvian taxes and cap-and-trade is that:",
    options: [
      "They are completely different approaches with no connection",
      "Taxes set price and let quantity adjust; cap-and-trade sets quantity and lets price adjust",
      "Both always achieve the same outcome",
      "Cap-and-trade is always more expensive"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Pigouvian taxes fix the price of pollution (the tax rate) and let the market determine quantity. Cap-and-trade fixes the quantity (the cap) and lets the market determine price. With perfect information, both can achieve efficiency.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 91,
    question: "If 70% of a population are low-risk (cost $100) and 30% are high-risk (cost $500), and high-risk people are 3x more likely to buy insurance at the pooled price, the insurer's expected cost per policy is:",
    options: [
      "$220 (the true average)",
      "Higher than $220 due to adverse selection",
      "Lower than $220",
      "Exactly $500"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The true average is 0.7×$100 + 0.3×$500 = $220. But if high-risk are 3x more likely to buy, the pool skews high-risk. The expected cost per policy will exceed $220 due to adverse selection.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 92,
    question: "Calculate DWL: MPB = 50 - 2Q, MPC = 10, external cost = 10. Market Q = ___, Optimal Q = ___, DWL = ___.",
    options: [
      "Q_mkt = 20, Q_opt = 15, DWL = 25",
      "Q_mkt = 15, Q_opt = 20, DWL = 25",
      "Q_mkt = 20, Q_opt = 10, DWL = 50",
      "Q_mkt = 25, Q_opt = 20, DWL = 25"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Market: 50 - 2Q = 10 → Q = 20. MSC = 20, so: 50 - 2Q = 20 → Q = 15. DWL = ½ × (20-15) × 10 = 25. Overproduction of 5 units creates DWL of 25.",
    sectionLink: { sectionIndex: 4, sectionName: "Negative Externalities" }
  },
  {
    id: 93,
    question: "In the winner's curse model, if estimates are uniformly distributed on [V-10, V+10] and there are n bidders, the expected value of the highest estimate is:",
    options: [
      "V (the true value)",
      "V + 10×(n-1)/(n+1)",
      "V + 10",
      "V - 10×(n-1)/(n+1)"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For n draws from a uniform [a,b] distribution, E[max] = a + (b-a)×n/(n+1). Here: V-10 + 20×n/(n+1) = V + 10×(n-1)/(n+1). With more bidders, the max gets closer to V+10.",
    sectionLink: { sectionIndex: 0, sectionName: "Winner's Curse" }
  },
  {
    id: 94,
    question: "When the Coase Theorem fails (high transaction costs), the efficient solution depends on:",
    options: [
      "Only on efficiency, not initial property rights",
      "The initial assignment of property rights affects the final allocation",
      "Neither party can be made better off",
      "Government intervention is always necessary"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "When transaction costs prevent bargaining, the initial assignment of property rights determines the outcome. Unlike the Coase ideal, efficiency isn't achieved regardless of initial allocation.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 95,
    question: "A separating equilibrium in a signaling model occurs when:",
    options: [
      "All types send the same signal",
      "Different types send different signals, revealing their type",
      "No signals are sent",
      "The market collapses"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "In a separating equilibrium, different types choose different actions that reveal their type. For example, high-ability workers get education while low-ability don't, allowing employers to distinguish them.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 96,
    question: "If cap-and-trade permits are auctioned rather than given away freely, the efficiency outcome:",
    options: [
      "Is significantly reduced",
      "Remains the same - the initial allocation doesn't affect efficiency",
      "Depends on who buys the permits",
      "Is impossible to achieve"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "By the Coase logic, the initial allocation of permits doesn't affect the final, efficient outcome. Auctioning vs. free allocation affects who captures the value of permits, but not efficiency.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 97,
    question: "In an insurance market with moral hazard AND adverse selection:",
    options: [
      "Only adverse selection affects premiums",
      "Both problems compound - adverse selection worsens as moral hazard increases claims",
      "Moral hazard solves adverse selection",
      "The market always reaches efficiency"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Moral hazard and adverse selection reinforce each other. Moral hazard (risky behavior post-insurance) increases claims, which raises premiums, which worsens adverse selection as more good risks leave.",
    sectionLink: { sectionIndex: 2, sectionName: "Adverse Selection" }
  },
  {
    id: 98,
    question: "With uncertainty about marginal damages from pollution, a tax is preferred to cap-and-trade when:",
    options: [
      "Marginal abatement costs are steep and marginal damages are flat",
      "Marginal abatement costs are flat and marginal damages are steep",
      "Both curves are equally steep",
      "There is no uncertainty"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Weitzman (1974) showed: use price (tax) when MAC is steep, use quantity (cap) when marginal damages are steep. Steep MAC means quantity mistakes are costly; flat damages means getting quantity wrong matters less.",
    sectionLink: { sectionIndex: 5, sectionName: "Policy Solutions" }
  },
  {
    id: 99,
    question: "The 'unraveling' result in the lemons model requires: (Select all that apply)",
    options: [
      "Sellers have private information about quality",
      "Buyers cannot observe quality before purchase",
      "Quality is valuable to buyers",
      "All sellers are dishonest",
      "There must be some low-quality goods in the market"
    ],
    correctAnswers: [0, 1, 2, 4],
    isMultiSelect: true,
    difficulty: 'hard',
    explanation: "Unraveling requires: (1) asymmetric info (sellers know, buyers don't), (2) quality matters to buyers, (3) some low-quality exists. Sellers need not be dishonest - the problem is information, not ethics.",
    sectionLink: { sectionIndex: 1, sectionName: "Market for Lemons" }
  },
  {
    id: 100,
    question: "If the external benefit per unit is $20 and MPB = 100 - 2Q while MPC = 40, the optimal subsidy and resulting quantity are:",
    options: [
      "Subsidy = $20, Q = 40",
      "Subsidy = $20, Q = 30",
      "Subsidy = $10, Q = 35",
      "Subsidy = $40, Q = 50"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Market: 100 - 2Q = 40 → Q = 30. MSB = 120 - 2Q. Optimal: 120 - 2Q = 40 → Q = 40. Subsidy = external benefit at optimum = $20. This shifts effective demand up, achieving Q = 40.",
    sectionLink: { sectionIndex: 3, sectionName: "Positive Externalities" }
  }
];
