# iMBA Microeconomics Interactive Learning Platform

An interactive web application for learning microeconomic concepts through visualizations, animations, and real-world examples. Built for the FIN 574 course to help students master firm-level economics through engaging educational content.

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Vite](https://img.shields.io/badge/Vite-7.2-646cff)

## Features

### Interactive Visualizations
- **Recharts Integration**: Professional, interactive economic graphs
- **Real-time Updates**: Dynamic visualizations responding to user input
- **Framer Motion Animations**: Smooth transitions and engaging animations
- **Side-by-side Analysis**: Market and firm-level graphs synchronized

### Modular Architecture
Six comprehensive economic modules covering core microeconomics concepts:

| Module | Topic | Key Sections |
|--------|-------|--------------|
| **Module 3** | Firms & Production Costs | Production Function, Average Costs, Marginal Cost, Cost Curves, Long-Run Costs |
| **Module 4** | Firm Behavior | Profit Maximization, MR=MC Optimization, Shutdown Condition, Sunk Costs, Short-Run Decisions |
| **Module 5** | Perfect Competition | Market Structure, Conditions, Reality Check, Firm Supply Curve, Equilibrium Analysis, Demand Shocks |
| **Module 6** | Monopoly | Monopoly Equilibrium, Consumer Surplus, Producer Surplus, Deadweight Loss, Antitrust Law, New Product Pricing, Social Gain |
| **Module 7** | Oligopoly & Game Theory | Cournot Model, Bertrand Model, Collusion, Prisoner's Dilemma, Game Theory Basics, Payoff Matrix Games |
| **Module 8** | Market Failures | Adverse Selection, Lemons Market, Winner's Curse, Positive/Negative Externalities, Policy Solutions |

### Educational Components
- **Definitions Sidebar**: Quick reference for economic terms
- **Interactive Quizzes**: Test understanding with built-in quiz modals
- **Contact System**: EmailJS integration for student feedback

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone git@github.com:t-boris/iMBA-Microeconomics.git
cd iMBA-Microeconomics

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | TypeScript check + Vite production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

### Deployment

The project is configured for Firebase Hosting:

```bash
# Build for production
npm run build

# Deploy to Firebase
firebase deploy
```

## Tech Stack

### Core
- **React 19** - UI library with latest features
- **TypeScript 5.9** - Type safety and developer experience
- **Vite 7** - Fast build tool and dev server

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Custom color scales** - `primary` (purple-blue) and `secondary` (purple) themes
- **Glass-morphism effects** - Modern, sleek design patterns

### Visualization & Animation
- **Recharts 3.4** - Interactive chart library for economic graphs
- **Framer Motion 12** - Smooth animations and transitions
- **Lucide React** - Clean, customizable icons

### Services
- **Firebase Hosting** - Production deployment
- **EmailJS** - Contact form functionality

## Project Structure

```
iMBA-Microeconomics/
├── src/
│   ├── App.tsx                    # Main dashboard with module selector
│   ├── main.tsx                   # Entry point
│   ├── index.css                  # Tailwind directives & custom utilities
│   ├── components/
│   │   ├── ContactModal.tsx       # Contact form component
│   │   ├── DefinitionsSidebar.tsx # Economic terms reference
│   │   └── QuizModal.tsx          # Interactive quiz component
│   └── modules/
│       ├── FirmsProductionCosts/
│       │   ├── FirmsProductionCostsModule.tsx
│       │   └── sections/
│       │       ├── ProductionFunction.tsx
│       │       ├── AverageCosts.tsx
│       │       ├── MarginalCost.tsx
│       │       ├── CostCurves.tsx
│       │       └── LongRunCosts.tsx
│       ├── FirmBehavior/
│       │   ├── FirmBehaviorModule.tsx
│       │   └── sections/
│       │       ├── ProfitMaximization.tsx
│       │       ├── MRMCOptimization.tsx
│       │       ├── ShutdownCondition.tsx
│       │       ├── SunkCosts.tsx
│       │       └── ShortRunDecisions.tsx
│       ├── PerfectCompetition/
│       │   ├── PerfectCompetitionModule.tsx
│       │   └── sections/
│       │       ├── MarketStructure.tsx
│       │       ├── PerfectCompetitionConditions.tsx
│       │       ├── PerfectCompetitionReality.tsx
│       │       ├── FirmSupplyCurve.tsx
│       │       ├── EquilibriumAnalysis.tsx
│       │       └── DemandShocks.tsx
│       ├── Monopoly/
│       │   ├── MonopolyModule.tsx
│       │   └── sections/
│       │       ├── MonopolyEquilibrium.tsx
│       │       ├── ConsumerSurplus.tsx
│       │       ├── ProducerSurplus.tsx
│       │       ├── DeadweightLoss.tsx
│       │       ├── SocialGain.tsx
│       │       ├── AntitrustLaw.tsx
│       │       └── NewProductPricing.tsx
│       ├── Oligopoly/
│       │   ├── OligopolyModule.tsx
│       │   └── sections/
│       │       ├── Introduction.tsx
│       │       ├── CournotModel.tsx
│       │       ├── BertrandModel.tsx
│       │       ├── Collusion.tsx
│       │       ├── GameTheoryBasics.tsx
│       │       ├── PrisonersDilemma.tsx
│       │       └── gametheory/
│       │           ├── GameTypes.tsx
│       │           ├── PayoffMatrixGames.tsx
│       │           └── GameTheorySummary.tsx
│       └── MarketFailures/
│           ├── MarketFailuresModule.tsx
│           └── sections/
│               ├── AdverseSelection.tsx
│               ├── LemonsMarket.tsx
│               ├── WinnersCurse.tsx
│               ├── PositiveExternalities.tsx
│               ├── NegativeExternalities.tsx
│               └── PolicySolutions.tsx
├── public/                        # Static assets
├── tailwind.config.js             # Tailwind configuration
├── vite.config.ts                 # Vite configuration
├── firebase.json                  # Firebase hosting config
└── package.json
```

## Module Pattern

Each module follows a consistent structure:

1. **Main Module Component** (`[ModuleName]Module.tsx`)
   - Tabbed navigation with sticky header
   - Section state management
   - Module metadata and styling

2. **Section Components** (`sections/*.tsx`)
   - Self-contained educational content
   - Interactive visualizations
   - Real-world examples and applications

## Key Concepts Covered

### Cost Analysis (Module 3)
- Production functions and returns to scale
- Fixed vs. variable costs
- Average and marginal cost curves
- Long-run cost optimization

### Firm Decision Making (Module 4)
- Profit maximization principles
- MR = MC rule
- Shutdown conditions (P < AVC)
- Sunk cost fallacy

### Market Structures (Modules 5-7)
- Perfect competition characteristics
- Monopoly pricing and deadweight loss
- Oligopoly models (Cournot, Bertrand)
- Game theory and strategic interaction

### Market Failures (Module 8)
- Information asymmetry
- Externalities and market efficiency
- Policy interventions

## Styling Conventions

- **Colors**: Use `primary-*` and `secondary-*` color scales
- **Gradients**: `from-primary-* to-secondary-*` for backgrounds
- **Cards**: `rounded-xl` or `rounded-2xl` with subtle shadows
- **Animations**: Framer Motion `motion` components

Custom Tailwind utilities available:
- `glass-effect` - Glass-morphism styling
- `card-hover` - Interactive card hover effects
- `scrollbar-hide` - Hide scrollbars
- `slider` - Custom range slider styling

## Learning Outcomes

After using this application, students will be able to:

- Understand and calculate production costs and cost curves
- Apply profit maximization principles to firm decisions
- Analyze market structures and their efficiency implications
- Evaluate monopoly power and antitrust policy
- Use game theory to predict strategic behavior
- Identify market failures and appropriate policy responses

## Development

### Code Style
- TypeScript strict mode
- Functional components with hooks
- Tailwind for all styling
- Component-based architecture

### Adding New Content

1. Create a new section in the appropriate module's `sections/` folder
2. Add the section to the module's tab navigation
3. Follow existing patterns for interactive elements

## License

Educational use - MIT License

---

Built for FIN 574 - Microeconomics Education
