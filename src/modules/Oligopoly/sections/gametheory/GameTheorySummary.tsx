import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

const GameTheorySummary = () => {
  return (
    <>
      {/* Dominant Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Dominant Strategy
        </h3>
        <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-800 mb-4">
          <p className="text-purple-400">
            <strong>Dominant Strategy:</strong> A strategy that yields the highest payoff regardless
            of what the other players do. If a player has a dominant strategy, they should always play it.
          </p>
        </div>
        <p className="text-gray-300 mb-4">
          In the Prisoner's Dilemma, defecting is a dominant strategy for both players.
          This is why (Defect, Defect) is the Nash equilibrium even though (Cooperate, Cooperate)
          would make both better off.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">When Dominant Strategy Exists</h4>
            <p className="text-sm text-gray-300">
              Finding equilibrium is easy — each player just plays their dominant strategy.
              The resulting outcome is a Nash equilibrium.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">When No Dominant Strategy</h4>
            <p className="text-sm text-gray-300">
              We use best response analysis to find Nash equilibria. Players may need to
              use mixed strategies (randomization).
            </p>
          </div>
        </div>
      </motion.div>

      {/* Repeated Games */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Repeated Games</h3>
        <p className="text-gray-300 mb-4">
          Repeated interactions may allow cooperation through incentive structures and punishments.
        </p>
        <div className="bg-green-900/20 p-4 rounded-lg border border-green-800 mb-4">
          <p className="text-green-400">
            <strong>Key Insight:</strong> In a one-shot game, defection dominates. But with repeated
            interaction, players can develop strategies like "Tit-for-Tat" — cooperate until the
            other defects, then punish by defecting.
          </p>
        </div>
        <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
          <p className="text-amber-300 font-medium mb-2">Cartel Stability Condition:</p>
          <p className="font-mono text-amber-400 text-center">
            Present value of cooperation ≥ Short-term gain from cheating
          </p>
          <p className="text-sm text-amber-400 mt-2 text-center">
            Cartels can be stable only when repeated interactions and punishment mechanisms exist
          </p>
        </div>
      </motion.div>

      {/* Game Types Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 p-6 rounded-xl border border-indigo-800"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Game Classification Summary</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">Simultaneous Games</h4>
            <p className="text-sm text-gray-300 mb-2">
              Players choose strategies at the same time without knowing others' choices.
            </p>
            <p className="text-xs text-gray-400">
              Example: Prisoner's Dilemma, Cournot competition
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">Sequential Games</h4>
            <p className="text-sm text-gray-300 mb-2">
              Players move in order, observing previous moves. Solved by backward induction.
            </p>
            <p className="text-xs text-gray-400">
              Example: Chess, Stackelberg competition
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">Zero-Sum Games</h4>
            <p className="text-sm text-gray-300 mb-2">
              One player's gain equals another's loss. Total payoff is always zero.
            </p>
            <p className="text-xs text-gray-400">
              Example: Chess, Poker
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">Non-Zero-Sum Games</h4>
            <p className="text-sm text-gray-300 mb-2">
              Players can both gain or both lose. Cooperation may increase total payoff.
            </p>
            <p className="text-xs text-gray-400">
              Example: Prisoner's Dilemma, Business competition
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default GameTheorySummary;
