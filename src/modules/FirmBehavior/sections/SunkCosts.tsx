import { motion } from 'framer-motion';
import { Info, Brain, AlertCircle, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

const SunkCosts = () => {

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-xl border border-purple-800"
      >
        <div className="flex items-start gap-3">
          <Brain className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Sunk Costs and Marginal Thinking
            </h3>
            <p className="text-gray-300 mb-3">
              One of the most important principles in economics: <strong>Only factors that change depending
              on your decision should influence that decision.</strong>
            </p>
            <div className="bg-slate-900 p-4 rounded-lg mb-3">
              <p className="font-semibold text-purple-400 mb-2">Key Principle:</p>
              <p className="text-gray-300 text-sm">
                <strong>Sunk costs</strong> are costs that have already been incurred and cannot be recovered,
                regardless of what decision you make. They should <strong>NOT</strong> influence your decisions.
              </p>
            </div>
            <div className="bg-slate-900 p-4 rounded-lg">
              <p className="font-semibold text-purple-400 mb-2">Marginal Thinking (Cost-Benefit Principle):</p>
              <p className="text-gray-300 text-sm">
                When deciding whether to do something, compare the <strong>marginal benefit</strong> (additional benefit)
                with the <strong>marginal cost</strong> (additional cost). Do it as long as MB ≥ MC.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* The Sunk Cost Fallacy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-red-900/20 to-orange-900/20 p-6 rounded-xl border border-red-800"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              The Sunk Cost Fallacy
            </h3>
            <p className="text-gray-300 mb-3">
              The <strong className="text-red-400">sunk cost fallacy</strong> is the tendency to continue
              investing in something because of past investments, even when it's no longer rational to do so.
            </p>
            <div className="space-y-2 text-gray-300 text-sm">
              <div className="flex items-start gap-2">
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Wrong thinking:</strong> "I've already invested so much time/money, I can't quit now!"
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Right thinking:</strong> "Regardless of what I've spent, what's the best use of my
                  resources going forward?"
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Marginal Thinking Principle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 p-6 rounded-xl border border-green-800"
      >
        <div className="flex items-start gap-3">
          <TrendingUp className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Marginal Thinking in Firm Decisions
            </h3>
            <p className="text-gray-300 mb-3">
              This principle directly applies to our firm optimization rules:
            </p>
            <div className="space-y-3">
              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="font-semibold text-green-400 mb-2">MR = MC Rule:</p>
                <p className="text-gray-300 text-sm">
                  Compare the <strong>marginal revenue</strong> from selling one more unit with the
                  <strong> marginal cost</strong> of producing it. Produce as long as MR ≥ MC.
                </p>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="font-semibold text-green-400 mb-2">Shutdown Decision:</p>
                <p className="text-gray-300 text-sm">
                  In the short run, fixed costs are <strong>sunk</strong> - they must be paid regardless.
                  So ignore them! Only compare P with AVC (the costs that change based on your decision).
                </p>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg">
                <p className="font-semibold text-green-400 mb-2">Long-Run Exit Decision:</p>
                <p className="text-gray-300 text-sm">
                  In the long run, all costs are variable (you can sell equipment, end leases, etc.).
                  Exit if P &lt; ATC, because now all costs are relevant to your decision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Real-World Applications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <Info className="w-5 h-5 text-blue-400" />
          Real-World Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-400 mb-2">Business</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>R&D costs are sunk when deciding whether to launch a product</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Past marketing spend shouldn't affect future campaign decisions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">•</span>
                <span>Airlines fly half-empty planes if revenue covers fuel (variable cost)</span>
              </li>
            </ul>
          </div>

          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-400 mb-2">Personal Life</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                <span>College tuition already paid shouldn't force you to stay in wrong major</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                <span>Time invested in a relationship shouldn't keep you in an unhappy one</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400">•</span>
                <span>Money spent on gym membership shouldn't guilt you into going</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Key Principles Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 p-6 rounded-xl border border-indigo-800"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
          <CheckCircle className="w-5 h-5 text-indigo-400" />
          Key Principles to Remember
        </h3>
        <ul className="space-y-3 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 font-bold text-xl">1.</span>
            <span>
              <strong>Sunk costs are irrelevant.</strong> Only consider costs and benefits that differ
              depending on your decision.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 font-bold text-xl">2.</span>
            <span>
              <strong>Think on the margin.</strong> Compare marginal benefits with marginal costs,
              not total or average values.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 font-bold text-xl">3.</span>
            <span>
              <strong>The sunk cost fallacy is everywhere.</strong> In business, personal life, and
              public policy - watch out for it!
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-400 font-bold text-xl">4.</span>
            <span>
              <strong>Rational decisions look forward, not backward.</strong> Past investments
              shouldn't trap you into bad future choices.
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default SunkCosts;
