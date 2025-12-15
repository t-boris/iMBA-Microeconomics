import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
} from 'recharts';
import { Info, BarChart3, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

// Generate cost curve data with ATC
const generateCostData = () => {
  const data = [];
  const FC = 50;

  for (let q = 0.5; q <= 20; q += 0.5) {
    const avc = 20 + (q - 10) ** 2 / 5;
    const afc = FC / q;
    const atc = avc + afc;
    const mc = 20 + (3 * q ** 2 - 40 * q + 100) / 5;

    data.push({
      quantity: q,
      MC: Number(mc.toFixed(2)),
      AVC: Number(avc.toFixed(2)),
      ATC: Number(atc.toFixed(2)),
    });
  }

  return data;
};

const costData = generateCostData();

// Find minimum MC point
const minMC = Math.min(...costData.map(d => d.MC));
const minMCPoint = costData.find(d => d.MC === minMC)!;

const ShortRunDecisions = () => {
  const [price, setPrice] = useState(42);

  // Find optimal quantity on upward-sloping MC
  const upwardMC = costData.filter(d => d.quantity >= minMCPoint.quantity);
  const optimalPoint = upwardMC.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  const q = optimalPoint.quantity;
  const atc = optimalPoint.ATC;

  // Calculate profit or loss
  const profitPerUnit = price - atc;
  const totalProfit = profitPerUnit * q;
  const isProfit = totalProfit > 0;

  // Prepare data with profit/loss areas
  const dataWithAreas = costData.map(d => ({
    ...d,
    PriceLine: price,
    ProfitTop: d.quantity <= q ? price : null,
    ProfitBottom: d.quantity <= q ? atc : null,
  }));

  return (
    <div className="space-y-6">
      {/* Concept Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-900/20 to-blue-900/20 p-6 rounded-xl border border-indigo-800"
      >
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Visualizing Profit and Loss in the Short Run
            </h3>
            <p className="text-gray-300 mb-3">
              We can visualize profit (or loss) as a rectangular area on the graph:
            </p>
            <div className="bg-slate-900 p-4 rounded-lg mb-3 space-y-2">
              <div className="font-mono text-center text-lg text-gray-200">
                π = TR - TC = q × (P₀ - ATC)
              </div>
              <p className="text-sm text-gray-400 text-center">
                or equivalently: π = q × [Price - PerUnitCost]
              </p>
            </div>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Total Revenue (TR)</strong> = rectangle with height P₀ and width q*
              </p>
              <p>
                <strong>Total Cost (TC)</strong> = rectangle with height ATC and width q*
              </p>
              <p className="mt-3">
                The colored area between P₀ and ATC represents:
              </p>
              <ul className="ml-6 mt-2 space-y-1">
                <li>
                  <span className="text-green-400 font-semibold">Green area</span> if P &gt; ATC → Economic Profit
                </li>
                <li>
                  <span className="text-red-400 font-semibold">Red area</span> if P &lt; ATC → Economic Loss
                </li>
              </ul>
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
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Market Price (P₀): ${price}
          </label>
          <input
            type="range"
            min="20"
            max="65"
            step="1"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>$20 (Low)</span>
            <span>$65 (High)</span>
          </div>
        </div>

        {/* Current Status */}
        <div className="mt-4 p-4 bg-slate-900 rounded-lg border border-slate-700">
          <p className="text-sm font-semibold text-gray-300">
            Current Status: {isProfit ? (
              <span className="text-green-400">Economic Profit ✓</span>
            ) : (
              <span className="text-red-400">Economic Loss ✗</span>
            )}
          </p>
        </div>
      </motion.div>

      {/* Cost Curves with Profit/Loss Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          Profit/Loss Visualization
        </h3>
        <ResponsiveContainer width="100%" height={450}>
          <ComposedChart data={dataWithAreas}>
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

            {/* Profit or Loss Area */}
            {isProfit ? (
              <ReferenceArea
                x1={0}
                x2={q}
                y1={atc}
                y2={price}
                fill="#22c55e"
                fillOpacity={0.2}
                stroke="none"
              />
            ) : (
              <ReferenceArea
                x1={0}
                x2={q}
                y1={price}
                y2={atc}
                fill="#ef4444"
                fillOpacity={0.2}
                stroke="none"
              />
            )}

            {/* Price line (MR) */}
            <Line
              type="monotone"
              dataKey="PriceLine"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              name="Price (P₀ = MR)"
            />

            {/* MC */}
            <Line
              type="monotone"
              dataKey="MC"
              stroke="#ef4444"
              strokeWidth={2.5}
              dot={false}
              name="MC"
            />

            {/* ATC */}
            <Line
              type="monotone"
              dataKey="ATC"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={false}
              name="ATC"
            />

            {/* AVC */}
            <Line
              type="monotone"
              dataKey="AVC"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
              name="AVC"
            />

            {/* Optimal quantity marker */}
            <ReferenceLine
              x={q}
              stroke="#6366f1"
              strokeDasharray="5 5"
              label={{
                value: `q* = ${q}`,
                position: 'top',
                fill: '#6366f1',
                fontWeight: 'bold',
              }}
            />

            {/* Optimal point */}
            <ReferenceDot
              x={q}
              y={price}
              r={7}
              fill="#8b5cf6"
              stroke="#fff"
              strokeWidth={2}
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Detailed Breakdown */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Revenue
            </h4>
            <p className="text-sm text-gray-300">
              <strong>Total Revenue:</strong> P₀ × q* = ${price} × {q} = ${(price * q).toFixed(2)}
            </p>
            <div className="mt-2 h-8 bg-purple-800 rounded flex items-center justify-center text-xs font-semibold text-gray-200">
              TR Rectangle
            </div>
          </div>

          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Cost
            </h4>
            <p className="text-sm text-gray-300">
              <strong>Total Cost:</strong> ATC × q* = ${atc.toFixed(2)} × {q} = ${(atc * q).toFixed(2)}
            </p>
            <div className="mt-2 h-8 bg-blue-800 rounded flex items-center justify-center text-xs font-semibold text-gray-200">
              TC Rectangle
            </div>
          </div>

          <div className={`p-4 rounded-lg border md:col-span-2 ${
            isProfit
              ? 'bg-green-900/20 border-green-800'
              : 'bg-red-900/20 border-red-800'
          }`}>
            <h4 className={`font-semibold mb-2 flex items-center gap-2 ${
              isProfit ? 'text-green-400' : 'text-red-400'
            }`}>
              {isProfit ? (
                <><TrendingUp className="w-4 h-4" /> Economic Profit</>
              ) : (
                <><TrendingDown className="w-4 h-4" /> Economic Loss</>
              )}
            </h4>
            <p className="text-sm text-gray-300">
              <strong>Profit per unit:</strong> P₀ - ATC = ${price} - ${atc.toFixed(2)} = ${profitPerUnit.toFixed(2)}
            </p>
            <p className="text-sm text-gray-300">
              <strong>Total Profit:</strong> {profitPerUnit.toFixed(2)} × {q} =
              <span className={`font-bold text-lg ml-1 ${
                isProfit ? 'text-green-400' : 'text-red-400'
              }`}>
                ${totalProfit.toFixed(2)}
              </span>
            </p>
            {!isProfit && (
              <p className="text-sm text-red-400 mt-2 italic">
                The firm is making a loss, but may continue producing if P &gt; AVC (covered in next section).
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-cyan-900/20 to-teal-900/20 p-6 rounded-xl border border-cyan-800"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
          <Info className="w-5 h-5 text-cyan-400" />
          Understanding the Graph
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold">•</span>
            <span>
              The firm produces at <strong>q*</strong> where <strong>P = MC</strong> (on the upward-sloping portion).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold">•</span>
            <span>
              <strong>If P &gt; ATC:</strong> The colored area is <span className="text-green-400 font-semibold">green</span> (profit).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold">•</span>
            <span>
              <strong>If P &lt; ATC:</strong> The colored area is <span className="text-red-400 font-semibold">red</span> (loss).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold">•</span>
            <span>
              Even with losses, the firm might continue to produce in the short run if it can cover variable costs (P &gt; AVC).
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold">•</span>
            <span>
              Try adjusting the price slider to see how profit/loss changes!
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default ShortRunDecisions;
