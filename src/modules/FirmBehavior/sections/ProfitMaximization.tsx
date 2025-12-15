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
  Area,
  ComposedChart,
  ReferenceArea,
} from 'recharts';
import { Info, DollarSign, TrendingUp, Maximize2 } from 'lucide-react';

// Generate TR-TC data
const generateTRTCData = (price: number) => {
  const data = [];
  const FC = 50; // Fixed cost

  for (let q = 0; q <= 20; q += 0.5) {
    const TR = price * q;

    // Total Cost: TC = FC + VC
    // VC based on cubic cost function for realistic S-shape
    const VC = q > 0 ? 20 * q + (q - 10) ** 2 * q / 5 : 0;
    const TC = FC + VC;

    const profit = TR - TC;

    data.push({
      quantity: q,
      TR: Number(TR.toFixed(2)),
      TC: Number(TC.toFixed(2)),
      Profit: Number(profit.toFixed(2)),
    });
  }

  return data;
};

// Generate separate profit curve data
const generateProfitData = (price: number) => {
  const data = [];
  const FC = 50;

  for (let q = 0; q <= 20; q += 0.5) {
    const TR = price * q;
    const VC = q > 0 ? 20 * q + (q - 10) ** 2 * q / 5 : 0;
    const TC = FC + VC;
    const profit = TR - TC;

    data.push({
      quantity: q,
      Profit: Number(profit.toFixed(2)),
    });
  }

  return data;
};

const ProfitMaximization = () => {
  const [price, setPrice] = useState(45);
  const [showProfit, setShowProfit] = useState(false);

  const trtcData = generateTRTCData(price);
  const profitData = generateProfitData(price);

  // Find optimal quantity (max profit)
  const maxProfit = Math.max(...profitData.map(d => d.Profit));
  const optimalPoint = profitData.find(d => d.Profit === maxProfit)!;
  const optimalQ = optimalPoint.quantity;

  // Get TR and TC at optimal quantity
  const optimalData = trtcData.find(d => d.quantity === optimalQ)!;

  return (
    <div className="space-y-6">
      {/* Concept Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Profit Maximization: The TR-TC Approach
            </h3>
            <p className="text-gray-300 mb-3">
              A firm's <strong>profit (π)</strong> is the difference between <strong>Total Revenue (TR)</strong> and
              <strong> Total Cost (TC)</strong>:
            </p>
            <div className="bg-slate-900 p-4 rounded-lg mb-3 font-mono text-center text-lg text-gray-200">
              π = TR - TC
            </div>
            <p className="text-gray-300 mb-2">
              <strong>Total Revenue</strong> is a straight line with slope P₀ (the market price):
            </p>
            <div className="bg-slate-900 p-3 rounded-lg mb-3 font-mono text-center text-gray-200">
              TR = P₀ × q
            </div>
            <p className="text-gray-300 mb-2">
              <strong>Total Cost</strong> has an S-shape due to diminishing marginal returns.
            </p>
            <p className="text-gray-300 mt-3">
              <strong className="text-blue-400">The optimal quantity q*</strong> is where the vertical
              distance between TR and TC is maximized - that's where profit is highest.
            </p>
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
              Market Price (P₀): ${price}
            </label>
            <input
              type="range"
              min="20"
              max="60"
              step="1"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$20</span>
              <span>$60</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showProfit"
              checked={showProfit}
              onChange={(e) => setShowProfit(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="showProfit" className="text-sm font-medium text-gray-300">
              Show Profit Curve
            </label>
          </div>
        </div>
      </motion.div>

      {/* TR-TC Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          Total Revenue vs Total Cost
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={trtcData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Dollars ($)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              formatter={(value: number) => `$${value.toFixed(2)}`}
            />
            <Legend />

            {/* Highlight profit area */}
            {maxProfit > 0 && (
              <ReferenceArea
                x1={0}
                x2={optimalQ}
                y1={optimalData.TC}
                y2={optimalData.TR}
                fill="#22c55e"
                fillOpacity={0.1}
                stroke="none"
              />
            )}

            {/* Optimal quantity line */}
            <ReferenceLine
              x={optimalQ}
              stroke="#3b82f6"
              strokeDasharray="5 5"
              label={{ value: `q* = ${optimalQ}`, position: 'top', fill: '#3b82f6', fontWeight: 'bold' }}
            />

            <Line
              type="monotone"
              dataKey="TR"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              name="Total Revenue (TR)"
            />
            <Line
              type="monotone"
              dataKey="TC"
              stroke="#ef4444"
              strokeWidth={3}
              dot={false}
              name="Total Cost (TC)"
            />
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-800">
          <p className="text-sm text-gray-300">
            <strong className="text-blue-400">Optimal Quantity (q*):</strong> {optimalQ} units
          </p>
          <p className="text-sm text-gray-300">
            <strong className="text-green-400">Maximum Profit:</strong> ${maxProfit.toFixed(2)}
          </p>
          <p className="text-sm text-gray-300">
            At q* = {optimalQ}: TR = ${optimalData.TR.toFixed(2)}, TC = ${optimalData.TC.toFixed(2)}
          </p>
        </div>
      </motion.div>

      {/* Profit Curve (Optional) */}
      {showProfit && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
        >
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
            <Maximize2 className="w-5 h-5 text-green-400" />
            Profit Function: π = TR - TC
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="quantity"
                label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis
                label={{ value: 'Profit ($)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                formatter={(value: number) => `$${value.toFixed(2)}`}
              />
              <Legend />

              <ReferenceLine y={0} stroke="#000" strokeWidth={1} />
              <ReferenceLine
                x={optimalQ}
                stroke="#3b82f6"
                strokeDasharray="5 5"
                label={{ value: `Max at q* = ${optimalQ}`, position: 'top', fill: '#3b82f6', fontWeight: 'bold' }}
              />

              <Area
                type="monotone"
                dataKey="Profit"
                stroke="#22c55e"
                fill="#22c55e"
                fillOpacity={0.3}
                name="Profit (π)"
              />
            </ComposedChart>
          </ResponsiveContainer>

          <div className="mt-4 p-4 bg-green-900/20 rounded-lg border border-green-800">
            <p className="text-sm text-gray-300">
              The profit curve shows π = TR - TC at each quantity level. The peak represents
              the maximum profit, which occurs at <strong>q* = {optimalQ}</strong>.
            </p>
          </div>
        </motion.div>
      )}

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 p-6 rounded-xl border border-green-800"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
          <DollarSign className="w-5 h-5 text-green-400" />
          Key Insights
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">•</span>
            <span>
              <strong>TR is linear</strong> because the firm is a price taker (P₀ is fixed).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">•</span>
            <span>
              <strong>TC has an S-shape</strong> due to increasing and then diminishing marginal returns.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">•</span>
            <span>
              <strong>Profit is maximized</strong> where the vertical distance between TR and TC is greatest.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">•</span>
            <span>
              At the optimal point, the <strong>slopes of TR and TC are equal</strong> - this leads to MR = MC!
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default ProfitMaximization;
