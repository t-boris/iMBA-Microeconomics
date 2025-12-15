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
} from 'recharts';
import { Info, TrendingUp, AlertCircle, DollarSign, Target } from 'lucide-react';

// Generate cost curve data
const generateCostData = () => {
  const data: {
    quantity: number;
    MC: number;
    AVC: number;
    ATC: number;
    SupplyCurve: number | null;
  }[] = [];
  for (let q = 0; q <= 20; q += 0.5) {
    if (q === 0) continue;

    const avc = 20 + (q - 10) ** 2 / 5;
    const afc = 50 / q;
    const atc = avc + afc;
    // CORRECT MC formula: derivative of TC with respect to q
    // VC = q * AVC = 20q + q(q-10)²/5
    // TC = VC + FC = 20q + (q³ - 20q² + 100q)/5 + 50
    // MC = dTC/dq = 20 + (3q² - 40q + 100)/5
    const mc = 20 + (3 * q ** 2 - 40 * q + 100) / 5;

    data.push({
      quantity: q,
      MC: Number(mc.toFixed(2)),
      AVC: Number(avc.toFixed(2)),
      ATC: Number(atc.toFixed(2)),
      SupplyCurve: null, // Will be set below
    });
  }

  // Find minimum MC point
  const minMC = Math.min(...data.map(d => d.MC));
  const minMCQuantity = data.find(d => d.MC === minMC)!.quantity;

  // Supply curve is ONLY upward-sloping MC above AVC
  data.forEach(d => {
    if (d.quantity >= minMCQuantity && d.MC >= d.AVC) {
      d.SupplyCurve = d.MC;
    }
  });

  return data;
};

const costData = generateCostData();

// Find minimum AVC point (shutdown point)
const minAVC = Math.min(...costData.map(d => d.AVC));

// Find minimum MC point (to identify upward-sloping portion)
const minMC = Math.min(...costData.map(d => d.MC));
const minMCPoint = costData.find(d => d.MC === minMC)!;

