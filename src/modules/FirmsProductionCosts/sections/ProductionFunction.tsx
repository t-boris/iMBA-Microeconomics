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
  ReferenceDot,
  Area,
  ComposedChart,
  ReferenceArea,
} from 'recharts';
import { Info, Factory, TrendingUp, TrendingDown, Zap } from 'lucide-react';

const generateProductionData = (K: number = 10) => {
  const data = [];
  // Using a realistic production function where output always increases
  // MP = a + bL - cL² (first increases, then decreases, but stays positive in our range)
  // TP = aL + (b/2)L² - (c/3)L³
  const a = 2;
  const b = 0.2;
  const c = 0.003;
  const scale = K / 10; // Scale by capital

  for (let L = 0; L <= 100; L += 0.5) {
    // Total Product (TP) - always increasing
    const q = L === 0 ? 0 : scale * (a * L + (b / 2) * Math.pow(L, 2) - (c / 3) * Math.pow(L, 3));
    // Marginal Product (MP) = dTP/dL
    const MP = L === 0 ? 0 : scale * (a + b * L - c * Math.pow(L, 2));

    data.push({
      labor: L,
      output: Number(q.toFixed(2)),
      MP: Number(Math.max(0, MP).toFixed(2)),
    });
  }
  return data;
};

const ProductionFunction = () => {
  const [labor, setLabor] = useState(30);
  const [capital, setCapital] = useState(10);
  const productionData = generateProductionData(capital);

  // Find inflection point (where MP is maximum)
  const maxMP = Math.max(...productionData.filter(d => d.labor > 0).map(d => d.MP));
  const inflectionPoint = productionData.find(d => d.MP === maxMP);
  const currentPoint = productionData.find(d => d.labor === labor);

  // Find where MP starts declining (for visual zones)
  const increasingReturnsEnd = inflectionPoint ? inflectionPoint.labor : 10;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-orange-900/20 to-red-900/20 p-6 rounded-xl border border-orange-800">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Production Function: Transforming Inputs into Output</h3>
            <p className="text-gray-300 mb-3">The <strong>production function</strong> shows the relationship between inputs and output:</p>
            <div className="bg-slate-800 p-4 rounded-lg mb-3 font-mono text-center text-lg">q = f(L, K)</div>
            <div className="space-y-2 text-gray-300">
              <p><strong>Short Run (SR):</strong> At least one factor is fixed (usually capital K). We can only vary labor (L).</p>
              <p><strong>Long Run (LR):</strong> All factors are variable.</p>
              <p className="mt-3"><strong className="text-orange-600">Law of Diminishing Marginal Returns:</strong> After the inflection point, adding more variable input yields progressively smaller increases in output.</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Labor (L): {labor} workers</label>
            <input type="range" min="0" max="100" step="0.5" value={labor} onChange={(e) => setLabor(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">Capital (K): {capital} units (fixed in short run)</label>
            <input type="range" min="5" max="20" step="1" value={capital} onChange={(e) => setCapital(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider" />
          </div>
          {currentPoint && inflectionPoint && (
            <div className="p-4 bg-orange-900/20 rounded-lg">
              <p className="text-sm text-gray-300"><strong>Current Output:</strong> {currentPoint.output} units</p>
              <p className="text-sm text-gray-300"><strong>Marginal Product (MP):</strong> {currentPoint.MP.toFixed(2)} units per additional worker</p>
              <p className="text-sm text-gray-300 mt-2">
                <strong>Inflection Point:</strong> L = {inflectionPoint.labor} (MP is maximum at {inflectionPoint.MP.toFixed(2)})
              </p>
              {labor < inflectionPoint.labor ? (
                <p className="text-sm text-green-400 font-semibold mt-1">✓ Increasing marginal returns (MP is rising)</p>
              ) : (
                <p className="text-sm text-orange-400 font-semibold mt-1">⚠ Diminishing marginal returns (MP is falling)</p>
              )}
            </div>
          )}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <Factory className="w-5 h-5 text-orange-600" />
          Total Product (TP) Curve
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="labor" label={{ value: 'Labor (L)', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'Output (q)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />

            {/* Zone of increasing returns */}
            <ReferenceArea
              x1={0}
              x2={increasingReturnsEnd}
              fill="#86efac"
              fillOpacity={0.2}
              label={{ value: 'Increasing Returns', position: 'insideTopLeft', fill: '#16a34a' }}
            />

            {/* Zone of diminishing returns */}
            <ReferenceArea
              x1={increasingReturnsEnd}
              x2={100}
              fill="#fef3c7"
              fillOpacity={0.3}
              label={{ value: 'Diminishing Returns', position: 'insideTopRight', fill: '#f59e0b' }}
            />

            {/* Inflection point line */}
            {inflectionPoint && (
              <ReferenceLine
                x={inflectionPoint.labor}
                stroke="#f97316"
                strokeDasharray="3 3"
                strokeWidth={2}
                label={{ value: 'Inflection Point', position: 'top', fill: '#f97316', fontWeight: 'bold' }}
              />
            )}

            <Area
              type="monotone"
              dataKey="output"
              stroke="#f97316"
              fill="#fed7aa"
              fillOpacity={0.3}
              strokeWidth={3}
              name="Total Product (TP)"
            />

            {currentPoint && (
              <ReferenceDot
                x={labor}
                y={currentPoint.output}
                r={8}
                fill="#dc2626"
                stroke="#fff"
                strokeWidth={2}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-white">
          <Zap className="w-5 h-5 text-purple-600" />
          Marginal Product (MP) Curve
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="labor" label={{ value: 'Labor (L)', position: 'insideBottom', offset: -5 }} />
            <YAxis label={{ value: 'Marginal Product (MP)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />

            {/* Zone of increasing MP */}
            <ReferenceArea
              x1={0}
              x2={increasingReturnsEnd}
              fill="#86efac"
              fillOpacity={0.2}
              label={{ value: 'MP Increasing', position: 'insideTop', fill: '#16a34a' }}
            />

            {/* Zone of decreasing MP */}
            <ReferenceArea
              x1={increasingReturnsEnd}
              x2={100}
              fill="#fef3c7"
              fillOpacity={0.3}
              label={{ value: 'MP Decreasing (Diminishing Returns)', position: 'insideTop', fill: '#f59e0b' }}
            />

            {/* Maximum MP point */}
            {inflectionPoint && (
              <>
                <ReferenceLine
                  x={inflectionPoint.labor}
                  stroke="#f97316"
                  strokeDasharray="3 3"
                  strokeWidth={2}
                  label={{ value: 'Max MP', position: 'top', fill: '#f97316', fontWeight: 'bold' }}
                />
                <ReferenceDot
                  x={inflectionPoint.labor}
                  y={inflectionPoint.MP}
                  r={8}
                  fill="#f97316"
                  stroke="#fff"
                  strokeWidth={2}
                />
              </>
            )}

            <Line
              type="monotone"
              dataKey="MP"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              name="Marginal Product (MP)"
            />

            {currentPoint && (
              <ReferenceDot
                x={labor}
                y={currentPoint.MP}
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
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-xl border border-purple-800"
      >
        <div className="flex items-start gap-3">
          <TrendingDown className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg text-white mb-2">Three Stages of Production</h3>
            <div className="space-y-3">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Stage 1: Increasing Marginal Returns (MP Rising)
                </p>
                <p className="text-gray-300 text-sm">
                  At low levels of labor, workers can specialize and help each other. Each additional worker
                  contributes MORE than the previous one. MP is increasing. This continues until the inflection point.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-orange-400 mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Inflection Point: Maximum MP
                </p>
                <p className="text-gray-300 text-sm">
                  This is where MP reaches its maximum. After this point, diminishing returns begin.
                  The production function changes from convex to concave.
                </p>
              </div>

              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4" />
                  Stage 2: Diminishing Marginal Returns (MP Falling)
                </p>
                <p className="text-gray-300 text-sm">
                  After the inflection point, each additional worker still adds to output (MP {'>'} 0), but contributes
                  LESS than the previous one. Workers start getting in each other's way. MP is decreasing but positive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductionFunction;
