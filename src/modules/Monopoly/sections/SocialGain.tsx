import { useState } from 'react';
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Legend } from 'recharts';
import { Scale, Award } from 'lucide-react';

const SocialGain = () => {
  const [quantity, setQuantity] = useState(50);

  // Demand: P = 100 - Q
  // Supply: P = 20 + 0.6Q
  const demandPrice = (q: number) => 100 - q;
  const supplyPrice = (q: number) => 20 + 0.6 * q;

  // Find equilibrium
  // 100 - Q = 20 + 0.6Q
  // 80 = 1.6Q
  // Q* = 50
  const equilibriumQ = 50;
  const equilibriumP = demandPrice(equilibriumQ);

  // For a given quantity Q, find the equilibrium price
  // This is where demand = supply, which happens at Q* = 50, P* = 50
  const marketPrice = equilibriumP; // At equilibrium, this is the market-clearing price

  // CORRECT Social Gain calculation: area between demand and supply curves
  // SG = ∫[0 to Q] (Demand - Supply) dq
  // = ∫[0 to Q] [(100-q) - (20+0.6q)] dq
  // = ∫[0 to Q] [80 - 1.6q] dq
  // = 80Q - 0.8Q²
  const socialGain = 80 * quantity - 0.8 * quantity * quantity;

  // Maximum possible social gain (at equilibrium Q* = 50)
  const maxSocialGain = 80 * equilibriumQ - 0.8 * equilibriumQ * equilibriumQ;

  // Calculate individual surpluses for visualization (at equilibrium price)
  // These are approximate for display purposes
  let cs, ps;
  if (quantity <= equilibriumQ) {
    // Before equilibrium: normal CS and PS
    cs = 0.5 * quantity * (100 - marketPrice);
    ps = 0.5 * quantity * (marketPrice - 20);
  } else {
    // After equilibrium: CS and PS don't grow linearly
    // Use the equilibrium values as max, then show the loss
    cs = 0.5 * equilibriumQ * (100 - marketPrice);
    ps = 0.5 * equilibriumQ * (marketPrice - 20);
  }

  // Deadweight loss if not at equilibrium
  const dwl = maxSocialGain - socialGain;

  // Generate combined data for proper visualization
  const generateCombinedData = () => {
    const combinedData = [];
    for (let q = 0; q <= 100; q += 2) {
      const demand = demandPrice(q);
      const supply = supplyPrice(q);

      // CS and PS values only up to chosen quantity, then null (not 0) to stop the area
      const csValue = q <= quantity ? (demand - marketPrice) : null;
      const psValue = q <= quantity ? (marketPrice - supply) : null;

      combinedData.push({
        quantity: q,
        demand: demand,
        supply: supply,
        price: marketPrice,
        cs: csValue !== null && csValue > 0 ? csValue : (q <= quantity ? 0 : null),
        ps: psValue !== null && psValue > 0 ? psValue : (q <= quantity ? 0 : null),
        supplyBase: q <= quantity ? supply : null,
      });
    }
    return combinedData;
  };

  const chartData = generateCombinedData();

  const isOptimal = Math.abs(quantity - equilibriumQ) < 2;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-600 rounded-lg">
            <Scale className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Social Gain & Efficiency
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Social gain combines consumer and producer surplus to measure total welfare.
              The socially optimal output maximizes this total gain, occurring where marginal willingness to pay equals marginal cost.
            </p>
          </div>
        </div>
      </div>

      {/* Key Concepts */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
            Social Gain Formula
          </h3>
          <div className="space-y-3">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-300 dark:border-blue-700">
              <p className="text-center font-mono font-bold text-lg text-blue-900 dark:text-blue-100">
                SG = CS + PS
              </p>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Social Gain is the sum of all gains to market participants - both consumers and producers.
            </p>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
          <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
            Socially Optimal Output
          </h3>
          <div className="space-y-3">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-green-300 dark:border-green-700">
              <p className="text-center font-mono font-bold text-lg text-green-900 dark:text-green-100">
                MWTP = MC
              </p>
            </div>
            <p className="text-sm text-green-800 dark:text-green-200">
              Efficiency is achieved where the marginal benefit to society equals the marginal cost.
            </p>
          </div>
        </div>
      </div>

      {/* The Benevolent Dictator */}
      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <div className="flex items-start gap-3">
          <Award className="w-6 h-6 text-amber-600 dark:text-amber-400 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
              The Benevolent Dictator
            </h3>
            <p className="text-amber-800 dark:text-amber-200 mb-3">
              A <strong>benevolent dictator</strong> is a hypothetical decision-maker who:
            </p>
            <ul className="space-y-2 text-amber-800 dark:text-amber-200">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>Can allocate resources arbitrarily (set prices, quantities, distributions)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>Cares <strong>only</strong> about maximizing total social gain (the size of the pie)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
                <span>Does <strong>not</strong> care about who gets what (distribution is handled separately)</span>
              </li>
            </ul>
            <div className="mt-3 p-3 bg-white dark:bg-gray-800 rounded border border-amber-300 dark:border-amber-700">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Key insight:</strong> The price only affects distribution between CS and PS, not the total size of social gain.
                The dictator's key decision is <strong>how much to produce</strong>, not what price to charge.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Interactive Social Planner
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Move the slider to choose different output levels and observe how social gain changes.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Output Quantity: {quantity} {isOptimal && <span className="text-green-600 font-bold">⭐ OPTIMAL!</span>}
            </label>
            <input
              type="range"
              min="10"
              max="90"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Too Little (Q &lt; Q*)</span>
              <span className="text-green-600 font-semibold">Q* = {equilibriumQ}</span>
              <span>Too Much (Q &gt; Q*)</span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg">
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Consumer Surplus</div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">${cs.toFixed(0)}</div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 p-4 rounded-lg">
            <div className="text-sm text-orange-700 dark:text-orange-300 font-medium">Producer Surplus</div>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">${ps.toFixed(0)}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-4 rounded-lg">
            <div className="text-sm text-purple-700 dark:text-purple-300 font-medium">Social Gain</div>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">${socialGain.toFixed(0)}</div>
          </div>
          <div className={`bg-gradient-to-br p-4 rounded-lg ${
            dwl > 0.5
              ? 'from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30'
              : 'from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30'
          }`}>
            <div className={`text-sm font-medium ${
              dwl > 0.5 ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'
            }`}>
              {dwl > 0.5 ? 'Lost Gain (DWL)' : 'Efficiency'}
            </div>
            <div className={`text-2xl font-bold ${
              dwl > 0.5 ? 'text-red-900 dark:text-red-100' : 'text-emerald-900 dark:text-emerald-100'
            }`}>
              {dwl > 0.5 ? `-$${dwl.toFixed(0)}` : '✓ Max'}
            </div>
          </div>
        </div>

        {/* Efficiency Indicator */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-gray-400">Efficiency</span>
              {quantity > equilibriumQ && (
                <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-0.5 rounded-full font-medium">
                  Over-production
                </span>
              )}
              {quantity < equilibriumQ && (
                <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full font-medium">
                  Under-production
                </span>
              )}
              {isOptimal && (
                <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-medium">
                  Optimal
                </span>
              )}
            </div>
            <span className="text-gray-900 dark:text-gray-100 font-semibold">
              {((socialGain / maxSocialGain) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all ${
                isOptimal
                  ? 'bg-green-600'
                  : quantity > equilibriumQ
                    ? 'bg-red-500'
                    : 'bg-yellow-500'
              }`}
              style={{ width: `${Math.min((socialGain / maxSocialGain) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Social Gain Visualization
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Green area = Consumer Surplus, Orange area = Producer Surplus, Total shaded area = Social Gain
        </p>

        <ResponsiveContainer width="100%" height={450}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity', position: 'insideBottom', offset: -10 }}
              stroke="#6B7280"
              domain={[0, 100]}
            />
            <YAxis
              label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }}
              stroke="#6B7280"
              domain={[0, 120]}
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

            {/* Base: Supply curve level (invisible) */}
            <Area
              type="monotone"
              dataKey="supplyBase"
              stackId="1"
              stroke="none"
              fill="transparent"
              name=""
            />

            {/* Producer Surplus - stacked on supply */}
            <Area
              type="monotone"
              dataKey="ps"
              stackId="1"
              stroke="none"
              fill="#F97316"
              fillOpacity={0.6}
              name="Producer Surplus"
            />

            {/* Consumer Surplus - stacked on PS */}
            <Area
              type="monotone"
              dataKey="cs"
              stackId="1"
              stroke="none"
              fill="#10B981"
              fillOpacity={0.6}
              name="Consumer Surplus"
            />

            {/* Full Demand Curve - extends to the right */}
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              name="Demand (MWTP)"
            />

            {/* Full Supply Curve - extends to the right */}
            <Line
              type="monotone"
              dataKey="supply"
              stroke="#DC2626"
              strokeWidth={3}
              dot={false}
              name="Supply (MC)"
            />

            {/* Market Price Line */}
            <ReferenceLine
              y={marketPrice}
              stroke="#8B5CF6"
              strokeWidth={2}
              strokeDasharray="5 5"
            >
              <Label value={`P* = $${marketPrice.toFixed(0)}`} position="right" fill="#8B5CF6" />
            </ReferenceLine>

            {/* Equilibrium Quantity line */}
            <ReferenceLine
              x={equilibriumQ}
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="5 5"
            >
              <Label value={`Q* = ${equilibriumQ}`} position="top" fill="#10B981" />
            </ReferenceLine>

            {/* Current chosen quantity line */}
            {quantity !== equilibriumQ && (
              <ReferenceLine
                x={quantity}
                stroke="#EF4444"
                strokeWidth={2}
                strokeDasharray="3 3"
              >
                <Label value={`Q = ${quantity}`} position="bottom" fill="#EF4444" />
              </ReferenceLine>
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Analysis */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
            If Q &lt; Q* (Underproduction)
          </h3>
          <ul className="space-y-2 text-red-800 dark:text-red-200 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>MWTP &gt; MC: consumers value additional units more than they cost to produce</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>Mutually beneficial trades are not happening</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>Society could gain more by producing additional units</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span><strong>Result:</strong> Social gain is below maximum potential</span>
            </li>
          </ul>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
            If Q &gt; Q* (Overproduction)
          </h3>
          <ul className="space-y-2 text-red-800 dark:text-red-200 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>MWTP &lt; MC: additional units cost more to produce than consumers value them</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>Resources are being wasted on production that destroys value</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span>Each extra unit beyond Q* shrinks the total pie</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600 dark:text-red-400 mt-1">•</span>
              <span><strong>Result:</strong> Social gain decreases below maximum</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Perfect Competition Result */}
      <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100 mb-3 flex items-center gap-2">
          <Award className="w-5 h-5" />
          Perfect Competition Achieves Social Optimum
        </h3>
        <div className="space-y-3 text-emerald-800 dark:text-emerald-200">
          <p>
            In a <strong>perfectly competitive market</strong>, the equilibrium quantity Q<sup>c</sup> equals the socially optimal output Q*:
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-emerald-300 dark:border-emerald-700">
            <p className="text-center font-mono font-bold text-lg">
              Q<sup>c</sup> = Q* where MWTP = MC
            </p>
          </div>
          <p>
            This means perfect competition <strong>maximizes total social gain</strong> - the competitive outcome is efficient!
            This is a fundamental result in welfare economics (First Fundamental Theorem of Welfare Economics).
          </p>
          <div className="mt-3 p-3 bg-emerald-100 dark:bg-emerald-900/40 rounded">
            <p className="text-sm">
              No other allocation mechanism - not a king, not a planning committee, not a monopolist - can improve upon
              the competitive outcome if the goal is to maximize total social welfare.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialGain;
