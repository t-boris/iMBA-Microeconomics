import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Play, RotateCcw, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot, Legend } from 'recharts';

const CournotModel = () => {
  // Market parameters: P = a - b*Q, C = c*q
  const [a, setA] = useState(90); // Demand intercept
  const [c, setC] = useState(0);  // Marginal cost
  const b = 1; // Demand slope (fixed for simplicity)

  // Firm quantities for interactive exploration
  const [q1, setQ1] = useState(30);
  const [q2, setQ2] = useState(30);

  // Animation state for convergence demo
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationHistory, setAnimationHistory] = useState<{q1: number, q2: number, step: number}[]>([]);

  // Calculate best response functions
  // From PDF: q1*(q2) = (a-c)/(2b) - q2/2
  const bestResponse1 = (q2Val: number) => Math.max(0, (a - c) / (2 * b) - q2Val / 2);
  const bestResponse2 = (q1Val: number) => Math.max(0, (a - c) / (2 * b) - q1Val / 2);

  // Cournot equilibrium (from PDF: q1* = q2* = (a-c)/(3b) for symmetric firms)
  const qCournot = (a - c) / (3 * b);
  const totalQ = q1 + q2;
  const price = Math.max(0, a - b * totalQ);
  const profit1 = (price - c) * q1;
  const profit2 = (price - c) * q2;

  // Equilibrium values
  const priceCournot = a - b * 2 * qCournot;
  const profitCournot = (priceCournot - c) * qCournot;

  // Generate reaction function data
  // For proper graph: X-axis = q₂, Y-axis = q₁
  // Firm 1's RF: q₁ = (a-c)/2b - q₂/2 (plot directly: given q₂, find q₁)
  // Firm 2's RF: q₂ = (a-c)/2b - q₁/2 → q₁ = (a-c)/2b - q₂/2 → Invert: q₁ = (a-c)/b - 2*q₂
  // So for Firm 2's line on this graph: given q₂, solve for q₁: q₁ = (a-c)/b - 2*q₂

  const maxQ = (a - c) / b;
  const reactionData: { q2: number; r1: number; r2: number | null }[] = [];
  for (let q2 = 0; q2 <= maxQ; q2 += 2) {
    // Firm 1's best response: q1 = (a-c)/(2b) - q2/2
    const r1 = bestResponse1(q2);

    // Firm 2's reaction function inverted for this graph
    // Original: q2 = (a-c)/(2b) - q1/2
    // Solved for q1: q1 = (a-c)/b - 2*q2
    const r2_inverted = Math.max(0, (a - c) / b - 2 * q2);

    reactionData.push({
      q2: q2,
      r1: r1,
      r2: r2_inverted > 0 ? r2_inverted : null,
    });
  }

  // Start convergence animation
  const startAnimation = () => {
    setIsAnimating(true);
    setAnimationHistory([]);

    // Start from initial guess
    let currentQ1 = 10;
    let currentQ2 = 50;
    const history: {q1: number, q2: number, step: number}[] = [{q1: currentQ1, q2: currentQ2, step: 0}];

    let step = 0;
    const animate = () => {
      step++;
      // Firm 1 best responds to Firm 2's quantity
      currentQ1 = bestResponse1(currentQ2);
      history.push({q1: currentQ1, q2: currentQ2, step});

      step++;
      // Firm 2 best responds to Firm 1's new quantity
      currentQ2 = bestResponse2(currentQ1);
      history.push({q1: currentQ1, q2: currentQ2, step});

      setAnimationHistory([...history]);
      setQ1(Math.round(currentQ1));
      setQ2(Math.round(currentQ2));

      // Check convergence
      if (Math.abs(currentQ1 - qCournot) > 0.5 && step < 20) {
        setTimeout(animate, 800);
      } else {
        setIsAnimating(false);
        setQ1(Math.round(qCournot));
        setQ2(Math.round(qCournot));
      }
    };

    setTimeout(animate, 500);
  };

  const resetToEquilibrium = () => {
    setQ1(Math.round(qCournot));
    setQ2(Math.round(qCournot));
    setAnimationHistory([]);
    setIsAnimating(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Cournot Competition
            </h2>
            <p className="text-gray-300 leading-relaxed">
              The <strong>Cournot model</strong> (1838) describes oligopolistic competition where firms
              simultaneously choose quantities to produce. Named after French economist Antoine Augustin Cournot.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Formulas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Mathematical Setup</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">Inverse Demand</h4>
            <p className="font-mono text-blue-400 text-lg">P = a - b(q₁ + q₂)</p>
            <p className="text-sm text-blue-400 mt-1">Price depends on total quantity</p>
          </div>
          <div className="bg-green-900/20 p-4 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2">Profit Function</h4>
            <p className="font-mono text-green-400 text-lg">π₁ = (P - c)q₁</p>
            <p className="text-sm text-green-400 mt-1">Revenue minus costs</p>
          </div>
          <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-300 mb-2">Reaction Function</h4>
            <p className="font-mono text-purple-400 text-lg">q₁*(q₂) = (a-c)/2b - q₂/2</p>
            <p className="text-sm text-purple-400 mt-1">Best response to rival's output</p>
          </div>
          <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">Cournot Equilibrium</h4>
            <p className="font-mono text-amber-400 text-lg">q₁* = q₂* = (a-c)/3b</p>
            <p className="text-sm text-amber-400 mt-1">Symmetric Nash equilibrium</p>
          </div>
        </div>
      </motion.div>

      {/* Interactive Parameters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Market Parameters</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Demand Intercept (a): {a}
            </label>
            <input
              type="range"
              min="60"
              max="120"
              value={a}
              onChange={(e) => {
                setA(Number(e.target.value));
                setQ1(Math.round((Number(e.target.value) - c) / 3));
                setQ2(Math.round((Number(e.target.value) - c) / 3));
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <p className="text-xs text-gray-400 mt-1">Higher = larger market size</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Marginal Cost (c): {c}
            </label>
            <input
              type="range"
              min="0"
              max="30"
              value={c}
              onChange={(e) => {
                setC(Number(e.target.value));
                setQ1(Math.round((a - Number(e.target.value)) / 3));
                setQ2(Math.round((a - Number(e.target.value)) / 3));
              }}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <p className="text-xs text-gray-400 mt-1">Cost per unit produced</p>
          </div>
        </div>
        <div className="mt-4 p-3 bg-slate-900/50 rounded-lg">
          <p className="text-sm text-gray-300">
            <strong>Cournot Equilibrium:</strong> q₁* = q₂* = {qCournot.toFixed(1)} |
            Price = ${priceCournot.toFixed(2)} |
            Each firm's profit = ${profitCournot.toFixed(2)}
          </p>
        </div>
      </motion.div>

      {/* Reaction Functions Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Reaction Functions & Equilibrium</h3>
          <div className="flex gap-2">
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              {isAnimating ? 'Converging...' : 'Animate Convergence'}
            </button>
            <button
              onClick={resetToEquilibrium}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={reactionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="q2"
                type="number"
                label={{ value: 'q₂ (Firm 2 Output)', position: 'bottom', offset: 0 }}
                domain={[0, maxQ]}
              />
              <YAxis
                label={{ value: 'q₁ (Firm 1 Output)', angle: -90, position: 'insideLeft' }}
                domain={[0, maxQ]}
              />
              <Tooltip
                formatter={(value: number) => value?.toFixed(1) ?? 'N/A'}
                labelFormatter={(label) => `q₂ = ${label}`}
              />
              <Legend />

              {/* Firm 1's reaction function: q1 as function of q2 */}
              <Line
                type="monotone"
                dataKey="r1"
                stroke="#3b82f6"
                strokeWidth={3}
                name="Firm 1's RF: q₁*(q₂)"
                dot={false}
                connectNulls
              />

              {/* Firm 2's reaction function (inverted to show on same axes) */}
              <Line
                type="monotone"
                dataKey="r2"
                stroke="#ef4444"
                strokeWidth={3}
                name="Firm 2's RF: q₂*(q₁)"
                dot={false}
                connectNulls
              />

              {/* Current position */}
              <ReferenceDot
                x={q2}
                y={q1}
                r={8}
                fill="#10b981"
                stroke="#fff"
                strokeWidth={2}
              />

              {/* Cournot equilibrium point */}
              <ReferenceDot
                x={qCournot}
                y={qCournot}
                r={10}
                fill="#8b5cf6"
                stroke="#fff"
                strokeWidth={3}
              />

              {/* Animation path */}
              {animationHistory.map((point, idx) => (
                idx > 0 && (
                  <ReferenceDot
                    key={idx}
                    x={animationHistory[idx-1].q2}
                    y={point.q1}
                    r={4}
                    fill="#fbbf24"
                    stroke="#fff"
                  />
                )
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Firm 1's Reaction Function</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Firm 2's Reaction Function</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
            <span>Cournot Equilibrium E({qCournot.toFixed(0)}, {qCournot.toFixed(0)})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Current Position</span>
          </div>
        </div>
      </motion.div>

      {/* Interactive Quantity Sliders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Explore Firm Decisions</h3>
        <p className="text-gray-400 mb-4">
          Adjust quantities to see how each firm's profit changes. Watch for the best response!
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <label className="block text-sm font-medium text-blue-300 mb-2">
              Firm 1 Quantity (q₁): {q1}
            </label>
            <input
              type="range"
              min="0"
              max={Math.round((a - c) / b)}
              value={q1}
              onChange={(e) => setQ1(Number(e.target.value))}
              className="w-full h-2 bg-blue-300 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <div className="mt-3 space-y-1 text-sm">
              <p className="text-blue-400">Profit: <strong>${profit1.toFixed(2)}</strong></p>
              <p className="text-blue-400">
                Best response to q₂={q2}: <strong>{bestResponse1(q2).toFixed(1)}</strong>
                {Math.abs(q1 - bestResponse1(q2)) < 2 &&
                  <span className="ml-2 text-green-600">✓ Optimal!</span>
                }
              </p>
            </div>
          </div>

          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <label className="block text-sm font-medium text-red-300 mb-2">
              Firm 2 Quantity (q₂): {q2}
            </label>
            <input
              type="range"
              min="0"
              max={Math.round((a - c) / b)}
              value={q2}
              onChange={(e) => setQ2(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <div className="mt-3 space-y-1 text-sm">
              <p className="text-red-400">Profit: <strong>${profit2.toFixed(2)}</strong></p>
              <p className="text-red-400">
                Best response to q₁={q1}: <strong>{bestResponse2(q1).toFixed(1)}</strong>
                {Math.abs(q2 - bestResponse2(q1)) < 2 &&
                  <span className="ml-2 text-green-600">✓ Optimal!</span>
                }
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-900/50 rounded-lg">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-400">Market Price</p>
              <p className="text-xl font-bold text-white">${price.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Output</p>
              <p className="text-xl font-bold text-white">{totalQ}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Total Profit</p>
              <p className="text-xl font-bold text-white">${(profit1 + profit2).toFixed(2)}</p>
            </div>
          </div>
        </div>

        {Math.abs(q1 - qCournot) < 2 && Math.abs(q2 - qCournot) < 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 p-4 bg-green-900/20 rounded-lg border border-green-800 flex items-center gap-3"
          >
            <Target className="w-6 h-6 text-green-600" />
            <div>
              <p className="font-semibold text-green-300">Cournot-Nash Equilibrium Reached!</p>
              <p className="text-sm text-green-400">
                Both firms are playing their best response. Neither has an incentive to deviate.
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Comparison with Other Market Structures */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Market Structure Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-700">
                <th className="px-4 py-3 text-left font-semibold text-gray-300">Structure</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-300">Total Quantity</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-300">Price</th>
                <th className="px-4 py-3 text-center font-semibold text-gray-300">Total Profit</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Monopoly</td>
                <td className="px-4 py-3 text-center">{((a - c) / (2 * b)).toFixed(1)}</td>
                <td className="px-4 py-3 text-center">${((a + c) / 2).toFixed(2)}</td>
                <td className="px-4 py-3 text-center">${(((a - c) * (a - c)) / (4 * b)).toFixed(2)}</td>
              </tr>
              <tr className="border-t border-slate-600 bg-purple-900/30">
                <td className="px-4 py-3 font-medium text-purple-300">Cournot Duopoly</td>
                <td className="px-4 py-3 text-center text-purple-400">{(2 * qCournot).toFixed(1)}</td>
                <td className="px-4 py-3 text-center text-purple-400">${priceCournot.toFixed(2)}</td>
                <td className="px-4 py-3 text-center text-purple-400">${(2 * profitCournot).toFixed(2)}</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Perfect Competition</td>
                <td className="px-4 py-3 text-center">{((a - c) / b).toFixed(1)}</td>
                <td className="px-4 py-3 text-center">${c.toFixed(2)}</td>
                <td className="px-4 py-3 text-center">$0.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-gray-400">
          <strong>Key insight:</strong> Cournot output is between monopoly and competitive levels.
          As the number of firms increases, Cournot outcome approaches perfect competition.
        </p>
      </motion.div>

      {/* Key Takeaways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Key Takeaways</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
            <p className="text-gray-300">Reaction functions show each firm's optimal response to the rival's output</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
            <p className="text-gray-300">The Cournot equilibrium occurs at the intersection of reaction functions</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
            <p className="text-gray-300">Output is higher than monopoly but lower than perfect competition</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
            <p className="text-gray-300">Firms could earn more by colluding, but the equilibrium is non-cooperative</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CournotModel;
