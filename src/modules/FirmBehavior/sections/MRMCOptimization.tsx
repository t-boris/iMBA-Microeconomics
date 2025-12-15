import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ComposedChart,
  ReferenceDot,
} from 'recharts';
import { Info, Target, AlertCircle, Zap } from 'lucide-react';

// Generate MC and MR data
const generateMCData = (price: number) => {
  const data = [];

  for (let q = 0.5; q <= 20; q += 0.5) {
    // MC: derivative of TC with respect to q
    // TC = 50 + 20q + (q-10)²*q/5
    const mc = 20 + (3 * q ** 2 - 40 * q + 100) / 5;

    data.push({
      quantity: q,
      MC: Number(mc.toFixed(2)),
      MR: price, // MR = P for price taker
    });
  }

  return data;
};

const MRMCOptimization = () => {
  const [price, setPrice] = useState(40);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const mcData = generateMCData(price);

  // Find minimum MC point
  const minMC = Math.min(...mcData.map(d => d.MC));
  const minMCPoint = mcData.find(d => d.MC === minMC)!;

  // Find optimal quantity on upward-sloping portion of MC
  // Only consider MC after the minimum (upward sloping)
  const upwardMC = mcData.filter(d => d.quantity >= minMCPoint.quantity);
  const optimalPoint = upwardMC.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  // Find the "wrong" intersection on downward-sloping MC (point α)
  const downwardMC = mcData.filter(d => d.quantity < minMCPoint.quantity);
  const wrongPoint = downwardMC.length > 0 ? downwardMC.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  }) : null;

  // Calculate profit at each point
  const calculateProfit = (q: number) => {
    const TR = price * q;
    const FC = 50;
    const VC = 20 * q + (q - 10) ** 2 * q / 5;
    const TC = FC + VC;
    return TR - TC;
  };

  const optimalProfit = calculateProfit(optimalPoint.quantity);
  const wrongProfit = wrongPoint ? calculateProfit(wrongPoint.quantity) : 0;

  return (
    <div className="space-y-6">
      {/* Concept Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-900/20 to-indigo-900/20 p-6 rounded-xl border border-purple-800"
      >
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              The Golden Rule: MR = MC
            </h3>
            <p className="text-gray-300 mb-3">
              When TR-TC distance is maximized, their slopes must be equal:
            </p>
            <div className="bg-slate-900 p-4 rounded-lg mb-3 font-mono text-center text-lg text-gray-200">
              Slope(TR) = Slope(TC) → MR = MC
            </div>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Marginal Revenue (MR)</strong> = change in revenue from selling one more unit
              </p>
              <div className="bg-slate-900 p-3 rounded-lg mb-2 font-mono text-center text-gray-200">
                MR = d(TR)/dq = P₀
              </div>
              <p>
                For a price-taking firm, MR is constant and equal to price.
              </p>
              <p className="mt-3">
                <strong>Marginal Cost (MC)</strong> = change in cost from producing one more unit
              </p>
              <div className="bg-slate-900 p-3 rounded-lg mb-2 font-mono text-center text-gray-200">
                MC = d(TC)/dq
              </div>
              <p className="mt-3">
                <strong className="text-purple-400">Profit is maximized where MR = MC and MC is rising.</strong>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Market Price (P₀ = MR): ${price}
            </label>
            <input
              type="range"
              min="15"
              max="60"
              step="1"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$15</span>
              <span>$60</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showAnnotations"
              checked={showAnnotations}
              onChange={(e) => setShowAnnotations(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="showAnnotations" className="text-sm font-medium text-gray-300">
              Show annotations (α and β points)
            </label>
          </div>
        </div>
      </motion.div>

      {/* MR-MC Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <Target className="w-5 h-5 text-purple-400" />
          Marginal Revenue = Marginal Cost
        </h3>
        <ResponsiveContainer width="100%" height={450}>
          <ComposedChart data={mcData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Price/Cost ($)', angle: -90, position: 'insideLeft' }}
              domain={[0, 80]}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              formatter={(value: number) => `$${value.toFixed(2)}`}
            />
            <Legend />

            {/* MR line (horizontal) */}
            <Line
              type="monotone"
              dataKey="MR"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              name="Marginal Revenue (MR = P₀)"
            />

            {/* MC curve (U-shaped) */}
            <Line
              type="monotone"
              dataKey="MC"
              stroke="#ef4444"
              strokeWidth={3}
              dot={false}
              name="Marginal Cost (MC)"
            />

            {/* Optimal point (β) */}
            <ReferenceDot
              x={optimalPoint.quantity}
              y={optimalPoint.MC}
              r={8}
              fill="#22c55e"
              stroke="#fff"
              strokeWidth={2}
            />
            {showAnnotations && (
              <ReferenceLine
                x={optimalPoint.quantity}
                stroke="#22c55e"
                strokeDasharray="5 5"
                label={{
                  value: `β (q* = ${optimalPoint.quantity})`,
                  position: 'top',
                  fill: '#22c55e',
                  fontWeight: 'bold',
                  fontSize: 14,
                }}
              />
            )}

            {/* Wrong point (α) if it exists */}
            {wrongPoint && showAnnotations && (
              <>
                <ReferenceDot
                  x={wrongPoint.quantity}
                  y={wrongPoint.MC}
                  r={8}
                  fill="#f59e0b"
                  stroke="#fff"
                  strokeWidth={2}
                />
                <ReferenceLine
                  x={wrongPoint.quantity}
                  stroke="#f59e0b"
                  strokeDasharray="5 5"
                  label={{
                    value: `α (q = ${wrongPoint.quantity})`,
                    position: 'bottom',
                    fill: '#f59e0b',
                    fontWeight: 'bold',
                    fontSize: 14,
                  }}
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 space-y-3">
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <p className="font-semibold text-green-400 mb-1">
              ✓ Point β (Profit Maximum):
            </p>
            <p className="text-sm text-gray-300">
              Quantity = {optimalPoint.quantity} units, where MR = MC = ${optimalPoint.MC.toFixed(2)}
            </p>
            <p className="text-sm text-gray-300">
              <strong>MC is rising</strong> → This is the true profit maximum
            </p>
            <p className="text-sm text-green-400 font-semibold">
              Profit = ${optimalProfit.toFixed(2)}
            </p>
          </div>

          {wrongPoint && showAnnotations && (
            <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
              <p className="font-semibold text-amber-400 mb-1">
                ✗ Point α (Profit Minimum):
              </p>
              <p className="text-sm text-gray-300">
                Quantity = {wrongPoint.quantity} units, where MR = MC = ${wrongPoint.MC.toFixed(2)}
              </p>
              <p className="text-sm text-gray-300">
                <strong>MC is falling</strong> → This is actually a profit minimum
              </p>
              <p className="text-sm text-amber-400 font-semibold">
                Profit = ${wrongProfit.toFixed(2)}
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Economic Intuition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 p-6 rounded-xl border border-blue-800"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
          <Zap className="w-5 h-5 text-blue-400" />
          Economic Intuition
        </h3>
        <div className="space-y-3 text-gray-300">
          <div className="flex items-start gap-2">
            <span className="text-blue-400 font-bold text-xl">→</span>
            <div>
              <strong>If MR &gt; MC:</strong> The revenue from producing one more unit exceeds the cost.
              <span className="text-blue-400 font-semibold"> Increase output!</span>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-400 font-bold text-xl">→</span>
            <div>
              <strong>If MR &lt; MC:</strong> The cost of producing one more unit exceeds the revenue.
              <span className="text-red-400 font-semibold"> Decrease output!</span>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-400 font-bold text-xl">✓</span>
            <div>
              <strong>If MR = MC (and MC rising):</strong> No incentive to change output.
              <span className="text-green-400 font-semibold"> Profit is maximized!</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Warning Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-amber-900/20 p-6 rounded-xl border border-amber-800"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Important: MC Must Be Rising!
            </h3>
            <p className="text-gray-300">
              MR = MC can occur at <strong>two points</strong> (α and β). The profit-maximizing
              point is where <strong>MC is upward-sloping</strong> (point β). Point α, where MC
              is falling, is actually a <strong>profit minimum</strong>.
            </p>
            <p className="text-gray-300 mt-2">
              This is why we say: <em>"Profit is maximized where MR = MC and MC is rising."</em>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MRMCOptimization;
