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
  ReferenceArea,
} from 'recharts';
import { Info, Layers, TrendingDown, TrendingUp, Factory } from 'lucide-react';

const generateLRACData = () => {
  const data = [];
  for (let q = 1; q <= 100; q += 2) {
    // LRAC: U-shaped but flatter, with economies and diseconomies of scale
    let LRAC;
    if (q < 30) {
      // Economies of scale
      LRAC = 50 - 0.8 * q + 0.01 * Math.pow(q, 2);
    } else if (q <= 60) {
      // Constant returns to scale
      LRAC = 32 + 0.02 * (q - 30);
    } else {
      // Diseconomies of scale
      LRAC = 32.6 + 0.02 * (q - 60) + 0.008 * Math.pow(q - 60, 2);
    }

    data.push({
      quantity: q,
      LRAC: Number(LRAC.toFixed(2)),
    });
  }
  return data;
};

const generateSRACData = (scale: 'small' | 'medium' | 'large') => {
  const data = [];
  let minQ, minATC, sharpness, rangeStart, rangeEnd;

  // Each SRAC curve is tangent to LRAC at its minimum point
  // Sharpness values are reduced to keep curves visible within Y-axis range
  if (scale === 'small') {
    minQ = 20;
    minATC = 38; // Tangent to LRAC at q=20
    sharpness = 0.018;
    rangeStart = 1;
    rangeEnd = 50;
  } else if (scale === 'medium') {
    minQ = 45;
    minATC = 32.3; // Tangent to LRAC at q=45
    sharpness = 0.014;
    rangeStart = 20;
    rangeEnd = 80;
  } else {
    minQ = 75;
    minATC = 35; // Tangent to LRAC at q=75
    sharpness = 0.016;
    rangeStart = 50;
    rangeEnd = 100;
  }

  for (let q = rangeStart; q <= rangeEnd; q += 2) {
    const ATC = minATC + sharpness * Math.pow(q - minQ, 2);
    data.push({
      quantity: q,
      ATC: Number(ATC.toFixed(2)),
    });
  }
  return data;
};

