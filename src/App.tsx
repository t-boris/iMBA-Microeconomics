import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, BookOpen, ChevronRight, TrendingUp, Mail } from 'lucide-react';
import PerfectCompetitionModule from './modules/PerfectCompetition/PerfectCompetitionModule';
import FirmBehaviorModule from './modules/FirmBehavior/FirmBehaviorModule';
import FirmsProductionCostsModule from './modules/FirmsProductionCosts/FirmsProductionCostsModule';
import MonopolyModule from './modules/Monopoly/MonopolyModule';
import OligopolyModule from './modules/Oligopoly/OligopolyModule';
import MarketFailuresModule from './modules/MarketFailures/MarketFailuresModule';
import DefinitionsSidebar from './components/DefinitionsSidebar';
import ContactModal from './components/ContactModal';

interface Module {
  id: string;
  number: number;
  title: string;
  description: string;
  available: boolean;
  component?: React.ComponentType<{ initialSection?: number }>;
  color: string;
}

const modules: Module[] = [
  {
    id: 'firms-production-costs',
    number: 3,
    title: 'Firms, Production, and Costs',
    description: 'Production functions, cost curves (FC, VC, TC), average costs, marginal cost, and economies of scale',
    available: true,
    component: FirmsProductionCostsModule,
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 'firm-behavior',
    number: 4,
    title: 'Firm Behavior',
    description: 'Profit maximization, MR=MC rule, short-run decisions, shutdown conditions, and sunk costs',
    available: true,
    component: FirmBehaviorModule,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'perfect-competition',
    number: 5,
    title: 'Perfect Competition',
    description: 'Market structures, firm behavior, supply curves, and equilibrium analysis',
    available: true,
    component: PerfectCompetitionModule,
    color: 'from-emerald-500 to-green-500',
  },
  {
    id: 'monopoly',
    number: 6,
    title: 'Monopoly Markets and Efficiency',
    description: 'Consumer & producer surplus, social gain, monopoly equilibrium, deadweight loss, and antitrust law',
    available: true,
    component: MonopolyModule,
    color: 'from-rose-500 to-red-500',
  },
  {
    id: 'oligopoly',
    number: 7,
    title: 'Oligopoly & Game Theory',
    description: 'Strategic interdependence, Nash equilibrium, Cournot & Bertrand competition, collusion and cartels',
    available: true,
    component: OligopolyModule,
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'market-failures',
    number: 8,
    title: 'Market Failures',
    description: "Winner's curse, lemons problem, adverse selection, externalities, and policy solutions like cap-and-trade",
    available: true,
    component: MarketFailuresModule,
    color: 'from-yellow-500 to-orange-500',
  },
];

function App() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [initialSection, setInitialSection] = useState<number | undefined>(undefined);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const handleModuleSelect = (moduleId: string) => {
    const module = modules.find(m => m.id === moduleId);
    if (module?.available) {
      setInitialSection(undefined);
      setSelectedModule(moduleId);
    }
  };

  const handleBackToMenu = () => {
    setSelectedModule(null);
    setInitialSection(undefined);
  };

  const handleNavigateToDefinition = (moduleId: string, sectionIndex: number) => {
    setInitialSection(sectionIndex);
    setSelectedModule(moduleId);
    setSidebarOpen(false);
  };

  const currentModule = modules.find(m => m.id === selectedModule);
  const ModuleComponent = currentModule?.component;

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Definitions Sidebar */}
      <DefinitionsSidebar
        onNavigate={handleNavigateToDefinition}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Contact Button - Fixed Top Right */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => setContactModalOpen(true)}
        className="fixed top-6 right-6 z-40 flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-all border border-slate-700"
      >
        <Mail className="w-4 h-4" />
        <span className="font-medium">Contact</span>
      </motion.button>

      {/* Contact Modal - Global */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <AnimatePresence mode="wait">
        {!selectedModule ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col"
          >
            {/* Header */}
            <motion.header
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm"
            >
              <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="flex items-center gap-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-500/25"
                  >
                    <BookOpen className="w-12 h-12 text-white" />
                  </motion.div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                      Microeconomics Interactive Learning
                    </h1>
                    <p className="text-slate-400 text-lg mt-2 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Firm Level Economics: Markets and Allocations
                    </p>
                  </div>
                </div>
              </div>
            </motion.header>

            {/* Modules Grid */}
            <main className="flex-1 max-w-7xl mx-auto px-6 py-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <h2 className="text-2xl font-semibold text-white mb-2">Select a Module</h2>
                <p className="text-slate-500">Interactive visualizations and real-world applications</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {modules.map((module, index) => (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    onClick={() => handleModuleSelect(module.id)}
                    className={`
                      group relative overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700/50
                      ${module.available
                        ? 'cursor-pointer hover:bg-slate-800 hover:border-slate-600 transition-all duration-300'
                        : 'cursor-not-allowed opacity-50'
                      }
                    `}
                  >
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${module.color}`}></div>

                    <div className="relative p-8">
                      <div className="flex items-start justify-between mb-4">
                        <span className={`
                          px-4 py-1.5 rounded-full text-sm font-semibold
                          bg-gradient-to-r ${module.color} text-white shadow-lg
                        `}>
                          Module {module.number}
                        </span>
                        {module.available ? (
                          <ChevronRight className={`
                            w-6 h-6 text-slate-500 transition-all duration-300
                            group-hover:translate-x-1 group-hover:text-white
                          `} />
                        ) : (
                          <span className="px-3 py-1 bg-slate-700 text-slate-400 rounded-full text-xs font-medium">
                            Coming Soon
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-3">
                        {module.title}
                      </h3>

                      <p className="text-slate-400 leading-relaxed">
                        {module.description}
                      </p>

                      {module.available && (
                        <motion.div
                          className="mt-6 flex items-center text-slate-500 group-hover:text-blue-400 font-medium transition-colors"
                          initial={{ x: 0 }}
                          whileHover={{ x: 5 }}
                        >
                          Start Learning
                          <ChevronRight className="w-5 h-5 ml-1" />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </main>

          </motion.div>
        ) : (
          <motion.div
            key="module"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen bg-slate-900"
          >
            <motion.button
              initial={{ x: -100 }}
              animate={{ x: 0 }}
              onClick={handleBackToMenu}
              className="
                fixed top-6 left-6 z-50
                flex items-center gap-2
                px-6 py-3 rounded-xl
                bg-slate-800 hover:bg-slate-700
                text-slate-300 hover:text-white font-medium
                border border-slate-700
                transition-all duration-300
              "
            >
              <Menu className="w-5 h-5" />
              Back to Modules
            </motion.button>
            {ModuleComponent && <ModuleComponent initialSection={initialSection} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
