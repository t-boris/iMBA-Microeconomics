import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, ChevronRight, ChevronDown, Search, X } from 'lucide-react';

export interface Definition {
  term: string;
  definition: string;
  moduleId: string;
  moduleName: string;
  sectionIndex: number;
  sectionName: string;
  color: string;
}

// All definitions from the application
export const definitions: Definition[] = [
  // Module 3: Firms, Production, and Costs
  {
    term: 'Production Function',
    definition: 'Shows the relationship between inputs and output: q = f(L, K)',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 0,
    sectionName: 'Production Function',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Short Run',
    definition: 'A time period where at least one factor of production is fixed (usually capital K). Only labor can be varied.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 0,
    sectionName: 'Production Function',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Long Run',
    definition: 'A time period where all factors of production are variable.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 0,
    sectionName: 'Production Function',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Law of Diminishing Marginal Returns',
    definition: 'After the inflection point, adding more variable input yields progressively smaller increases in output.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 0,
    sectionName: 'Production Function',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Marginal Cost (MC)',
    definition: 'The additional cost of producing one more unit: MC = ΔTC / Δq = ΔVC / Δq',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 3,
    sectionName: 'Marginal Cost',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Average Total Cost (ATC)',
    definition: 'Total cost divided by quantity: ATC = TC / q = AFC + AVC',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 2,
    sectionName: 'Average Costs',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Average Variable Cost (AVC)',
    definition: 'Variable cost divided by quantity: AVC = VC / q',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 2,
    sectionName: 'Average Costs',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Average Fixed Cost (AFC)',
    definition: 'Fixed cost divided by quantity: AFC = FC / q. Always decreasing as output increases.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 2,
    sectionName: 'Average Costs',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Economies of Scale',
    definition: 'When long-run average cost decreases as output increases. Achieved through specialization, bulk purchasing, and spreading fixed costs.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 4,
    sectionName: 'Long Run Costs',
    color: 'from-orange-600 to-red-600',
  },
  {
    term: 'Diseconomies of Scale',
    definition: 'When long-run average cost increases as output increases. Caused by coordination problems, management inefficiencies.',
    moduleId: 'firms-production-costs',
    moduleName: 'Firms, Production & Costs',
    sectionIndex: 4,
    sectionName: 'Long Run Costs',
    color: 'from-orange-600 to-red-600',
  },

  // Module 4: Firm Behavior
  {
    term: 'Profit',
    definition: 'The difference between Total Revenue and Total Cost: π = TR - TC',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 0,
    sectionName: 'Profit Maximization',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    term: 'MR = MC Rule',
    definition: 'The profit-maximizing rule: produce where Marginal Revenue equals Marginal Cost.',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 1,
    sectionName: 'MR=MC Optimization',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    term: 'Sunk Cost',
    definition: 'Costs that have already been incurred and cannot be recovered, regardless of what decision you make. Should NOT influence decisions.',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 4,
    sectionName: 'Sunk Costs',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    term: 'Sunk Cost Fallacy',
    definition: 'The tendency to continue investing in something because of past investments, even when it\'s no longer rational to do so.',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 4,
    sectionName: 'Sunk Costs',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    term: 'Shutdown Condition',
    definition: 'A firm should shut down in the short run if Price < Average Variable Cost (P < AVC).',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 3,
    sectionName: 'Shutdown Condition',
    color: 'from-blue-600 to-indigo-600',
  },
  {
    term: 'Marginal Thinking',
    definition: 'Comparing marginal benefit with marginal cost when making decisions. Do something as long as MB ≥ MC.',
    moduleId: 'firm-behavior',
    moduleName: 'Firm Behavior',
    sectionIndex: 4,
    sectionName: 'Sunk Costs',
    color: 'from-blue-600 to-indigo-600',
  },

  // Module 5: Perfect Competition
  {
    term: 'Perfect Competition',
    definition: 'A market structure with many small buyers and sellers, homogeneous products, free entry/exit, and price-taking behavior.',
    moduleId: 'perfect-competition',
    moduleName: 'Perfect Competition',
    sectionIndex: 0,
    sectionName: 'Market Structure',
    color: 'from-blue-500 to-purple-600',
  },
  {
    term: 'Price Taker',
    definition: 'A firm that has no market power and must accept the market price as given. In perfect competition, P = MR.',
    moduleId: 'perfect-competition',
    moduleName: 'Perfect Competition',
    sectionIndex: 0,
    sectionName: 'Market Structure',
    color: 'from-blue-500 to-purple-600',
  },
  {
    term: 'Market Power',
    definition: 'The ability of a firm to influence the market price. Ranges from 0% (perfect competition) to 100% (monopoly).',
    moduleId: 'perfect-competition',
    moduleName: 'Perfect Competition',
    sectionIndex: 0,
    sectionName: 'Market Structure',
    color: 'from-blue-500 to-purple-600',
  },
  {
    term: 'Firm Supply Curve',
    definition: 'In perfect competition, the firm\'s supply curve is the portion of its MC curve above the AVC curve.',
    moduleId: 'perfect-competition',
    moduleName: 'Perfect Competition',
    sectionIndex: 3,
    sectionName: 'Firm Supply Curve',
    color: 'from-blue-500 to-purple-600',
  },

  // Module 6: Monopoly
  {
    term: 'Monopoly',
    definition: 'A market structure with a single seller and no threat of entry by competitors. The monopolist has full market power.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 3,
    sectionName: 'Monopoly Equilibrium',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Natural Monopoly',
    definition: 'A monopoly where economies of scale are so large that one firm can supply the entire market cheaper than multiple firms (e.g., utilities).',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 3,
    sectionName: 'Monopoly Equilibrium',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Consumer Surplus (CS)',
    definition: 'The benefit consumers receive from purchasing goods below their maximum willingness to pay: CS = WTP - Price Paid.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 0,
    sectionName: 'Consumer Surplus',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Producer Surplus (PS)',
    definition: 'The benefit producers receive from selling goods above their minimum acceptable price: PS = Revenue - Minimum Cost.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 1,
    sectionName: 'Producer Surplus',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Social Gain (Total Surplus)',
    definition: 'The sum of consumer surplus and producer surplus: SG = CS + PS. Represents total welfare in the market.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 2,
    sectionName: 'Social Gain',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Deadweight Loss (DWL)',
    definition: 'The loss in total social surplus when output is below the socially optimal level. The "lost pie" that goes to no one.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 4,
    sectionName: 'Deadweight Loss',
    color: 'from-red-600 to-orange-600',
  },
  {
    term: 'Marginal Revenue (MR)',
    definition: 'The additional revenue from selling one more unit: MR = dTR/dQ. For a monopolist, MR < P because selling more requires lowering price.',
    moduleId: 'monopoly',
    moduleName: 'Monopoly & Efficiency',
    sectionIndex: 3,
    sectionName: 'Monopoly Equilibrium',
    color: 'from-red-600 to-orange-600',
  },

  // Module 7: Oligopoly & Game Theory
  {
    term: 'Oligopoly',
    definition: 'A market structure dominated by a few large firms with significant barriers to entry. Strategic interdependence is key.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 0,
    sectionName: 'Introduction',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Strategic Interdependence',
    definition: 'A situation in which each firm\'s optimal decision depends on the expected reactions of rivals.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 0,
    sectionName: 'Introduction',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Conjectural Interdependence',
    definition: 'A firm\'s belief about how competitors will react to its actions.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 0,
    sectionName: 'Introduction',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Game Theory',
    definition: 'The analytical framework for modeling strategic interaction among rational agents.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 1,
    sectionName: 'Game Theory Basics',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Non-Cooperative Game',
    definition: 'A game where players make decisions independently and cannot form binding agreements enforceable by an external authority.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 1,
    sectionName: 'Game Theory Basics',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Cooperative Game',
    definition: 'A game where players can make binding, enforceable agreements and form coalitions that commit to joint strategies.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 1,
    sectionName: 'Game Theory Basics',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Nash Equilibrium',
    definition: 'A strategy profile where no player gains by unilateral deviation. Each player is doing their best given what others are doing.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 1,
    sectionName: 'Game Theory Basics',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Dominant Strategy',
    definition: 'A strategy that yields the highest payoff regardless of what the opponent does.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 2,
    sectionName: "Prisoner's Dilemma",
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: "Prisoner's Dilemma",
    definition: 'A game where individual rationality leads to a collectively suboptimal outcome. Both players defect even though mutual cooperation would be better.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 2,
    sectionName: "Prisoner's Dilemma",
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Cournot Model',
    definition: 'An oligopoly model where firms simultaneously choose quantities, taking rivals\' output as given. Equilibrium: each firm\'s quantity is a best response.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 3,
    sectionName: 'Cournot Model',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Reaction Function',
    definition: 'Shows a firm\'s profit-maximizing output as a function of its rival\'s output. In Cournot equilibrium, reaction functions intersect.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 3,
    sectionName: 'Cournot Model',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Bertrand Model',
    definition: 'An oligopoly model where firms simultaneously choose prices. With identical products, leads to P = MC (competitive outcome).',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 4,
    sectionName: 'Bertrand Model',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Bertrand Paradox',
    definition: 'In Bertrand competition with homogeneous goods, just two firms are enough to achieve the competitive outcome (P = MC, zero profit).',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 4,
    sectionName: 'Bertrand Model',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Collusion',
    definition: 'When firms coordinate their actions to increase joint profits, typically by restricting output or fixing prices.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 5,
    sectionName: 'Collusion',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Cartel',
    definition: 'A formal agreement among firms to collude, typically involving output quotas or price fixing.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 5,
    sectionName: 'Collusion',
    color: 'from-emerald-600 to-teal-600',
  },
  {
    term: 'Quota',
    definition: 'An assigned production level used to maintain coordinated output in a cartel.',
    moduleId: 'oligopoly',
    moduleName: 'Oligopoly & Game Theory',
    sectionIndex: 5,
    sectionName: 'Collusion',
    color: 'from-emerald-600 to-teal-600',
  },

  // Module 8: Market Failures
  {
    term: 'Market Failure',
    definition: 'When a market does not reach the efficient allocation without intervention, due to information problems, externalities, or market power.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 0,
    sectionName: "Winner's Curse",
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Asymmetric Information',
    definition: 'When some market participants have more or better information than others, leading to market failures like adverse selection.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: "Winner's Curse",
    definition: 'The tendency for auction winners to overpay in common-value auctions because winning signals over-optimism about the item\'s true value.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 0,
    sectionName: "Winner's Curse",
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Common-Value Auction',
    definition: 'An auction where the item has the same true value to all bidders, but bidders have different estimates of that value (e.g., oil lease auctions).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 0,
    sectionName: "Winner's Curse",
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Bid Shading',
    definition: 'Deliberately bidding below your estimate to account for the winner\'s curse. Strategic bidders shade down their bids.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 0,
    sectionName: "Winner's Curse",
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Lemons Problem',
    definition: 'George Akerlof\'s model showing how asymmetric information about quality can drive good products out of the market, leaving only "lemons."',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Market Unraveling',
    definition: 'A cascade where good sellers exit, lowering average quality, causing buyers to lower offers, driving more good sellers out until only lemons remain.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Curbside Depreciation',
    definition: 'The immediate drop in a new car\'s resale value once it leaves the lot, due to buyers suspecting sellers know something bad about the car.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Adverse Selection',
    definition: 'When high-risk participants are more likely to participate at a given price due to private information (e.g., sick people buying insurance).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 2,
    sectionName: 'Adverse Selection',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Death Spiral (Insurance)',
    definition: 'A vicious cycle: premium rises → healthy people leave → average cost rises → premium rises further → more healthy leave → market collapses.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 2,
    sectionName: 'Adverse Selection',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Risk Pooling',
    definition: 'Combining different risk levels in one insurance pool. Works best when participation is mandatory or random, not driven by private information.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 2,
    sectionName: 'Adverse Selection',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Externality',
    definition: 'A cost or benefit imposed on third parties not reflected in the decision-maker\'s private costs or benefits.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 3,
    sectionName: 'Positive Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Positive Externality',
    definition: 'An external benefit on others not priced into the decision (e.g., education, vaccinations, R&D). Leads to underproduction.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 3,
    sectionName: 'Positive Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Negative Externality',
    definition: 'An external cost on others not priced into the decision (e.g., pollution, noise, congestion). Leads to overproduction.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 4,
    sectionName: 'Negative Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Marginal Social Benefit (MSB)',
    definition: 'The total benefit to society from one more unit: MSB = MPB + External Benefit. Used to find social optimum with positive externalities.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 3,
    sectionName: 'Positive Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Marginal Social Cost (MSC)',
    definition: 'The total cost to society from one more unit: MSC = MPC + External Cost. Used to find social optimum with negative externalities.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 4,
    sectionName: 'Negative Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Marginal Private Benefit (MPB)',
    definition: 'The additional benefit the decision-maker receives from one more unit. Equals the demand curve.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 3,
    sectionName: 'Positive Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Marginal Private Cost (MPC)',
    definition: 'The additional cost the producer incurs from one more unit. Equals the supply curve.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 4,
    sectionName: 'Negative Externalities',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Internalizing the Externality',
    definition: 'Making the decision-maker face the full social cost or benefit of their actions through taxes, subsidies, or property rights.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 5,
    sectionName: 'Policy Solutions',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Pigouvian Tax',
    definition: 'A tax designed to correct negative externalities by making polluters pay the marginal external cost at the optimal output.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 5,
    sectionName: 'Policy Solutions',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Cap-and-Trade',
    definition: 'A market-based system that sets a total emissions cap and allows firms to trade permits. Achieves reductions at minimum cost.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 5,
    sectionName: 'Policy Solutions',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Pollution Permit',
    definition: 'A license allowing the holder to emit a specified quantity of pollutant. In cap-and-trade, permits can be bought and sold.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 5,
    sectionName: 'Policy Solutions',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Coase Theorem',
    definition: 'If property rights are well-defined and transaction costs are low, private bargaining can resolve externalities regardless of initial allocation.',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 5,
    sectionName: 'Policy Solutions',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Signaling',
    definition: 'Actions taken by informed parties to credibly reveal private information (e.g., warranties signal quality, education signals ability).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Moral Hazard',
    definition: 'When one party takes more risks because another party bears the cost. Occurs after a transaction (e.g., insured people may take more risks knowing insurance covers losses).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 2,
    sectionName: 'Adverse Selection',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Hidden Action',
    definition: 'A type of moral hazard where the agent\'s actions cannot be observed by the principal (e.g., employee effort, insured behavior).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 2,
    sectionName: 'Adverse Selection',
    color: 'from-amber-600 to-orange-600',
  },
  {
    term: 'Hidden Information',
    definition: 'A type of asymmetric information where one party has private knowledge about their type or quality (leads to adverse selection).',
    moduleId: 'market-failures',
    moduleName: 'Market Failures',
    sectionIndex: 1,
    sectionName: 'Market for Lemons',
    color: 'from-amber-600 to-orange-600',
  },
];

