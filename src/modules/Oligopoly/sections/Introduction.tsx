import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, BarChart3, Brain, HelpCircle } from 'lucide-react';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label,
  Legend,
} from 'recharts';

const Introduction = () => {
  const [numFirms, setNumFirms] = useState(3);

  // Market parameters
  const a = 100; // demand intercept
  const c = 10;  // marginal cost
  const b = 1;   // demand slope

  // Calculate outcomes for different market structures
  const monopolyQ = (a - c) / (2 * b);
  const monopolyP = a - b * monopolyQ;
  const monopolyProfit = (monopolyP - c) * monopolyQ;

  const competitiveQ = (a - c) / b;
  const competitiveP = c;

  // Cournot with n firms: q_i = (a-c) / (b*(n+1))
  const cournotQPerFirm = (a - c) / (b * (numFirms + 1));
  const cournotQTotal = numFirms * cournotQPerFirm;
  const cournotP = a - b * cournotQTotal;
  const cournotProfitPerFirm = (cournotP - c) * cournotQPerFirm;

  // Generate data for market structure comparison
  const generateComparisonData = () => {
    const data = [];
    for (let n = 1; n <= 10; n++) {
      const qPerFirm = (a - c) / (b * (n + 1));
      const qTotal = n * qPerFirm;
      const price = a - b * qTotal;
      const profitPerFirm = (price - c) * qPerFirm;
      const totalProfit = n * profitPerFirm;

      data.push({
        firms: n,
        price: Number(price.toFixed(2)),
        totalQuantity: Number(qTotal.toFixed(2)),
        profitPerFirm: Number(profitPerFirm.toFixed(2)),
        totalProfit: Number(totalProfit.toFixed(2)),
        competitivePrice: c,
        monopolyPrice: monopolyP,
      });
    }
    return data;
  };

  const comparisonData = generateComparisonData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-900/20 to-teal-900/20 p-6 rounded-xl border border-emerald-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-600 rounded-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              What is an Oligopoly?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <strong>Oligopoly</strong> is a market structure with a <strong>small number of relatively large firms</strong> whose
              decisions are <strong>mutually interdependent</strong>. Unlike monopoly or perfect competition,
              outcomes here depend on how firms forecast and interpret each other's actions.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Market Structure Continuum */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">The Market Structure Continuum</h3>
        <p className="text-gray-300 mb-4">
          Market structures exist along a continuum based on the number of firms:
        </p>

        <div className="relative mb-6">
          {/* Continuum bar */}
          <div className="h-4 bg-gradient-to-r from-red-500 via-emerald-500 to-blue-500 rounded-full"></div>

          {/* Markers */}
          <div className="flex justify-between mt-3">
            <div className="text-center w-1/3">
              <div className="w-3 h-3 bg-red-500 rounded-full mx-auto -mt-5 border-2 border-white"></div>
              <p className="font-semibold text-red-400 mt-2">Monopoly (1)</p>
              <p className="text-xs text-gray-400">Single firm faces entire market demand</p>
              <p className="text-xs text-red-400 mt-1">MR = MC rule</p>
            </div>
            <div className="text-center w-1/3">
              <div className="w-3 h-3 bg-emerald-500 rounded-full mx-auto -mt-5 border-2 border-white"></div>
              <p className="font-semibold text-emerald-400 mt-2">Oligopoly (Few)</p>
              <p className="text-xs text-gray-400">Strategic interdependence</p>
              <p className="text-xs text-emerald-400 mt-1">No simple rule exists!</p>
            </div>
            <div className="text-center w-1/3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto -mt-5 border-2 border-white"></div>
              <p className="font-semibold text-blue-400 mt-2">Perfect Competition (N)</p>
              <p className="text-xs text-gray-400">Many small price-taking firms</p>
              <p className="text-xs text-blue-400 mt-1">P = MC rule</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-800">
          <p className="text-amber-400 text-sm">
            <strong>Key Insight:</strong> In monopoly and perfect competition, equilibrium is determined by
            demand and cost curves alone. In oligopoly, there is <strong>no direct rule</strong> because
            each firm's decision is intertwined with the decisions of others.
          </p>
        </div>
      </motion.div>

      {/* Strategic Interdependence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-400" />
          Strategic Interdependence
        </h3>
        <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-800 mb-4">
          <p className="text-white font-medium mb-2">Definition:</p>
          <p className="text-purple-400 italic">
            Strategic Interdependence — a situation in which each firm's optimal decision depends on
            the expected reactions of rivals.
          </p>
        </div>

        <p className="text-gray-300 mb-4">
          In an oligopoly, each firm must consider a chain of reasoning:
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <p className="text-gray-300">How does my action affect the market?</p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <p className="text-gray-300">How will competitors perceive my action?</p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <p className="text-gray-300">How will they respond?</p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
            <p className="text-gray-300">How should I react to their response?</p>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg">
            <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">...</span>
            <p className="text-gray-300">And so on...</p>
          </div>
        </div>
      </motion.div>

      {/* Conjectural Interdependence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" />
          Conjectural Interdependence
        </h3>
        <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-800 mb-4">
          <p className="text-white font-medium mb-2">Definition:</p>
          <p className="text-indigo-400 italic">
            Conjectural Interdependence — a firm's belief about how competitors will react to its actions.
          </p>
        </div>

        <p className="text-gray-300 mb-4">
          Each firm must form <strong>expectations (conjectures)</strong> about rival behavior:
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <p className="font-medium text-white mb-2">"If I increase output..."</p>
            <p className="text-sm text-blue-400">What will my competitor do?</p>
          </div>
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <p className="font-medium text-white mb-2">"If I lower my price..."</p>
            <p className="text-sm text-green-400">Will they follow me?</p>
          </div>
          <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <p className="font-medium text-white mb-2">"If I launch a new product..."</p>
            <p className="text-sm text-amber-400">How will they respond?</p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-900 rounded-lg">
          <p className="text-gray-300">
            <strong>Example:</strong> If Honda changes its production volume for a certain model,
            Toyota cannot ignore this — its own profit depends on Honda's decision. This mutual
            consideration is the core of oligopolistic models.
          </p>
        </div>
      </motion.div>

      {/* Mathematical Framework */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Mathematical Framework</h3>
        <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-800 mb-4">
          <p className="text-center font-mono text-lg text-white">
            π₁ = P(q₁ + q₂) · q₁ - C₁(q₁)
          </p>
          <p className="text-center text-sm text-indigo-400 mt-2">
            Firm 1's profit depends on both its own quantity (q₁) AND competitor's quantity (q₂)
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-white mb-2">Monopoly Rule</h4>
            <p className="font-mono text-red-400 text-lg text-center">MR = MC</p>
            <p className="text-sm text-red-400 mt-2">Simple optimization — no rivals to consider</p>
          </div>
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-white mb-2">Competitive Rule</h4>
            <p className="font-mono text-blue-400 text-lg text-center">P = MC</p>
            <p className="text-sm text-blue-400 mt-2">Price-taking — no market power</p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-emerald-900/20 rounded-lg border border-emerald-800">
          <h4 className="font-semibold text-white mb-2">Oligopoly</h4>
          <p className="text-emerald-400">
            <strong>No simple rule exists!</strong> The optimal decision depends on what you expect
            your rivals to do, which depends on what they expect you to do... This is why we need
            <strong> Game Theory</strong> to analyze oligopolistic markets.
          </p>
        </div>
      </motion.div>

      {/* Interactive Market Structure Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Interactive: How Number of Firms Affects the Market
        </h3>
        <p className="text-gray-400 mb-4">
          Adjust the number of firms to see how oligopoly outcomes compare to monopoly and perfect competition.
        </p>

        {/* Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-gray-300">
              Number of Firms: <span className="text-emerald-400 font-bold">{numFirms}</span>
            </label>
            <div className="flex gap-4 text-xs">
              <span className="text-red-400">n=1: Monopoly</span>
              <span className="text-emerald-400">n=2-10: Oligopoly</span>
              <span className="text-blue-400">n→∞: Perfect Competition</span>
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={numFirms}
            onChange={(e) => setNumFirms(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 p-4 rounded-lg border border-blue-800">
            <div className="text-sm text-blue-400 font-medium">Market Price</div>
            <div className="text-2xl font-bold text-blue-300">${cournotP.toFixed(1)}</div>
            <div className="text-xs text-blue-500">
              Monopoly: ${monopolyP.toFixed(1)} | Competitive: ${competitiveP}
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-900/30 to-green-800/20 p-4 rounded-lg border border-green-800">
            <div className="text-sm text-green-400 font-medium">Total Quantity</div>
            <div className="text-2xl font-bold text-green-300">{cournotQTotal.toFixed(1)}</div>
            <div className="text-xs text-green-500">
              Monopoly: {monopolyQ.toFixed(1)} | Competitive: {competitiveQ}
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 p-4 rounded-lg border border-purple-800">
            <div className="text-sm text-purple-400 font-medium">Profit per Firm</div>
            <div className="text-2xl font-bold text-purple-300">${cournotProfitPerFirm.toFixed(0)}</div>
            <div className="text-xs text-purple-500">
              Monopoly: ${monopolyProfit.toFixed(0)}
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-900/30 to-amber-800/20 p-4 rounded-lg border border-amber-800">
            <div className="text-sm text-amber-400 font-medium">Industry Profit</div>
            <div className="text-2xl font-bold text-amber-300">${(numFirms * cournotProfitPerFirm).toFixed(0)}</div>
            <div className="text-xs text-amber-500">
              Monopoly: ${monopolyProfit.toFixed(0)}
            </div>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="firms"
              label={{ value: 'Number of Firms', position: 'insideBottom', offset: -10 }}
            />
            <YAxis
              yAxisId="left"
              label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
              domain={[0, 60]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              label={{ value: 'Quantity', angle: 90, position: 'insideRight' }}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: 'none',
                borderRadius: '0.5rem',
                color: '#F3F4F6'
              }}
            />
            <Legend />

            {/* Reference lines for benchmarks */}
            <ReferenceLine yAxisId="left" y={monopolyP} stroke="#EF4444" strokeDasharray="5 5">
              <Label value="Monopoly P" position="right" fill="#EF4444" fontSize={10} />
            </ReferenceLine>
            <ReferenceLine yAxisId="left" y={c} stroke="#3B82F6" strokeDasharray="5 5">
              <Label value="Competitive P=MC" position="right" fill="#3B82F6" fontSize={10} />
            </ReferenceLine>

            {/* Current selection indicator */}
            <ReferenceLine x={numFirms} stroke="#10B981" strokeWidth={2}>
              <Label value={`n=${numFirms}`} position="top" fill="#10B981" />
            </ReferenceLine>

            <Line
              yAxisId="left"
              type="monotone"
              dataKey="price"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: '#8B5CF6', r: 4 }}
              name="Market Price"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="totalQuantity"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ fill: '#10B981', r: 4 }}
              name="Total Quantity"
            />
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-emerald-900/20 rounded-lg border border-emerald-800">
          <p className="text-sm text-emerald-400">
            <strong>Key Insight:</strong> As the number of firms increases, price approaches the competitive
            level (P = MC = ${c}) and quantity approaches the competitive level (Q = {competitiveQ}).
            With just 2-3 firms, the market is closer to monopoly; with many firms, it approaches perfect competition.
          </p>
        </div>
      </motion.div>

      {/* Real-World Examples */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Real-World Examples
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Airlines</h4>
            <p className="text-sm text-gray-400">
              Delta, United, American, Southwest dominate US air travel. High barriers from fleet costs and routes.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Automobiles</h4>
            <p className="text-sm text-gray-400">
              Toyota, GM, Ford, Volkswagen, Honda. Differentiated products with massive R&D barriers.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Smartphones</h4>
            <p className="text-sm text-gray-400">
              Apple and Samsung control ~50% of global market. Network effects and ecosystem lock-in.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Soft Drinks</h4>
            <p className="text-sm text-gray-400">
              Coca-Cola and PepsiCo duopoly. Brand loyalty and distribution networks as barriers.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Streaming</h4>
            <p className="text-sm text-gray-400">
              Netflix, Disney+, Amazon Prime, HBO Max. Content production costs create barriers.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Credit Cards</h4>
            <p className="text-sm text-gray-400">
              Visa, Mastercard, Amex. Network effects make entry nearly impossible.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Introduction;
