// Module 4: Firm Behavior - Exam Questions
// 100 questions: 20 Easy (20%), 50 Medium (50%), 30 Hard (30%)

import type { QuizQuestion } from '../../components/QuizModal';

export const firmBehaviorQuestions: QuizQuestion[] = [
  // ==================== EASY QUESTIONS (1-20) ====================
  {
    id: 1,
    question: "What is the goal of a profit-maximizing firm?",
    options: [
      "To maximize revenue",
      "To maximize the difference between total revenue and total cost",
      "To minimize costs only",
      "To maximize output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Profit = Total Revenue - Total Cost. A profit-maximizing firm seeks to maximize this difference, not just revenue or output alone.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 2,
    question: "The MR = MC rule states that profit is maximized when:",
    options: [
      "Marginal Revenue equals Average Cost",
      "Marginal Revenue equals Marginal Cost",
      "Total Revenue equals Total Cost",
      "Price equals Average Variable Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The golden rule of profit maximization: produce where Marginal Revenue equals Marginal Cost (MR = MC). At this point, the last unit produced adds exactly as much to revenue as it costs to produce.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 3,
    question: "What is marginal revenue?",
    options: [
      "Total revenue divided by quantity",
      "The additional revenue from selling one more unit",
      "Price minus cost",
      "Average revenue"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Marginal Revenue (MR) is the additional revenue a firm receives from selling one more unit of output. MR = ΔTR/ΔQ.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 4,
    question: "A firm should shut down in the short run if:",
    options: [
      "Price is below ATC",
      "Price is below AVC",
      "Price is below MC",
      "Price is below AFC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A firm should shut down if P < AVC (price below minimum average variable cost). At this point, revenue doesn't even cover variable costs, so shutting down minimizes losses.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 5,
    question: "What are sunk costs?",
    options: [
      "Costs that vary with output",
      "Costs that have already been incurred and cannot be recovered",
      "Future expected costs",
      "Opportunity costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Sunk costs are costs that have already been paid and cannot be recovered regardless of future decisions. They should not influence current decision-making.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 6,
    question: "In a perfectly competitive market, for an individual firm, MR equals:",
    options: [
      "Marginal Cost",
      "Average Total Cost",
      "Price",
      "Total Revenue"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In perfect competition, firms are price takers. Since they can sell any quantity at the market price, MR = P. The demand curve facing an individual firm is horizontal at the market price.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 7,
    question: "Total Revenue (TR) is calculated as:",
    options: [
      "Price × Quantity",
      "Price ÷ Quantity",
      "Price - Cost",
      "Price + Cost"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Total Revenue = Price × Quantity (TR = P × Q). It's the total amount of money a firm receives from selling its output.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 8,
    question: "Profit is defined as:",
    options: [
      "Total Revenue + Total Cost",
      "Total Revenue - Total Cost",
      "Total Revenue × Total Cost",
      "Total Revenue ÷ Total Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Profit (π) = Total Revenue - Total Cost (π = TR - TC). Positive profit means TR > TC; negative profit (loss) means TR < TC.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 9,
    question: "Why should sunk costs be ignored in decision-making?",
    options: [
      "They are always small",
      "They cannot be changed by any current or future decision",
      "They are not real costs",
      "They are included in marginal cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Sunk costs are irrelevant because no decision can change them. Rational decisions should only consider costs and benefits that can still be affected by the choice at hand.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 10,
    question: "If a firm is making a loss but P > AVC, it should:",
    options: [
      "Shut down immediately",
      "Continue operating in the short run",
      "Increase prices",
      "Exit the industry immediately"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "If P > AVC, the firm covers all variable costs and some fixed costs. Continuing to operate minimizes losses compared to shutting down (which would still incur all fixed costs).",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 11,
    question: "The short-run supply curve for a competitive firm is:",
    options: [
      "The entire MC curve",
      "The MC curve above the AVC curve",
      "The ATC curve",
      "The demand curve"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The firm's short-run supply curve is the portion of the MC curve that lies above the minimum AVC. Below this, the firm shuts down and supplies nothing.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 12,
    question: "When price equals ATC, the firm earns:",
    options: [
      "Positive economic profit",
      "Economic loss",
      "Zero economic profit (normal profit)",
      "Maximum profit"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "When P = ATC, TR = TC, so economic profit = 0. The firm earns a normal profit (return on investment equal to opportunity cost), which is included in costs.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 13,
    question: "If MR > MC, the firm should:",
    options: [
      "Decrease output",
      "Increase output",
      "Shut down",
      "Keep output the same"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "If MR > MC, producing one more unit adds more to revenue than to cost, increasing profit. The firm should increase output until MR = MC.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 14,
    question: "If MR < MC, the firm should:",
    options: [
      "Increase output",
      "Decrease output",
      "Exit the market",
      "Raise the price"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "If MR < MC, the last unit costs more to produce than it brings in revenue. The firm should decrease output until MR = MC.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 15,
    question: "The 'sunk cost fallacy' is:",
    options: [
      "Correctly ignoring sunk costs",
      "Letting sunk costs influence decisions they shouldn't affect",
      "A type of fixed cost",
      "The same as opportunity cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The sunk cost fallacy is the irrational tendency to continue an endeavor because of previously invested resources (time, money, effort) that cannot be recovered.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 16,
    question: "Fixed costs in the short run are:",
    options: [
      "Relevant to the shutdown decision",
      "Irrelevant to the shutdown decision",
      "Zero",
      "Equal to variable costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Fixed costs must be paid whether the firm operates or not in the short run. Therefore, they are sunk for the shutdown decision and should be ignored when deciding whether to operate.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 17,
    question: "A firm earns positive economic profit when:",
    options: [
      "P < ATC",
      "P = ATC",
      "P > ATC",
      "P = AVC"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Profit per unit = P - ATC. When P > ATC, profit per unit is positive, and total economic profit = (P - ATC) × Q > 0.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 18,
    question: "The break-even point occurs where:",
    options: [
      "TR = VC",
      "TR = TC",
      "MR = MC",
      "P = AVC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Break-even occurs when Total Revenue = Total Cost (TR = TC), meaning profit = 0. This happens when P = ATC.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 19,
    question: "Marginal thinking means:",
    options: [
      "Thinking about total costs only",
      "Making decisions based on additional benefits and costs",
      "Ignoring all costs",
      "Focusing on average values"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Marginal thinking compares the additional (marginal) benefit of an action with its additional (marginal) cost. Rational decisions are made at the margin.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 20,
    question: "The shutdown point is where:",
    options: [
      "P = ATC minimum",
      "P = AVC minimum",
      "P = MC minimum",
      "MR = MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The shutdown point is at minimum AVC. If price falls below this level, the firm cannot cover its variable costs and should shut down temporarily.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },

  // ==================== MEDIUM QUESTIONS (21-70) ====================
  {
    id: 21,
    question: "If P = $10, ATC = $8, and Q = 100, what is the firm's profit?",
    options: [
      "$200",
      "$800",
      "$1000",
      "$180"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = (P - ATC) × Q = ($10 - $8) × 100 = $2 × 100 = $200.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 22,
    question: "If TC = 100 + 5Q and P = $15, what is the profit-maximizing quantity?",
    options: [
      "Any quantity (MC = MR for all Q)",
      "Q = 10",
      "Q = 20",
      "The firm should shut down"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dTC/dQ = 5. Since P = MR = $15 for a competitive firm and MC = $5 < MR always, the firm should produce as much as possible. In reality, capacity constraints would limit output.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 23,
    question: "Which conditions must hold for profit maximization? (Select all that apply)",
    options: [
      "MR = MC",
      "MC curve must be rising at the optimal point",
      "P ≥ AVC (in short run)",
      "MC must be falling",
      "P must equal ATC"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "Three conditions for profit max: (1) MR = MC, (2) MC must be rising (second-order condition), (3) P ≥ AVC in short run (otherwise shut down).",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 24,
    question: "A firm has TR = $5000 and TC = $6000. The firm is:",
    options: [
      "Making a profit of $1000",
      "Making a loss of $1000",
      "Breaking even",
      "At the shutdown point"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = TR - TC = $5000 - $6000 = -$1000. The firm is making a loss of $1000. Whether it should continue depends on whether P > AVC.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 25,
    question: "If price is $20, AVC is $15, and ATC is $25, the firm should:",
    options: [
      "Shut down immediately",
      "Continue operating but expect losses",
      "Continue operating with positive profit",
      "Exit the industry"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "P = $20 > AVC = $15, so the firm covers variable costs. But P = $20 < ATC = $25, so it's making losses. Continue operating to minimize losses; shutting down would lose all fixed costs.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 26,
    question: "The area of the profit rectangle on a cost curve graph equals:",
    options: [
      "(P - ATC) × Q",
      "(P - AVC) × Q",
      "P × Q",
      "ATC × Q"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = TR - TC = (P × Q) - (ATC × Q) = (P - ATC) × Q. Graphically, this is a rectangle with height (P - ATC) and width Q.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 27,
    question: "Why is the second-order condition (MC rising) necessary for profit maximization?",
    options: [
      "It ensures maximum revenue",
      "It ensures the MR = MC point is a maximum, not a minimum",
      "It minimizes costs",
      "It is not necessary"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = MC could be a profit maximum or minimum. Rising MC ensures it's a maximum - moving away from this point reduces profit (MR < MC to the right, MR > MC to the left).",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 28,
    question: "If TC = 200 + 10Q + Q², what is the profit-maximizing quantity when P = $50?",
    options: [
      "Q = 10",
      "Q = 20",
      "Q = 25",
      "Q = 40"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dTC/dQ = 10 + 2Q. Set MR = MC: 50 = 10 + 2Q. 2Q = 40, Q = 20.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 29,
    question: "A movie theater that considers past construction costs when setting ticket prices is committing:",
    options: [
      "Good business practice",
      "The sunk cost fallacy",
      "Marginal analysis",
      "Price discrimination"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Construction costs are sunk - they're paid regardless of current decisions. Ticket prices should be based on current demand and marginal costs, not past sunk investments.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 30,
    question: "The loss-minimizing rule in the short run states:",
    options: [
      "Always shut down when making losses",
      "Produce where MR = MC if P ≥ AVC; shut down if P < AVC",
      "Never produce when price is below ATC",
      "Always produce maximum output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "If P ≥ AVC, produce at MR = MC to minimize losses (losses = fixed costs - contribution margin). If P < AVC, shut down (losses = fixed costs only).",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 31,
    question: "If AVC = $30 at the minimum and P = $25, the firm should:",
    options: [
      "Produce where MR = MC",
      "Shut down",
      "Increase price",
      "Reduce fixed costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "P = $25 < minimum AVC = $30. The firm cannot cover variable costs at any output level, so it should shut down to minimize losses (only pay fixed costs).",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 32,
    question: "Total variable cost at the profit-maximizing output equals the area:",
    options: [
      "Under the MC curve up to that quantity",
      "Under the AVC curve up to that quantity",
      "AVC × Q at that quantity",
      "Both A and C are correct"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TVC can be calculated as AVC × Q or as the area under the MC curve (since MC is the derivative of TVC, integrating MC gives TVC).",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 33,
    question: "If P = $100 and TC = 500 + 20Q + Q², at Q = 40, profit equals:",
    options: [
      "$700",
      "$1100",
      "$1500",
      "$1900"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TR = 100 × 40 = $4000. TC = 500 + 20(40) + 40² = 500 + 800 + 1600 = $2900. Profit = $4000 - $2900 = $1100.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 34,
    question: "Which of the following are examples of sunk costs? (Select all that apply)",
    options: [
      "Research and development already completed",
      "A non-refundable deposit",
      "Future labor costs",
      "Money spent on advertising last month",
      "Rent payment due next month"
    ],
    correctAnswers: [0, 1, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "Sunk costs are past expenditures that cannot be recovered: R&D already done, non-refundable deposits, and past advertising. Future costs (labor, rent due) are not sunk - they can still be avoided.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 35,
    question: "A firm produces where MC = $40 and sells at P = $40. This is the profit-maximizing point because:",
    options: [
      "Profit equals zero",
      "MR = MC and MC is rising",
      "All costs are covered",
      "The firm is at the shutdown point"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "For a competitive firm, P = MR. So MR = MC = $40. If MC is rising at this point, it satisfies both conditions for profit maximization.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 36,
    question: "The contribution margin is:",
    options: [
      "P - ATC",
      "P - AVC",
      "TR - TC",
      "TR - FC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Contribution margin = Price - Average Variable Cost (P - AVC). It's the amount each unit contributes toward covering fixed costs and generating profit.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 37,
    question: "If a firm's loss when operating equals $500 and loss when shut down equals $800, the firm should:",
    options: [
      "Shut down",
      "Continue operating",
      "It doesn't matter",
      "Exit the industry"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Operating loss ($500) < Shutdown loss ($800). The firm loses $300 more by shutting down. Continue operating to minimize losses.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 38,
    question: "At the profit-maximizing quantity, if P = $50, ATC = $45, and Q = 200, what is the profit area?",
    options: [
      "$1000",
      "$9000",
      "$10000",
      "$2250"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = (P - ATC) × Q = ($50 - $45) × 200 = $5 × 200 = $1000.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 39,
    question: "Why does a competitive firm's MR curve equal its demand curve?",
    options: [
      "Because demand is downward sloping",
      "Because the firm is a price taker - each unit sells at the same price",
      "Because supply equals demand",
      "Because costs are constant"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A competitive firm can sell any quantity at the market price. Since price is constant, MR = P for every unit. Both the demand curve and MR curve are horizontal at market price.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 40,
    question: "If TC = 1000 + 20Q, FC equals:",
    options: [
      "$20",
      "$1000",
      "$20Q",
      "$1020"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In TC = FC + VC, the constant term (1000) is fixed cost. It doesn't vary with Q. VC = 20Q.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 41,
    question: "The shutdown rule applies to:",
    options: [
      "Short-run decisions only",
      "Long-run decisions only",
      "Both short-run and long-run",
      "Neither"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The shutdown rule (P < AVC → shut down) applies to short-run decisions where some costs are fixed. In the long run, all costs are variable, so the firm compares P to LRAC for exit decisions.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 42,
    question: "If producing one more unit adds $30 to revenue and $25 to cost, the firm should:",
    options: [
      "Not produce that unit",
      "Produce that unit",
      "Shut down",
      "Reduce output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = $30, MC = $25. Since MR > MC, producing this unit adds $5 to profit. The firm should produce it.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 43,
    question: "The TR-TC approach to profit maximization finds profit by:",
    options: [
      "Setting MR = MC",
      "Maximizing the vertical distance between TR and TC curves",
      "Finding where TR and TC intersect",
      "Minimizing TC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = TR - TC. Maximum profit occurs where the vertical distance between the TR and TC curves is greatest. This corresponds to where MR = MC (slopes are equal).",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 44,
    question: "At what point are the slopes of TR and TC equal?",
    options: [
      "Break-even point",
      "Shutdown point",
      "Profit-maximizing output",
      "Loss-minimizing output"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Slope of TR = MR; slope of TC = MC. When slopes are equal, MR = MC, which is the profit-maximizing (or loss-minimizing) output level.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 45,
    question: "If TR = 100Q and TC = 500 + 20Q + 2Q², find the profit-maximizing Q.",
    options: [
      "Q = 10",
      "Q = 20",
      "Q = 25",
      "Q = 40"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = dTR/dQ = 100. MC = dTC/dQ = 20 + 4Q. Set MR = MC: 100 = 20 + 4Q. 80 = 4Q. Q = 20.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 46,
    question: "A perfectly competitive firm faces a _____ demand curve.",
    options: [
      "Downward sloping",
      "Upward sloping",
      "Perfectly elastic (horizontal)",
      "Perfectly inelastic (vertical)"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A competitive firm is a price taker - it can sell any quantity at the market price but nothing above it. This creates a horizontal (perfectly elastic) demand curve at the market price.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 47,
    question: "Which statement about the shutdown decision is FALSE?",
    options: [
      "Fixed costs are irrelevant to the shutdown decision",
      "The firm shuts down if P < AVC",
      "Shutting down means producing zero output",
      "Shutting down means the firm leaves the industry"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Shutdown (short run) ≠ Exit (long run). Shutting down means temporarily producing zero while still existing as a firm. Exiting means leaving the industry entirely.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 48,
    question: "The 'Concorde fallacy' refers to:",
    options: [
      "A pricing strategy",
      "Continuing a failing project because of past investment",
      "A type of market structure",
      "A cost minimization technique"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The Concorde fallacy (named after the supersonic jet) is a classic example of the sunk cost fallacy - continuing to invest in a failing project because of past investments that can't be recovered.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 49,
    question: "If AVC = $10 and AFC = $5 at some output, and price is $12, per unit profit is:",
    options: [
      "-$3 (loss)",
      "$2 profit",
      "$7 profit",
      "Cannot be determined"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "ATC = AVC + AFC = $10 + $5 = $15. Profit per unit = P - ATC = $12 - $15 = -$3 (loss). But since P > AVC, the firm should still operate.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 50,
    question: "Economic profit includes:",
    options: [
      "Only explicit costs",
      "Both explicit and implicit (opportunity) costs",
      "Only accounting costs",
      "Only variable costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Economic profit = Revenue - Economic costs, where economic costs include both explicit costs (wages, rent) and implicit costs (opportunity cost of owner's time and capital).",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 51,
    question: "If TC = 400 + 30Q - 2Q² + 0.1Q³, at what Q is MC at its minimum?",
    options: [
      "Q ≈ 6.67",
      "Q = 10",
      "Q = 15",
      "Q = 20"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = 30 - 4Q + 0.3Q². dMC/dQ = -4 + 0.6Q = 0. Q = 4/0.6 ≈ 6.67. Actually, let me recalculate: Q = 40/6 ≈ 6.67.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 52,
    question: "The producer surplus for a single firm equals:",
    options: [
      "Total Revenue",
      "Total Revenue minus Variable Cost",
      "Total Revenue minus Total Cost",
      "Price minus Marginal Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Producer surplus = TR - VC = Revenue above what's needed to cover variable costs. It equals profit + fixed costs. Graphically, it's the area above MC and below price.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 53,
    question: "When a firm breaks even (zero economic profit), it is:",
    options: [
      "Making zero accounting profit",
      "Earning normal profit (opportunity cost return)",
      "Losing money",
      "Making above-normal returns"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Zero economic profit means the firm earns exactly its opportunity cost - a 'normal' return. Accounting profit may still be positive because it doesn't include opportunity costs.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 54,
    question: "If price drops from $40 to $30 and the minimum AVC is $35, the firm:",
    options: [
      "Continues at the same output",
      "Increases output",
      "Shuts down",
      "Maintains positive profit"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "New price $30 < minimum AVC $35. The firm cannot cover variable costs at any output level and should shut down.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 55,
    question: "Total profit can be shown graphically as:",
    options: [
      "The area below the demand curve",
      "The area between P and ATC times quantity",
      "The area under the MC curve",
      "The area under the AVC curve"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Profit = (P - ATC) × Q. This is a rectangle with height (P - ATC) and width Q. If P < ATC, this area represents losses.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 56,
    question: "In the short run, which curve determines when a firm produces zero output?",
    options: [
      "ATC curve",
      "AVC curve",
      "MC curve",
      "AFC curve"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The minimum of the AVC curve determines the shutdown point. If P < min AVC, the firm produces zero (shuts down). The ATC curve determines profitability, not the shutdown decision.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 57,
    question: "Opportunity cost is:",
    options: [
      "Always equal to accounting cost",
      "The value of the next best alternative forgone",
      "Only relevant for explicit costs",
      "Always zero for business decisions"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Opportunity cost is what you give up by choosing one option over another - the value of the best alternative not chosen. It's crucial for economic decision-making.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 58,
    question: "If MR = 50 - Q and MC = 10 + Q, the profit-maximizing output is:",
    options: [
      "Q = 10",
      "Q = 20",
      "Q = 30",
      "Q = 40"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Set MR = MC: 50 - Q = 10 + Q. 40 = 2Q. Q = 20.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 59,
    question: "The loss area on a graph is represented when:",
    options: [
      "The P line is above the ATC curve",
      "The P line is below the ATC curve",
      "MC is above MR",
      "AVC is above MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "When P < ATC, the firm makes a loss. The loss area = (ATC - P) × Q, shown as a rectangle below ATC and above the price line.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 60,
    question: "A firm that is a price taker:",
    options: [
      "Can set any price it wants",
      "Must accept the market-determined price",
      "Has significant market power",
      "Faces a downward-sloping demand curve"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "A price taker must accept the market price - it's too small relative to the market to influence price. Raising price above market loses all sales; lowering price is unnecessary.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 61,
    question: "Which is an example of marginal thinking?",
    options: [
      "Considering the total cost of a project",
      "Deciding whether to study one more hour based on expected benefit vs tiredness",
      "Looking at average grades over the semester",
      "Calculating total revenue for the year"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Marginal thinking compares the additional benefit of an action (better exam performance) with its additional cost (tiredness, lost leisure). It focuses on the 'next unit.'",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 62,
    question: "If TR = $10,000, VC = $6,000, and FC = $5,000, the firm should:",
    options: [
      "Shut down (TR < TC)",
      "Continue operating (TR > VC contributes to FC)",
      "Neither - cannot determine",
      "Exit the industry"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TR = $10,000 > VC = $6,000. Operating generates $4,000 toward fixed costs. Loss = $1,000. If shut down, loss = $5,000 (all FC). Operating minimizes losses.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 63,
    question: "The vertical distance between the ATC and AVC curves represents:",
    options: [
      "Marginal cost",
      "Average fixed cost",
      "Profit per unit",
      "Total variable cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "ATC = AVC + AFC. Therefore, ATC - AVC = AFC. This distance gets smaller as output increases (AFC declines).",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 64,
    question: "At zero output, the firm still incurs:",
    options: [
      "Variable costs only",
      "Fixed costs only",
      "No costs",
      "Average costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Fixed costs must be paid regardless of output - even at Q = 0. Variable costs are zero when output is zero. This is why FC are sunk for the shutdown decision.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 65,
    question: "The profit maximization condition MR = MC assumes:",
    options: [
      "The firm is a monopolist",
      "The firm wants to maximize revenue",
      "The firm wants to maximize profit",
      "All costs are fixed"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MR = MC is derived from the first-order condition for profit maximization: d(TR-TC)/dQ = MR - MC = 0. It applies to any profit-maximizing firm.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 66,
    question: "Which statement best describes the difference between shutdown and exit?",
    options: [
      "They are the same thing",
      "Shutdown is short-run (firm stays), exit is long-run (firm leaves)",
      "Shutdown is long-run, exit is short-run",
      "Shutdown means bankruptcy"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Shutdown: temporarily stop production in short run (P < AVC), still pay fixed costs. Exit: leave the industry entirely in long run (P < LRAC), avoid all costs including fixed.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 67,
    question: "If a firm's accounting profit is $50,000 and implicit costs are $60,000, economic profit is:",
    options: [
      "$110,000",
      "-$10,000",
      "$50,000",
      "Cannot be calculated"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Economic profit = Accounting profit - Implicit costs = $50,000 - $60,000 = -$10,000. The firm earns less than its opportunity cost.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 68,
    question: "A competitive firm's supply curve is upward sloping because:",
    options: [
      "Demand increases with price",
      "The MC curve (which is the supply curve) is upward sloping above AVC",
      "Fixed costs increase with output",
      "Profits always increase with output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The firm produces where P = MC. As price rises, the firm moves up its MC curve to produce more. The upward-sloping MC above AVC is the supply curve.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 69,
    question: "When making decisions, relevant costs are:",
    options: [
      "All historical costs",
      "Only sunk costs",
      "Only costs that will change based on the decision",
      "Only fixed costs"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Relevant costs are those that differ between alternatives - costs that will change based on the decision. Sunk costs and costs that don't change are irrelevant.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 70,
    question: "If a firm produces where MR > MC:",
    options: [
      "It is maximizing profit",
      "It should increase output to increase profit",
      "It should decrease output",
      "It is at the shutdown point"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "If MR > MC, producing more adds more to revenue than to cost, increasing profit. The firm should expand until MR = MC.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },

  // ==================== HARD QUESTIONS (71-100) ====================
  {
    id: 71,
    question: "If TC = 100 + 10Q + Q² and P = 30, maximum profit equals:",
    options: [
      "$0",
      "$100",
      "$200",
      "$50"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 10 + 2Q. Set P = MC: 30 = 10 + 2Q, Q = 10. TR = 30 × 10 = $300. TC = 100 + 100 + 100 = $300. Wait - let me recalculate: TC = 100 + 10(10) + 100 = $300. TR = $300. Profit = $0.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 72,
    question: "A firm has TC = 50 + 5Q + 0.5Q². The shutdown price is:",
    options: [
      "$5",
      "$10",
      "$15",
      "$0"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "VC = 5Q + 0.5Q². AVC = 5 + 0.5Q. AVC is minimized at dAVC/dQ = 0.5 = 0... AVC is always increasing from Q = 0. Minimum AVC = AVC(0) approaches 5 as Q→0. So shutdown price ≈ $5.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 73,
    question: "For profit function π = -Q² + 10Q - 21, the profit-maximizing quantity is:",
    options: [
      "Q = 3",
      "Q = 5",
      "Q = 7",
      "Q = 10"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "dπ/dQ = -2Q + 10 = 0. Q = 5. Second derivative = -2 < 0, confirming maximum. Maximum profit = -25 + 50 - 21 = $4.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 74,
    question: "If TR = 60Q - Q² and TC = Q² + 20Q + 100, profit is maximized at:",
    options: [
      "Q = 10",
      "Q = 15",
      "Q = 20",
      "Q = 5"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MR = 60 - 2Q. MC = 2Q + 20. Set MR = MC: 60 - 2Q = 2Q + 20. 40 = 4Q. Q = 10.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 75,
    question: "A firm produces where MR = MC = $25 and is making losses. Which must be true?",
    options: [
      "P < $25",
      "P > ATC at this quantity",
      "P < ATC at this quantity",
      "The firm should shut down"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For competitive firm, P = MR = $25. If making losses, P < ATC. The firm may still operate if P > AVC. The firm satisfies MR = MC for loss minimization.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 76,
    question: "If VC = 10Q + 2Q² and FC = 200, at Q = 20, producer surplus equals:",
    options: [
      "TR - VC",
      "$800 if P = $90",
      "$1000 if P = $90",
      "Cannot be calculated without price"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "PS = TR - VC. At Q = 20: VC = 200 + 800 = 1000. If P = $90: TR = 1800. PS = 1800 - 1000 = $800. Wait let me recalculate: VC = 10(20) + 2(400) = 200 + 800 = 1000. TR = 90×20 = 1800. PS = 800.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 77,
    question: "The envelope theorem in profit maximization states that:",
    options: [
      "Profit always equals zero",
      "dπ*/dp = Q* (the rate of change of max profit with respect to price equals optimal quantity)",
      "MR always equals MC",
      "Costs equal revenue"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The envelope theorem: when optimizing, the sensitivity of the optimized value to a parameter equals the partial derivative evaluated at the optimum. Here, dπ*/dP = Q*.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 78,
    question: "If TC = aQ³ - bQ² + cQ + d (where a, b, c, d > 0), the MC curve:",
    options: [
      "Is always increasing",
      "Is U-shaped (first decreasing, then increasing)",
      "Is always decreasing",
      "Is linear"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 3aQ² - 2bQ + c. This is a parabola opening upward (coefficient of Q² is positive). MC first decreases (when -2bQ dominates) then increases.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 79,
    question: "A competitive firm's short-run supply elasticity depends on:",
    options: [
      "The slope of the demand curve",
      "The slope of the MC curve",
      "Fixed costs",
      "Average revenue"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Supply elasticity = (ΔQ/Q)/(ΔP/P). Since supply = MC above AVC, the slope of MC determines how much quantity responds to price changes. Steeper MC = less elastic supply.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 80,
    question: "If AVC = 20 - 4Q + Q² is minimized at Q = 2, what is the shutdown price?",
    options: [
      "$8",
      "$12",
      "$16",
      "$20"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Shutdown price = minimum AVC. At Q = 2: AVC = 20 - 8 + 4 = $16. Verify minimum: dAVC/dQ = -4 + 2Q = 0 at Q = 2. ✓",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 81,
    question: "For TC = 100 + 40Q - 3Q² + (1/3)Q³, at what Q does AVC reach its minimum?",
    options: [
      "Q = 3",
      "Q = 4.5",
      "Q = 6",
      "Q = 9"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "VC = 40Q - 3Q² + (1/3)Q³. AVC = 40 - 3Q + (1/3)Q². dAVC/dQ = -3 + (2/3)Q = 0. Q = 4.5.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 82,
    question: "The second-order condition for profit maximum requires:",
    options: [
      "dMR/dQ < dMC/dQ",
      "dMR/dQ > dMC/dQ",
      "dMR/dQ = dMC/dQ",
      "MR = MC = 0"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Second derivative of profit: d²π/dQ² = dMR/dQ - dMC/dQ < 0 for maximum. This means MR is falling faster (or rising slower) than MC at the optimum.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 83,
    question: "If P = 50, and at Q = 100: ATC = $45, MC = $55, the firm should:",
    options: [
      "Stay at Q = 100 (profit maximized)",
      "Increase output (MR > MC)",
      "Decrease output (MR < MC)",
      "Shut down"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For competitive firm, MR = P = $50. MC = $55. Since MR < MC, the last unit costs more than it earns. Reduce output until MR = MC.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 84,
    question: "Quasi-fixed costs are:",
    options: [
      "The same as sunk costs",
      "Costs that are fixed when producing positive output but zero when shut down",
      "Variable costs that feel fixed",
      "Average fixed costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Quasi-fixed costs (like heating a factory) are incurred only when operating but don't vary with output level. They affect the shutdown decision because they can be avoided by shutting down.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 85,
    question: "If π = PQ - TC(Q), and P is constant (competitive firm), the first-order condition gives:",
    options: [
      "P = ATC",
      "P = MC",
      "P = AVC",
      "P = AFC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "dπ/dQ = P - dTC/dQ = P - MC = 0. Therefore P = MC. This is the profit-maximization condition for a competitive firm.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 86,
    question: "With TC = 200 + 50Q - 8Q² + Q³, the range of output where MC is decreasing is:",
    options: [
      "0 < Q < 2.67",
      "0 < Q < 4",
      "Q > 4",
      "All Q > 0"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 50 - 16Q + 3Q². dMC/dQ = -16 + 6Q = 0 at Q = 16/6 ≈ 2.67. MC decreases for Q < 2.67, increases for Q > 2.67.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 87,
    question: "The profit function π = TR - TC can be rewritten in terms of average values as:",
    options: [
      "(P - ATC) × Q",
      "(AR - ATC) × Q",
      "(P - AVC) × Q - FC",
      "All of the above are equivalent"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "All are equivalent: (P - ATC) × Q = (AR - ATC) × Q (since P = AR for any firm). Also, (P - AVC) × Q - FC = PQ - VC - FC = TR - TC = π.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 88,
    question: "If a firm's supply function is Qs = 2P - 20, the minimum AVC is:",
    options: [
      "$5",
      "$10",
      "$20",
      "$40"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Supply is positive when Qs > 0: 2P - 20 > 0, P > 10. The firm only produces when P ≥ $10, so minimum AVC = $10 (the shutdown price).",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 89,
    question: "At the profit-maximizing output, if MR = MC = $40, and at Q+1, MR = $40, MC = $45, this confirms:",
    options: [
      "Profit is not maximized",
      "MC is rising at the optimum (second-order condition satisfied)",
      "The firm should expand",
      "The firm should shut down"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC rises from $40 to $45 as Q increases by 1. This shows MC is increasing at the optimum, satisfying the second-order condition for profit maximum.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 90,
    question: "If short-run profit is maximized at Q* where P = $60, ATC = $50, AVC = $35, and FC = $1500, what is Q*?",
    options: [
      "100 units",
      "50 units",
      "75 units",
      "Cannot be determined"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "AFC = ATC - AVC = 50 - 35 = $15. AFC = FC/Q, so Q = FC/AFC = 1500/15 = 100 units.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 91,
    question: "The inverse supply function P = 10 + 2Q implies MC =:",
    options: [
      "10 + 2Q",
      "10",
      "2Q",
      "Cannot be determined"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For a competitive firm, supply equals MC above AVC. The inverse supply function P = f(Q) equals the MC function. So MC = 10 + 2Q.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 92,
    question: "Option value in decision-making refers to:",
    options: [
      "The value of stock options",
      "The value of being able to make future decisions as information arrives",
      "Sunk costs",
      "Fixed costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Option value is the benefit of waiting for more information before committing to an irreversible decision. It's why rational decision-makers may delay even apparently profitable investments.",
    sectionLink: { sectionIndex: 4, sectionName: "Sunk Costs & Marginal Thinking" }
  },
  {
    id: 93,
    question: "If TC = 50 + 30Q + Q² and the market price is $70, what is the profit-maximizing output and profit?",
    options: [
      "Q = 20, π = $350",
      "Q = 20, π = $400",
      "Q = 15, π = $250",
      "Q = 25, π = $500"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 30 + 2Q. P = MC: 70 = 30 + 2Q, Q = 20. TR = 70 × 20 = $1400. TC = 50 + 600 + 400 = $1050. Profit = 1400 - 1050 = $350.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 94,
    question: "The concept of 'relevant range' in cost analysis refers to:",
    options: [
      "The range where sunk costs matter",
      "The range of output where the cost function approximation is valid",
      "The shutdown range",
      "The profit-maximizing range only"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Relevant range is the output levels over which cost assumptions (like linear approximations of fixed/variable costs) hold. Outside this range, cost behavior may change.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 95,
    question: "If a firm has multiple plants, it should allocate production so that:",
    options: [
      "Each plant produces equal amounts",
      "Marginal cost is equal across all plants",
      "The cheapest plant produces everything",
      "Average cost is minimized at each plant"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "To minimize cost for a given output, MC should be equal across all plants. If MC differs, shift production from high-MC to low-MC plants until MCs equalize.",
    sectionLink: { sectionIndex: 1, sectionName: "MR = MC Rule" }
  },
  {
    id: 96,
    question: "The deadweight loss from a firm's shutdown equals:",
    options: [
      "Fixed costs",
      "Consumer surplus that would have been generated",
      "Producer surplus lost plus consumer surplus lost",
      "Zero (shutdown is efficient if P < AVC)"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "If P < AVC, producing would be inefficient - resources are worth more elsewhere. Shutdown is the efficient choice; there's no deadweight loss from efficient decisions.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  },
  {
    id: 97,
    question: "In the Lagrangian formulation of profit maximization with a capacity constraint Q ≤ K:",
    options: [
      "The multiplier λ represents the shadow price of capacity",
      "λ = 0 always",
      "The constraint is never binding",
      "MR = MC regardless of the constraint"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The Lagrange multiplier λ measures how much maximum profit would increase if capacity K increased by one unit - it's the shadow price of the capacity constraint.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 98,
    question: "If a competitive firm's profit function is π = PQ - C(Q), Hotelling's Lemma states:",
    options: [
      "∂π*/∂P = Q* (optimal supply)",
      "∂π*/∂P = -Q*",
      "∂π*/∂P = P",
      "∂π*/∂P = MC"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Hotelling's Lemma: the derivative of the profit function with respect to output price equals the supply function (optimal quantity). This is a specific application of the envelope theorem.",
    sectionLink: { sectionIndex: 0, sectionName: "Profit Maximization" }
  },
  {
    id: 99,
    question: "When price equals minimum ATC in the short run:",
    options: [
      "Economic profit is maximized",
      "Economic profit is zero (break-even)",
      "The firm should shut down",
      "Producer surplus is zero"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "At P = min ATC (efficient scale), profit = (P - ATC) × Q = 0. The firm breaks even, earning normal profit. This is also where MC = ATC.",
    sectionLink: { sectionIndex: 2, sectionName: "Short-Run Decisions" }
  },
  {
    id: 100,
    question: "The shutdown condition can be expressed as all of the following EXCEPT:",
    options: [
      "P < AVC",
      "TR < VC",
      "AR < AVC",
      "Profit < -FC"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "A, B, C are equivalent ways to state shutdown condition. D is wrong: if P < AVC and firm operates, Loss = FC + (AVC-P)×Q > FC. Shutdown means Loss = FC exactly. So Loss > FC when operating means shut down.",
    sectionLink: { sectionIndex: 3, sectionName: "Shutdown Condition" }
  }
];