interface DefinitionsSidebarProps {
  onNavigate: (moduleId: string, sectionIndex: number) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const DefinitionsSidebar: React.FC<DefinitionsSidebarProps> = ({
  onNavigate,
  isOpen,
  onToggle,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  // Filter definitions by search term
  const filteredDefinitions = definitions.filter(
    (def) =>
      def.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      def.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group definitions by module and sort alphabetically
  const groupedDefinitions = filteredDefinitions.reduce((acc, def) => {
    if (!acc[def.moduleId]) {
      acc[def.moduleId] = {
        moduleName: def.moduleName,
        color: def.color,
        definitions: [],
      };
    }
    acc[def.moduleId].definitions.push(def);
    return acc;
  }, {} as Record<string, { moduleName: string; color: string; definitions: Definition[] }>);

  // Sort definitions alphabetically within each module
  Object.values(groupedDefinitions).forEach(group => {
    group.definitions.sort((a, b) => a.term.localeCompare(b.term));
  });

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleDefinitionClick = (def: Definition) => {
    onNavigate(def.moduleId, def.sectionIndex);
  };

  return (
    <>
      {/* Toggle Button (visible when sidebar is closed) */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onToggle}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-50 bg-slate-800 shadow-lg rounded-r-xl p-3 hover:bg-slate-700 transition-colors border border-l-0 border-slate-700"
        >
          <Book className="w-5 h-5 text-blue-400" />
        </motion.button>
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-80 bg-slate-900 shadow-2xl z-50 flex flex-col border-r border-slate-700"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-700 bg-slate-800">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Book className="w-5 h-5 text-blue-400" />
                  <h2 className="text-lg font-bold text-white">Definitions</h2>
                </div>
                <button
                  onClick={onToggle}
                  className="p-1 hover:bg-slate-700 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <p className="text-slate-500 text-sm mb-3">
                {filteredDefinitions.length} key economic terms
              </p>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search definitions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                />
              </div>
            </div>

            {/* Definitions List */}
            <div className="flex-1 overflow-y-auto bg-slate-900">
              {Object.entries(groupedDefinitions).map(([moduleId, group]) => (
                <div key={moduleId} className="border-b border-slate-800">
                  {/* Module Header */}
                  <button
                    onClick={() => toggleModule(moduleId)}
                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full bg-gradient-to-r ${group.color}`}
                      />
                      <span className="font-medium text-slate-200 text-sm">
                        {group.moduleName}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({group.definitions.length})
                      </span>
                    </div>
                    {expandedModules.includes(moduleId) ? (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  {/* Definitions */}
                  <AnimatePresence>
                    {expandedModules.includes(moduleId) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        {group.definitions.map((def, idx) => (
                          <motion.button
                            key={`${def.term}-${idx}`}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: idx * 0.03 }}
                            onClick={() => handleDefinitionClick(def)}
                            className="w-full px-4 py-3 pl-8 text-left hover:bg-slate-800 transition-colors border-l-2 border-transparent hover:border-blue-500 group"
                          >
                            <p className="font-medium text-slate-200 text-sm group-hover:text-white">
                              {def.term}
                            </p>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                              {def.definition}
                            </p>
                            <p className="text-xs text-blue-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              Go to {def.sectionName} →
                            </p>
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {filteredDefinitions.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No definitions found</p>
                  <p className="text-sm">Try a different search term</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-700 bg-slate-800">
              <p className="text-xs text-slate-500 text-center">
                Click a term to navigate to its section
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="fixed inset-0 bg-slate-950/80 z-40"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default DefinitionsSidebar;
