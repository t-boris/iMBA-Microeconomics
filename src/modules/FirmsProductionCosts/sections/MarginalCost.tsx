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
  ReferenceDot,
  ComposedChart,
} from 'recharts';
import { Info, TrendingUp, Zap, AlertCircle } from 'lucide-react';

const generateMarginalCostData = (FC: number = 100) => {
  const data = [];

  for (let q = 0.5; q <= 20; q += 0.5) {
    // Variable cost: cubic function that creates U-shaped AVC
    // VC = a*q³ - b*q² + c*q gives AVC = a*q² - b*q + c (a U-shaped parabola)
    // With a=0.3, b=4, c=25: minimum AVC at q = b/(2a) ≈ 6.67
    const VC = 0.3 * Math.pow(q, 3) - 4 * Math.pow(q, 2) + 25 * q;
    const TC = FC + VC;

    // Marginal cost: derivative of VC
    // MC = 3a*q² - 2b*q + c = 0.9q² - 8q + 25
    // Minimum MC at q = 2b/(6a) = 8/1.8 ≈ 4.44
    const MC = 0.9 * Math.pow(q, 2) - 8 * q + 25;

    const AVC = VC / q;
    const ATC = TC / q;

    data.push({
      quantity: q,
      MC: Number(MC.toFixed(2)),
      AVC: Number(AVC.toFixed(2)),
      ATC: Number(ATC.toFixed(2)),
    });
  }
  return data;
};