const FirmSupplyCurve = () => {
  const [price, setPrice] = useState(35);
  const [showSupplyCurve, setShowSupplyCurve] = useState(true);
  const [step, setStep] = useState(1);

  // Find optimal quantity where P = MC on the UPWARD-SLOPING (right) portion
  // Filter to only consider points after MC minimum (upward-sloping part)
  const upwardMCData = costData.filter(d => d.quantity >= minMCPoint.quantity);
  const optimalPoint = upwardMCData.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  const isProducing = price >= minAVC;
  const profit = isProducing
    ? (price - optimalPoint.ATC) * optimalPoint.quantity
    : 0;

  // Add profit area data to cost data
  const costDataWithProfit = costData.map(d => ({
    ...d,
    profitTop: isProducing && d.quantity <= optimalPoint.quantity ? price : null,
    profitBottom: isProducing && d.quantity <= optimalPoint.quantity ? optimalPoint.ATC : null,
  }));

  const steps = [
    {
      id: 1,
      title: 'Firm\'s Cost Curves',
      description: 'Every firm has cost curves: MC (Marginal Cost), AVC (Average Variable Cost), and ATC (Average Total Cost).',
    },
    {
      id: 2,
      title: 'Price Taker Behavior',
      description: 'In perfect competition, firms take the market price (P) as given. MR = P for price takers.',
    },
    {
      id: 3,
      title: 'Profit Maximization: P = MC',
      description: 'The firm produces where P = MC to maximize profit. This determines optimal quantity Q*.',
    },
    {
      id: 4,
      title: 'Shutdown Rule',
      description: 'The firm only produces if P ≥ AVC. Below AVC, the firm shuts down.',
    },
    {
      id: 5,
      title: 'Supply Curve = MC above AVC',
      description: 'The firm\'s supply curve is ONLY the upward-sloping portion of MC that lies above the minimum AVC point.',
    },
  ];

  // Custom dot for intersection points
  const IntersectionDot = (props: any) => {
    const { cx, cy, payload } = props;
    // Show dot at optimal point
    if (isProducing && Math.abs(payload.quantity - optimalPoint.quantity) < 0.3) {
      return (
        <g>
          <circle cx={cx} cy={cy} r={8} fill="#10b981" stroke="#fff" strokeWidth={3} />
          <circle cx={cx} cy={cy} r={4} fill="#fff" />
        </g>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-900/20 to-secondary-900/20 rounded-xl p-8 border border-primary-800"
      >
        <h3 className="text-2xl font-bold text-white mb-4">
          Deriving the Firm's Supply Curve
        </h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          The firm's supply curve shows the quantity a firm will supply at each possible price.
          It is derived from the firm's cost structure and profit-maximization decision.
        </p>
        <div className="bg-slate-800 rounded-lg p-4 border-l-4 border-primary-500">
          <p className="text-white font-semibold mb-2">Key Insight:</p>
          <p className="text-gray-300">
            The supply curve is the <strong>upward-sloping portion of the MC curve</strong> that
            lies <strong>above the minimum point of AVC</strong>. It does NOT include the downward-sloping
            part or anything below AVC.
          </p>
        </div>
      </motion.div>

      {/* Interactive Steps */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
        <h4 className="text-xl font-bold text-white mb-4">Understanding the Process</h4>
        <div className="grid md:grid-cols-5 gap-2 mb-6">
          {steps.map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id)}
              className={`
                p-4 rounded-lg text-left transition-all
                ${step === s.id
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }
              `}
            >
              <div className="text-2xl font-bold mb-2">Step {s.id}</div>
              <div className="text-sm font-medium">{s.title}</div>
            </button>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-gradient-to-r from-slate-900/50 to-slate-800 rounded-lg border border-slate-700"
        >
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1" />
            <div>
              <h5 className="font-bold text-lg text-white mb-2">
                {steps[step - 1].title}
              </h5>
              <p className="text-gray-300">{steps[step - 1].description}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Graph */}
      <div className="bg-slate-800 rounded-xl p-8 shadow-lg">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-2xl font-bold text-white">Interactive Firm Analysis</h4>
            <button
              onClick={() => setShowSupplyCurve(!showSupplyCurve)}
              className={`
                px-6 py-3 rounded-lg font-medium transition-all
                ${showSupplyCurve
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }
              `}
            >
              {showSupplyCurve ? 'Hide' : 'Show'} Supply Curve
            </button>
          </div>

          {/* Price Slider */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Market Price: ${price.toFixed(2)}
            </label>
            <input
              type="range"
              min="15"
              max="60"
              step="0.5"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>$15 (Below AVC)</span>
              <span>$60 (High Price)</span>
            </div>
          </div>

          {/* Key Intersections Display */}
          {isProducing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-6 bg-gradient-to-r from-blue-900/20 to-indigo-900/20 rounded-xl border-2 border-blue-800"
            >
              <h5 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Key Intersection Points
              </h5>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">P = MC Intersection</p>
                  <p className="text-xl font-bold text-green-500">Q* = {optimalPoint.quantity.toFixed(1)}</p>
                  <p className="text-xs text-gray-500 mt-1">Optimal quantity</p>
                </div>
                <div className="bg-slate-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">At Q*, ATC is</p>
                  <p className="text-xl font-bold text-blue-400">${optimalPoint.ATC.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 mt-1">Average Total Cost</p>
                </div>
                <div className="bg-slate-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Profit per unit (P - ATC)</p>
                  <p className={`text-xl font-bold ${
                    profit > 0 ? 'text-green-500' : profit < 0 ? 'text-red-500' : 'text-gray-400'
                  }`}>
                    ${(price - optimalPoint.ATC).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">× Q* = Total profit</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Status Indicators */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className={`
              p-4 rounded-lg border-2
              ${isProducing
                ? 'bg-green-900/20 border-green-800'
                : 'bg-red-900/20 border-red-800'
              }
            `}>
              <div className="flex items-center gap-2 mb-2">
                {isProducing ? (
                  <TrendingUp className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="font-bold text-white">Production Status</span>
              </div>
              <p className={`text-lg font-bold ${isProducing ? 'text-green-400' : 'text-red-400'}`}>
                {isProducing ? 'Producing' : 'Shut Down'}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {isProducing
                  ? `P (${price.toFixed(2)}) ≥ min AVC (${minAVC.toFixed(2)})`
                  : `P (${price.toFixed(2)}) < min AVC (${minAVC.toFixed(2)})`
                }
              </p>
            </div>

            <div className="p-4 rounded-lg bg-blue-900/20 border-2 border-blue-800">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-blue-400" />
                <span className="font-bold text-white">At Q* = {optimalPoint.quantity.toFixed(1)}</span>
              </div>
              {isProducing && (
                <>
                  <p className="text-sm text-gray-300">
                    <strong>P:</strong> ${price.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>MC:</strong> ${optimalPoint.MC.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-300">
                    <strong>ATC:</strong> ${optimalPoint.ATC.toFixed(2)}
                  </p>
                </>
              )}
            </div>

            <div className={`
              p-4 rounded-lg border-2
              ${profit > 0
                ? 'bg-green-900/20 border-green-800'
                : profit < 0
                ? 'bg-red-900/20 border-red-800'
                : 'bg-slate-900/20 border-slate-700'
              }
            `}>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className={`w-5 h-5 ${
                  profit > 0 ? 'text-green-500' : profit < 0 ? 'text-red-500' : 'text-gray-400'
                }`} />
                <span className="font-bold text-white">Economic Profit</span>
              </div>
              <p className={`text-2xl font-bold ${
                profit > 0 ? 'text-green-400' : profit < 0 ? 'text-red-400' : 'text-gray-400'
              }`}>
                ${profit.toFixed(2)}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                = (P - ATC) × Q*
              </p>
              <p className="text-xs text-gray-400">
                = ({price.toFixed(2)} - {optimalPoint.ATC.toFixed(2)}) × {optimalPoint.quantity.toFixed(1)}
              </p>
            </div>
          </div>
        </div>

        {/* Graph */}
        <ResponsiveContainer width="100%" height={550}>
          <ComposedChart data={costDataWithProfit}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (q)', position: 'insideBottom', offset: -5 }}
              stroke="#6b7280"
            />
            <YAxis
              label={{ value: 'Price / Cost ($)', angle: -90, position: 'insideLeft' }}
              stroke="#6b7280"
              domain={[0, 70]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend />

            {/* Profit/Loss Area (Rectangle: from 0 to Q*, between ATC and P) */}
            {isProducing && profit !== 0 && (
              <Area
                type="stepAfter"
                dataKey="profitTop"
                fill={profit > 0 ? "#22c55e" : "#ef4444"}
                fillOpacity={0.5}
                stroke="none"
                baseValue={optimalPoint.ATC}
                name={profit > 0 ? "Economic Profit (π)" : "Economic Loss"}
                isAnimationActive={false}
              />
            )}

            {/* Cost Curves */}
            <Line
              type="monotone"
              dataKey="MC"
              stroke="#ef4444"
              strokeWidth={3}
              dot={false}
              name="Marginal Cost (MC)"
            />
            <Line
              type="monotone"
              dataKey="AVC"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
              name="Average Variable Cost (AVC)"
            />
            <Line
              type="monotone"
              dataKey="ATC"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Average Total Cost (ATC)"
            />

            {/* Supply Curve - ONLY upward-sloping MC above AVC (bright yellow highlight) */}
            {showSupplyCurve && (
              <Line
                type="monotone"
                dataKey="SupplyCurve"
                stroke="#fbbf24"
                strokeWidth={8}
                dot={false}
                name="Firm Supply Curve (MC above AVC)"
                strokeOpacity={0.8}
              />
            )}

            {/* Price Line (MR) */}
            <ReferenceLine
              y={price}
              stroke="#10b981"
              strokeWidth={3}
              strokeDasharray="5 5"
              label={{
                value: `Price = MR = $${price.toFixed(2)}`,
                position: 'right',
                fill: '#10b981',
                fontWeight: 'bold',
              }}
            />

            {/* Minimum AVC Line (Shutdown Point) */}
            <ReferenceLine
              y={minAVC}
              stroke="#dc2626"
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{
                value: `Shutdown Point (min AVC = $${minAVC.toFixed(2)})`,
                position: 'left',
                fill: '#dc2626',
                fontSize: 12,
                fontWeight: 'bold',
              }}
            />

            {/* Optimal Quantity Line */}
            {isProducing && (
              <ReferenceLine
                x={optimalPoint.quantity}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="3 3"
                label={{
                  value: `Q* = ${optimalPoint.quantity.toFixed(1)}`,
                  position: 'top',
                  fill: '#10b981',
                  fontWeight: 'bold',
                }}
              />
            )}

            {/* Mark intersection point */}
            {isProducing && (
              <Line
                dataKey="MC"
                stroke="transparent"
                dot={<IntersectionDot />}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>

        {/* Explanation of profit area */}
        {isProducing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-6 p-4 rounded-lg border-2 ${
              profit > 0
                ? 'bg-green-900/20 border-green-800'
                : 'bg-red-900/20 border-red-800'
            }`}
          >
            <p className="text-sm font-semibold text-white mb-2">
              {profit > 0 ? '✓ Profit Rectangle' : '✗ Loss Rectangle'}
            </p>
            <p className="text-sm text-gray-300">
              The shaded rectangle shows total {profit > 0 ? 'profit' : 'loss'}:
              Height = |P - ATC| = |{price.toFixed(2)} - {optimalPoint.ATC.toFixed(2)}| = ${Math.abs(price - optimalPoint.ATC).toFixed(2)} per unit
              <br />
              Width = Q* = {optimalPoint.quantity.toFixed(1)} units
              <br />
              Area = {profit > 0 ? 'Profit' : 'Loss'} = ${Math.abs(profit).toFixed(2)}
            </p>
          </motion.div>
        )}
      </div>

      {/* Key Formula */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl p-8 border border-purple-800"
      >
        <h3 className="text-xl font-bold text-white mb-4">Key Takeaways</h3>
        <div className="space-y-4">
          <div className="p-4 bg-slate-800 rounded-lg border-2 border-purple-700">
            <p className="text-lg font-semibold text-white mb-2">Firm Supply Curve:</p>
            <p className="text-2xl font-bold text-purple-400 mb-2">
              S<sub>firm</sub> = MC curve ONLY above minimum AVC
            </p>
            <p className="text-sm text-gray-300">
              ⚠️ The supply curve is <strong>ONLY the upward-sloping portion</strong> of MC.
              It starts at the minimum point of AVC and goes upward. It does NOT include
              the downward part or anything below AVC.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-800 rounded-lg">
              <p className="text-lg font-semibold text-white mb-2">Profit Maximization:</p>
              <p className="text-2xl font-bold text-primary-400">P = MC</p>
              <p className="text-sm text-gray-400 mt-2">
                Firm chooses Q* where P = MC
              </p>
            </div>

            <div className="p-4 bg-slate-800 rounded-lg">
              <p className="text-lg font-semibold text-white mb-2">Shutdown Rule:</p>
              <p className="text-2xl font-bold text-red-500">Produce if P ≥ min AVC</p>
              <p className="text-sm text-gray-400 mt-2">
                Below min AVC, firm shuts down
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FirmSupplyCurve;
