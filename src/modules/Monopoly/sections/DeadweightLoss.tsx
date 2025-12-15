import { useState } from 'react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Legend } from 'recharts';
import { AlertTriangle, XCircle } from 'lucide-react';

const DeadweightLoss = () => {
  const [demandIntercept, setDemandIntercept] = useState(100);
  const [mcIntercept, setMcIntercept] = useState(20);

  const demandSlope = 1;
  const mcSlope = 0.6;

  // Demand: P = a - Q
  const demandPrice = (q: number) => demandIntercept - demandSlope * q;

  // MR: MR = a - 2Q
  const marginalRevenue = (q: number) => demandIntercept - 2 * demandSlope * q;

  // MC: P = c + 0.6Q
  const marginalCost = (q: number) => mcIntercept + mcSlope * q;

  // Monopoly equilibrium: MR = MC
  const qMonopoly = (demandIntercept - mcIntercept) / (2 * demandSlope + mcSlope);
  const pMonopoly = demandPrice(qMonopoly);

  // Competitive equilibrium: P = MC
  const qCompetitive = (demandIntercept - mcIntercept) / (demandSlope + mcSlope);
  const pCompetitive = demandPrice(qCompetitive);

  // Calculate surpluses

  // Monopoly Consumer Surplus
  const csMonopoly = 0.5 * qMonopoly * (demandIntercept - pMonopoly);

  // Monopoly Producer Surplus
  const psMonopoly = 0.5 * qMonopoly * (pMonopoly + pMonopoly - mcIntercept - marginalCost(qMonopoly));

  // Competitive Consumer Surplus
  const csCompetitive = 0.5 * qCompetitive * (demandIntercept - pCompetitive);

  // Competitive Producer Surplus
  const psCompetitive = 0.5 * qCompetitive * (pCompetitive - mcIntercept);

  // Total Social Gain
  const sgMonopoly = csMonopoly + psMonopoly;
  const sgCompetitive = csCompetitive + psCompetitive;

  // Deadweight Loss
  const dwl = sgCompetitive - sgMonopoly;
  const dwlPercentage = (dwl / sgCompetitive) * 100;

  // Generate combined data with all areas
  const generateCombinedData = () => {
    const data = [];

    for (let q = 0; q <= 60; q += 0.5) {
      const demand = demandPrice(q);
      const mc = marginalCost(q);
      const mr = marginalRevenue(q);

      // Consumer Surplus under Monopoly (above Pm, below demand, up to Qm)
      const csm = q <= qMonopoly ? demand - pMonopoly : null;
      const csmBase = q <= qMonopoly ? pMonopoly : null;

      // Producer Surplus under Monopoly (below Pm, above MC, up to Qm)
      const psm = q <= qMonopoly ? pMonopoly - mc : null;
      const psmBase = q <= qMonopoly ? mc : null;

      // Deadweight Loss Triangle (between Qm and Qc, from MC to Demand)
      const isDWLZone = q >= qMonopoly && q <= qCompetitive;
      const dwlBase = isDWLZone ? mc : null;
      const dwlHeight = isDWLZone ? demand - mc : null;

      data.push({
        quantity: q,
        demand,
        mc,
        mr,
        // CSm components
        csmBase,
        csm,
        // PSm components
        psmBase,
        psm,
        // DWL components
        dwlBase,
        dwlHeight,
      });
    }

    return data;
  };

  const chartData = generateCombinedData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Deadweight Loss of Monopoly
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Monopoly creates a deadweight loss (DWL) - a permanent reduction in total social welfare.
              This represents mutually beneficial transactions that don't occur because the monopolist restricts output to raise prices.
            </p>
          </div>
        </div>
      </div>

      {/* Definition */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          What is Deadweight Loss?
        </h3>
        <div className="space-y-3 text-blue-800 dark:text-blue-200">
          <p>
            <strong>Deadweight Loss (DWL)</strong> is the loss in total social surplus (CS + PS) that occurs when output
            is below the socially optimal level.
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-300 dark:border-blue-700">
            <p className="font-mono text-center text-lg font-bold mb-2">
              DWL = SG<sub>Competitive</sub> - SG<sub>Monopoly</sub>
            </p>
            <p className="text-sm text-center">
              The "lost pie" - welfare that simply disappears and goes to no one
            </p>
          </div>
        </div>
      </div>

      {/* Why DWL Occurs */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
          <XCircle className="w-5 h-5" />
          Why Does Deadweight Loss Occur?
        </h3>
        <div className="space-y-3 text-amber-800 dark:text-amber-200">
          <p>
            The monopolist restricts output to Q<sub>M</sub> where MR = MC. But at this quantity:
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>
                  Between Q<sub>M</sub> and Q<sub>C</sub>, there are consumers willing to pay <strong>more</strong> than the marginal cost
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>
                  These are <strong>mutually beneficial trades</strong> that would happen in a competitive market
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>
                  But the monopolist doesn't produce them because doing so would require lowering the price on <strong>all</strong> units
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>
                  The surplus from these "missing trades" is <strong>lost forever</strong> - it goes to neither consumers nor producers
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Interactive Welfare Comparison
        </h3>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Maximum Willingness to Pay: {demandIntercept}
            </label>
            <input
              type="range"
              min="80"
              max="150"
              value={demandIntercept}
              onChange={(e) => setDemandIntercept(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Minimum Marginal Cost: {mcIntercept}
            </label>
            <input
              type="range"
              min="10"
              max="40"
              value={mcIntercept}
              onChange={(e) => setMcIntercept(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
        </div>

        {/* Welfare Comparison */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Welfare Comparison</h4>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Monopoly */}
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
              <h5 className="font-semibold text-red-900 dark:text-red-100 mb-3">Monopoly</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-red-700 dark:text-red-300">Consumer Surplus:</span>
                  <span className="font-bold text-red-900 dark:text-red-100">${csMonopoly.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-700 dark:text-red-300">Producer Surplus:</span>
                  <span className="font-bold text-red-900 dark:text-red-100">${psMonopoly.toFixed(0)}</span>
                </div>
                <div className="border-t border-red-300 dark:border-red-700 pt-2 mt-2 flex justify-between">
                  <span className="text-red-700 dark:text-red-300 font-semibold">Total Social Gain:</span>
                  <span className="font-bold text-red-900 dark:text-red-100">${sgMonopoly.toFixed(0)}</span>
                </div>
              </div>
            </div>

            {/* Perfect Competition */}
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h5 className="font-semibold text-green-900 dark:text-green-100 mb-3">Perfect Competition</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-700 dark:text-green-300">Consumer Surplus:</span>
                  <span className="font-bold text-green-900 dark:text-green-100">${csCompetitive.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-green-700 dark:text-green-300">Producer Surplus:</span>
                  <span className="font-bold text-green-900 dark:text-green-100">${psCompetitive.toFixed(0)}</span>
                </div>
                <div className="border-t border-green-300 dark:border-green-700 pt-2 mt-2 flex justify-between">
                  <span className="text-green-700 dark:text-green-300 font-semibold">Total Social Gain:</span>
                  <span className="font-bold text-green-900 dark:text-green-100">${sgCompetitive.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deadweight Loss */}
          <div className="bg-gradient-to-r from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 p-6 rounded-lg border-2 border-red-400 dark:border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="font-semibold text-red-900 dark:text-red-100 mb-1 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Deadweight Loss
                </h5>
                <p className="text-sm text-red-700 dark:text-red-300">
                  Welfare lost to society (goes to no one)
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-red-900 dark:text-red-100">
                  ${dwl.toFixed(0)}
                </div>
                <div className="text-sm text-red-700 dark:text-red-300">
                  ({dwlPercentage.toFixed(1)}% of competitive welfare)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Deadweight Loss Visualization
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          The red triangle shows the deadweight loss - surplus that exists under competition but is lost under monopoly.
        </p>

        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 60, left: 60, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (Q)', position: 'insideBottom', offset: -10 }}
              stroke="#6B7280"
              domain={[0, 60]}
              type="number"
            />
            <YAxis
              label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
              stroke="#6B7280"
              domain={[0, 110]}
              type="number"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem',
                color: '#F3F4F6'
              }}
              formatter={(value: number) => `$${value.toFixed(2)}`}
            />
            <Legend />

            {/* Consumer Surplus under Monopoly - Base (transparent) */}
            <Area
              type="monotone"
              dataKey="csmBase"
              stackId="cs"
              stroke="none"
              fill="transparent"
            />

            {/* Consumer Surplus under Monopoly - Visible part */}
            <Area
              type="monotone"
              dataKey="csm"
              stackId="cs"
              stroke="none"
              fill="#3B82F6"
              fillOpacity={0.4}
              name="CS (Monopoly)"
            />

            {/* Producer Surplus under Monopoly - Base (transparent) */}
            <Area
              type="monotone"
              dataKey="psmBase"
              stackId="ps"
              stroke="none"
              fill="transparent"
            />

            {/* Producer Surplus under Monopoly - Visible part */}
            <Area
              type="monotone"
              dataKey="psm"
              stackId="ps"
              stroke="none"
              fill="#F97316"
              fillOpacity={0.4}
              name="PS (Monopoly)"
            />

            {/* Deadweight Loss Triangle - Base (transparent) */}
            <Area
              type="monotone"
              dataKey="dwlBase"
              stackId="dwl"
              stroke="none"
              fill="transparent"
            />

            {/* Deadweight Loss Triangle - Visible part */}
            <Area
              type="monotone"
              dataKey="dwlHeight"
              stackId="dwl"
              stroke="none"
              fill="#EAB308"
              fillOpacity={0.7}
              name="Deadweight Loss"
            />

            {/* MC/Supply Curve */}
            <Line
              type="monotone"
              dataKey="mc"
              stroke="#DC2626"
              strokeWidth={3}
              dot={false}
              name="MC (Supply)"
            />

            {/* Demand Curve */}
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#1E40AF"
              strokeWidth={3}
              dot={false}
              name="Demand"
            />

            {/* MR Curve */}
            <Line
              type="monotone"
              dataKey="mr"
              stroke="#8B5CF6"
              strokeWidth={2.5}
              dot={false}
              name="MR"
              strokeDasharray="5 5"
            />

            {/* Reference Lines */}
            <ReferenceLine
              x={qMonopoly}
              stroke="#EF4444"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`Q_M`} position="bottom" fill="#EF4444" />
            </ReferenceLine>

            <ReferenceLine
              x={qCompetitive}
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`Q_C`} position="bottom" fill="#10B981" />
            </ReferenceLine>

            <ReferenceLine
              y={pMonopoly}
              stroke="#EF4444"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`P_M`} position="right" fill="#EF4444" />
            </ReferenceLine>

            <ReferenceLine
              y={pCompetitive}
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`P_C`} position="right" fill="#10B981" />
            </ReferenceLine>
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded border border-blue-200 dark:border-blue-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-blue-600 opacity-40"></div>
              <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">CS (Monopoly)</span>
            </div>
            <p className="text-xs text-blue-700 dark:text-blue-300">Consumer surplus under monopoly (above P_M, up to Q_M)</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded border border-orange-200 dark:border-orange-700">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-orange-600 opacity-40"></div>
              <span className="text-sm font-semibold text-orange-900 dark:text-orange-100">PS (Monopoly)</span>
            </div>
            <p className="text-xs text-orange-700 dark:text-orange-300">Producer surplus under monopoly (below P_M, up to Q_M)</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-400 dark:border-yellow-600">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-4 h-4 bg-yellow-500 opacity-70"></div>
              <span className="text-sm font-semibold text-yellow-900 dark:text-yellow-100">Deadweight Loss</span>
            </div>
            <p className="text-xs text-yellow-700 dark:text-yellow-300">Lost surplus (triangle between Q_M and Q_C)</p>
          </div>
        </div>
      </div>

      {/* Transfer vs Loss */}
      <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
          Transfer vs. Deadweight Loss
        </h3>
        <div className="space-y-3 text-purple-800 dark:text-purple-200">
          <p>
            When a competitive market becomes a monopoly, two things happen:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-purple-300 dark:border-purple-700">
              <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2 flex items-center gap-2">
                <span className="text-2xl">💰</span>
                Transfer (Redistribution)
              </h4>
              <p className="text-sm mb-2">Some consumer surplus is transferred to the monopolist as producer surplus.</p>
              <p className="text-xs text-purple-600 dark:text-purple-400">
                This is a <strong>redistribution</strong> - consumers lose, producer gains, but total pie remains the same for this portion.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-red-400 dark:border-red-600">
              <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Deadweight Loss
              </h4>
              <p className="text-sm mb-2">Potential surplus from units Q<sub>M</sub> to Q<sub>C</sub> simply vanishes.</p>
              <p className="text-xs text-red-600 dark:text-red-400">
                This is a <strong>pure loss</strong> - the pie shrinks, and this lost surplus goes to no one.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Cost */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
        <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100 mb-3">
          The Social Cost of Monopoly Power
        </h3>
        <div className="space-y-3 text-orange-800 dark:text-orange-200">
          <p>
            Deadweight loss represents the fundamental inefficiency of monopoly:
          </p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
              <span><strong>Too little production:</strong> Q<sub>M</sub> &lt; Q<sub>C</sub> (underproduction)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
              <span><strong>Too high price:</strong> P<sub>M</sub> &gt; P<sub>C</sub> (overpricing)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
              <span><strong>Missed opportunities:</strong> Consumers who value the product above MC can't get it</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
              <span><strong>Permanent welfare loss:</strong> As long as monopoly persists, society is worse off</span>
            </li>
          </ul>
          <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border border-orange-300 dark:border-orange-700">
            <p className="text-sm font-semibold mb-2">Why This Matters:</p>
            <p className="text-sm">
              Deadweight loss is the economic justification for antitrust laws and monopoly regulation.
              Even if we don't care about the distribution of wealth (transfer from consumers to monopolist),
              we should care about the <strong>inefficiency</strong> - the lost surplus that could make society better off.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeadweightLoss;
