import { motion } from 'framer-motion';
import { Target, Award } from 'lucide-react';

const NashEquilibrium = () => {
  return (
    <>
      {/* Nash Equilibrium Definition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          Nash Equilibrium
        </h3>
        <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-800 mb-4">
          <p className="text-amber-300 font-medium mb-2">
            Named after mathematician John Nash (Nobel Prize 1994)
          </p>
          <p className="text-amber-400">
            <strong>Nash Equilibrium:</strong> A strategy profile where no player gains by unilateral deviation.
          </p>
        </div>

        <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-800 mb-4">
          <p className="text-center font-mono text-lg text-white mb-2">
            πᵢ(Sᵢ*, S₋ᵢ*) ≥ πᵢ(Sᵢ, S₋ᵢ*) for all Sᵢ
          </p>
          <p className="text-center text-sm text-indigo-400">
            "Knowing what everyone else is doing, I'm doing the best I can. I don't regret my choice."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2">Best Response</h4>
            <p className="text-sm text-green-400">
              If I choose strategy X, what is your best response Y?
              If you choose Y, what is my best response X?
            </p>
          </div>
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">Equilibrium Condition</h4>
            <p className="text-sm text-blue-400">
              When best responses coincide — both players are simultaneously
              playing their best response to each other — we're in equilibrium.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Why Nash Equilibrium Matters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          Why Nash Equilibrium is So Important
        </h3>

        <div className="bg-gradient-to-r from-amber-900/20 to-yellow-900/20 p-4 rounded-lg border border-amber-800 mb-4">
          <p className="text-amber-300 font-medium mb-2">
            The Most Cited Paper in Economics
          </p>
          <p className="text-amber-400 text-sm">
            John Nash's paper on Nash Equilibrium has received more citations than any other paper in economics.
            It's so fundamental that citations are no longer even counted — it became the standard.
          </p>
        </div>

        <p className="text-gray-300 mb-4">
          Over the past decades, economists and mathematicians have proposed many solution concepts for games —
          minimax models, maximin models, Selten's equilibrium, and dozens more. But <strong>Nash Equilibrium</strong>
          has become the dominant approach used in practice.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-indigo-900/20 rounded-lg border border-indigo-800">
            <h4 className="font-semibold text-indigo-300 mb-2">Why Nash Wins</h4>
            <p className="text-sm text-indigo-400">
              When economists study real industries — banking, steel, airlines, shipping —
              the outcomes they observe match what Nash predicts. Not 20-30% of the time,
              but remarkably accurately. <strong>Nash just works.</strong>
            </p>
          </div>
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-300 mb-2">Used Everywhere</h4>
            <p className="text-sm text-purple-400">
              Nash Equilibrium is used in economics, political science, psychology, sociology,
              and biology. If you read the leading journals in any of these fields,
              you'll find Nash's name throughout.
            </p>
          </div>
        </div>

        <div className="bg-emerald-900/20 p-4 rounded-lg border border-emerald-800">
          <p className="text-emerald-400">
            <strong>The Simple Rule:</strong> "Do the best you can given what your rival is doing."
            <br />
            <span className="text-sm">
              It sounds obvious, but this simple rule produces remarkably accurate predictions
              of how firms, countries, and individuals actually behave in strategic situations.
            </span>
          </p>
        </div>
      </motion.div>
    </>
  );
};

export default NashEquilibrium;
