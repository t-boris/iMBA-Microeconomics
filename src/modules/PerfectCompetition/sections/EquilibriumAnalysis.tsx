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
  Label,
  ComposedChart,
  ReferenceDot,
  Area,
  LineChart,
} from 'recharts';
import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react';

// Generate market supply and demand data
const generateMarketData = (demandShift = 0, supplyShift = 0) => {
  const data = [];
  for (let q = 0; q <= 1000; q += 50) {
    const demand = 60 - q / 20 + demandShift;
    const supply = 20 + q / 20 + supplyShift;
    data.push({
      quantity: q,
      demand: Math.max(0, demand),
      supply: Math.max(0, supply),
    });
  }
  return data;
};

// Generate firm cost curves
const generateFirmData = () => {
  const data = [];
  for (let q = 0; q <= 20; q += 0.5) {
    if (q === 0) continue;
    const avc = 20 + (q - 10) ** 2 / 5;
    const afc = 50 / q;
    const atc = avc + afc;
    // CORRECT MC formula: derivative of TC with respect to q
    // MC = dTC/dq = 20 + (3q² - 40q + 100)/5
    const mc = 20 + (3 * q ** 2 - 40 * q + 100) / 5;

    data.push({
      quantity: q,
      MC: Number(mc.toFixed(2)),
      ATC: Number(atc.toFixed(2)),
    });
  }
  return data;
};

const firmData = generateFirmData();
const minATC = Math.min(...firmData.map(d => d.ATC));
const minATCPoint = firmData.find(d => d.ATC === minATC)!;

// Find minimum MC point (to identify upward-sloping portion)
const minMC = Math.min(...firmData.map(d => d.MC));
const minMCPoint = firmData.find(d => d.MC === minMC)!;

type ScenarioId = 'SR-profit' | 'SR-loss' | 'LR';

interface Scenario {
  id: ScenarioId;
  name: string;
  demandShift: number;
  supplyShift: number;
  price: number;
  description: string;
  firmStatus: string;
  dynamics: string;
}

const scenarios: Scenario[] = [
  {
    id: 'SR-profit',
    name: 'Short-Run: Positive Profit',
    demandShift: 10,
    supplyShift: 0,
    price: 45,
    description: 'Demand has increased, pushing price above ATC',
    firmStatus: 'Earning economic profit (P > ATC)',
    dynamics: 'Firms will enter → Supply increases → Price falls',
  },
  {
    id: 'SR-loss',
    name: 'Short-Run: Economic Loss',
    demandShift: -10,
    supplyShift: 0,
    price: 22,
    description: 'Demand has decreased, pushing price below ATC but above AVC',
    firmStatus: 'Suffering losses (min AVC < P < min ATC)',
    dynamics: 'Firms will exit → Supply decreases → Price rises',
  },
  {
    id: 'LR',
    name: 'Long-Run Equilibrium',
    demandShift: 0,
    supplyShift: 0,
    price: minATC,
    description: 'Market has adjusted to equilibrium',
    firmStatus: 'Zero economic profit (P = min ATC)',
    dynamics: 'No entry or exit → Stable equilibrium',
  },
];