const MarginalCost = () => {
  const [quantity, setQuantity] = useState(10);
  const [fixedCost, setFixedCost] = useState(100);
  const [showMC, setShowMC] = useState(true);
  const [showAVC, setShowAVC] = useState(true);
  const [showATC, setShowATC] = useState(true);

  const costData = generateMarginalCostData(fixedCost);
  const currentPoint = costData.find(d => d.quantity === quantity);

  // Find minimum AVC and ATC and their intersections with MC
  const minAVC = Math.min(...costData.map(d => d.AVC));
  const minATC = Math.min(...costData.map(d => d.ATC));
  const minAVCPoint = costData.find(d => d.AVC === minAVC);
  const minATCPoint = costData.find(d => d.ATC === minATC);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-900/20 to-red-900/20 p-6 rounded-xl border border-orange-800"
      >
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Marginal Cost: The Key to Decision Making</h3>
            <p className="text-gray-300 mb-3">
              <strong>Marginal Cost (MC)</strong> is the additional cost of producing one more unit:
            </p>
            <div className="bg-slate-800 p-4 rounded-lg mb-3 font-mono text-center text-lg">
              MC = ΔTC / Δq = ΔVC / Δq
            </div>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>
                MC tells you: <strong>"How much will my costs increase if I produce one more unit?"</strong>
              </p>
              <p>
                This is crucial for deciding how much to produce. As we saw in Module 4, firms produce where MR = MC.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Quantity (q): {quantity} units
            </label>
            <input
              type="range"
              min="0.5"
              max="20"
              step="0.5"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Fixed Cost (FC): ${fixedCost}
            </label>
            <input
              type="range"
              min="50"
              max="200"
              step="10"
              value={fixedCost}
              onChange={(e) => setFixedCost(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <div className="flex gap-4 flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showMC}
                onChange={(e) => setShowMC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show MC</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showAVC}
                onChange={(e) => setShowAVC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show AVC</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showATC}
                onChange={(e) => setShowATC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show ATC</span>
            </label>
          </div>
          {currentPoint && (
            <div className="p-4 bg-orange-900/20 rounded-lg">
              <p className="text-sm text-gray-300">
                <strong>At q = {quantity}:</strong>
              </p>
              <p className="text-sm text-gray-300">MC = ${currentPoint.MC.toFixed(2)}</p>
              <p className="text-sm text-gray-300">AVC = ${currentPoint.AVC.toFixed(2)}</p>
              <p className="text-sm text-gray-300">ATC = ${currentPoint.ATC.toFixed(2)}</p>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <TrendingUp className="w-5 h-5 text-orange-600" />
          Marginal Cost and Average Cost Curves
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={costData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Cost ($/unit)', angle: -90, position: 'insideLeft' }}
              domain={[0, 'auto']}
            />
            <Tooltip />
            <Legend />
            {showMC && (
              <Line
                type="monotone"
                dataKey="MC"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={false}
                name="MC"
              />
            )}
            {showAVC && (
              <Line
                type="monotone"
                dataKey="AVC"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={false}
                name="AVC"
              />
            )}
            {showATC && (
              <Line
                type="monotone"
                dataKey="ATC"
                stroke="#dc2626"
                strokeWidth={3}
                dot={false}
                name="ATC"
              />
            )}
            {minAVCPoint && showMC && showAVC && (
              <ReferenceDot
                x={minAVCPoint.quantity}
                y={minAVCPoint.AVC}
                r={8}
                fill="#f59e0b"
                stroke="#fff"
                strokeWidth={2}
                label={{ value: 'MC = AVC (min)', position: 'bottom', fill: '#f59e0b' }}
              />
            )}
            {minATCPoint && showMC && showATC && (
              <ReferenceDot
                x={minATCPoint.quantity}
                y={minATCPoint.ATC}
                r={8}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={2}
                label={{ value: 'MC = ATC (min)', position: 'top', fill: '#dc2626' }}
              />
            )}
            {/* Current quantity position markers */}
            {currentPoint && showMC && (
              <ReferenceDot
                x={quantity}
                y={currentPoint.MC}
                r={6}
                fill="#8b5cf6"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
            {currentPoint && showAVC && (
              <ReferenceDot
                x={quantity}
                y={currentPoint.AVC}
                r={6}
                fill="#f59e0b"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
            {currentPoint && showATC && (
              <ReferenceDot
                x={quantity}
                y={currentPoint.ATC}
                r={6}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-xl border border-purple-800"
      >
        <div className="flex items-start gap-3">
          <Zap className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">
              Why Does MC Intersect AVC and ATC at Their Minimums?
            </h3>
            <div className="space-y-3 text-gray-300 text-sm">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-purple-400 mb-2">The Mathematical Principle:</p>
                <p>
                  When the <strong>marginal</strong> (the next unit) is below the <strong>average</strong>,
                  it pulls the average down. When the marginal is above the average, it pulls the average up.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-purple-400 mb-2">Intuitive Example (Test Scores):</p>
                <ul className="space-y-1 ml-4">
                  <li>• Your average on 5 exams is 85</li>
                  <li>• You score 90 on exam 6 (marginal &gt; average)</li>
                  <li>• Your average rises above 85</li>
                  <li>• You score 80 on exam 7 (marginal &lt; average)</li>
                  <li>• Your average falls</li>
                  <li>• <strong>If you score exactly 85, your average stays at 85!</strong></li>
                </ul>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-purple-400 mb-2">Applied to Costs:</p>
                <ul className="space-y-1 ml-4">
                  <li>• When MC &lt; AVC, producing one more unit costs less than average → AVC falls</li>
                  <li>• When MC &gt; AVC, producing one more unit costs more than average → AVC rises</li>
                  <li>• <strong>Therefore, MC must equal AVC exactly at AVC's minimum!</strong></li>
                  <li>• Same logic applies to ATC</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Key Relationships</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">1.</span>
                <span>
                  <strong>MC is U-shaped:</strong> Falls initially (increasing marginal returns), then rises (diminishing marginal returns)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">2.</span>
                <span>
                  <strong>MC intersects AVC at minimum AVC:</strong> This is the shutdown point in the short run!
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">3.</span>
                <span>
                  <strong>MC intersects ATC at minimum ATC:</strong> This is the break-even point (zero economic profit)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">4.</span>
                <span>
                  <strong>MC intersects AVC before ATC:</strong> Because AVC reaches its minimum at a lower quantity
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">5.</span>
                <span>
                  <strong>The MC curve IS the firm's supply curve</strong> (above minimum AVC) - we'll see this in Module 5!
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MarginalCost;
