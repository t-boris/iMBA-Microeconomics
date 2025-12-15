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
import { Info, DollarSign, TrendingUp } from 'lucide-react';

const generateCostData = (FC: number = 100) => {
  const data = [];
  for (let q = 0; q <= 20; q += 0.5) {
    // Variable cost: S-shaped curve (cubic function)
    const VC = q === 0 ? 0 : 10 * q + 0.5 * Math.pow(q, 2) - 0.1 * Math.pow(q, 3);
    const TC = FC + VC;

    data.push({
      quantity: q,
      FC: FC,
      VC: Number(VC.toFixed(2)),
      TC: Number(TC.toFixed(2)),
    });
  }
  return data;
};

const CostCurves = () => {
  const [quantity, setQuantity] = useState(10);
  const [fixedCost, setFixedCost] = useState(100);
  const [showTC, setShowTC] = useState(true);
  const [showVC, setShowVC] = useState(true);
  const [showFC, setShowFC] = useState(true);

  const costData = generateCostData(fixedCost);
  const currentPoint = costData.find(d => d.quantity === quantity);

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
            <h3 className="font-bold text-lg text-white mb-2">Cost Curves: Fixed, Variable, and Total Costs</h3>
            <p className="text-gray-300 mb-3">
              Every firm faces different types of costs when producing output:
            </p>
            <div className="space-y-3">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Fixed Costs (FC)</p>
                <p className="text-gray-300 text-sm">
                  Costs that don't change with output level. Examples: rent, insurance, salaries of permanent staff.
                  These must be paid even if q = 0.
                </p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Variable Costs (VC)</p>
                <p className="text-gray-300 text-sm">
                  Costs that increase with output. Examples: raw materials, hourly wages, electricity for production.
                  VC = 0 when q = 0.
                </p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Total Costs (TC)</p>
                <p className="text-gray-300 text-sm">
                  TC = FC + VC. The total cost curve is simply the VC curve shifted up by the amount of FC.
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
              min="0"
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
                checked={showFC}
                onChange={(e) => setShowFC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show FC</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showVC}
                onChange={(e) => setShowVC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show VC</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showTC}
                onChange={(e) => setShowTC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show TC</span>
            </label>
          </div>
          {currentPoint && (
            <div className="p-4 bg-orange-900/20 rounded-lg">
              <p className="text-sm text-gray-300">
                <strong>At q = {quantity}:</strong>
              </p>
              <p className="text-sm text-gray-300">FC = ${currentPoint.FC}</p>
              <p className="text-sm text-gray-300">VC = ${currentPoint.VC.toFixed(2)}</p>
              <p className="text-sm text-gray-300">TC = ${currentPoint.TC.toFixed(2)}</p>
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
          <DollarSign className="w-5 h-5 text-orange-600" />
          Cost Curves
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={costData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis label={{ value: 'Cost ($)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {showFC && (
              <Line
                type="monotone"
                dataKey="FC"
                stroke="#9ca3af"
                strokeWidth={2}
                dot={false}
                name="Fixed Cost (FC)"
                strokeDasharray="5 5"
              />
            )}
            {showVC && (
              <Line
                type="monotone"
                dataKey="VC"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={false}
                name="Variable Cost (VC)"
              />
            )}
            {showTC && (
              <Line
                type="monotone"
                dataKey="TC"
                stroke="#dc2626"
                strokeWidth={3}
                dot={false}
                name="Total Cost (TC)"
              />
            )}
            {currentPoint && showTC && (
              <ReferenceDot
                x={quantity}
                y={currentPoint.TC}
                r={8}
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
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-3">
          <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Key Observations</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>FC is constant:</strong> It's a horizontal line - doesn't change with output
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>VC starts at 0:</strong> When you produce nothing, variable costs are zero
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>TC = FC + VC:</strong> The TC curve is parallel to VC, shifted up by FC
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>VC shape:</strong> Initially increases slowly (economies from specialization), then faster (diminishing returns)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CostCurves;
