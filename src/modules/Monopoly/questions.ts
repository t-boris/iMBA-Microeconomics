// Module 6: Monopoly - Exam Questions
// 100 questions: 20 Easy (20%), 50 Medium (50%), 30 Hard (30%)

import type { QuizQuestion } from '../../components/QuizModal';

export const monopolyQuestions: QuizQuestion[] = [
  // ==================== EASY QUESTIONS (1-20) ====================
  {
    id: 1,
    question: "What is consumer surplus?",
    options: [
      "The price consumers pay for a good",
      "The difference between what consumers are willing to pay and what they actually pay",
      "The total revenue of producers",
      "The cost of production"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Consumer surplus is the difference between a consumer's willingness to pay (the maximum they would pay) and the actual market price they pay. It represents the net benefit consumers receive from purchasing a good.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 2,
    question: "What is producer surplus?",
    options: [
      "Total revenue from sales",
      "The cost of producing goods",
      "The difference between the market price and the marginal cost of production",
      "Profit after taxes"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Producer surplus is the difference between the market price received and the marginal cost of producing each unit. It represents the benefit producers receive from selling at a price above their minimum acceptable price.",
    sectionLink: { sectionIndex: 1, sectionName: "Producer Surplus" }
  },
  {
    id: 3,
    question: "What is a monopoly?",
    options: [
      "A market with many small firms",
      "A market with a single seller and no close substitutes",
      "A market with two dominant firms",
      "A perfectly competitive market"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A monopoly is a market structure where there is only one seller providing a product with no close substitutes, and there are significant barriers preventing other firms from entering the market.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 4,
    question: "What is deadweight loss?",
    options: [
      "The total cost of production",
      "Lost tax revenue",
      "The loss in total surplus when output is below the socially optimal level",
      "The difference between revenue and cost"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Deadweight loss is the reduction in total economic surplus (consumer surplus + producer surplus) that occurs when the market does not operate efficiently, such as when a monopolist restricts output below the competitive level.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 5,
    question: "How does a monopolist determine its profit-maximizing output?",
    options: [
      "Where Price = Average Cost",
      "Where Marginal Revenue = Marginal Cost (MR = MC)",
      "Where Total Revenue is maximized",
      "Where demand is highest"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A monopolist maximizes profit by producing where Marginal Revenue equals Marginal Cost (MR = MC). This is the same profit-maximization rule as for competitive firms, but monopolists have downward-sloping MR curves.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 6,
    question: "What is social gain (total surplus)?",
    options: [
      "Only consumer surplus",
      "Only producer surplus",
      "Consumer surplus plus producer surplus",
      "Government tax revenue"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Social gain or total surplus is the sum of consumer surplus and producer surplus. It measures the total benefit to society from the production and consumption of a good.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 7,
    question: "What is the Sherman Antitrust Act?",
    options: [
      "A law that encourages monopolies",
      "A federal law prohibiting monopolization and restraint of trade",
      "A tax law for corporations",
      "A labor protection law"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The Sherman Antitrust Act (1890) is a landmark federal law that prohibits monopolization, attempted monopolization, and conspiracies to restrain trade. It's the foundation of U.S. antitrust policy.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 8,
    question: "In a monopoly, the firm's demand curve is:",
    options: [
      "Horizontal (perfectly elastic)",
      "Vertical (perfectly inelastic)",
      "Downward sloping (the market demand curve)",
      "Upward sloping"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Since a monopolist is the only seller in the market, it faces the entire market demand curve, which is downward sloping. To sell more, the monopolist must lower its price.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 9,
    question: "What happens to consumer surplus when a monopolist raises prices above competitive levels?",
    options: [
      "Consumer surplus increases",
      "Consumer surplus decreases",
      "Consumer surplus stays the same",
      "Consumer surplus becomes negative"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "When a monopolist raises prices above competitive levels, consumers pay more and buy less. This reduces consumer surplus - part is transferred to the monopolist as profit, and part is lost entirely as deadweight loss.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 10,
    question: "What creates barriers to entry in a monopoly?",
    options: [
      "Low startup costs",
      "Many competitors",
      "Patents, economies of scale, or control of essential resources",
      "Perfect information"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Barriers to entry that create and maintain monopolies include: patents and copyrights, large economies of scale (natural monopoly), control of essential resources, and government licenses or regulations.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 11,
    question: "A 'benevolent dictator' in economics would choose output where:",
    options: [
      "Profit is maximized",
      "Price equals marginal cost (P = MC)",
      "Revenue is maximized",
      "Costs are minimized"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A benevolent dictator (a hypothetical decision-maker who maximizes social welfare) would choose output where Price equals Marginal Cost (P = MC). This maximizes total surplus and is the socially optimal outcome.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 12,
    question: "What is a natural monopoly?",
    options: [
      "A monopoly created by government",
      "A monopoly where one firm can supply the market at lower cost than multiple firms",
      "A monopoly in the natural resources industry",
      "A temporary monopoly"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A natural monopoly occurs when economies of scale are so large that one firm can supply the entire market at a lower average cost than multiple firms could. Examples include utilities like water and electricity distribution.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 13,
    question: "For a monopolist, marginal revenue is:",
    options: [
      "Equal to price",
      "Greater than price",
      "Less than price",
      "Always zero"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "For a monopolist, marginal revenue is less than price because to sell an additional unit, the monopolist must lower the price on ALL units sold. The MR curve lies below the demand curve.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 14,
    question: "What is the formula for consumer surplus?",
    options: [
      "CS = Price × Quantity",
      "CS = Willingness to Pay - Actual Price Paid",
      "CS = Total Revenue - Total Cost",
      "CS = Marginal Revenue - Marginal Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Consumer Surplus = Willingness to Pay (maximum price a consumer would pay) minus the Actual Price Paid. Graphically, it's the area below the demand curve and above the market price.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 15,
    question: "Why is monopoly considered inefficient?",
    options: [
      "Because it produces too much output",
      "Because it restricts output below the socially optimal level",
      "Because it charges prices that are too low",
      "Because it has too many competitors"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Monopoly is inefficient because the monopolist restricts output below the socially optimal level (where P = MC) to maximize profit. This creates deadweight loss - beneficial trades that don't occur.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 16,
    question: "What does antitrust policy aim to do?",
    options: [
      "Create monopolies",
      "Promote competition and prevent market power abuse",
      "Increase taxes on businesses",
      "Reduce international trade"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Antitrust policy aims to promote competition, prevent monopolization, and stop anticompetitive practices like price-fixing, market allocation, and predatory behavior that harm consumers.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 17,
    question: "In competitive markets, what is the relationship between price and marginal cost?",
    options: [
      "Price > Marginal Cost",
      "Price < Marginal Cost",
      "Price = Marginal Cost",
      "There is no relationship"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In competitive markets, firms are price takers and maximize profit by producing where Price = Marginal Cost. This is also the socially optimal outcome that maximizes total surplus.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 18,
    question: "What happens to producer surplus under monopoly compared to perfect competition?",
    options: [
      "Producer surplus always decreases",
      "Producer surplus always increases",
      "Producer surplus may increase due to higher prices, despite lower quantity",
      "Producer surplus stays the same"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Under monopoly, producer surplus may increase because the monopolist charges higher prices and captures some of what was consumer surplus. However, some potential surplus is lost as deadweight loss due to reduced output.",
    sectionLink: { sectionIndex: 1, sectionName: "Producer Surplus" }
  },
  {
    id: 19,
    question: "The demand curve shows:",
    options: [
      "How much firms want to produce",
      "The maximum price consumers will pay for each quantity",
      "The minimum price firms will accept",
      "Total revenue"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The demand curve shows the maximum price consumers are willing to pay for each quantity (their willingness to pay). It slopes downward because consumers buy more at lower prices.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 20,
    question: "Which of the following is an example of a monopoly?",
    options: [
      "A wheat farmer in a large market",
      "A local utility company with exclusive service rights",
      "A restaurant in a city with many restaurants",
      "A gas station on a busy highway"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A local utility company with exclusive service rights is a classic example of a monopoly - it's the sole provider in its market, there are no close substitutes, and legal/regulatory barriers prevent entry.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },

  // ==================== MEDIUM QUESTIONS (21-70) ====================
  {
    id: 21,
    question: "If the demand curve is P = 100 - Q, what is the marginal revenue curve?",
    options: [
      "MR = 100 - Q",
      "MR = 100 - 2Q",
      "MR = 50 - Q",
      "MR = 100"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "For a linear demand curve P = a - bQ, the marginal revenue curve is MR = a - 2bQ. So for P = 100 - Q (where a=100, b=1), MR = 100 - 2Q. The MR curve has the same intercept but twice the slope.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 22,
    question: "A monopolist with demand P = 80 - 2Q and MC = 20 will produce what quantity?",
    options: [
      "10 units",
      "15 units",
      "20 units",
      "30 units"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = 80 - 4Q. Set MR = MC: 80 - 4Q = 20. Solving: 4Q = 60, Q = 15 units. The monopolist produces where MR = MC to maximize profit.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 23,
    question: "Which factors contribute to deadweight loss from monopoly? (Select all that apply)",
    options: [
      "Output restricted below competitive level",
      "Prices set above marginal cost",
      "Some mutually beneficial trades don't occur",
      "Producer surplus increases",
      "Consumer surplus is transferred to producers"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "Deadweight loss arises because: output is restricted (Q_m < Q_c), prices exceed marginal cost (P_m > MC), and some trades that would benefit both buyers and sellers don't happen. Transfer of CS to PS is redistribution, not DWL.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 24,
    question: "The socially optimal output level is where:",
    options: [
      "MR = MC",
      "P = MC",
      "P = ATC",
      "MR = ATC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The socially optimal output is where Price equals Marginal Cost (P = MC). At this point, the value consumers place on the last unit (P) equals the cost of producing it (MC), maximizing total surplus.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 25,
    question: "If a monopolist charges $50 per unit and produces 100 units with MC = $30, the producer surplus per unit is:",
    options: [
      "$20",
      "$30",
      "$50",
      "$80"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Producer surplus per unit = Price - Marginal Cost = $50 - $30 = $20. This represents the benefit to the producer from each unit sold above the minimum price they'd accept.",
    sectionLink: { sectionIndex: 1, sectionName: "Producer Surplus" }
  },
  {
    id: 26,
    question: "Why is MR < P for a monopolist?",
    options: [
      "Because the monopolist has high costs",
      "Because selling one more unit requires lowering the price on all units",
      "Because demand is perfectly elastic",
      "Because of government regulation"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "For a monopolist facing a downward-sloping demand curve, selling one more unit requires lowering the price. MR = P + Q(ΔP/ΔQ). Since ΔP/ΔQ < 0, MR < P. The monopolist gains revenue from the new unit but loses revenue on existing units.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 27,
    question: "Under the Sherman Act, which activities are prohibited? (Select all that apply)",
    options: [
      "Monopolization of a market",
      "Attempted monopolization",
      "Conspiracies to restrain trade",
      "Normal competitive behavior",
      "Price competition"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "The Sherman Act prohibits: (1) monopolization, (2) attempted monopolization, and (3) conspiracies in restraint of trade. Normal competitive behavior and price competition are legal and encouraged.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 28,
    question: "With demand P = 100 - Q and MC = 10, what is the competitive equilibrium quantity?",
    options: [
      "45 units",
      "90 units",
      "100 units",
      "110 units"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In competitive equilibrium, P = MC. So 100 - Q = 10, giving Q = 90 units. This is the socially optimal output that maximizes total surplus.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 29,
    question: "The markup over marginal cost for a monopolist is related to:",
    options: [
      "Total fixed costs",
      "The price elasticity of demand",
      "The number of employees",
      "Government tax rates"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Lerner Index shows that markup (P-MC)/P = 1/|ε| where ε is the price elasticity of demand. Less elastic demand allows higher markups; more elastic demand forces lower markups.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 30,
    question: "If consumer willingness to pay is $80 and the market price is $50, consumer surplus is:",
    options: [
      "$30",
      "$50",
      "$80",
      "$130"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Consumer Surplus = Willingness to Pay - Price Paid = $80 - $50 = $30. This represents the net benefit the consumer receives from the transaction.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 31,
    question: "What is the formula for deadweight loss with linear demand and constant MC?",
    options: [
      "DWL = P × Q",
      "DWL = ½ × (P_m - MC) × (Q_c - Q_m)",
      "DWL = TR - TC",
      "DWL = CS + PS"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With linear demand and constant MC, DWL = ½ × (P_m - MC) × (Q_c - Q_m). This is the area of the triangle between the demand curve and MC, from monopoly quantity to competitive quantity.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 32,
    question: "A monopolist facing demand P = 60 - Q and MC = 20 will charge what price?",
    options: [
      "$20",
      "$30",
      "$40",
      "$60"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = 60 - 2Q. Set MR = MC: 60 - 2Q = 20, so Q = 20. Price = 60 - 20 = $40. The monopolist finds Q using MR = MC, then charges the price consumers will pay for that quantity.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 33,
    question: "Consumer surplus graphically is represented by:",
    options: [
      "The area below the supply curve and above price",
      "The area below the demand curve and above price",
      "The total area under the demand curve",
      "The rectangle of price times quantity"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Consumer surplus is the area below the demand curve (representing willingness to pay) and above the market price. It's the sum of the differences between what consumers would pay and what they actually pay.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 34,
    question: "Natural monopolies are often regulated because:",
    options: [
      "They are always inefficient",
      "One firm can produce at lower cost than multiple firms, but may charge too much",
      "They are illegal under antitrust law",
      "They always make losses"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Natural monopolies exist because one firm can produce more efficiently than multiple firms (economies of scale). However, without regulation, they may charge monopoly prices. Regulation tries to balance efficiency with fair pricing.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 35,
    question: "The difference between total surplus under competition and monopoly equals:",
    options: [
      "Consumer surplus",
      "Producer surplus",
      "Deadweight loss",
      "Total revenue"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The difference between total surplus under competition (maximum possible) and under monopoly is the deadweight loss. DWL = TS_competitive - TS_monopoly. This represents the efficiency loss from monopoly.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 36,
    question: "If a monopolist's marginal revenue becomes negative, it means:",
    options: [
      "Demand is elastic",
      "Demand is inelastic (selling more reduces total revenue)",
      "The firm should increase output",
      "Price equals marginal cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Negative MR means demand is inelastic - lowering price to sell more actually reduces total revenue. A profit-maximizing monopolist never operates in the inelastic portion of demand.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 37,
    question: "What is the Lerner Index?",
    options: [
      "A measure of market concentration",
      "A measure of monopoly power: (P - MC) / P",
      "A measure of consumer satisfaction",
      "A measure of production efficiency"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Lerner Index = (P - MC) / P measures monopoly power. It ranges from 0 (perfect competition, P = MC) to 1 (maximum monopoly power). It equals 1/|elasticity of demand|.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 38,
    question: "Which government interventions can address monopoly? (Select all that apply)",
    options: [
      "Antitrust enforcement to break up monopolies",
      "Price regulation",
      "Public ownership",
      "Encouraging competition through deregulation",
      "Imposing tariffs"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "Government can address monopoly through: antitrust action (breaking up or preventing monopolies), price regulation (setting maximum prices), public ownership (government runs the monopoly), or encouraging competition. Tariffs are unrelated to domestic monopoly.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 39,
    question: "Total revenue for a monopolist equals:",
    options: [
      "Price × Quantity",
      "Marginal Revenue × Quantity",
      "Price - Marginal Cost",
      "Demand - Supply"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Total Revenue = Price × Quantity (TR = P × Q). Marginal Revenue is the change in total revenue from selling one more unit, which is different from (and less than) price for a monopolist.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 40,
    question: "The monopolist's supply curve:",
    options: [
      "Is the MC curve above AVC",
      "Is perfectly elastic",
      "Does not exist as a well-defined function",
      "Is perfectly inelastic"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Unlike competitive firms, a monopolist doesn't have a supply curve. The quantity supplied depends on both MC and the shape of the demand curve. Different demand curves with the same MC could lead to different quantities at the same price.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 41,
    question: "With P = 100 - Q and MC = 10, what is the monopolist's profit-maximizing quantity?",
    options: [
      "30 units",
      "45 units",
      "60 units",
      "90 units"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = 100 - 2Q. Set MR = MC: 100 - 2Q = 10. Solving: 2Q = 90, Q = 45 units. Compare to competitive output of 90 units - the monopolist produces exactly half.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 42,
    question: "Price discrimination allows a monopolist to:",
    options: [
      "Always increase deadweight loss",
      "Capture more consumer surplus as profit",
      "Charge all consumers the same price",
      "Reduce its market power"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Price discrimination (charging different prices to different consumers) allows a monopolist to capture more consumer surplus as profit. Perfect price discrimination can eliminate deadweight loss while capturing all surplus.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 43,
    question: "The Clayton Act (1914) addresses which issues? (Select all that apply)",
    options: [
      "Price discrimination that reduces competition",
      "Tying arrangements",
      "Mergers that substantially reduce competition",
      "Interlocking directorates",
      "Setting minimum wages"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "The Clayton Act specifically addresses: price discrimination (Section 2), tying and exclusive dealing (Section 3), anticompetitive mergers (Section 7), and interlocking directorates (Section 8). Minimum wages are addressed by labor law.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 44,
    question: "At the profit-maximizing output, a monopolist:",
    options: [
      "Sets P = MC",
      "Sets P > MC",
      "Sets P < MC",
      "Sets MR > MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "At profit-maximizing output (where MR = MC), the monopolist sets P > MC because the price comes from the demand curve, which is above the MR curve. This markup above MC is the source of monopoly profit.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 45,
    question: "If demand becomes more elastic, the monopolist's markup will:",
    options: [
      "Increase",
      "Decrease",
      "Stay the same",
      "Become negative"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Lerner Index = (P-MC)/P = 1/|ε|. More elastic demand (higher |ε|) means a lower Lerner Index, hence lower markup. When consumers are more price-sensitive, the monopolist must charge closer to MC.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 46,
    question: "Producer surplus graphically is:",
    options: [
      "Area above the supply curve and below price",
      "Area below the demand curve and above supply",
      "Area of the entire rectangle P × Q",
      "Area below price and above demand"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Producer surplus is the area above the supply (or MC) curve and below the price line. It represents the total benefit producers receive above their minimum acceptable prices (marginal costs).",
    sectionLink: { sectionIndex: 1, sectionName: "Producer Surplus" }
  },
  {
    id: 47,
    question: "When comparing monopoly to perfect competition with the same cost structure:",
    options: [
      "Monopoly has higher output and lower price",
      "Monopoly has lower output and higher price",
      "Both have the same output and price",
      "Monopoly has higher output and higher price"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Monopoly produces less output (Q_m < Q_c) and charges higher prices (P_m > P_c) compared to perfect competition. This is because the monopolist restricts output to raise prices and maximize profit.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 48,
    question: "If total revenue is maximized, marginal revenue equals:",
    options: [
      "Price",
      "Zero",
      "Marginal cost",
      "Average cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "When total revenue is maximized, marginal revenue equals zero. At this point, selling one more unit neither adds to nor subtracts from total revenue. This corresponds to unit elastic demand (elasticity = -1).",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 49,
    question: "The welfare loss from monopoly includes:",
    options: [
      "All of producer surplus",
      "All of consumer surplus",
      "The deadweight loss triangle",
      "The entire area under the demand curve"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The welfare loss (efficiency loss) from monopoly is the deadweight loss triangle - the surplus that is lost to society because the monopolist restricts output. Some CS is transferred to PS (redistribution), but DWL is pure loss.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 50,
    question: "A monopolist will never operate in the portion of demand where:",
    options: [
      "Demand is elastic",
      "Demand is inelastic",
      "MR is positive",
      "Price exceeds MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A monopolist never operates where demand is inelastic because MR is negative there. Reducing output would increase both price AND total revenue, so it can't be profit-maximizing to produce in the inelastic region.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 51,
    question: "With P = 120 - 2Q and MC = 20, what is the monopolist's price?",
    options: [
      "$20",
      "$45",
      "$70",
      "$95"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = 120 - 4Q. Set MR = MC: 120 - 4Q = 20, so Q = 25. Price = 120 - 2(25) = 120 - 50 = $70.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 52,
    question: "Consumer surplus under monopoly compared to perfect competition is:",
    options: [
      "Higher",
      "Lower",
      "The same",
      "Cannot be determined"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Consumer surplus is lower under monopoly because: (1) higher prices mean less surplus on units still purchased, and (2) lower quantity means some consumers can't buy at all. Some former CS becomes monopoly profit, some becomes DWL.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 53,
    question: "The FTC (Federal Trade Commission) can:",
    options: [
      "Only advise Congress on antitrust matters",
      "Investigate and prosecute anticompetitive practices",
      "Set prices for all industries",
      "Create new monopolies"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The FTC has authority to investigate anticompetitive practices, issue cease-and-desist orders, and prosecute violations of antitrust law. It shares antitrust enforcement with the DOJ Antitrust Division.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 54,
    question: "If MC increases for a monopolist, what happens to output and price?",
    options: [
      "Output increases, price decreases",
      "Output decreases, price increases",
      "Both output and price increase",
      "Both output and price decrease"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Higher MC shifts the MC curve up, intersecting MR at a lower quantity. The monopolist produces less and charges a higher price (reading from the demand curve at the new lower quantity).",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 55,
    question: "Total surplus is maximized when:",
    options: [
      "The monopolist maximizes profit",
      "All units where willingness to pay exceeds MC are produced",
      "Price equals average total cost",
      "Consumer surplus is maximized"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Total surplus is maximized when all units for which willingness to pay (demand) exceeds marginal cost are produced - that is, up to where P = MC. This is the socially efficient outcome achieved under perfect competition.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 56,
    question: "Patents create monopoly power by:",
    options: [
      "Lowering production costs",
      "Granting exclusive rights to produce an invention",
      "Increasing competition",
      "Reducing demand"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Patents grant inventors exclusive rights to produce and sell their invention for a limited time (usually 20 years). This creates a legal monopoly as a reward for innovation, creating incentives for R&D.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 57,
    question: "With demand P = 100 - Q and MC = 10, what is the deadweight loss from monopoly?",
    options: [
      "$506.25",
      "$1,012.50",
      "$2,025",
      "$4,050"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Competitive Q = 90, P = $10. Monopoly: MR = 100 - 2Q = 10, so Q = 45, P = $55. DWL = ½ × (55-10) × (90-45) = ½ × 45 × 45 = $1,012.50.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 58,
    question: "Average total cost pricing for a regulated natural monopoly means:",
    options: [
      "Setting P = MC",
      "Setting P = ATC to allow the firm to cover costs",
      "Setting P at the monopoly level",
      "Setting MR = MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Average cost pricing sets P = ATC, allowing the natural monopoly to cover all costs (including fair return) without requiring subsidies. It produces more than monopoly output but less than the efficient P = MC output.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 59,
    question: "If a monopolist can perfectly price discriminate, deadweight loss:",
    options: [
      "Increases significantly",
      "Stays the same as single-price monopoly",
      "Is eliminated",
      "Equals consumer surplus"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Perfect (first-degree) price discrimination eliminates deadweight loss because the monopolist produces up to where P = MC for the last unit. However, all surplus is captured by the monopolist - consumers get zero surplus.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 60,
    question: "The marginal cost curve represents:",
    options: [
      "The minimum price firms need to supply each unit",
      "The maximum price consumers will pay",
      "Average production costs",
      "Total variable costs"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The MC curve shows the cost of producing each additional unit, which is the minimum price a firm needs to be willing to supply that unit. For competitive firms, MC is the supply curve (above AVC).",
    sectionLink: { sectionIndex: 1, sectionName: "Producer Surplus" }
  },
  {
    id: 61,
    question: "A monopolist's profit equals:",
    options: [
      "(P - ATC) × Q",
      "P × Q",
      "MR × Q",
      "CS + PS"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Monopolist's profit = Total Revenue - Total Cost = (P × Q) - (ATC × Q) = (P - ATC) × Q. This is the rectangle with height (P - ATC) and width Q in the standard monopoly diagram.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 62,
    question: "Why might a natural monopoly have decreasing average costs?",
    options: [
      "Diseconomies of scale",
      "High fixed costs spread over more units",
      "Increasing marginal costs",
      "Perfect competition"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Natural monopolies often have high fixed costs (infrastructure, networks) and low marginal costs. As output increases, these fixed costs are spread over more units, causing ATC to decline throughout the relevant range.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 63,
    question: "Rent-seeking behavior by monopolists includes:",
    options: [
      "Lowering prices to compete",
      "Spending resources to obtain or maintain monopoly power",
      "Improving product quality",
      "Reducing production costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Rent-seeking is using resources (lobbying, legal fees, etc.) to obtain, maintain, or protect monopoly profits rather than productive activities. This represents additional social cost beyond standard deadweight loss.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 64,
    question: "With linear demand, when output is half of the competitive level, price is:",
    options: [
      "At the midpoint between monopoly and competitive prices",
      "Equal to the monopoly price",
      "Equal to the competitive price",
      "At the demand curve intercept"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With linear demand and constant MC, the monopoly quantity is exactly half the competitive quantity. This is because MR has twice the slope of demand, so MR = MC at half the competitive output.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 65,
    question: "Which is NOT a source of monopoly power?",
    options: [
      "Patents",
      "Economies of scale",
      "Free entry and exit",
      "Control of essential resources"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Free entry and exit is a characteristic of perfect competition, not monopoly. Monopoly power comes from barriers to entry like patents, economies of scale, resource control, or government licenses.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 66,
    question: "If a monopolist faces constant marginal cost and linear demand, DWL is:",
    options: [
      "Zero",
      "A rectangle",
      "A triangle",
      "A trapezoid"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "With linear demand and constant MC, DWL is a triangle bounded by the demand curve, the MC line, and vertical lines at monopoly and competitive quantities. DWL = ½ × base × height.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 67,
    question: "Allocative efficiency requires:",
    options: [
      "P = MC for all goods",
      "P > MC for all goods",
      "Maximum profit for firms",
      "Zero consumer surplus"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Allocative efficiency means resources are allocated to their highest-valued uses, which requires P = MC for all goods. When P > MC (as in monopoly), too little is produced; when P < MC, too much is produced.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 68,
    question: "Consumer surplus falls under monopoly because: (Select all that apply)",
    options: [
      "Price is higher than under competition",
      "Quantity consumed is lower",
      "Some surplus is transferred to producers",
      "Some surplus becomes deadweight loss",
      "Marginal cost increases"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "CS falls because: (1) higher prices reduce surplus on each unit, (2) lower quantity means fewer units provide surplus, (3) some former CS becomes profit (transfer), and (4) some becomes DWL (lost). MC doesn't necessarily change.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 69,
    question: "The competitive equilibrium is Pareto efficient because:",
    options: [
      "Profits are maximized",
      "No one can be made better off without making someone worse off",
      "Consumer surplus equals zero",
      "Price equals average cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Pareto efficiency means no reallocation can make someone better off without hurting someone else. At P = MC, all mutually beneficial trades occur. Any move away would reduce total surplus.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 70,
    question: "Rate of return regulation for utilities attempts to:",
    options: [
      "Maximize monopoly profit",
      "Allow firms to earn a fair return on investment while limiting excess profits",
      "Set price equal to marginal cost",
      "Eliminate all producer surplus"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Rate of return regulation allows utilities to earn a 'fair' return on their capital investment, balancing the need for firms to cover costs and earn reasonable profits with protecting consumers from monopoly pricing.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },

  // ==================== HARD QUESTIONS (71-100) ====================
  {
    id: 71,
    question: "For demand P = a - bQ and constant MC = c, the monopoly output is:",
    options: [
      "(a - c) / b",
      "(a - c) / (2b)",
      "(a + c) / (2b)",
      "a / (2b)"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MR = a - 2bQ. Setting MR = MC: a - 2bQ = c. Solving: Q = (a - c) / (2b). This is exactly half the competitive output of (a - c) / b.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 72,
    question: "The monopoly price with P = a - bQ and MC = c is:",
    options: [
      "(a + c) / 2",
      "(a - c) / 2",
      "a - c",
      "a / 2"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Monopoly Q = (a-c)/(2b). Price = a - b×Q = a - b×(a-c)/(2b) = a - (a-c)/2 = (2a - a + c)/2 = (a + c)/2. The monopoly price is the average of the demand intercept and marginal cost.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 73,
    question: "With P = 100 - Q and MC = 20, monopoly profit is:",
    options: [
      "$800",
      "$1,200",
      "$1,600",
      "$2,000"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Q_m = (100-20)/(2×1) = 40. P_m = (100+20)/2 = 60. Profit = (P - MC) × Q = (60 - 20) × 40 = 40 × 40 = $1,600.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 74,
    question: "The ratio of deadweight loss to monopoly profit with linear demand and constant MC is:",
    options: [
      "1:4",
      "1:2",
      "1:1",
      "2:1"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "With P = a - bQ and MC = c: Profit = (a-c)²/(4b) and DWL = (a-c)²/(8b). Ratio of DWL to Profit = [(a-c)²/(8b)] / [(a-c)²/(4b)] = 1/2. DWL is half of monopoly profit.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 75,
    question: "If demand elasticity is -2 at the profit-maximizing point, the Lerner Index is:",
    options: [
      "0.25",
      "0.50",
      "0.75",
      "1.00"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Lerner Index = (P - MC) / P = 1 / |elasticity| = 1 / 2 = 0.50. This means the monopolist marks up price 50% above marginal cost.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 76,
    question: "A monopolist with demand P = 200 - 2Q and TC = 100 + 20Q maximizes profit at:",
    options: [
      "Q = 25, P = $150",
      "Q = 45, P = $110",
      "Q = 90, P = $20",
      "Q = 50, P = $100"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = dTC/dQ = 20. MR = 200 - 4Q. Set MR = MC: 200 - 4Q = 20, so Q = 45. P = 200 - 2(45) = 200 - 90 = $110.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 77,
    question: "Consumer surplus under perfect competition with P = 100 - Q and MC = 20 is:",
    options: [
      "$1,600",
      "$3,200",
      "$4,800",
      "$6,400"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Competitive: P = MC, so 100 - Q = 20, Q = 80, P = $20. CS = ½ × base × height = ½ × 80 × (100 - 20) = ½ × 80 × 80 = $3,200.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 78,
    question: "The transfer from consumers to the monopolist (compared to competition) equals:",
    options: [
      "(P_m - P_c) × Q_c",
      "(P_m - P_c) × Q_m",
      "(P_m - MC) × Q_m",
      "½ × (P_m - P_c) × (Q_c - Q_m)"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The transfer is a rectangle: consumers pay (P_m - P_c) more on each of the Q_m units they still buy. This represents consumer surplus that becomes producer surplus under monopoly.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 79,
    question: "If marginal cost is constant at $30 and the monopolist charges $50, then demand elasticity at that price is approximately:",
    options: [
      "-1.5",
      "-2.5",
      "-3.0",
      "-5.0"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "From Lerner Index: (P-MC)/P = 1/|ε|. So (50-30)/50 = 20/50 = 0.4 = 1/|ε|. Therefore |ε| = 2.5, and elasticity = -2.5.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 80,
    question: "With perfect (first-degree) price discrimination, total surplus:",
    options: [
      "Decreases compared to single-price monopoly",
      "Equals the competitive level but all goes to producer",
      "Is less than the competitive level",
      "Is divided equally between consumers and producer"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Perfect price discrimination produces the efficient quantity (P = MC for last unit), so total surplus equals the competitive level. However, ALL surplus is captured by the monopolist; consumer surplus is zero.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 81,
    question: "The deadweight loss formula for monopoly with P = a - bQ and MC = c is:",
    options: [
      "(a - c)² / (4b)",
      "(a - c)² / (8b)",
      "(a - c)² / (2b)",
      "(a - c) / (8b)"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "DWL = ½ × (P_m - MC) × (Q_c - Q_m) = ½ × [(a+c)/2 - c] × [(a-c)/b - (a-c)/(2b)] = ½ × (a-c)/2 × (a-c)/(2b) = (a-c)²/(8b).",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 82,
    question: "For a natural monopoly with decreasing AC, marginal cost pricing would result in:",
    options: [
      "Positive economic profit",
      "Zero economic profit",
      "Economic losses requiring subsidies",
      "Maximum possible profit"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "When AC is decreasing, MC < AC at all output levels. Setting P = MC means P < AC, so the firm suffers losses. The efficient outcome requires subsidies or alternative pricing (like Ramsey pricing).",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 83,
    question: "If monopoly DWL = $200 and the transfer from CS to PS = $600, total lost consumer surplus is:",
    options: [
      "$200",
      "$600",
      "$800",
      "$400"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Total lost consumer surplus = Transfer to producer + Consumer's share of DWL. The full DWL ($200) comes entirely from what would have been consumer surplus. So total lost CS = $600 + $200 = $800.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 84,
    question: "The Herfindahl-Hirschman Index (HHI) for a pure monopoly is:",
    options: [
      "0",
      "2,500",
      "5,000",
      "10,000"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "HHI = Σ(market share)² × 10,000. For a monopoly with 100% market share: HHI = (100)² = 10,000. This is the maximum possible HHI value.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 85,
    question: "With P = 100 - Q, MC = 10, the ratio of CS under monopoly to CS under competition is:",
    options: [
      "1/4",
      "1/2",
      "1/8",
      "2/9"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Competition: Q = 90, P = 10, CS_c = ½×90×90 = 4050. Monopoly: Q = 45, P = 55, CS_m = ½×45×45 = 1012.5. Ratio = 1012.5/4050 = 1/4.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 86,
    question: "Ramsey pricing for a regulated multi-product monopolist sets:",
    options: [
      "P = MC for all products",
      "Equal markups on all products",
      "Inverse markup proportional to elasticity: (P-MC)/P = k/|ε|",
      "Maximum possible prices"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Ramsey pricing minimizes DWL while allowing the monopolist to break even. It sets markups inversely proportional to demand elasticity: price more inelastic goods more to minimize distortion.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 87,
    question: "If demand shifts right for a monopolist with constant MC:",
    options: [
      "Quantity increases, price effect depends on demand shift type",
      "Both quantity and price must decrease",
      "Only price increases, quantity stays the same",
      "The firm exits the market"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "A rightward demand shift typically increases both quantity and price, but the price effect depends on how the shift changes elasticity. A parallel shift increases both; a rotation might have different effects.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 88,
    question: "The social cost of monopoly includes: (Select all that apply)",
    options: [
      "Deadweight loss",
      "Rent-seeking expenditures",
      "X-inefficiency (lack of cost minimization)",
      "Transfer from consumers to producer",
      "Reduced innovation incentives in some cases"
    ],
    correctAnswers: [0, 1, 2, 4],
    isMultiSelect: true,
    difficulty: 'hard',
    explanation: "Social costs include: DWL (efficiency loss), rent-seeking (resources wasted obtaining monopoly), X-inefficiency (less pressure to minimize costs), and potentially reduced innovation. The transfer is redistribution, not a social cost.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 89,
    question: "If a monopolist's profit is $1,600 and DWL is $800, total surplus under competition would be:",
    options: [
      "$2,400",
      "$3,200",
      "$4,000",
      "Cannot be determined"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "We need to know consumer surplus under monopoly to calculate total competitive surplus. TS_comp = CS_m + PS_m + DWL = CS_m + $1,600 + $800 = CS_m + $2,400. Without knowing CS_m, we cannot determine the answer.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 90,
    question: "A two-part tariff by a monopolist consists of:",
    options: [
      "Two different prices for two different products",
      "A fixed fee plus a per-unit price",
      "A quantity discount structure",
      "Geographic price discrimination"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "A two-part tariff has: (1) a fixed access fee (entry fee, membership) and (2) a per-unit price. This allows the monopolist to capture more surplus - potentially setting per-unit P = MC and extracting surplus via the fixed fee.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 91,
    question: "The percentage of competitive output produced by a monopolist with linear demand equals:",
    options: [
      "25%",
      "50%",
      "75%",
      "100%"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "With linear demand P = a - bQ and constant MC = c: Q_competitive = (a-c)/b, Q_monopoly = (a-c)/(2b). Ratio = (a-c)/(2b) ÷ (a-c)/b = 1/2 = 50%.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 92,
    question: "Under second-degree price discrimination (quantity discounts), deadweight loss:",
    options: [
      "Increases compared to single-price monopoly",
      "Is eliminated completely",
      "Is reduced compared to single-price monopoly",
      "Stays the same"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Second-degree price discrimination (different prices for different quantities) typically reduces DWL compared to single-price monopoly by serving more customers, though it doesn't eliminate DWL like perfect discrimination.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 93,
    question: "With P = 80 - Q, MC = ATC = 20, monopoly profit is what fraction of maximum possible total surplus?",
    options: [
      "1/3",
      "1/2",
      "2/3",
      "3/4"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Max TS (competitive) = ½×60×60 = 1800 (triangle). Monopoly: Q = 30, P = 50. Profit = (50-20)×30 = 900. DWL = ½×30×30 = 450. CS_m = ½×30×30 = 450. Profit/Max TS = 900/1800 = 1/2.",
    sectionLink: { sectionIndex: 2, sectionName: "Social Gain & Efficiency" }
  },
  {
    id: 94,
    question: "The Averch-Johnson effect suggests that rate-of-return regulated utilities may:",
    options: [
      "Minimize costs efficiently",
      "Over-invest in capital to increase their rate base",
      "Under-produce relative to the social optimum",
      "Set price equal to marginal cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The Averch-Johnson effect states that utilities under rate-of-return regulation have incentive to over-invest in capital (gold-plating) since their allowed profit is a percentage of their capital base.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 95,
    question: "If inverse demand is P = 120 - 0.5Q and MC = 20, consumer surplus under monopoly is:",
    options: [
      "$1,250",
      "$2,500",
      "$5,000",
      "$10,000"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MR = 120 - Q. Set MR = MC: 120 - Q = 20, Q = 100. P = 120 - 0.5(100) = 70. CS = ½ × Q × (max P - actual P) = ½ × 100 × (120 - 70) = ½ × 100 × 50 = $2,500.",
    sectionLink: { sectionIndex: 0, sectionName: "Consumer Surplus" }
  },
  {
    id: 96,
    question: "Third-degree price discrimination requires: (Select all that apply)",
    options: [
      "Ability to identify different consumer groups",
      "Different demand elasticities across groups",
      "Ability to prevent resale between groups",
      "Perfect information about individual willingness to pay",
      "Government approval"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'hard',
    explanation: "Third-degree discrimination (different prices to different groups) requires: identifying groups, different elasticities (otherwise charge same price), and preventing arbitrage. It doesn't need perfect info (that's first-degree) or government approval.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 97,
    question: "The deadweight loss as a percentage of competitive total surplus with linear demand is:",
    options: [
      "12.5%",
      "25%",
      "50%",
      "75%"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "With linear demand: TS_comp = (a-c)²/(2b). DWL = (a-c)²/(8b). Ratio = [(a-c)²/(8b)] / [(a-c)²/(2b)] = (2b)/(8b) = 1/4 = 25%. One quarter of competitive surplus is lost.",
    sectionLink: { sectionIndex: 4, sectionName: "Deadweight Loss" }
  },
  {
    id: 98,
    question: "If a monopolist's marginal revenue curve intersects MC at Q = 50 and MR(50) = MC(50) = $40, and demand at Q = 50 gives P = $60, then the Lerner Index is:",
    options: [
      "0.25",
      "0.33",
      "0.50",
      "0.67"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "At profit max: P = $60, MC = $40. Lerner Index = (P - MC) / P = (60 - 40) / 60 = 20/60 = 1/3 ≈ 0.33. This implies demand elasticity = -3 at that point.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  },
  {
    id: 99,
    question: "Contestable market theory suggests monopoly inefficiency is reduced when:",
    options: [
      "The monopolist is government-owned",
      "There are low barriers to entry and exit (hit-and-run competition)",
      "Demand is perfectly inelastic",
      "Fixed costs are very high"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Contestable market theory argues that even monopolists may behave competitively if entry is easy and exit is costless (no sunk costs). The threat of hit-and-run entry disciplines pricing toward competitive levels.",
    sectionLink: { sectionIndex: 5, sectionName: "Antitrust & Government" }
  },
  {
    id: 100,
    question: "A monopolist maximizing revenue instead of profit would produce where:",
    options: [
      "MR = MC",
      "MR = 0",
      "P = MC",
      "P = ATC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "To maximize revenue, produce where MR = 0 (where total revenue is at its peak). This is more output than profit maximization (MR = MC) but typically less than the socially optimal P = MC. Corresponds to unit elastic demand.",
    sectionLink: { sectionIndex: 3, sectionName: "Monopoly Equilibrium" }
  }
];