const LongRunCosts = () => {
  const [showSRAC, setShowSRAC] = useState(true);
  const [selectedScale, setSelectedScale] = useState<'small' | 'medium' | 'large'>('medium');

  const lracData = generateLRACData();
  const sracSmall = generateSRACData('small');
  const sracMedium = generateSRACData('medium');
  const sracLarge = generateSRACData('large');

  const minLRAC = Math.min(...lracData.map(d => d.LRAC));
  const minLRACPoint = lracData.find(d => d.LRAC === minLRAC);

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
            <h3 className="font-bold text-lg text-white mb-2">Long-Run Costs: All Inputs Are Variable</h3>
            <p className="text-gray-300 mb-3">
              In the <strong>long run</strong>, firms can adjust all inputs including capital (factory size,
              equipment, etc.). This flexibility leads to different cost structures:
            </p>
            <div className="space-y-3">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Long-Run Average Cost (LRAC)</p>
                <p className="text-gray-300 text-sm">
                  The lowest average cost achievable for each output level when the firm can choose any scale of operation.
                  The LRAC curve is the <strong>envelope</strong> of all possible SRAC curves.
                </p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-1">Short-Run vs Long-Run</p>
                <p className="text-gray-300 text-sm">
                  In the short run, you're stuck with your current factory size. In the long run, you can build
                  a new factory of any size. Each factory size has its own SRAC curve.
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
          <div className="flex gap-4 flex-wrap items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSRAC}
                onChange={(e) => setShowSRAC(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium text-gray-300">Show SRAC curves</span>
            </label>
            {showSRAC && (
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedScale('small')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedScale === 'small'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  Small Plant
                </button>
                <button
                  onClick={() => setSelectedScale('medium')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedScale === 'medium'
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  Medium Plant
                </button>
                <button
                  onClick={() => setSelectedScale('large')}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    selectedScale === 'large'
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  Large Plant
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <Layers className="w-5 h-5 text-orange-600" />
          Long-Run Average Cost Curve
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={lracData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'Average Cost ($/unit)', angle: -90, position: 'insideLeft' }}
              domain={[20, 60]}
            />
            <Tooltip />
            <Legend />

            {/* Shaded regions for economies/diseconomies */}
            <ReferenceArea
              x1={1}
              x2={30}
              fill="#166534"
              fillOpacity={0.15}
              label={{ value: 'Economies of Scale', position: 'insideTopLeft', fill: '#4ade80' }}
            />
            <ReferenceArea
              x1={30}
              x2={60}
              fill="#854d0e"
              fillOpacity={0.15}
              label={{ value: 'Constant Returns', position: 'insideTop', fill: '#fbbf24' }}
            />
            <ReferenceArea
              x1={60}
              x2={100}
              fill="#991b1b"
              fillOpacity={0.15}
              label={{ value: 'Diseconomies of Scale', position: 'insideTopRight', fill: '#f87171' }}
            />

            <Line
              type="monotone"
              dataKey="LRAC"
              stroke="#dc2626"
              strokeWidth={4}
              dot={false}
              name="LRAC"
            />

            {showSRAC && (
              <>
                <Line
                  type="monotone"
                  data={sracSmall}
                  dataKey="ATC"
                  stroke="#3b82f6"
                  strokeWidth={selectedScale === 'small' ? 3 : 2}
                  dot={false}
                  name="SRAC (Small)"
                  opacity={selectedScale === 'small' ? 1 : 0.5}
                />
                <Line
                  type="monotone"
                  data={sracMedium}
                  dataKey="ATC"
                  stroke="#22c55e"
                  strokeWidth={selectedScale === 'medium' ? 3 : 2}
                  dot={false}
                  name="SRAC (Medium)"
                  opacity={selectedScale === 'medium' ? 1 : 0.5}
                />
                <Line
                  type="monotone"
                  data={sracLarge}
                  dataKey="ATC"
                  stroke="#a855f7"
                  strokeWidth={selectedScale === 'large' ? 3 : 2}
                  dot={false}
                  name="SRAC (Large)"
                  opacity={selectedScale === 'large' ? 1 : 0.5}
                />
              </>
            )}

            {minLRACPoint && (
              <ReferenceLine
                x={minLRACPoint.quantity}
                stroke="#dc2626"
                strokeDasharray="3 3"
                label={{ value: 'Min Efficient Scale', position: 'top', fill: '#dc2626' }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 p-6 rounded-xl border border-green-800"
      >
        <div className="flex items-start gap-3">
          <TrendingDown className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Economies of Scale</h3>
            <p className="text-gray-300 mb-3">
              When LRAC <strong>decreases</strong> as output increases, we have <strong>economies of scale</strong>:
            </p>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span>
                  <strong>Specialization:</strong> Larger scale allows workers and machines to specialize in specific tasks
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span>
                  <strong>Volume discounts:</strong> Buying inputs in bulk reduces per-unit costs
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span>
                  <strong>Fixed cost spreading:</strong> Large fixed costs (R&D, advertising) spread over more units
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span>
                  <strong>Example:</strong> Car manufacturing - Tesla's costs fall as it produces more vehicles
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-red-900/20 to-pink-900/20 p-6 rounded-xl border border-red-800"
      >
        <div className="flex items-start gap-3">
          <TrendingUp className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Diseconomies of Scale</h3>
            <p className="text-gray-300 mb-3">
              When LRAC <strong>increases</strong> as output increases, we have <strong>diseconomies of scale</strong>:
            </p>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-red-600">•</span>
                <span>
                  <strong>Coordination problems:</strong> Larger organizations become harder to manage and coordinate
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">•</span>
                <span>
                  <strong>Bureaucracy:</strong> More layers of management slow down decision-making
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">•</span>
                <span>
                  <strong>Communication costs:</strong> Information gets lost or distorted in large organizations
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">•</span>
                <span>
                  <strong>Example:</strong> Very large corporations becoming slow and inefficient (some split into divisions)
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 p-6 rounded-xl border border-blue-800"
      >
        <div className="flex items-start gap-3">
          <Factory className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Industry Implications</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>Minimum Efficient Scale (MES):</strong> The lowest output at which LRAC is minimized.
                  This determines how many firms can efficiently operate in an industry.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>Natural monopoly:</strong> If MES is very large relative to market demand, only one firm
                  can operate efficiently (e.g., utilities, railroads)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>Competitive industries:</strong> If MES is small, many firms can compete (e.g., restaurants, retail)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>
                  <strong>The LRAC shape determines industry structure!</strong>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LongRunCosts;
