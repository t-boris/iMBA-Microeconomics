import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Copy,
  LogIn,
  Eye,
  CheckCircle2,
  XCircle,
  Info,
} from 'lucide-react';

interface Condition {
  id: string;
  title: string;
  description: string;
  explanation: string;
  icon: React.ReactNode;
  color: string;
  implications: string[];
  realWorldCheck: {
    satisfied: boolean;
    note: string;
  };
}

const conditions: Condition[] = [
  {
    id: 'many-participants',
    title: 'Large Number of Buyers and Sellers',
    description: 'Many small buyers and sellers in the market',
    explanation: 'No single buyer or seller has market power. Each participant is too small to influence the market price through their individual actions.',
    icon: <Users className="w-6 h-6" />,
    color: 'from-blue-500 to-blue-600',
    implications: [
      'No individual can influence market price',
      'Firms are price takers, not price makers',
      'Each firm faces a horizontal demand curve at market price',
    ],
    realWorldCheck: {
      satisfied: true,
      note: 'Agricultural markets often satisfy this (e.g., wheat, corn)',
    },
  },
  {
    id: 'homogeneous',
    title: 'Homogeneous Product',
    description: 'Products are identical and interchangeable',
    explanation: 'Consumers view all firms\' products as perfect substitutes. There is no product differentiation based on quality, branding, or other characteristics.',
    icon: <Copy className="w-6 h-6" />,
    color: 'from-purple-500 to-purple-600',
    implications: [
      'Consumers have no preference between sellers',
      'Competition is purely on price',
      'No brand loyalty or differentiation',
    ],
    realWorldCheck: {
      satisfied: true,
      note: 'Commodities like gold, oil, and wheat are nearly identical',
    },
  },
  {
    id: 'free-entry-exit',
    title: 'Free Entry and Exit',
    description: 'No barriers preventing firms from entering or leaving',
    explanation: 'Firms can enter the market when profits are positive and exit when profits are negative without significant costs or legal restrictions.',
    icon: <LogIn className="w-6 h-6" />,
    color: 'from-green-500 to-green-600',
    implications: [
      'Long-run economic profits driven to zero',
      'Market self-corrects through entry/exit',
      'No patents, licenses, or high startup costs',
    ],
    realWorldCheck: {
      satisfied: false,
      note: 'Most markets have some entry barriers (capital, regulations)',
    },
  },
  {
    id: 'perfect-info',
    title: 'Perfect Information',
    description: 'All participants have complete market knowledge',
    explanation: 'Buyers and sellers have full information about prices, quality, and availability. No information asymmetries exist.',
    icon: <Eye className="w-6 h-6" />,
    color: 'from-amber-500 to-amber-600',
    implications: [
      'No information advantage for any participant',
      'All transactions at equilibrium price',
      'Instant price discovery',
    ],
    realWorldCheck: {
      satisfied: false,
      note: 'Information asymmetries exist in most real markets',
    },
  },
];

const PerfectCompetitionConditions = () => {
  const [selectedCondition, setSelectedCondition] = useState<string>(conditions[0].id);
  const [showRealityCheck, setShowRealityCheck] = useState(false);

  const selected = conditions.find(c => c.id === selectedCondition);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-900/20 to-secondary-900/20 rounded-xl p-8 border border-primary-800"
      >
        <h3 className="text-2xl font-bold text-white mb-4">
          The Four Conditions of Perfect Competition
        </h3>
        <p className="text-gray-300 leading-relaxed">
          Perfect competition isn't a real-world phenomenon but rather a <strong>theoretical benchmark</strong>.
          These conditions are <em>restrictive assumptions</em> that rarely hold perfectly in reality,
          but they help us understand how markets work and what happens when these assumptions are violated.
        </p>
      </motion.div>

      {/* Conditions Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {conditions.map((condition, index) => (
          <motion.button
            key={condition.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedCondition(condition.id)}
            className={`
              text-left p-6 rounded-xl transition-all duration-300
              ${selectedCondition === condition.id
                ? 'bg-slate-800 shadow-xl scale-105 ring-2 ring-primary-400'
                : 'bg-slate-800 shadow-lg hover:shadow-xl'
              }
            `}
          >
            <div className="flex items-start gap-4">
              <div className={`
                p-3 rounded-lg bg-gradient-to-r ${condition.color}
                ${selectedCondition === condition.id ? 'scale-110' : ''}
                transition-transform duration-300
              `}>
                <span className="text-white">{condition.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-white mb-2">{condition.title}</h4>
                <p className="text-sm text-gray-400">{condition.description}</p>
              </div>
              {selectedCondition === condition.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-primary-500"
                >
                  <CheckCircle2 className="w-6 h-6" />
                </motion.div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Detailed View */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-slate-800 rounded-xl shadow-lg overflow-hidden"
          >
            {/* Header with gradient */}
            <div className={`bg-gradient-to-r ${selected.color} p-8 text-white`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                  {selected.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{selected.title}</h3>
                  <p className="text-white/90 mt-2">{selected.description}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Explanation */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary-400" />
                  What This Means
                </h4>
                <p className="text-gray-300 leading-relaxed">{selected.explanation}</p>
              </div>

              {/* Implications */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-white mb-4">Key Implications</h4>
                <div className="space-y-3">
                  {selected.implications.map((implication, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-gradient-to-r from-slate-900/50 to-slate-800 rounded-lg border border-slate-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{implication}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Reality Check */}
              <div className="border-t border-slate-700 pt-6">
                <button
                  onClick={() => setShowRealityCheck(!showRealityCheck)}
                  className="w-full flex items-center justify-between p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors"
                >
                  <span className="font-bold text-white">Reality Check</span>
                  <motion.div
                    animate={{ rotate: showRealityCheck ? 180 : 0 }}
                    className="text-gray-400"
                  >
                    ▼
                  </motion.div>
                </button>

                <AnimatePresence>
                  {showRealityCheck && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className={`
                        mt-4 p-6 rounded-lg border-2
                        ${selected.realWorldCheck.satisfied
                          ? 'bg-green-50 border-green-200'
                          : 'bg-red-50 border-red-200'
                        }
                      `}>
                        <div className="flex items-center gap-3 mb-3">
                          {selected.realWorldCheck.satisfied ? (
                            <>
                              <CheckCircle2 className="w-6 h-6 text-green-600" />
                              <span className="font-bold text-green-800">
                                Often Satisfied in Real Markets
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-6 h-6 text-red-600" />
                              <span className="font-bold text-red-800">
                                Rarely Satisfied in Real Markets
                              </span>
                            </>
                          )}
                        </div>
                        <p className={`
                          ${selected.realWorldCheck.satisfied
                            ? 'text-green-700'
                            : 'text-red-700'
                          }
                        `}>
                          {selected.realWorldCheck.note}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-xl p-8 border border-amber-800"
      >
        <h3 className="text-xl font-bold text-white mb-4">Important Note</h3>
        <p className="text-gray-300 leading-relaxed">
          These conditions are <strong>restrictive assumptions</strong> that are often violated in reality.
          However, they provide a useful benchmark for understanding market dynamics. When these
          conditions don't hold, we see departures from perfect competition toward monopolistic
          competition, oligopoly, or monopoly.
        </p>
      </motion.div>
    </div>
  );
};

export default PerfectCompetitionConditions;
