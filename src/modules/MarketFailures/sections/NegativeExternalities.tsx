import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Factory, Waves, Volume2, AlertTriangle, Info } from 'lucide-react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';

const NegativeExternalities = () => {
  const [externalCost, setExternalCost] = useState(15);
  const [showTax, setShowTax] = useState(false);

  // Market parameters
  const demandIntercept = 100; // P = 100 - Q
  const supplyIntercept = 10;  // MPC: P = 10 + 0.5Q
  const supplySlope = 0.5;

  // MPB (Marginal Private Benefit) = Demand
  const mpb = (q: number) => Math.max(0, demandIntercept - q);

  // MPC (Marginal Private Cost) = Supply
  const mpc = (q: number) => supplyIntercept + supplySlope * q;

  // MSC (Marginal Social Cost) = MPC + External Cost
  const msc = (q: number) => mpc(q) + externalCost;

  // Market equilibrium: MPB = MPC
  // 100 - Q = 10 + 0.5Q
  // 90 = 1.5Q
  // Q_market = 60
  const qMarket = (demandIntercept - supplyIntercept) / (1 + supplySlope);

  // Social optimum: MPB = MSC
  // 100 - Q = 10 + 0.5Q + externalCost
  // 90 - externalCost = 1.5Q
  // Q_opt = (90 - externalCost) / 1.5
  const qOptimal = (demandIntercept - supplyIntercept - externalCost) / (1 + supplySlope);

  // Calculate areas
  const overproduction = qMarket - qOptimal;

  // DWL is the triangle between MSC and MPB from qOptimal to qMarket
  const dwl = 0.5 * (msc(qMarket) - mpb(qMarket)) * overproduction;

  // Generate chart data
  const chartData = useMemo(() => {
    const data = [];
    for (let q = 0; q <= 80; q += 1) {
      const mpbValue = mpb(q);
      const mpcValue = mpc(q);
      const mscValue = msc(q);

      // DWL area (between qOptimal and qMarket, between MSC and MPB)
      const isDWLZone = q >= qOptimal && q <= qMarket;

      data.push({
        quantity: q,
        mpb: mpbValue > 0 ? mpbValue : null,
        mpc: mpcValue < 120 ? mpcValue : null,
        msc: mscValue < 140 ? mscValue : null,
        mpcPlusTax: mscValue < 140 ? mscValue : null, // MPC + Tax = MSC
        dwlBase: isDWLZone ? mpbValue : null,
        dwlHeight: isDWLZone ? mscValue - mpbValue : null,
      });
    }
    return data;
  }, [externalCost]);

  // Optimal tax to correct the externality
  const optimalTax = externalCost;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 rounded-lg">
            <TrendingDown className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Negative Externalities
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              A <strong>negative externality</strong> occurs when your action imposes costs on others who aren't compensated.
              The private market <strong>overproduces</strong> goods with negative externalities because
              decision-makers don't bear the full social cost.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Concepts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 gap-4"
      >
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            Key Definitions
          </h3>
          <div className="space-y-3 text-sm">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded border border-blue-200 dark:border-blue-700">
              <p className="font-semibold text-blue-900 dark:text-blue-100">Marginal Private Cost (MPC)</p>
              <p className="text-blue-800 dark:text-blue-200">
                The cost borne privately by the producer. This is the Supply curve.
              </p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-700">
              <p className="font-semibold text-red-900 dark:text-red-100">Marginal Social Cost (MSC)</p>
              <p className="text-red-800 dark:text-red-200">
                MPC + External Cost. The full cost to society from one more unit.
              </p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded border border-amber-200 dark:border-amber-700">
              <p className="font-semibold text-amber-900 dark:text-amber-100">MSC = MPC + MEC</p>
              <p className="text-amber-800 dark:text-amber-200">
                Social cost = Private cost + External cost (e.g., pollution)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Factory className="w-5 h-5 text-gray-500" />
            Real-World Examples
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <Factory className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Industrial Pollution</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Factories emit pollution that damages health and environment of nearby residents.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <Volume2 className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Noise Pollution</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Airport expansion reduces quality of life and property values for neighbors.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <Waves className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Water Pollution</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  The Cuyahoga River (1960s-70s) caught fire due to industrial waste dumping!
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Negative Externality Visualization
        </h3>

        {/* Controls */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              External Cost (Pollution) per Unit: <span className="text-red-600 font-bold">${externalCost}</span>
            </label>
            <input
              type="range"
              min="0"
              max="40"
              value={externalCost}
              onChange={(e) => setExternalCost(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              The wedge between MPC and MSC
            </p>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showTax}
                onChange={(e) => setShowTax(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Show Pigouvian Tax Effect
              </span>
            </label>
          </div>
        </div>

        {/* Tax Effect Explanation */}
        {showTax && (
          <div className="mb-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-700">
            <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Pigouvian Tax Applied: ${optimalTax}/unit</h4>
            <p className="text-sm text-orange-800 dark:text-orange-200">
              With a tax of <strong>${optimalTax}</strong> per unit, firms now face the full social cost (MPC + Tax = MSC).
              The market naturally reduces production from <strong>{qMarket.toFixed(1)}</strong> to <strong>{qOptimal.toFixed(1)}</strong> units,
              eliminating the deadweight loss. The tax revenue (${(optimalTax * qOptimal).toFixed(0)}) can be used to compensate
              those harmed by pollution or fund cleanup efforts.
            </p>
          </div>
        )}

        {/* Chart */}
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 60, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis
              dataKey="quantity"
              type="number"
              domain={[0, 80]}
              label={{ value: 'Quantity (Q)', position: 'insideBottom', offset: -10 }}
              stroke="#6B7280"
            />
            <YAxis
              domain={[0, 120]}
              label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
              stroke="#6B7280"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem',
                color: '#F3F4F6'
              }}
              formatter={(value: number) => value ? `$${value.toFixed(0)}` : 'N/A'}
            />
            <Legend />

            {/* DWL Area - hidden when tax is applied */}
            {!showTax && (
              <>
                <Area
                  type="monotone"
                  dataKey="dwlBase"
                  stackId="dwl"
                  stroke="none"
                  fill="transparent"
                />
                <Area
                  type="monotone"
                  dataKey="dwlHeight"
                  stackId="dwl"
                  stroke="none"
                  fill="#FBBF24"
                  fillOpacity={0.5}
                  name="Deadweight Loss"
                />
              </>
            )}

            {/* MPC/Supply Curve - faded when tax applied */}
            <Line
              type="monotone"
              dataKey="mpc"
              stroke="#3B82F6"
              strokeWidth={showTax ? 2 : 3}
              strokeOpacity={showTax ? 0.3 : 1}
              dot={false}
              name="MPC (Supply)"
            />

            {/* MSC Curve - hidden when tax is shown (replaced by MPC + Tax) */}
            {!showTax && (
              <Line
                type="monotone"
                dataKey="msc"
                stroke="#EF4444"
                strokeWidth={3}
                dot={false}
                name="MSC = MPC + External"
                strokeDasharray="5 5"
              />
            )}

            {/* MPC + Tax Curve - shown only when tax is applied */}
            {showTax && (
              <Line
                type="monotone"
                dataKey="mpcPlusTax"
                stroke="#F97316"
                strokeWidth={3}
                dot={false}
                name={`MPC + Tax ($${optimalTax})`}
              />
            )}

            {/* MPB/Demand Curve */}
            <Line
              type="monotone"
              dataKey="mpb"
              stroke="#10B981"
              strokeWidth={3}
              dot={false}
              name="MPB (Demand)"
            />

            {/* Reference Lines */}
            {!showTax && (
              <ReferenceLine
                x={qMarket}
                stroke="#3B82F6"
                strokeWidth={2}
                strokeDasharray="3 3"
                label={{ value: 'Q_market', fill: '#3B82F6', position: 'bottom' }}
              />
            )}
            <ReferenceLine
              x={qOptimal}
              stroke={showTax ? '#F97316' : '#10B981'}
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{ value: showTax ? 'Q_new (with tax)' : 'Q_optimal', fill: showTax ? '#F97316' : '#10B981', position: 'bottom' }}
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className={`p-4 rounded-lg border ${showTax ? 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 opacity-60' : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'}`}>
            <p className={`text-sm ${showTax ? 'text-gray-500 dark:text-gray-400' : 'text-blue-700 dark:text-blue-300'}`}>
              {showTax ? 'Old Market Q' : 'Market Quantity'}
            </p>
            <p className={`text-2xl font-bold ${showTax ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-blue-900 dark:text-blue-100'}`}>{qMarket.toFixed(1)}</p>
            <p className={`text-xs ${showTax ? 'text-gray-400 dark:text-gray-500' : 'text-blue-600 dark:text-blue-400'}`}>Where MPB = MPC</p>
          </div>
          <div className={`p-4 rounded-lg border ${showTax ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700' : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'}`}>
            <p className={`text-sm ${showTax ? 'text-orange-700 dark:text-orange-300' : 'text-green-700 dark:text-green-300'}`}>
              {showTax ? 'New Equilibrium Q' : 'Optimal Quantity'}
            </p>
            <p className={`text-2xl font-bold ${showTax ? 'text-orange-900 dark:text-orange-100' : 'text-green-900 dark:text-green-100'}`}>{qOptimal.toFixed(1)}</p>
            <p className={`text-xs ${showTax ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'}`}>
              {showTax ? 'MPB = MPC + Tax' : 'Where MPB = MSC'}
            </p>
          </div>
          <div className={`p-4 rounded-lg border ${showTax ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700'}`}>
            <p className={`text-sm ${showTax ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
              {showTax ? 'Overproduction' : 'Overproduction'}
            </p>
            <p className={`text-2xl font-bold ${showTax ? 'text-green-900 dark:text-green-100' : 'text-amber-900 dark:text-amber-100'}`}>
              {showTax ? '0' : overproduction.toFixed(1)}
            </p>
            <p className={`text-xs ${showTax ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {showTax ? 'Tax corrects market failure!' : 'Q_market - Q_optimal'}
            </p>
          </div>
          <div className={`p-4 rounded-lg border ${showTax ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'}`}>
            <p className={`text-sm ${showTax ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
              {showTax ? 'Deadweight Loss' : 'Deadweight Loss'}
            </p>
            <p className={`text-2xl font-bold ${showTax ? 'text-green-900 dark:text-green-100' : 'text-red-900 dark:text-red-100'}`}>
              {showTax ? '$0' : `$${dwl.toFixed(0)}`}
            </p>
            <p className={`text-xs ${showTax ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {showTax ? 'Eliminated by tax!' : 'Lost social welfare'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* The Problem */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-red-50 dark:bg-red-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800"
      >
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Why Markets Overproduce
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-red-800 dark:text-red-200">
              Firms only consider their <strong>private cost</strong> (MPC).
              They don't pay for the external cost they impose on others.
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-red-300 dark:border-red-700">
              <p className="font-mono text-sm text-center mb-2">
                Q_market: MPB = MPC
              </p>
              <p className="text-sm text-center text-red-700 dark:text-red-300">
                Market produces here (too much!)
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-red-800 dark:text-red-200">
              A benevolent dictator would consider the <strong>full social cost</strong> (MSC).
              Society wants less production than the market provides.
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-red-300 dark:border-red-700">
              <p className="font-mono text-sm text-center mb-2">
                Q_optimal: MPB = MSC
              </p>
              <p className="text-sm text-center text-red-700 dark:text-red-300">
                Social optimum (less output!)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border border-red-300 dark:border-red-700">
          <p className="text-sm text-red-800 dark:text-red-200">
            <strong>Root Cause:</strong> Lack of well-defined property rights. If no one "owns" clean air or water,
            polluters can use it for free. The resource becomes a <strong>commons</strong> that gets overused.
          </p>
        </div>
      </motion.div>

      {/* Policy Solutions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800"
      >
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
          Policy Solutions: Internalizing the Externality
        </h3>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="text-xl">1</span>
              Direct Regulation
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Set emission limits or output caps. Simple but inflexible — doesn't account for
              different abatement costs across firms.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="text-xl">2</span>
              Pigouvian Tax
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Tax the externality-causing activity at a rate equal to the marginal external cost.
              Makes polluters "see" the full cost.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="text-xl">3</span>
              Cap-and-Trade
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Set a total emission cap, issue permits, and let firms trade.
              Achieves environmental goal at lowest cost.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-blue-300 dark:border-blue-700">
          <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Optimal Pigouvian Tax</h4>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-lg">
                Tax = Marginal External Cost = <span className="text-red-600 font-bold">${optimalTax}</span> per unit
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                This shifts the supply curve up to MSC, making firms face the true social cost.
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">New equilibrium:</p>
              <p className="font-bold text-green-600">Q = {qOptimal.toFixed(1)}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NegativeExternalities;
