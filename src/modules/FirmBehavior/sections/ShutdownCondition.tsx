import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceDot,
  ReferenceArea,
} from 'recharts';
import { Info, AlertTriangle, PlayCircle, StopCircle, TrendingDown } from 'lucide-react';

// Generate cost curve data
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

// Find minimum AVC point (shutdown price)
const minAVC = Math.min(...costData.map(d => d.AVC));
const minAVCPoint = costData.find(d => d.AVC === minAVC)!;

// Find minimum MC point
const minMC = Math.min(...costData.map(d => d.MC));
const minMCPoint = costData.find(d => d.MC === minMC)!;

const ShutdownCondition = () => {
  const [price, setPrice] = useState(30);

  // Find optimal quantity on upward-sloping MC
  const upwardMC = costData.filter(d => d.quantity >= minMCPoint.quantity);
  const optimalPoint = upwardMC.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  const q = optimalPoint.quantity;
  const atc = optimalPoint.ATC;
  const avc = optimalPoint.AVC;

  const FC = 50;

  // Determine firm's decision
  const shouldProduce = price >= minAVC;
  const isProfit = price > atc;

  // Calculate profit/loss if producing
  const totalProfit = shouldProduce ? (price - atc) * q : 0;
  const TR = shouldProduce ? price * q : 0;
  const VC = shouldProduce ? avc * q : 0;
  const TC = shouldProduce ? atc * q : 0;

  // Prepare data for visualization
  const dataWithPrice = costData.map(d => ({
    ...d,
    PriceLine: price,
  }));

  return (
    <div className="space-y-6">
      {/* Concept Explanation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-900/20 to-orange-900/20 p-6 rounded-xl border border-red-800"
      >
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              When Should a Firm Shut Down?
            </h3>
            <p className="text-gray-300 mb-3">
              In the <strong>short run</strong>, a firm cannot exit the industry because it cannot
              change its fixed inputs (plant, equipment, long-term contracts). However, it can
              temporarily <strong>shut down</strong> (produce q = 0).
            </p>

            <div className="bg-slate-900 p-4 rounded-lg mb-3 space-y-2">
              <p className="font-semibold text-gray-200">Shutdown Rule:</p>
              <div className="font-mono text-center text-lg text-gray-200">
                Shut down if: TR &lt; VC
              </div>
              <p className="text-sm text-gray-400 text-center">
                or equivalently: P &lt; AVC
              </p>
            </div>

            <div className="space-y-2 text-gray-300">
              <p>
                <strong className="text-red-400">Why?</strong> If revenue doesn't even cover variable costs,
                the firm loses less money by shutting down and only paying fixed costs.
              </p>
              <p className="mt-3">
                <strong className="text-green-400">Key insight:</strong> A firm may continue to produce
                <em> even while making losses</em> if it covers variable costs and contributes something
                toward fixed costs.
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
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">
            Market Price (P₀): ${price}
          </label>
          <input
            type="range"
            min="15"
            max="55"
            step="1"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>$15 (Below AVC)</span>
            <span>$55 (Above ATC)</span>
          </div>
        </div>

        {/* Decision Display */}
        <AnimatePresence mode="wait">
          {shouldProduce ? (
            <motion.div
              key="produce"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-4 p-4 bg-green-900/20 rounded-lg border border-green-800 flex items-start gap-3"
            >
              <PlayCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-400">✓ Continue Production</p>
                <p className="text-sm text-gray-300 mt-1">
                  P = ${price} {price >= avc ? '≥' : '<'} AVC = ${avc.toFixed(2)}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  {isProfit
                    ? `Making a profit of $${totalProfit.toFixed(2)}`
                    : `Making a loss of $${Math.abs(totalProfit).toFixed(2)}, but covering variable costs`
                  }
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="shutdown"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-4 p-4 bg-red-900/20 rounded-lg border border-red-800 flex items-start gap-3"
            >
              <StopCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-400">✗ Shut Down</p>
                <p className="text-sm text-gray-300 mt-1">
                  P = ${price} &lt; AVC = ${avc.toFixed(2)}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Revenue doesn't cover variable costs. Better to shut down and only pay FC = ${FC}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Cost Curves with Shutdown Point */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          Shutdown Condition: P vs AVC
        </h3>
        <ResponsiveContainer width="100%" height={450}>
          <ComposedChart data={dataWithPrice}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Price/Cost ($)', angle: -90, position: 'insideLeft' }}
              domain={[0, 70]}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              formatter={(value: number) => `$${value.toFixed(2)}`}
            />
            <Legend />

            {/* Shutdown zone (below AVC) */}
            <ReferenceArea
              y1={0}
              y2={minAVC}
              fill="#fee2e2"
              fillOpacity={0.3}
              stroke="none"
            />

            {/* Price line */}
            <Line
              type="monotone"
              dataKey="PriceLine"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              name="Price (P₀)"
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
              strokeWidth={3}
              dot={false}
              name="AVC (Shutdown boundary)"
            />

            {/* Minimum AVC point (shutdown point) */}
            <ReferenceDot
              x={minAVCPoint.quantity}
              y={minAVC}
              r={8}
              fill="#dc2626"
              stroke="#fff"
              strokeWidth={2}
            />
            <ReferenceLine
              y={minAVC}
              stroke="#dc2626"
              strokeDasharray="5 5"
              label={{
                value: `Shutdown Price = $${minAVC.toFixed(2)}`,
                position: 'right',
                fill: '#dc2626',
                fontWeight: 'bold',
              }}
            />

            {/* Optimal production point if producing */}
            {shouldProduce && (
              <>
                <ReferenceLine
                  x={q}
                  stroke="#059669"
                  strokeDasharray="3 3"
                  label={{
                    value: `q* = ${q}`,
                    position: 'top',
                    fill: '#059669',
                    fontWeight: 'bold',
                  }}
                />
                <ReferenceDot
                  x={q}
                  y={price}
                  r={7}
                  fill="#22c55e"
                  stroke="#fff"
                  strokeWidth={2}
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-red-900/20 rounded-lg border border-red-800">
          <p className="text-sm text-gray-300">
            <strong className="text-red-400">Shutdown Point:</strong> The minimum of the AVC curve
            (at q = {minAVCPoint.quantity}, P = ${minAVC.toFixed(2)})
          </p>
          <p className="text-sm text-gray-300 mt-1">
            If price falls below this point, the firm should temporarily shut down.
          </p>
        </div>
      </motion.div>

      {/* Decision Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <TrendingDown className="w-5 h-5 text-gray-400" />
          Decision Analysis
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option 1: Continue Production */}
          <div className={`p-4 rounded-lg border ${
            shouldProduce
              ? 'bg-green-900/20 border-green-800 ring-2 ring-green-700'
              : 'bg-slate-900 border-slate-700'
          }`}>
            <h4 className="font-semibold text-gray-300 mb-2 flex items-center gap-2">
              <PlayCircle className="w-4 h-4" />
              Option 1: Produce
            </h4>
            {shouldProduce ? (
              <>
                <p className="text-sm text-gray-300">
                  <strong>TR:</strong> ${TR.toFixed(2)}
                </p>
                <p className="text-sm text-gray-300">
                  <strong>TC:</strong> ${TC.toFixed(2)} (VC: ${VC.toFixed(2)} + FC: ${FC})
                </p>
                <p className={`text-sm font-semibold mt-2 ${
                  totalProfit >= 0 ? 'text-green-400' : 'text-orange-400'
                }`}>
                  Profit/Loss: ${totalProfit.toFixed(2)}
                </p>
                {!isProfit && totalProfit < 0 && (
                  <p className="text-xs text-gray-400 mt-2 italic">
                    Still better than shutting down!
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-400">
                Would result in loss &gt; FC
              </p>
            )}
          </div>

          {/* Option 2: Shut Down */}
          <div className={`p-4 rounded-lg border ${
            !shouldProduce
              ? 'bg-red-900/20 border-red-800 ring-2 ring-red-700'
              : 'bg-slate-900 border-slate-700'
          }`}>
            <h4 className="font-semibold text-gray-300 mb-2 flex items-center gap-2">
              <StopCircle className="w-4 h-4" />
              Option 2: Shut Down
            </h4>
            <p className="text-sm text-gray-300">
              <strong>TR:</strong> $0
            </p>
            <p className="text-sm text-gray-300">
              <strong>TC:</strong> ${FC} (only Fixed Cost)
            </p>
            <p className="text-sm font-semibold text-red-400 mt-2">
              Loss: -${FC}
            </p>
            {!shouldProduce && (
              <p className="text-xs text-gray-400 mt-2 italic">
                Minimizes losses!
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-800">
          <p className="text-sm font-semibold text-blue-400">
            {shouldProduce ? '✓ Best Decision: Continue Production' : '✓ Best Decision: Shut Down'}
          </p>
          <p className="text-sm text-gray-300 mt-1">
            {shouldProduce
              ? `By producing, the firm ${isProfit ? 'makes a profit' : 'loses less money'} than if it shut down.`
              : `By shutting down, the firm only loses $${FC} (fixed cost) instead of more.`
            }
          </p>
        </div>
      </motion.div>

      {/* Key Takeaways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-amber-900/20 to-yellow-900/20 p-6 rounded-xl border border-amber-800"
      >
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-white">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          Key Takeaways
        </h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">•</span>
            <span>
              <strong>Short-run constraint:</strong> Fixed costs must be paid regardless of production decision.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">•</span>
            <span>
              <strong>Shutdown rule:</strong> Produce if P ≥ AVC, shut down if P &lt; AVC.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">•</span>
            <span>
              A firm can <strong>rationally operate at a loss</strong> if it covers variable costs and contributes
              something toward fixed costs.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">•</span>
            <span>
              <strong>Fixed costs are sunk</strong> in the short run - they should NOT influence the produce/shutdown decision.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">•</span>
            <span>
              In the <strong>long run</strong>, if losses persist (P &lt; ATC), firms will exit the industry.
            </span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default ShutdownCondition;
