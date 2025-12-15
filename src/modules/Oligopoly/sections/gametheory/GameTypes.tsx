import { motion } from 'framer-motion';
import { Users, Lock, Unlock } from 'lucide-react';

const GameTypes = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
    >
      <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <Users className="w-5 h-5" />
        Types of Games in Economics
      </h3>
      <p className="text-gray-300 mb-4">
        Game theory distinguishes two fundamental classes of games:
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Non-Cooperative */}
        <div className="p-5 bg-red-900/20 rounded-xl border border-red-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-red-600 rounded-lg">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-red-300 text-lg">Non-Cooperative Game</h4>
          </div>
          <div className="bg-slate-900 p-3 rounded-lg border border-red-800 mb-3">
            <p className="text-red-400 text-sm italic">
              A game where players make decisions independently and cannot form binding agreements
              enforceable by an external authority.
            </p>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex items-start gap-2">
              <span className="text-red-500 font-bold">•</span>
              <p className="text-sm text-red-400">Each decision is made <strong>individually</strong></p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-500 font-bold">•</span>
              <p className="text-sm text-red-400">No external mechanism to enforce agreements</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-500 font-bold">•</span>
              <p className="text-sm text-red-400">Only <strong>strategies</strong> matter, not words</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-500 font-bold">•</span>
              <p className="text-sm text-red-400">Equilibrium through individual optimization → <strong>Nash Equilibrium</strong></p>
            </div>
          </div>
          <div className="bg-red-900/30 p-3 rounded-lg border border-red-700">
            <p className="text-sm text-red-300 font-medium">Why this applies to Oligopoly:</p>
            <p className="text-sm text-red-400">
              Cartels cannot form legally enforceable contracts. No one can force a competitor
              to maintain their quota — they can cheat at any moment.
            </p>
          </div>
        </div>

        {/* Cooperative */}
        <div className="p-5 bg-green-900/20 rounded-xl border border-green-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-600 rounded-lg">
              <Unlock className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-green-300 text-lg">Cooperative Game</h4>
          </div>
          <div className="bg-slate-900 p-3 rounded-lg border border-green-800 mb-3">
            <p className="text-green-400 text-sm italic">
              A game where players can make binding, enforceable agreements and form coalitions
              that commit to joint strategies.
            </p>
          </div>
          <div className="space-y-2 mb-4">
            <div className="flex items-start gap-2">
              <span className="text-green-500 font-bold">•</span>
              <p className="text-sm text-green-400">Players can form <strong>coalitions</strong></p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-500 font-bold">•</span>
              <p className="text-sm text-green-400">Key concept: value of coalitions</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-500 font-bold">•</span>
              <p className="text-sm text-green-400">Analysis uses: Core, Shapley Value, Bargaining</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-500 font-bold">•</span>
              <p className="text-sm text-green-400">Agreements can be <strong>legally enforced</strong></p>
            </div>
          </div>
          <div className="bg-green-900/30 p-3 rounded-lg border border-green-700">
            <p className="text-sm text-green-300 font-medium">Why NOT used for Oligopoly:</p>
            <p className="text-sm text-green-400">
              In reality, cartels <strong>cannot</strong> make enforceable contracts (it's illegal).
              No enforcement mechanism exists, so cooperative solutions are not stable.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-900/20 rounded-lg border border-amber-800">
        <p className="text-amber-400">
          <strong>Key Point:</strong> Oligopoly analysis uses <strong>Non-Cooperative Game Theory</strong>
          because firms cannot legally enforce collusive agreements. This is why cartels are inherently
          unstable — any firm can cheat at any moment.
        </p>
      </div>
    </motion.div>
  );
};

export default GameTypes;
