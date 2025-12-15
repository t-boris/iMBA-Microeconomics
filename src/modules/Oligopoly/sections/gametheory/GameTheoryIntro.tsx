import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';

const GameTheoryIntro = () => {
  return (
    <>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 p-6 rounded-xl border border-indigo-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-600 rounded-lg">
            <GitBranch className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Game Theory Fundamentals
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <strong>Game Theory</strong> — the analytical framework for modeling strategic interaction
              among rational agents. Oligopoly requires strategic reasoning, making game theory essential.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Elements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Elements of a Game</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">Players</h4>
            <p className="text-sm text-blue-400">
              The decision-makers in the game (e.g., firms in an oligopoly)
            </p>
          </div>
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-300 mb-2">Strategies</h4>
            <p className="text-sm text-purple-400">
              Complete plans of action a player will take in any situation
            </p>
          </div>
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2">Payoffs</h4>
            <p className="text-sm text-green-400">
              Outcomes (profit) each player receives given all strategies
            </p>
          </div>
          <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">Payoff Matrix</h4>
            <p className="text-sm text-amber-400">
              Tabular representation of payoffs for all strategy combinations
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default GameTheoryIntro;
