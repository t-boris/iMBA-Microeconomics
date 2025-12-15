# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Interactive microeconomics education web application for FIN 574 course. Teaches firm-level economics concepts through animated visualizations and real-world examples.

## Commands

- `npm run dev` - Start Vite development server
- `npm run build` - TypeScript check + Vite production build
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Tech Stack

- **React 19** with TypeScript
- **Vite 7** for build tooling
- **Tailwind CSS 3** with custom `primary` and `secondary` color scales
- **Framer Motion** for animations
- **Recharts** for data visualization charts
- **Lucide React** for icons

## Architecture

### Module System

The app is organized into educational modules, each covering a microeconomics topic:

```
src/
├── App.tsx           # Main dashboard with module selector
├── modules/
│   ├── FirmsProductionCosts/   # Module 3: Cost curves, production functions
│   ├── FirmBehavior/           # Module 4: Profit max, MR=MC, shutdown
│   ├── PerfectCompetition/     # Module 5: Market equilibrium, supply
│   └── Monopoly/               # Module 6: DWL, surplus, antitrust
```

### Module Structure Pattern

Each module follows a consistent pattern:
- `[ModuleName]Module.tsx` - Main module component with section navigation
- `sections/` folder - Individual section components with interactive content

### Key Patterns

- Modules use tabbed navigation with sticky header for section switching
- Each section is a self-contained component with its own visualizations
- State management is local (useState) - no global state library
- Custom Tailwind utilities in `src/index.css`: `glass-effect`, `card-hover`, `scrollbar-hide`, `slider`

### Styling Conventions

- Use Tailwind's `primary-*` (purple-blue) and `secondary-*` (purple) color scales
- Gradient backgrounds: `from-primary-* to-secondary-*`
- Cards use rounded corners (`rounded-xl`, `rounded-2xl`) with subtle shadows
- Motion animations via Framer Motion's `motion` components
