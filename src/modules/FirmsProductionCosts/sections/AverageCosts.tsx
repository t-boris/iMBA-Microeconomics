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
import { Info, BarChart3, TrendingDown } from 'lucide-react';

const generateAverageCostData = (FC: number = 100) => {
  const data = [];
  for (let q = 1; q <= 20; q += 0.5) {
    // Variable cost: cubic function that creates U-shaped AVC
    // VC = a*q³ - b*q² + c*q gives AVC = a*q² - b*q + c (a parabola)
    // With a=0.3, b=4, c=25: minimum AVC at q ≈ 6.67
    const VC = 0.3 * Math.pow(q, 3) - 4 * Math.pow(q, 2) + 25 * q;
    const TC = FC + VC;

    const AFC = FC / q;
    const AVC = VC / q;
    const ATC = TC / q;

    data.push({
      quantity: q,
      AFC: Number(AFC.toFixed(2)),
      AVC: Number(AVC.toFixed(2)),
      ATC: Number(ATC.toFixed(2)),
    });
  }
  return data;
};

const AverageCosts = () => {
  const [quantity, setQuantity] = useState(10);
  const [fixedCost, setFixedCost] = useState(100);
  const [showAFC, setShowAFC] = useState(true);
  const [showAVC, setShowAVC] = useState(true);
  const [showATC, setShowATC] = useState(true);

  const costData = generateAverageCostData(fixedCost);
  const currentPoint = costData.find(d => d.quantity === quantity);

  // Find minimum AVC and ATC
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
            <h3 className="font-bold text-lg text-white mb-2">Average Costs: The U-Shaped Curves</h3>
            <p className="text-gray-300 mb-3">
              Average costs tell us the cost <strong>per unit</strong> of output:
            </p>
            <div className="space-y-3">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Average Fixed Cost (AFC)</p>
                <p className="text-gray-300 text-sm">
                  AFC = FC / q. As output increases, fixed costs are spread over more units, so AFC continuously falls.
                </p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Average Variable Cost (AVC)</p>
                <p className="text-gray-300 text-sm">
                  AVC = VC / q. U-shaped: initially falls due to specialization, then rises due to diminishing returns.
                </p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Average Total Cost (ATC)</p>
                <p className="text-gray-300 text-sm">
                  ATC = TC / q = AFC + AVC. Also U-shaped: falls as AFC falls and AVC is still low, then rises as AVC increases.
                </p>
              </div>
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
              min="1"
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
                checked={showAFC}
                onChange={(e) => setShowAFC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show AFC</span>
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
              <p className="text-sm text-gray-300">AFC = ${currentPoint.AFC.toFixed(2)}</p>
              <p className="text-sm text-gray-300">AVC = ${currentPoint.AVC.toFixed(2)}</p>
              <p className="text-sm text-gray-300">ATC = ${currentPoint.ATC.toFixed(2)}</p>
              <p className="text-sm text-gray-300 mt-2 font-semibold">
                ATC = AFC + AVC: ${currentPoint.AFC.toFixed(2)} + ${currentPoint.AVC.toFixed(2)} = ${currentPoint.ATC.toFixed(2)}
              </p>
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
          <BarChart3 className="w-5 h-5 text-orange-600" />
          Average Cost Curves
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={costData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Average Cost ($/unit)', angle: -90, position: 'insideLeft' }}
              domain={[0, 'auto']}
            />
            <Tooltip />
            <Legend />
            {showAFC && (
              <Line
                type="monotone"
                dataKey="AFC"
                stroke="#9ca3af"
                strokeWidth={2}
                dot={false}
                name="AFC"
                strokeDasharray="5 5"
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
            {currentPoint && showATC && (
              <ReferenceDot
                x={quantity}
                y={currentPoint.ATC}
                r={8}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
            {minAVCPoint && showAVC && (
              <ReferenceDot
                x={minAVCPoint.quantity}
                y={minAVCPoint.AVC}
                r={6}
                fill="#f59e0b"
                stroke="#fff"
                strokeWidth={2}
                label={{ value: 'Min AVC', position: 'bottom', fill: '#f59e0b' }}
              />
            )}
            {minATCPoint && showATC && (
              <ReferenceDot
                x={minATCPoint.quantity}
                y={minATCPoint.ATC}
                r={6}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={2}
                label={{ value: 'Min ATC', position: 'top', fill: '#dc2626' }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-3">
          <TrendingDown className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Why U-Shaped?</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>AFC always falls:</strong> Spreading fixed costs over more units
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>AVC is U-shaped:</strong> Falls initially (workers specialize, become more efficient),
                  then rises (diminishing marginal returns kick in)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>ATC is U-shaped:</strong> At low q, falling AFC dominates. At high q, rising AVC dominates
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>ATC = AFC + AVC:</strong> The vertical distance between AVC and ATC equals AFC
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>Minimum AVC comes before minimum ATC:</strong> ATC keeps falling as long as AFC is falling fast enough
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AverageCosts;
