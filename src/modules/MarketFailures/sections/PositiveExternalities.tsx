import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Lightbulb, GraduationCap, Flower2, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';

const PositiveExternalities = () => {
  const [externalBenefit, setExternalBenefit] = useState(20);
  const [showSubsidy, setShowSubsidy] = useState(false);

  // Market parameters
  const demandIntercept = 100; // MPB: P = 100 - Q
  const supplyIntercept = 20;  // MPC: P = 20 + 0.5Q
  const supplySlope = 0.5;

  // MPB (Marginal Private Benefit) = Demand
  const mpb = (q: number) => Math.max(0, demandIntercept - q);

  // MPC (Marginal Private Cost) = Supply
  const mpc = (q: number) => supplyIntercept + supplySlope * q;

  // MSB (Marginal Social Benefit) = MPB + External Benefit
  const msb = (q: number) => mpb(q) + externalBenefit;

  // Market equilibrium: MPB = MPC
  // 100 - Q = 20 + 0.5Q
  // 80 = 1.5Q
  // Q_market = 53.33
  const qMarket = (demandIntercept - supplyIntercept) / (1 + supplySlope);

  // Social optimum: MSB = MPC
  // 100 - Q + externalBenefit = 20 + 0.5Q
  // 80 + externalBenefit = 1.5Q
  // Q_opt = (80 + externalBenefit) / 1.5
  const qOptimal = (demandIntercept - supplyIntercept + externalBenefit) / (1 + supplySlope);

  // Calculate areas
  const underproduction = qOptimal - qMarket;

  // DWL is the triangle between MSB and MPC from qMarket to qOptimal
  const dwl = 0.5 * (msb(qMarket) - mpc(qMarket)) * underproduction;

  // Subsidized demand (MPB + Subsidy)
  const subsidizedMpb = (q: number) => mpb(q) + externalBenefit;

  // Generate chart data
  const chartData = useMemo(() => {
    const data = [];
    for (let q = 0; q <= 100; q += 1) {
      const mpbValue = mpb(q);
      const mpcValue = mpc(q);
      const msbValue = msb(q);
      const subsidizedMpbValue = subsidizedMpb(q);

      // DWL area (between qMarket and qOptimal, between MSB and MPC)
      // Only show DWL when subsidy is NOT active
      const isDWLZone = !showSubsidy && q >= qMarket && q <= qOptimal;

      data.push({
        quantity: q,
        mpb: mpbValue > 0 ? mpbValue : null,
        mpc: mpcValue < 120 ? mpcValue : null,
        msb: msbValue > 0 && msbValue < 140 ? msbValue : null,
        subsidizedMpb: showSubsidy && subsidizedMpbValue > 0 && subsidizedMpbValue < 140 ? subsidizedMpbValue : null,
        dwlBase: isDWLZone ? mpcValue : null,
        dwlHeight: isDWLZone ? msbValue - mpcValue : null,
      });
    }
    return data;
  }, [externalBenefit, showSubsidy]);

  // Optimal subsidy to correct the externality
  const optimalSubsidy = externalBenefit;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-600 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Positive Externalities
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              A <strong>positive externality</strong> occurs when your action benefits others who don't pay for it.
              The private market <strong>underproduces</strong> goods with positive externalities because
              decision-makers don't capture the full social benefit.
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
              <p className="font-semibold text-blue-900 dark:text-blue-100">Marginal Private Benefit (MPB)</p>
              <p className="text-blue-800 dark:text-blue-200">
                The benefit to the buyer/consumer from one more unit. This is the Demand curve.
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded border border-green-200 dark:border-green-700">
              <p className="font-semibold text-green-900 dark:text-green-100">Marginal Social Benefit (MSB)</p>
              <p className="text-green-800 dark:text-green-200">
                MPB + External Benefit. The full benefit to society from one more unit.
              </p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded border border-amber-200 dark:border-amber-700">
              <p className="font-semibold text-amber-900 dark:text-amber-100">MSB = MPB + MEB</p>
              <p className="text-amber-800 dark:text-amber-200">
                Social benefit = Private benefit + External benefit
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Real-World Examples
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <GraduationCap className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Education</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Educated workers benefit employers and society, not just themselves.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <Flower2 className="w-5 h-5 text-pink-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Beekeeping</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Bees pollinate neighboring farms for free — a classic externality example!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Vaccinations</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Getting vaccinated protects others through herd immunity.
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
          Positive Externality Visualization
        </h3>

        {/* Controls */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              External Benefit per Unit: <span className="text-green-600 font-bold">${externalBenefit}</span>
            </label>
            <input
              type="range"
              min="0"
              max="40"
              value={externalBenefit}
              onChange={(e) => setExternalBenefit(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              The wedge between MPB and MSB
            </p>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showSubsidy}
                onChange={(e) => setShowSubsidy(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Show Subsidy Effect
              </span>
            </label>
          </div>
        </div>

        {/* Chart */}
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 60, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis
              dataKey="quantity"
              type="number"
              domain={[0, 100]}
              label={{ value: 'Quantity (Q)', position: 'insideBottom', offset: -10 }}
              stroke="#6B7280"
            />
            <YAxis
              domain={[0, 140]}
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

            {/* DWL Area */}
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

            {/* MPC/Supply Curve */}
            <Line
              type="monotone"
              dataKey="mpc"
              stroke="#EF4444"
              strokeWidth={3}
              dot={false}
              name="MPC (Supply)"
            />

            {/* MPB/Demand Curve */}
            <Line
              type="monotone"
              dataKey="mpb"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              name="MPB (Demand)"
            />

            {/* MSB Curve */}
            <Line
              type="monotone"
              dataKey="msb"
              stroke="#10B981"
              strokeWidth={3}
              dot={false}
              name="MSB = MPB + External"
              strokeDasharray="5 5"
            />

            {/* Subsidized MPB Curve (only when subsidy is enabled) */}
            {showSubsidy && (
              <Line
                type="monotone"
                dataKey="subsidizedMpb"
                stroke="#8B5CF6"
                strokeWidth={3}
                dot={false}
                name="MPB + Subsidy (New Demand)"
              />
            )}

            {/* Reference Lines */}
            <ReferenceLine
              x={qMarket}
              stroke="#3B82F6"
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{ value: showSubsidy ? 'Q_old' : 'Q_market', fill: '#3B82F6', position: 'bottom' }}
            />
            <ReferenceLine
              x={qOptimal}
              stroke={showSubsidy ? '#8B5CF6' : '#10B981'}
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{ value: showSubsidy ? 'Q_new = Q_opt' : 'Q_optimal', fill: showSubsidy ? '#8B5CF6' : '#10B981', position: 'bottom' }}
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-blue-700 dark:text-blue-300">{showSubsidy ? 'Old Quantity' : 'Market Quantity'}</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{qMarket.toFixed(1)}</p>
            <p className="text-xs text-blue-600 dark:text-blue-400">Where MPB = MPC</p>
          </div>
          <div className={`p-4 rounded-lg border ${showSubsidy ? 'bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-700' : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'}`}>
            <p className={`text-sm ${showSubsidy ? 'text-violet-700 dark:text-violet-300' : 'text-green-700 dark:text-green-300'}`}>
              {showSubsidy ? 'New Quantity (with Subsidy)' : 'Optimal Quantity'}
            </p>
            <p className={`text-2xl font-bold ${showSubsidy ? 'text-violet-900 dark:text-violet-100' : 'text-green-900 dark:text-green-100'}`}>{qOptimal.toFixed(1)}</p>
            <p className={`text-xs ${showSubsidy ? 'text-violet-600 dark:text-violet-400' : 'text-green-600 dark:text-green-400'}`}>
              {showSubsidy ? 'Where (MPB + Subsidy) = MPC' : 'Where MSB = MPC'}
            </p>
          </div>
          <div className={`p-4 rounded-lg border ${showSubsidy ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700'}`}>
            <p className={`text-sm ${showSubsidy ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
              {showSubsidy ? 'Underproduction Fixed!' : 'Underproduction'}
            </p>
            <p className={`text-2xl font-bold ${showSubsidy ? 'text-green-900 dark:text-green-100' : 'text-amber-900 dark:text-amber-100'}`}>
              {showSubsidy ? '0' : underproduction.toFixed(1)}
            </p>
            <p className={`text-xs ${showSubsidy ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {showSubsidy ? 'Subsidy corrects market' : 'Q_opt - Q_market'}
            </p>
          </div>
          <div className={`p-4 rounded-lg border ${showSubsidy ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'}`}>
            <p className={`text-sm ${showSubsidy ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
              {showSubsidy ? 'DWL Eliminated!' : 'Deadweight Loss'}
            </p>
            <p className={`text-2xl font-bold ${showSubsidy ? 'text-green-900 dark:text-green-100' : 'text-red-900 dark:text-red-100'}`}>
              {showSubsidy ? '$0' : `$${dwl.toFixed(0)}`}
            </p>
            <p className={`text-xs ${showSubsidy ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {showSubsidy ? 'Full social welfare achieved' : 'Lost social welfare'}
            </p>
          </div>
        </div>

        {/* Subsidy explanation when active */}
        {showSubsidy && (
          <div className="mt-4 p-4 bg-violet-50 dark:bg-violet-900/20 rounded-lg border border-violet-200 dark:border-violet-700">
            <p className="text-sm text-violet-800 dark:text-violet-200">
              <strong>Subsidy Effect:</strong> A ${externalBenefit} per-unit subsidy shifts the effective demand curve up
              from MPB to MPB + Subsidy (purple line). The new market equilibrium occurs where this subsidized demand
              meets supply (MPC), which is exactly at Q = {qOptimal.toFixed(1)} — the socially optimal quantity!
            </p>
          </div>
        )}
      </motion.div>

      {/* The Problem */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800"
      >
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Why Markets Underproduce
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-amber-800 dark:text-amber-200">
              Private decision-makers only consider their <strong>private benefit</strong> (MPB).
              They don't capture the external benefit they create for others.
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
              <p className="font-mono text-sm text-center mb-2">
                Q_market: MPB = MPC
              </p>
              <p className="text-sm text-center text-amber-700 dark:text-amber-300">
                Market stops here (too early!)
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-amber-800 dark:text-amber-200">
              A benevolent dictator would consider the <strong>full social benefit</strong> (MSB).
              Society wants more production than the market provides.
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
              <p className="font-mono text-sm text-center mb-2">
                Q_optimal: MSB = MPC
              </p>
              <p className="text-sm text-center text-amber-700 dark:text-amber-300">
                Social optimum (more output!)
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Policy Solution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800"
      >
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4">
          Policy Solution: Subsidies
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-green-800 dark:text-green-200 mb-4">
              To correct underproduction, the government can provide a <strong>subsidy</strong> equal
              to the external benefit. This shifts the effective demand curve up to match MSB.
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-green-300 dark:border-green-700">
              <p className="font-semibold text-green-900 dark:text-green-100 mb-2">Optimal Subsidy Formula</p>
              <p className="font-mono text-lg text-center">
                Subsidy = Marginal External Benefit
              </p>
              <p className="text-center mt-2 text-green-700 dark:text-green-300">
                = <strong>${optimalSubsidy}</strong> per unit
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-green-900 dark:text-green-100">Examples of Subsidies</h4>
            <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <span><strong>Education subsidies:</strong> Government funding for schools and student loans</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <span><strong>R&D tax credits:</strong> Encourage innovation that benefits everyone</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <span><strong>Vaccine programs:</strong> Free or subsidized vaccinations</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <span><strong>Home improvement grants:</strong> Neighborhood beautification</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PositiveExternalities;
