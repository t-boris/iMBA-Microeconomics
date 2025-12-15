import { useState } from 'react';
import { motion } from 'framer-motion';

import {
  LineChart,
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
  ReferenceArea,
} from 'recharts';
import { ChevronLeft, ChevronRight, Zap, TrendingUp, TrendingDown, Target } from 'lucide-react';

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
      initialDemand: 60 - q / 20,
      initialSupply: 20 + q / 20,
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
    const mc = 20 + 2 * (q - 10) ** 2 / 5 + (q - 10) / 2.5;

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
const minMC = Math.min(...firmData.map(d => d.MC));
const minMCPoint = firmData.find(d => d.MC === minMC)!;

type ShockType = 'positive' | 'negative';

const DemandShocks = () => {
  const [shockType, setShockType] = useState<ShockType>('positive');
  const [step, setStep] = useState(0);

  const demandShift = shockType === 'positive' ? 15 : -15;

  // Calculate supply shift based on step
  const getSupplyShift = () => {
    if (step === 0) return 0;
    if (step === 1) return 0;
    // Steps 2-4: gradual supply adjustment
    const adjustment = shockType === 'positive' ? 5 : -5;
    return adjustment * (step - 1);
  };

  const supplyShift = getSupplyShift();
  const marketData = generateMarketData(demandShift, supplyShift);

  // Find equilibrium
  const equilibriumPoint = marketData.reduce((prev, curr) => {
    return Math.abs(curr.demand - curr.supply) < Math.abs(prev.demand - prev.supply)
      ? curr
      : prev;
  });

  const price = equilibriumPoint.demand;

  // Find firm optimal
  const upwardMCData = firmData.filter(d => d.quantity >= minMCPoint.quantity);
  const firmOptimal = upwardMCData.reduce((prev, curr) => {
    return Math.abs(curr.MC - price) < Math.abs(prev.MC - price) ? curr : prev;
  });

  const profit = (price - firmOptimal.ATC) * firmOptimal.quantity;

  const steps = [
    {
      title: 'Initial Long-Run Equilibrium',
      description: 'Market is in LR equilibrium: P = min ATC, economic profit = 0',
      marketDesc: 'D₀ and S₀ intersect at P = min ATC',
      firmDesc: 'Firms earn zero economic profit',
    },
    {
      title: shockType === 'positive' ? 'Positive Demand Shock' : 'Negative Demand Shock',
      description: shockType === 'positive'
        ? 'Demand increases → Demand curve shifts RIGHT → Price rises'
        : 'Demand decreases → Demand curve shifts LEFT → Price falls',
      marketDesc: shockType === 'positive' ? 'D₀ → D₁ (rightward shift)' : 'D₀ → D₁ (leftward shift)',
      firmDesc: shockType === 'positive'
        ? 'Firms now earn POSITIVE economic profit (P > ATC)'
        : 'Firms now suffer LOSSES (P < ATC)',
    },
    {
      title: shockType === 'positive' ? 'Firms Enter Market' : 'Firms Exit Market',
      description: shockType === 'positive'
        ? 'Positive profits attract new firms → Market supply INCREASES'
        : 'Losses cause firms to exit → Market supply DECREASES',
      marketDesc: shockType === 'positive' ? 'S₀ → S₁ (supply increases)' : 'S₀ → S₁ (supply decreases)',
      firmDesc: 'Entry/exit process continues as long as profit ≠ 0',
    },
    {
      title: 'Adjustment Continues',
      description: shockType === 'positive'
        ? 'More firms enter → Supply continues to increase → Price falls'
        : 'More firms exit → Supply continues to decrease → Price rises',
      marketDesc: 'Supply shift continues',
      firmDesc: 'Profits/losses shrink as price adjusts',
    },
    {
      title: 'New Long-Run Equilibrium',
      description: 'Process stops when economic profit returns to ZERO',
      marketDesc: 'New equilibrium: P = min ATC again',
      firmDesc: 'Zero economic profit restored',
    },
  ];

  const currentStep = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleReset = () => {
    setStep(0);
  };

  const handleShockTypeChange = (type: ShockType) => {
    setShockType(type);
    setStep(0);
  };

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-xl p-8 border border-amber-800"
      >
        <div className="flex items-start gap-4">
          <Zap className="w-10 h-10 text-amber-500 flex-shrink-0" />
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Demand Shocks and Market Adjustment
            </h3>
            <p className="text-gray-300 leading-relaxed mb-3">
              What happens when market demand suddenly changes? The market goes through a <strong>self-correcting process</strong>
              that eventually restores long-run equilibrium.
            </p>
            <p className="text-gray-300 leading-relaxed">
              This demonstrates the <strong>invisible hand</strong> of the market: without any central coordination,
              the entry and exit of profit-seeking firms automatically pushes the market back to efficiency.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Shock Type Selection */}
      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => handleShockTypeChange('positive')}
          className={`
            p-6 rounded-xl text-left transition-all
            ${shockType === 'positive'
              ? 'bg-slate-800 shadow-xl ring-2 ring-green-400'
              : 'bg-slate-800 shadow-lg hover:shadow-xl'
            }
          `}
        >
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-8 h-8 text-green-500" />
            <h4 className="text-xl font-bold text-white">Positive Demand Shock</h4>
          </div>
          <p className="text-gray-400">
            Demand increases → Price rises → Positive profits → Firms enter → Supply increases → Price falls back to min ATC
          </p>
        </button>

        <button
          onClick={() => handleShockTypeChange('negative')}
          className={`
            p-6 rounded-xl text-left transition-all
            ${shockType === 'negative'
              ? 'bg-slate-800 shadow-xl ring-2 ring-red-400'
              : 'bg-slate-800 shadow-lg hover:shadow-xl'
            }
          `}
        >
          <div className="flex items-center gap-3 mb-3">
            <TrendingDown className="w-8 h-8 text-red-500" />
            <h4 className="text-xl font-bold text-white">Negative Demand Shock</h4>
          </div>
          <p className="text-gray-400">
            Demand decreases → Price falls → Losses → Firms exit → Supply decreases → Price rises back to min ATC
          </p>
        </button>
      </div>

      {/* Step Navigation */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1">
            <h4 className="text-2xl font-bold text-white mb-2">
              {currentStep.title}
            </h4>
            <p className="text-gray-300 text-lg">{currentStep.description}</p>
          </div>
          <div className="flex items-center gap-3 ml-6">
            <button
              onClick={handlePrevious}
              disabled={step === 0}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-gray-300 rounded-lg font-medium hover:bg-slate-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <div className="px-6 py-3 bg-primary-900/30 text-primary-400 rounded-lg font-bold text-lg border border-primary-800">
              Step {step + 1} / {steps.length}
            </div>
            <button
              onClick={handleNext}
              disabled={step === steps.length - 1}
              className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Step Details */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h5 className="font-bold text-white mb-2">Market Level</h5>
            <p className="text-gray-300">{currentStep.marketDesc}</p>
          </div>
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h5 className="font-bold text-white mb-2">Firm Level</h5>
            <p className="text-gray-300">{currentStep.firmDesc}</p>
          </div>
        </div>
      </div>

      {/* Current State Display */}
      <motion.div
        key={`${shockType}-${step}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 bg-gradient-to-r from-blue-900/20 to-indigo-900/20 rounded-xl border-2 border-blue-800"
      >
        <h5 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-400" />
          Current State
        </h5>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">Market Price</p>
            <p className="text-xl font-bold text-green-500">${price.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">
              {step === 0 || step === 4 ? 'At min ATC' : step === 1 ? 'After shock' : 'Adjusting'}
            </p>
          </div>
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">Firm Output</p>
            <p className="text-xl font-bold text-blue-400">Q* = {firmOptimal.quantity.toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">Where P = MC</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-lg">
            <p className="text-sm text-gray-400 mb-1">ATC at Q*</p>
            <p className="text-xl font-bold text-purple-400">${firmOptimal.ATC.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">Min ATC = ${minATC.toFixed(2)}</p>
          </div>
          <div className={`p-4 rounded-lg ${
            Math.abs(profit) < 0.5 ? 'bg-slate-900/50' :
            profit > 0 ? 'bg-green-900/20' : 'bg-red-900/20'
          }`}>
            <p className="text-sm text-gray-400 mb-1">Economic Profit</p>
            <p className={`text-xl font-bold ${
              Math.abs(profit) < 0.5 ? 'text-gray-400' :
              profit > 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              ${profit.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.abs(profit) < 0.5 ? 'Zero (equilibrium)' :
               profit > 0 ? 'Entry incentive' : 'Exit pressure'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Side-by-Side Graphs */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* MARKET GRAPH */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
          <h4 className="text-xl font-bold text-white mb-4 text-center">
            Market
          </h4>

          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={marketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="quantity"
                label={{ value: 'Quantity', position: 'insideBottom', offset: -5 }}
                stroke="#6b7280"
              />
              <YAxis
                label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
                stroke="#6b7280"
                domain={[0, 70]}
              />
              <Tooltip />
              <Legend />

              {/* Initial demand (shown faded if shock occurred) */}
              {step > 0 && (
                <Line
                  type="monotone"
                  dataKey="initialDemand"
                  stroke="#93c5fd"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="D₀ (Initial)"
                  strokeOpacity={0.4}
                />
              )}

              {/* Current demand */}
              <Line
                type="monotone"
                dataKey="demand"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                name={step > 0 ? "D₁ (New)" : "Demand"}
              />

              {/* Initial supply (shown faded if adjusted) */}
              {step > 1 && (
                <Line
                  type="monotone"
                  dataKey="initialSupply"
                  stroke="#fca5a5"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="S₀ (Initial)"
                  strokeOpacity={0.4}
                />
              )}

              {/* Current supply */}
              <Line
                type="monotone"
                dataKey="supply"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
                name={step > 1 ? "S₁ (New)" : "Supply"}
              />

              {/* Equilibrium point */}
              <ReferenceLine
                y={equilibriumPoint.demand}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
              >
                <Label
                  value={`P = $${equilibriumPoint.demand.toFixed(2)}`}
                  position="right"
                  fill="#10b981"
                  fontWeight="bold"
                />
              </ReferenceLine>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* FIRM GRAPH */}
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
          <h4 className="text-xl font-bold text-white mb-4 text-center">
            Individual Firm
          </h4>

          <ResponsiveContainer width="100%" height={450}>
            <ComposedChart data={firmData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="quantity"
                label={{ value: 'Quantity', position: 'insideBottom', offset: -5 }}
                stroke="#6b7280"
              />
              <YAxis
                label={{ value: 'Price/Cost ($)', angle: -90, position: 'insideLeft' }}
                stroke="#6b7280"
                domain={[0, 70]}
              />
              <Tooltip />
              <Legend />

              {/* Profit/Loss Rectangle */}
              {Math.abs(profit) > 0.5 && (
                <ReferenceArea
                  x1={0}
                  x2={firmOptimal.quantity}
                  y1={Math.min(price, firmOptimal.ATC)}
                  y2={Math.max(price, firmOptimal.ATC)}
                  fill={profit > 0 ? '#10b981' : '#ef4444'}
                  fillOpacity={0.2}
                  stroke={profit > 0 ? '#10b981' : '#ef4444'}
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              )}

              <Line
                type="monotone"
                dataKey="MC"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
                name="MC"
              />
              <Line
                type="monotone"
                dataKey="ATC"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                name="ATC"
              />

              {/* Price line */}
              <ReferenceLine
                y={price}
                stroke="#10b981"
                strokeWidth={3}
                strokeDasharray="5 5"
              >
                <Label
                  value={`P = $${price.toFixed(2)}`}
                  position="right"
                  fill="#10b981"
                  fontWeight="bold"
                />
              </ReferenceLine>

              {/* Min ATC */}
              <ReferenceLine
                y={minATC}
                stroke="#8b5cf6"
                strokeWidth={1}
                strokeDasharray="3 3"
              >
                <Label
                  value={`Min ATC = $${minATC.toFixed(2)}`}
                  position="left"
                  fill="#8b5cf6"
                  fontSize={11}
                />
              </ReferenceLine>

              {/* Q* */}
              <ReferenceLine
                x={firmOptimal.quantity}
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="3 3"
              >
                <Label
                  value={`Q* = ${firmOptimal.quantity.toFixed(1)}`}
                  position="top"
                  fill="#10b981"
                  fontWeight="bold"
                />
              </ReferenceLine>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-xl p-8 border border-purple-800"
      >
        <h3 className="text-xl font-bold text-white mb-4">The Complete Adjustment Process</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-bold text-green-400 text-lg">Positive Demand Shock:</h4>
            <ol className="space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">1.</span>
                <span>D↑ → P↑ (Price rises above min ATC)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">2.</span>
                <span>Profit &gt; 0 → Firms enter</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">3.</span>
                <span>S↑ → P↓ (Supply increases, price falls)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">4.</span>
                <span>Process continues until P = min ATC</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">5.</span>
                <span><strong>Result:</strong> More firms, higher Q, same P = min ATC</span>
              </li>
            </ol>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-red-400 text-lg">Negative Demand Shock:</h4>
            <ol className="space-y-2 text-gray-300">
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">1.</span>
                <span>D↓ → P↓ (Price falls below min ATC)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">2.</span>
                <span>Profit &lt; 0 → Firms exit</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">3.</span>
                <span>S↓ → P↑ (Supply decreases, price rises)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">4.</span>
                <span>Process continues until P = min ATC</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-primary-400">5.</span>
                <span><strong>Result:</strong> Fewer firms, lower Q, same P = min ATC</span>
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-6 p-4 bg-slate-800 rounded-lg border-2 border-purple-700">
          <p className="text-gray-300 leading-relaxed">
            <strong>Key Insight:</strong> In both cases, the market self-corrects back to long-run equilibrium
            where P = min ATC and economic profit = 0. The <strong>price always returns to min ATC</strong>,
            but the <strong>quantity and number of firms</strong> adjust to the new demand level.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default DemandShocks;