const EquilibriumAnalysis = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>('SR-profit');

  const scenario = scenarios.find(s => s.id === selectedScenario)!;

  // Get data for selected scenario (no animation, just static state)
  const marketData = generateMarketData(scenario.demandShift, scenario.supplyShift);
  const price = scenario.price;
  const isLongRun = selectedScenario === 'LR';

  // Find equilibrium point
  const equilibriumPoint = marketData.reduce((prev, curr) => {
    return Math.abs(curr.demand - curr.supply) < Math.abs(prev.demand - prev.supply)
      ? curr
      : prev;
  });

  // Find firm's optimal quantity at current price on UPWARD-SLOPING portion of MC
  const upwardMCData = firmData.filter(d => d.quantity >= minMCPoint.quantity);
  const firmOptimal = upwardMCData.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  const profit = (price - firmOptimal.ATC) * firmOptimal.quantity;

  // Add profit area data to firmData
  const firmDataWithProfit = firmData.map(d => ({
    ...d,
    profitTop: d.quantity <= firmOptimal.quantity ? price : null,
    profitBottom: d.quantity <= firmOptimal.quantity ? firmOptimal.ATC : null,
  }));

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-900/20 to-secondary-900/20 rounded-xl p-8 border border-primary-800"
      >
        <h3 className="text-2xl font-bold text-white mb-4">
          Market and Firm Equilibrium: Side-by-Side Analysis
        </h3>
        <p className="text-gray-300 leading-relaxed">
          Understanding equilibrium requires looking at <strong>both the market and the firm simultaneously</strong>.
          The market determines the price, and the firm takes that price to decide how much to produce.
        </p>
      </motion.div>

      {/* Scenario Selection */}
      <div className="grid md:grid-cols-3 gap-4">
        {scenarios.map((s, index) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedScenario(s.id)}
            className={`
              text-left p-6 rounded-xl transition-all duration-300
              ${selectedScenario === s.id
                ? 'bg-slate-800 shadow-xl scale-105 ring-2 ring-primary-400'
                : 'bg-slate-800 shadow-lg hover:shadow-xl'
              }
            `}
          >
            <div className="flex items-center gap-3 mb-3">
              {s.id === 'SR-profit' && <TrendingUp className="w-6 h-6 text-green-500" />}
              {s.id === 'SR-loss' && <TrendingDown className="w-6 h-6 text-red-500" />}
              {s.id === 'LR' && <Activity className="w-6 h-6 text-blue-500" />}
              <h4 className="font-bold text-white">{s.name}</h4>
            </div>
            <p className="text-sm text-gray-400 mb-2">{s.description}</p>
            <p className={`text-xs font-medium ${
              s.id === 'SR-profit' ? 'text-green-400' :
              s.id === 'SR-loss' ? 'text-red-400' :
              'text-blue-400'
            }`}>
              {s.firmStatus}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Key Intersections Display */}
      <motion.div
        key={selectedScenario}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 bg-gradient-to-r from-blue-900/20 to-indigo-900/20 rounded-xl border-2 border-blue-800"
      >
        <h5 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-400" />
          Key Values for {scenario.name}
        </h5>
        <div className="grid md:grid-cols-4 gap-4">
          {/* Price (P) */}
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">Market Price (P)</p>
            <p className="text-xl font-bold text-green-500">${price.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">= MR for firm</p>
          </div>

          {/* Market Quantity (Q) */}
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">Market Qty (Q)</p>
            <p className="text-xl font-bold text-blue-400">{equilibriumPoint.quantity.toFixed(0)}</p>
            <p className="text-xs text-gray-500 mt-1">Total market output</p>
          </div>

          {/* Firm Quantity (q) */}
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">Firm Qty (q)</p>
            <p className="text-xl font-bold text-purple-400">q* = {firmOptimal.quantity.toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">Where P = MC</p>
          </div>

          {/* Profit (π) */}
          <div className={`p-4 rounded-lg ${
            profit > 0 ? 'bg-green-900/20' : profit < 0 ? 'bg-red-900/20' : 'bg-slate-900/20'
          }`}>
            <p className="text-sm text-gray-400 mb-1">Firm Profit (π)</p>
            <p className={`text-xl font-bold ${
              profit > 0 ? 'text-green-400' : profit < 0 ? 'text-red-400' : 'text-gray-400'
            }`}>
              ${profit.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">= (P - ATC) × q*</p>
          </div>
        </div>
      </motion.div>

      {/* Side-by-Side Graphs */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* MARKET GRAPH */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
          <h4 className="text-xl font-bold text-white mb-4 text-center">
            Market (All Firms Combined)
          </h4>

          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={marketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="quantity"
                label={{ value: 'Market Quantity (Q)', position: 'insideBottom', offset: -5 }}
                stroke="#6b7280"
                ticks={[0, equilibriumPoint.quantity, 200, 400, 600, 800, 1000]}
              />
              <YAxis
                label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
                stroke="#6b7280"
                domain={[0, 70]}
              />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="demand"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                name="Market Demand"
              />
              <Line
                type="monotone"
                dataKey="supply"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
                name="Market Supply"
              />

              {/* Equilibrium Lines */}
              <ReferenceLine
                y={equilibriumPoint.demand}
                stroke="#10b981"
                strokeWidth={3}
                strokeDasharray="5 5"
                label={{
                  value: `$${equilibriumPoint.demand.toFixed(2)}`,
                  position: 'left',
                  fill: '#10b981',
                  fontWeight: 'bold',
                  fontSize: 16,
                }}
              >
                <Label
                  value={`P = $${equilibriumPoint.demand.toFixed(2)}`}
                  position="right"
                  fill="#10b981"
                  fontWeight="bold"
                  fontSize={14}
                />
              </ReferenceLine>
              <ReferenceLine
                x={equilibriumPoint.quantity}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
              >
                <Label
                  value={`Q = ${equilibriumPoint.quantity.toFixed(0)}`}
                  position="bottom"
                  fill="#10b981"
                  fontWeight="bold"
                  fontSize={14}
                />
              </ReferenceLine>
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-4 p-4 bg-slate-900/50 rounded-lg">
            <p className="text-sm text-gray-300">
              <strong>Market Equilibrium (where Demand = Supply):</strong>
            </p>
            <p className="text-sm text-gray-300 mt-1">
              • Equilibrium Price: P = ${equilibriumPoint.demand.toFixed(2)} (from D ∩ S)
            </p>
            <p className="text-sm text-gray-300">
              • Equilibrium Quantity: Q = {equilibriumPoint.quantity.toFixed(0)} units
            </p>
            <p className="text-xs text-gray-400 mt-2">
              This price P = ${equilibriumPoint.demand.toFixed(2)} is taken as given by all individual firms
            </p>
          </div>
        </div>

        {/* FIRM GRAPH */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
          <h4 className="text-xl font-bold text-white mb-4 text-center">
            Individual Firm
          </h4>

          <ResponsiveContainer width="100%" height={450}>
            <ComposedChart data={firmDataWithProfit}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="quantity"
                label={{ value: 'Firm Quantity (q)', position: 'insideBottom', offset: -5 }}
                stroke="#6b7280"
                ticks={[0, 5, 10, Math.round(firmOptimal.quantity * 2) / 2, 15, 20]}
              />
              <YAxis
                label={{ value: 'Price / Cost ($)', angle: -90, position: 'insideLeft' }}
                stroke="#6b7280"
                domain={[0, 70]}
                ticks={[0, 10, 20, Math.round(price), Math.round(firmOptimal.ATC), 40, 50, 60, 70]}
              />
              <Tooltip />
              <Legend />

              {/* PROFIT AREA - Rectangle from 0 to Q*, from ATC to Price */}
              <Area
                type="stepAfter"
                dataKey="profitTop"
                fill={profit > 0 ? "#22c55e" : "#ef4444"}
                fillOpacity={0.5}
                stroke="none"
                baseValue={firmOptimal.ATC}
                name="Firm Profit (π)"
                isAnimationActive={false}
              />

              <Line
                type="monotone"
                dataKey="MC"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
                name="MC (Marginal Cost)"
              />
              <Line
                type="monotone"
                dataKey="ATC"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                name="ATC (Average Total Cost)"
              />

              {/* Price Line (from market) */}
              <ReferenceLine
                y={price}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
              >
                <Label
                  value={`$${price.toFixed(2)}`}
                  position="left"
                  fill="#10b981"
                  fontWeight="bold"
                  fontSize={14}
                />
              </ReferenceLine>

              {/* Optimal quantity - VERTICAL LINE */}
              <ReferenceLine
                x={firmOptimal.quantity}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
              >
                <Label
                  value={`q = ${firmOptimal.quantity.toFixed(1)}`}
                  position="bottom"
                  fill="#10b981"
                  fontWeight="bold"
                  fontSize={14}
                />
              </ReferenceLine>

              {/* Highlight minimum ATC in Long-Run Equilibrium */}
              {isLongRun && (
                <>
                  <ReferenceLine
                    x={minATCPoint.quantity}
                    stroke="#6366f1"
                    strokeWidth={2}
                    strokeDasharray="3 3"
                  >
                    <Label
                      value={`Min ATC at q=${minATCPoint.quantity.toFixed(1)}`}
                      position="top"
                      fill="#6366f1"
                      fontWeight="bold"
                      fontSize={12}
                    />
                  </ReferenceLine>
                  <ReferenceLine
                    y={minATC}
                    stroke="#6366f1"
                    strokeWidth={2}
                    strokeDasharray="3 3"
                  >
                    <Label
                      value={`Min ATC = $${minATC.toFixed(2)}`}
                      position="right"
                      fill="#6366f1"
                      fontWeight="bold"
                      fontSize={12}
                      offset={10}
                    />
                  </ReferenceLine>
                  <ReferenceDot
                    x={minATCPoint.quantity}
                    y={minATC}
                    r={8}
                    fill="#6366f1"
                    stroke="#fff"
                    strokeWidth={3}
                  />
                </>
              )}
            </ComposedChart>
          </ResponsiveContainer>

          {/* Legend Below Graph */}
          <div className="mt-4 space-y-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-12 h-0.5 bg-red-500"></div>
                <span className="text-gray-300"><strong>Red line:</strong> MC (Marginal Cost)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-12 h-0.5 bg-blue-500"></div>
                <span className="text-gray-300"><strong>Blue line:</strong> ATC (Average Total Cost)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-12 h-0.5 bg-green-500" style={{ borderTop: '3px dashed #10b981', height: '0' }}></div>
                <span className="text-gray-300"><strong>Horizontal green:</strong> Price (P = MR)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-0.5 h-8 bg-green-500"></div>
                <span className="text-gray-300"><strong>Vertical green:</strong> Optimal quantity (q)</span>
              </div>
            </div>
          </div>

          <div className={`mt-4 p-4 rounded-lg ${
            profit > 0 ? 'bg-green-900/20' : profit < 0 ? 'bg-red-900/20' : 'bg-blue-900/20'
          }`}>
            <p className="text-sm font-bold text-white">
              Firm Profit (π): ${profit.toFixed(2)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {profit > 0 && `π = (P - ATC) × q = ($${price.toFixed(2)} - $${firmOptimal.ATC.toFixed(2)}) × ${firmOptimal.quantity.toFixed(1)} = $${profit.toFixed(2)}`}
              {profit < 0 && `π = (P - ATC) × q = ($${price.toFixed(2)} - $${firmOptimal.ATC.toFixed(2)}) × ${firmOptimal.quantity.toFixed(1)} = -$${Math.abs(profit).toFixed(2)}`}
              {profit === 0 && 'π = 0 → Long-run equilibrium (P = min ATC)'}
            </p>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl p-8 border border-purple-800"
      >
        <h3 className="text-xl font-bold text-white mb-4">Key Insights</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800 rounded-lg">
            <h5 className="font-bold text-white mb-2">Short-Run Equilibrium (SRE)</h5>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• D = S (market clears)</li>
              <li>• Firms optimize: P = MC</li>
              <li>• Profit can be positive, zero, or negative</li>
              <li>• Economic profit triggers entry/exit</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-800 rounded-lg">
            <h5 className="font-bold text-white mb-2">Long-Run Equilibrium (LRE)</h5>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• D = S (market clears)</li>
              <li>• P = MC (firms optimize)</li>
              <li>• Economic Profit = 0</li>
              <li>• P = min ATC (most efficient)</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-800 rounded-lg border-2 border-purple-700">
          <p className="text-gray-300 leading-relaxed">
            <strong>The Self-Correcting Mechanism:</strong> When profits are positive, firms enter,
            increasing supply and driving price down to min ATC. When profits are negative, firms exit,
            decreasing supply and driving price up to min ATC. This continues until economic profits are zero.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default EquilibriumAnalysis;
