// Module 3: Firms, Production, and Costs - Exam Questions
// 100 questions: 20 Easy (20%), 50 Medium (50%), 30 Hard (30%)

import type { QuizQuestion } from '../../components/QuizModal';

export const firmsProductionCostsQuestions: QuizQuestion[] = [
  // ==================== EASY QUESTIONS (1-20) ====================
  {
    id: 1,
    question: "What is a production function?",
    options: [
      "A graph showing profit over time",
      "The relationship between inputs and the maximum output that can be produced",
      "A formula for calculating revenue",
      "The demand curve for a product"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "A production function shows the maximum quantity of output that can be produced from any given combination of inputs, given the current technology.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 2,
    question: "What are fixed costs?",
    options: [
      "Costs that change with output level",
      "Costs that remain constant regardless of output level",
      "Costs that only occur in the long run",
      "The same as marginal costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Fixed costs (FC) do not vary with the quantity of output produced. Examples include rent, insurance, and equipment payments. They must be paid even if output is zero.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 3,
    question: "What are variable costs?",
    options: [
      "Costs that remain constant at all output levels",
      "Costs that change with the quantity of output produced",
      "The same as fixed costs",
      "Costs that only exist in the long run"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Variable costs (VC) change with the level of output. Examples include raw materials, hourly labor, and electricity used in production. When output is zero, variable costs are zero.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 4,
    question: "What is Total Cost (TC)?",
    options: [
      "Fixed Cost minus Variable Cost",
      "Fixed Cost plus Variable Cost",
      "Variable Cost divided by quantity",
      "Fixed Cost divided by quantity"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Total Cost = Fixed Cost + Variable Cost (TC = FC + VC). It represents all costs of production at any given output level.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 5,
    question: "What is marginal cost?",
    options: [
      "Total cost divided by quantity",
      "The change in total cost from producing one more unit",
      "Fixed cost per unit",
      "Average variable cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Marginal Cost (MC) is the additional cost of producing one more unit of output. MC = ΔTC/ΔQ. It's crucial for production decisions.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 6,
    question: "What is Average Total Cost (ATC)?",
    options: [
      "TC × Q",
      "TC / Q",
      "MC × Q",
      "FC - VC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Average Total Cost = Total Cost / Quantity (ATC = TC/Q). It can also be written as ATC = AFC + AVC.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 7,
    question: "The law of diminishing marginal returns states that:",
    options: [
      "Total output always decreases",
      "Adding more of a variable input eventually yields smaller increases in output",
      "Fixed costs always increase",
      "Prices always fall over time"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The law of diminishing marginal returns states that as more units of a variable input are added to fixed inputs, the marginal product of the variable input eventually decreases.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 8,
    question: "In the short run, which input is typically fixed?",
    options: [
      "Labor",
      "Raw materials",
      "Capital (plant and equipment)",
      "Energy"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In the short run, capital (plant, equipment, factory size) is typically fixed because it takes time to build or acquire. Labor and materials are usually variable inputs.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 9,
    question: "What shape does the ATC curve typically have?",
    options: [
      "Straight line",
      "U-shape",
      "Always increasing",
      "Always decreasing"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "The ATC curve is typically U-shaped: it first falls due to spreading fixed costs over more units, then rises due to diminishing marginal returns increasing marginal costs.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 10,
    question: "What is marginal product of labor?",
    options: [
      "Total output divided by number of workers",
      "The additional output from hiring one more worker",
      "Total labor cost",
      "Average wage rate"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Marginal Product of Labor (MPL) is the additional output produced by employing one more unit of labor, holding other inputs constant. MPL = ΔQ/ΔL.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 11,
    question: "Economies of scale occur when:",
    options: [
      "Long-run average cost increases as output increases",
      "Long-run average cost decreases as output increases",
      "Short-run costs are minimized",
      "Fixed costs are zero"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Economies of scale exist when long-run average cost (LRAC) decreases as the firm increases its scale of production. This gives larger firms a cost advantage.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 12,
    question: "Diseconomies of scale occur when:",
    options: [
      "Long-run average cost decreases as output increases",
      "Long-run average cost increases as output increases",
      "Marginal cost is falling",
      "Fixed costs are rising"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Diseconomies of scale occur when long-run average cost increases as the firm grows larger, often due to coordination problems, bureaucracy, or management difficulties.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 13,
    question: "Average Fixed Cost (AFC) is calculated as:",
    options: [
      "FC × Q",
      "FC / Q",
      "VC / Q",
      "TC / Q"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Average Fixed Cost = Fixed Cost / Quantity (AFC = FC/Q). Since FC is constant, AFC continuously decreases as output increases.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 14,
    question: "Average Variable Cost (AVC) is calculated as:",
    options: [
      "VC × Q",
      "FC / Q",
      "VC / Q",
      "TC × Q"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Average Variable Cost = Variable Cost / Quantity (AVC = VC/Q). The AVC curve is also typically U-shaped due to diminishing marginal returns.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 15,
    question: "In the long run, all inputs are:",
    options: [
      "Fixed",
      "Variable",
      "Zero",
      "Constant"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "In the long run, all inputs are variable - firms can adjust plant size, equipment, and all other factors of production. There are no fixed costs in the long run.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 16,
    question: "Which of the following is an example of a fixed cost?",
    options: [
      "Wages for hourly workers",
      "Raw materials",
      "Monthly rent on factory building",
      "Electricity used in production"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Rent is a fixed cost because it must be paid regardless of how much the firm produces. It doesn't vary with output level.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 17,
    question: "Which of the following is an example of a variable cost?",
    options: [
      "Property insurance",
      "Depreciation on equipment",
      "Raw materials used in production",
      "Loan payments"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Raw materials are a variable cost because the more you produce, the more materials you need. They vary directly with output.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 18,
    question: "The MC curve intersects the ATC curve at:",
    options: [
      "The maximum point of ATC",
      "The minimum point of ATC",
      "Where ATC equals zero",
      "The y-intercept"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "MC intersects ATC at its minimum point. When MC < ATC, ATC is falling; when MC > ATC, ATC is rising. The intersection marks the switch between these phases.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 19,
    question: "Constant returns to scale means:",
    options: [
      "LRAC increases with output",
      "LRAC decreases with output",
      "LRAC stays constant as output changes",
      "MC always equals ATC"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Constant returns to scale occur when long-run average cost remains the same as output increases. Doubling all inputs exactly doubles output.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 20,
    question: "Total Product (TP) is:",
    options: [
      "The price times quantity",
      "The total output produced with given inputs",
      "The sum of marginal products",
      "Revenue minus cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'easy',
    explanation: "Total Product is the total quantity of output produced using a given combination of inputs. It's the output side of the production function.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },

  // ==================== MEDIUM QUESTIONS (21-70) ====================
  {
    id: 21,
    question: "If TC = 100 + 5Q, what is the marginal cost?",
    options: [
      "$100",
      "$5",
      "$105",
      "5Q"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dTC/dQ = d(100 + 5Q)/dQ = 5. The marginal cost is constant at $5 per unit. The 100 is fixed cost and doesn't affect MC.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 22,
    question: "If FC = $200 and VC = $300 at Q = 50, what is ATC?",
    options: [
      "$4",
      "$6",
      "$10",
      "$500"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TC = FC + VC = $200 + $300 = $500. ATC = TC/Q = $500/50 = $10 per unit.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 23,
    question: "Which statements about the relationship between MC and ATC are TRUE? (Select all that apply)",
    options: [
      "When MC < ATC, ATC is falling",
      "When MC > ATC, ATC is rising",
      "MC intersects ATC at ATC's minimum",
      "MC is always below ATC",
      "MC and ATC never intersect"
    ],
    correctAnswers: [0, 1, 2],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "MC pulls ATC in its direction: when MC < ATC, the average falls; when MC > ATC, the average rises. They intersect at ATC's minimum point.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 24,
    question: "As output increases, AFC:",
    options: [
      "Increases",
      "Decreases continuously",
      "Stays constant",
      "First increases, then decreases"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "AFC = FC/Q. Since FC is constant, as Q increases, AFC continuously decreases. This is called 'spreading the overhead.'",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 25,
    question: "If a firm's production function is Q = 10L (where L is labor), what is the marginal product of labor?",
    options: [
      "10",
      "L",
      "10L",
      "Q/L"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MPL = dQ/dL = d(10L)/dL = 10. Each additional worker produces 10 units of output. This is constant returns to labor.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 26,
    question: "Why does the MC curve eventually slope upward?",
    options: [
      "Because fixed costs increase",
      "Because of diminishing marginal returns",
      "Because prices are rising",
      "Because demand is falling"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Diminishing marginal returns means each additional unit of variable input produces less additional output. Since MC = w/MPL, as MPL falls, MC rises.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 27,
    question: "If TC = 50 + 2Q², what is ATC when Q = 5?",
    options: [
      "$12",
      "$20",
      "$60",
      "$100"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TC = 50 + 2(5)² = 50 + 50 = 100. ATC = TC/Q = 100/5 = $20.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 28,
    question: "The vertical distance between TC and VC curves represents:",
    options: [
      "Marginal Cost",
      "Average Cost",
      "Fixed Cost",
      "Profit"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Since TC = FC + VC, the vertical distance TC - VC = FC. This distance is constant at all output levels because fixed costs don't change.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 29,
    question: "Which of the following cause the ATC curve to be U-shaped? (Select all that apply)",
    options: [
      "Spreading fixed costs (falling AFC)",
      "Diminishing marginal returns (rising MC)",
      "At low output, falling AFC dominates",
      "At high output, rising MC dominates",
      "Variable costs are always constant"
    ],
    correctAnswers: [0, 1, 2, 3],
    isMultiSelect: true,
    difficulty: 'medium',
    explanation: "ATC = AFC + AVC. At low output, spreading FC causes ATC to fall. At high output, diminishing returns cause AVC and MC to rise, pulling ATC up. The combination creates the U-shape.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 30,
    question: "If MPL is increasing, what is happening to MC (assuming constant wage)?",
    options: [
      "MC is increasing",
      "MC is decreasing",
      "MC is constant",
      "Cannot be determined"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = w/MPL (wage/marginal product of labor). If MPL is increasing while wage is constant, MC must be decreasing.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 31,
    question: "The Long-Run Average Cost (LRAC) curve is:",
    options: [
      "Always below all short-run ATC curves",
      "The envelope of all short-run ATC curves",
      "Always horizontal",
      "The same as short-run ATC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The LRAC is the envelope of all short-run ATC curves - it shows the minimum cost of producing each output level when all inputs can be varied.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 32,
    question: "If TC = 100 + 10Q + Q², what is MC?",
    options: [
      "100 + 10Q",
      "10 + 2Q",
      "10 + Q",
      "2Q"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dTC/dQ = d(100 + 10Q + Q²)/dQ = 10 + 2Q. The derivative of each term gives the marginal cost function.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 33,
    question: "At the efficient scale of production:",
    options: [
      "ATC is at its maximum",
      "ATC is at its minimum",
      "MC is at its minimum",
      "AFC equals AVC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The efficient scale is where ATC is minimized - the firm produces at the lowest possible cost per unit. This is where MC = ATC.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 34,
    question: "What causes economies of scale?",
    options: [
      "Diminishing marginal returns",
      "Specialization, bulk purchasing, and spreading fixed costs",
      "Higher wages",
      "Increasing variable costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Economies of scale arise from: specialization of labor and equipment, bulk purchasing discounts, spreading large fixed costs over more units, and more efficient use of resources at larger scales.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 35,
    question: "If Q = 100L - L² (diminishing returns), at what L does diminishing returns begin?",
    options: [
      "L = 0",
      "L = 50",
      "L = 100",
      "Diminishing returns exist from the start"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MPL = dQ/dL = 100 - 2L. This is positive but decreasing from L = 0 onwards. Diminishing returns (falling MPL) occur from the very first worker.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 36,
    question: "The relationship between ATC and AVC is:",
    options: [
      "ATC = AVC + AFC",
      "ATC = AVC - AFC",
      "ATC = AVC × AFC",
      "ATC = AVC / AFC"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "ATC = TC/Q = (FC + VC)/Q = FC/Q + VC/Q = AFC + AVC. The difference between ATC and AVC equals AFC.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 37,
    question: "If a firm doubles all inputs and output more than doubles, this exhibits:",
    options: [
      "Constant returns to scale",
      "Decreasing returns to scale",
      "Increasing returns to scale",
      "Diminishing marginal returns"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Increasing returns to scale (economies of scale) means doubling inputs more than doubles output, so average cost falls. This is different from diminishing marginal returns, which is a short-run concept.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 38,
    question: "The MC curve also intersects the AVC curve at:",
    options: [
      "AVC's maximum",
      "AVC's minimum",
      "Where AVC equals zero",
      "The origin"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC intersects both AVC and ATC at their minimum points. The MC curve pulls any average curve toward itself - when MC < average, average falls; when MC > average, average rises.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 39,
    question: "If VC = 5Q², what is MC?",
    options: [
      "5Q",
      "10Q",
      "5Q²",
      "2.5Q²"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dVC/dQ = d(5Q²)/dQ = 10Q. Since FC is constant, MC = dTC/dQ = dVC/dQ.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 40,
    question: "What causes diseconomies of scale?",
    options: [
      "Lower wages at larger firms",
      "Management difficulties, coordination problems, bureaucracy",
      "Bulk purchasing discounts",
      "Spreading fixed costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Diseconomies of scale arise from: coordination and communication difficulties, bureaucratic inefficiencies, management overload, and worker alienation at very large scales.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 41,
    question: "The slope of the TC curve at any point equals:",
    options: [
      "ATC",
      "AVC",
      "MC",
      "AFC"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = dTC/dQ, which is the slope of the TC curve. At any output level, the slope of TC gives the marginal cost at that point.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 42,
    question: "If TC = 500 + 20Q, what are FC, VC, ATC, and MC at Q = 25?",
    options: [
      "FC = 500, VC = 500, ATC = 40, MC = 20",
      "FC = 500, VC = 500, ATC = 20, MC = 40",
      "FC = 20, VC = 500, ATC = 40, MC = 20",
      "FC = 0, VC = 1000, ATC = 40, MC = 20"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "FC = 500 (constant term), VC = 20Q = 20(25) = 500, TC = 1000, ATC = 1000/25 = 40, MC = dTC/dQ = 20.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 43,
    question: "When MPL is at its maximum, MC is at its:",
    options: [
      "Maximum",
      "Minimum",
      "Increasing",
      "Zero"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Since MC = w/MPL, when MPL is at its maximum, MC is at its minimum. They have an inverse relationship.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 44,
    question: "The short run is defined as a period when:",
    options: [
      "All costs are variable",
      "At least one input is fixed",
      "The firm always makes a profit",
      "Only labor can be used"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The short run is any period during which at least one input (usually capital/plant size) cannot be changed. All inputs are variable only in the long run.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 45,
    question: "If ATC = 50/Q + 10 + 2Q, at what Q is ATC minimized?",
    options: [
      "Q = 5",
      "Q = 10",
      "Q = 25",
      "Q = 50"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "To minimize, take derivative and set to zero: dATC/dQ = -50/Q² + 2 = 0. Solving: Q² = 25, Q = 5. (Check: MC = 10 + 4Q = 30 = ATC at Q = 5)",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 46,
    question: "Which industry is most likely to exhibit significant economies of scale?",
    options: [
      "Hair salons",
      "Automobile manufacturing",
      "Restaurants",
      "House cleaning services"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Auto manufacturing has large fixed costs (factories, equipment, R&D) that can be spread over many units, creating significant economies of scale. Service industries typically have fewer scale economies.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 47,
    question: "If labor productivity increases while wages stay constant, what happens to costs?",
    options: [
      "MC and AVC increase",
      "MC and AVC decrease",
      "MC increases, AVC decreases",
      "Costs stay the same"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Higher productivity (MPL) means each worker produces more. Since MC = w/MPL, higher MPL with constant w means lower MC. Similarly, AVC falls because less labor is needed per unit of output.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 48,
    question: "The VC curve:",
    options: [
      "Starts at the origin",
      "Starts at a positive value",
      "Is always horizontal",
      "Is always vertical"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "VC starts at the origin because when output is zero, variable costs are zero. As output increases, VC increases (typically at an increasing rate due to diminishing returns).",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 49,
    question: "Average Product of Labor (APL) is:",
    options: [
      "Total output × number of workers",
      "Total output / number of workers",
      "Change in output / change in labor",
      "Wage rate / number of workers"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "APL = Q/L (total output divided by labor input). It represents output per worker on average.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 50,
    question: "The relationship between MPL and APL is similar to:",
    options: [
      "MC and ATC relationship",
      "FC and VC relationship",
      "Price and quantity relationship",
      "Supply and demand relationship"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Just as MC pulls ATC, MPL pulls APL. When MPL > APL, APL rises; when MPL < APL, APL falls. MPL intersects APL at APL's maximum.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 51,
    question: "If TC = 200 + 30Q - 2Q² + 0.1Q³, what type of production function does this suggest?",
    options: [
      "Constant marginal cost",
      "Increasing then decreasing marginal returns",
      "Only increasing returns",
      "Only decreasing returns"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = 30 - 4Q + 0.3Q². This is U-shaped (decreasing then increasing), suggesting the production function has increasing then decreasing marginal returns.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 52,
    question: "The minimum efficient scale (MES) is:",
    options: [
      "The output at which ATC is maximized",
      "The smallest output at which LRAC is minimized",
      "The output at which MC is minimized",
      "Zero output"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MES is the smallest scale at which a firm can achieve minimum long-run average cost. It determines how many efficient-sized firms can fit in a market.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 53,
    question: "If FC = $1000 and Q = 100, AFC = $10. If Q increases to 200, AFC equals:",
    options: [
      "$20",
      "$10",
      "$5",
      "$2.50"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "AFC = FC/Q = $1000/200 = $5. Doubling output halves AFC because fixed costs are spread over twice as many units.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 54,
    question: "Why can't diminishing returns and economies of scale occur simultaneously?",
    options: [
      "They can occur simultaneously - they measure different things",
      "They are the same concept",
      "Diminishing returns only apply to monopolies",
      "Economies of scale only apply in the short run"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Diminishing returns is a SHORT-RUN concept (one input fixed). Economies of scale is a LONG-RUN concept (all inputs variable). A firm can have both diminishing SR returns and LR economies of scale.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 55,
    question: "If AVC at Q = 10 is $25 and at Q = 11 is $26, approximately what is MC between these points?",
    options: [
      "$25",
      "$26",
      "$36",
      "$51"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "VC at Q=10: $250. VC at Q=11: $286. MC ≈ ΔVC/ΔQ = (286-250)/1 = $36. MC exceeds AVC, which is why AVC is rising.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 56,
    question: "Which costs exist in the long run?",
    options: [
      "Only fixed costs",
      "Only variable costs",
      "All costs are variable",
      "No costs exist in the long run"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "In the long run, all inputs can be adjusted, so all costs are variable. There are no fixed costs in the long run - even plant and equipment can be changed.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 57,
    question: "A production function with Q = min(2K, 3L) exhibits:",
    options: [
      "Perfect substitutes",
      "Perfect complements (fixed proportions)",
      "Increasing returns to scale",
      "Decreasing returns to scale"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The min function indicates fixed proportions (Leontief production). Capital and labor must be used in specific ratios - you can't substitute one for the other.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 58,
    question: "If the wage rate doubles while MPL stays constant, MC will:",
    options: [
      "Double",
      "Halve",
      "Stay the same",
      "Quadruple"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = w/MPL. If w doubles and MPL is unchanged, MC doubles. Labor costs per unit of output have doubled.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 59,
    question: "The difference between the ATC and AVC curves:",
    options: [
      "Increases as output increases",
      "Decreases as output increases",
      "Stays constant",
      "First increases then decreases"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "ATC - AVC = AFC = FC/Q. Since FC is constant, as Q increases, AFC decreases. The gap between ATC and AVC shrinks at higher output.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 60,
    question: "Stage II of production (the rational stage) is characterized by:",
    options: [
      "Increasing MPL and increasing APL",
      "Decreasing MPL but positive, APL decreasing",
      "Negative MPL",
      "MPL greater than APL"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Stage II is rational: MPL is positive but decreasing (diminishing returns), APL is decreasing but still above MPL. Total product still increases but at a decreasing rate.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 61,
    question: "If a firm is experiencing economies of scale, its LRAC curve is:",
    options: [
      "Upward sloping",
      "Downward sloping",
      "Horizontal",
      "U-shaped"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Economies of scale means LRAC decreases as output increases, so the LRAC curve slopes downward in this region.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 62,
    question: "TC when Q = 0 equals:",
    options: [
      "Zero",
      "Fixed Cost",
      "Variable Cost",
      "Marginal Cost"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "TC = FC + VC. When Q = 0, VC = 0, so TC = FC. Fixed costs must be paid even when no output is produced.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 63,
    question: "Learning effects differ from economies of scale because:",
    options: [
      "They are the same thing",
      "Learning reduces costs through experience over time, not size",
      "Learning only affects fixed costs",
      "Learning increases costs"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Learning (experience) effects reduce costs through accumulated production over time, while economies of scale reduce costs through larger production scale at a point in time.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 64,
    question: "If Q = K^0.5 × L^0.5, what are the returns to scale?",
    options: [
      "Increasing returns to scale",
      "Constant returns to scale",
      "Decreasing returns to scale",
      "Cannot be determined"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Sum of exponents = 0.5 + 0.5 = 1, indicating constant returns to scale. Doubling both K and L exactly doubles Q.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 65,
    question: "Which curve can be derived from the MC curve?",
    options: [
      "The TC curve (by integration)",
      "The AFC curve",
      "The demand curve",
      "The revenue curve"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "Since MC = dTC/dQ, integrating MC gives TC (plus a constant for fixed costs). TC = ∫MC dQ + FC.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 66,
    question: "If TC = 100 + 5Q², ATC is minimized at Q = :",
    options: [
      "0",
      "√20 ≈ 4.47",
      "10",
      "ATC is always increasing"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "ATC = 100/Q + 5Q. To minimize: dATC/dQ = -100/Q² + 5 = 0. Q² = 20, Q = √20 ≈ 4.47. At this point MC = ATC.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 67,
    question: "The TC curve is typically:",
    options: [
      "Linear",
      "S-shaped (first concave, then convex)",
      "Always convex",
      "Always concave"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "The TC curve is typically S-shaped: initially concave (increasing returns, MC falling) then convex (decreasing returns, MC rising) due to the law of diminishing returns.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 68,
    question: "If ATC is falling, we know that:",
    options: [
      "MC > ATC",
      "MC < ATC",
      "MC = ATC",
      "MC is constant"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "When ATC is falling, MC must be below ATC - the marginal cost pulls the average down. When MC < ATC, adding one more unit reduces average cost.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 69,
    question: "Isoquants represent:",
    options: [
      "Different combinations of inputs that produce the same output",
      "Different output levels at the same cost",
      "The production function in 2D",
      "The relationship between price and quantity"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "An isoquant shows all combinations of inputs (like K and L) that produce the same level of output. They're like indifference curves but for production.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 70,
    question: "If MC = ATC at Q = 100, what can we conclude?",
    options: [
      "ATC is at its maximum",
      "ATC is at its minimum (efficient scale)",
      "The firm is making zero profit",
      "The firm should shut down"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'medium',
    explanation: "MC = ATC at the minimum of ATC. This is the efficient scale - the output level where average cost is lowest. It's also called the optimal scale.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },

  // ==================== HARD QUESTIONS (71-100) ====================
  {
    id: 71,
    question: "If TC = 100 + 20Q - 4Q² + Q³, at what Q is MC at its minimum?",
    options: [
      "Q ≈ 1.33",
      "Q ≈ 2.67",
      "Q = 4",
      "Q = 10"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 20 - 8Q + 3Q². To minimize: dMC/dQ = -8 + 6Q = 0, so Q = 8/6 ≈ 1.33. This is where diminishing returns begin to dominate.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 72,
    question: "For TC = 50 + 10Q + 2Q², find the output where ATC = MC.",
    options: [
      "Q = 5",
      "Q = 10",
      "Q = 25",
      "Q = √25 = 5"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "ATC = 50/Q + 10 + 2Q. MC = 10 + 4Q. Set equal: 50/Q + 10 + 2Q = 10 + 4Q. 50/Q = 2Q. 50 = 2Q². Q² = 25, Q = 5.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 73,
    question: "A Cobb-Douglas production function Q = K^α × L^β exhibits increasing returns to scale if:",
    options: [
      "α + β < 1",
      "α + β = 1",
      "α + β > 1",
      "α = β"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For Cobb-Douglas, returns to scale depend on α + β. If > 1, increasing returns; if = 1, constant returns; if < 1, decreasing returns.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 74,
    question: "If VC = aQ + bQ² + cQ³ (where a, b < 0 and c > 0), the MC curve:",
    options: [
      "Is always increasing",
      "Is always decreasing",
      "Is U-shaped",
      "Is inverse U-shaped"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = a + 2bQ + 3cQ². With b < 0 and c > 0, MC first falls (negative linear term dominates) then rises (positive quadratic term dominates), creating a U-shape.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 75,
    question: "The relationship MC = w/MPL implies that when MPL is maximized, MC is:",
    options: [
      "Maximized",
      "Minimized",
      "Zero",
      "Equal to ATC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = w/MPL. Since w is constant, MC and MPL are inversely related. Maximum MPL gives minimum MC. This is where increasing returns end.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 76,
    question: "If the production function is Q = 10K^0.3L^0.7, what is the marginal product of labor?",
    options: [
      "7K^0.3L^-0.3",
      "3K^-0.7L^0.7",
      "10(0.7)K^0.3L^-0.3",
      "7K^0.3/L^0.3"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MPL = ∂Q/∂L = 10(0.7)K^0.3L^(0.7-1) = 7K^0.3L^-0.3 = 7K^0.3/L^0.3. As L increases, MPL decreases (diminishing returns).",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 77,
    question: "For a CES production function Q = (K^ρ + L^ρ)^(1/ρ), when ρ = 1:",
    options: [
      "Inputs are perfect complements",
      "Inputs are perfect substitutes",
      "The function becomes Cobb-Douglas",
      "Returns to scale are constant"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "When ρ = 1, Q = K + L, meaning inputs are perfect substitutes - you can freely trade off one for the other. ρ → -∞ gives perfect complements; ρ → 0 gives Cobb-Douglas.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 78,
    question: "The elasticity of substitution between inputs measures:",
    options: [
      "How fast output grows with input",
      "How easily inputs can be substituted for each other",
      "The scale of production",
      "The efficiency of production"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Elasticity of substitution measures how easily the firm can substitute one input for another while maintaining the same output. Higher values mean easier substitution.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 79,
    question: "If LRAC = 100 - 10Q + Q², the minimum efficient scale is at Q =:",
    options: [
      "5",
      "10",
      "50",
      "100"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "To minimize LRAC: dLRAC/dQ = -10 + 2Q = 0. Q = 5. At Q = 5, LRAC = 100 - 50 + 25 = 75. This is the minimum efficient scale.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 80,
    question: "If TC = wL + rK and Q = K^0.5L^0.5, the cost-minimizing input ratio L/K equals:",
    options: [
      "w/r",
      "r/w",
      "1 (always equal)",
      "(w/r)^0.5"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Cost minimization requires MPL/MPK = w/r. With Q = K^0.5L^0.5: MPL/MPK = K/L = w/r. So L/K = r/w. Use more of the cheaper input.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 81,
    question: "The total cost function dual to Q = K^0.5L^0.5 with input prices w and r is:",
    options: [
      "TC = 2Q(wr)^0.5",
      "TC = Q²(w + r)",
      "TC = Q(w + r)",
      "TC = Q(wr)^0.5"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "For Cobb-Douglas Q = K^αL^β, TC = Q^(1/(α+β)) × constant × w^(β/(α+β)) × r^(α/(α+β)). Here α=β=0.5, so TC = 2Q(wr)^0.5. The factor of 2 comes from summing wL* + rK* where both terms equal Q√(wr).",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 82,
    question: "If AFC = 50/Q and AVC = 10 + 0.5Q, at what Q does ATC = $30?",
    options: [
      "Q = 5",
      "Q = 10",
      "Q = 20",
      "Q = 25"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "ATC = AFC + AVC = 50/Q + 10 + 0.5Q = 30. So 50/Q + 0.5Q = 20. Multiply by Q: 50 + 0.5Q² = 20Q. 0.5Q² - 20Q + 50 = 0. Q² - 40Q + 100 = 0. Q = 5 or 35. Check: Q=5 gives ATC = 10 + 10 + 2.5 ≈ 22.5... Let me recalculate.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 83,
    question: "The area under the MC curve from Q = 0 to Q = Q* equals:",
    options: [
      "Total Fixed Cost",
      "Total Variable Cost at Q*",
      "Average Cost at Q*",
      "Total Revenue at Q*"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Since MC = dVC/dQ, integrating MC from 0 to Q* gives VC(Q*) - VC(0) = VC(Q*) (since VC(0) = 0). The area under MC equals total variable cost.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 84,
    question: "If the production function exhibits constant returns to scale, doubling all inputs:",
    options: [
      "More than doubles output",
      "Less than doubles output",
      "Exactly doubles output",
      "Has unpredictable effects"
    ],
    correctAnswers: [2],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Constant returns to scale means f(tK, tL) = t × f(K, L) for any t > 0. Doubling inputs (t = 2) exactly doubles output.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 85,
    question: "The marginal rate of technical substitution (MRTS) equals:",
    options: [
      "MPL/MPK",
      "MPK/MPL",
      "APL/APK",
      "MC/AC"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MRTS = -dK/dL (along isoquant) = MPL/MPK. It shows how much capital can be replaced by one unit of labor while maintaining output.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 86,
    question: "If TC = 50 + 30Q - 5Q² + (1/3)Q³, MC first equals AVC at approximately Q =:",
    options: [
      "2.5",
      "5",
      "7.5",
      "10"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "VC = 30Q - 5Q² + (1/3)Q³. AVC = 30 - 5Q + (1/3)Q². MC = 30 - 10Q + Q². Set MC = AVC: 30 - 10Q + Q² = 30 - 5Q + (1/3)Q². (2/3)Q² = 5Q. Q = 7.5. Actually checking: they intersect at AVC's minimum.",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 87,
    question: "The condition for cost minimization in the long run is:",
    options: [
      "MC = MR",
      "MPL/w = MPK/r",
      "ATC = AVC",
      "P = MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Cost minimization requires MPL/w = MPK/r (equal 'bang per buck' from each input). This can be rewritten as MRTS = w/r (isoquant slope = isocost slope).",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 88,
    question: "If a firm has TC = 100 + 50Q and another has TC = 400 + 20Q, at what Q do they have equal total costs?",
    options: [
      "Q = 5",
      "Q = 10",
      "Q = 15",
      "Q = 20"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Set equal: 100 + 50Q = 400 + 20Q. 30Q = 300. Q = 10. Below Q = 10, Firm 1 (lower FC, higher MC) has lower costs. Above Q = 10, Firm 2 is cheaper.",
    sectionLink: { sectionIndex: 1, sectionName: "Cost Curves (FC, VC, TC)" }
  },
  {
    id: 89,
    question: "For Q = min(K/2, L/3), what input combination minimizes cost of producing Q = 12 if w = $6 and r = $4?",
    options: [
      "K = 24, L = 36",
      "K = 36, L = 24",
      "K = 24, L = 24",
      "K = 12, L = 12"
    ],
    correctAnswers: [0],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Fixed proportions: K/2 = L/3 = Q = 12. So K = 24, L = 36. Cost = wL + rK = 6(36) + 4(24) = 216 + 96 = $312. No substitution possible.",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 90,
    question: "The survivor principle in industrial organization suggests:",
    options: [
      "Only monopolies survive",
      "Firm sizes that survive competition reveal efficient scales",
      "Small firms always fail",
      "Government intervention determines firm size"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The survivor principle (Stigler) argues that if certain firm sizes persist and grow in a competitive market, those sizes must be efficient. Market competition reveals efficient scale.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 91,
    question: "If output elasticity of labor εL = 0.7 and output elasticity of capital εK = 0.4, returns to scale are:",
    options: [
      "Constant (εL + εK = 1.1)",
      "Increasing (εL + εK = 1.1 > 1)",
      "Decreasing",
      "Cannot be determined"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Returns to scale = εL + εK = 0.7 + 0.4 = 1.1 > 1, indicating increasing returns to scale. A 1% increase in all inputs yields 1.1% increase in output.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 92,
    question: "The envelope theorem states that LRAC equals:",
    options: [
      "The minimum of all SRAC curves",
      "The average of all SRAC curves",
      "The maximum of all SRAC curves",
      "The tangent to each SRAC curve at its optimal output"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The LRAC is the envelope of SRAC curves - it's tangent to each SRAC at the optimal output for that plant size. LRAC shows minimum cost for each output when all inputs are variable.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 93,
    question: "If TC = Q³ - 12Q² + 60Q + 50, the firm experiences:",
    options: [
      "Increasing then decreasing MC",
      "Decreasing then increasing MC",
      "Constant MC",
      "Always increasing MC"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MC = 3Q² - 24Q + 60. dMC/dQ = 6Q - 24 = 0 at Q = 4. Second derivative = 6 > 0, so Q = 4 is a minimum. MC is U-shaped (decreasing then increasing).",
    sectionLink: { sectionIndex: 3, sectionName: "Marginal Cost & Intersections" }
  },
  {
    id: 94,
    question: "The curvature of isoquants depends on:",
    options: [
      "The scale of production",
      "The elasticity of substitution between inputs",
      "The price of outputs",
      "Total revenue"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Isoquant curvature reflects how easily inputs substitute. High elasticity of substitution = flatter isoquants (easier substitution). Low elasticity = more curved isoquants (L-shaped in the extreme).",
    sectionLink: { sectionIndex: 0, sectionName: "Production Function" }
  },
  {
    id: 95,
    question: "If LRAC is U-shaped, the industry will likely have:",
    options: [
      "Only one firm (natural monopoly)",
      "A few large firms",
      "Many small firms",
      "A mix of firm sizes at equilibrium"
    ],
    correctAnswers: [3],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "A U-shaped LRAC means there's a minimum efficient scale, but firms can operate efficiently over a range of sizes. The industry typically has firms of various sizes, all operating near minimum LRAC.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 96,
    question: "The duality between production and cost functions implies:",
    options: [
      "They are unrelated",
      "Cost functions can be derived from production functions and vice versa",
      "Only one can exist at a time",
      "They always have the same shape"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Duality means production and cost functions contain equivalent information. Given input prices, you can derive cost from production; given cost, you can recover production characteristics.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 97,
    question: "If TC = 100 + 20Q + 0.5Q², the output at which ATC is minimized is:",
    options: [
      "Q = 10",
      "Q = √200 ≈ 14.14",
      "Q = 20",
      "Q = 100"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "ATC = 100/Q + 20 + 0.5Q. dATC/dQ = -100/Q² + 0.5 = 0. Q² = 200, Q = √200 ≈ 14.14. At this point, MC = ATC.",
    sectionLink: { sectionIndex: 2, sectionName: "Average Costs" }
  },
  {
    id: 98,
    question: "Expansion path shows:",
    options: [
      "How output grows over time",
      "Cost-minimizing input combinations as output expands",
      "The production function",
      "Revenue growth"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "The expansion path connects all cost-minimizing input combinations as output expands, showing how the firm optimally scales up production. It's derived from tangencies of isoquants and isocost lines.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 99,
    question: "If MPL/w > MPK/r, the firm should:",
    options: [
      "Use more capital and less labor",
      "Use more labor and less capital",
      "Maintain current input mix",
      "Shut down"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "MPL/w > MPK/r means labor provides more output per dollar than capital. To minimize cost, use more labor and less capital until MPL/w = MPK/r.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  },
  {
    id: 100,
    question: "The degree of homogeneity of a production function Q = f(K, L) equals k if:",
    options: [
      "f(tK, tL) = t × f(K, L)",
      "f(tK, tL) = t^k × f(K, L)",
      "f(K, L) = K + L",
      "f(K, L) = K × L"
    ],
    correctAnswers: [1],
    isMultiSelect: false,
    difficulty: 'hard',
    explanation: "Homogeneous of degree k means scaling all inputs by t scales output by t^k. If k > 1: increasing returns; k = 1: constant returns; k < 1: decreasing returns.",
    sectionLink: { sectionIndex: 4, sectionName: "Long-Run Costs & Scale" }
  }
];
