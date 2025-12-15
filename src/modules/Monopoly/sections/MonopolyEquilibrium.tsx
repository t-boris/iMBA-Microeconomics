import { useState } from 'react';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Legend, Area } from 'recharts';
import { AlertCircle, TrendingDown } from 'lucide-react';

const MonopolyEquilibrium = () => {
  const [demandIntercept, setDemandIntercept] = useState(100);
  const [demandSlope, setDemandSlope] = useState(1);
  const mcIntercept = 10;
  const [mcSlope, setMcSlope] = useState(1.2);
  const [fixedCostControl, setFixedCostControl] = useState(600);

  // Demand: P = a - bQ
  const demandPrice = (q: number) => demandIntercept - demandSlope * q;

  // MR: MR = a - 2bQ (EXACTLY twice the slope of demand)
  const marginalRevenue = (q: number) => demandIntercept - 2 * demandSlope * q;

  // MC: Curved upward (not linear) - more realistic
  // MC = c + dQ + eQ^2 for upward curvature
  const marginalCost = (q: number) => mcIntercept + mcSlope * q + 0.02 * q * q;

  // Find monopoly equilibrium: MR = MC (numerical solution since MC is quadratic)
  const findMonopolyEquilibrium = () => {
    for (let q = 1; q <= 100; q += 0.1) {
      const mr = marginalRevenue(q);
      const mc = marginalCost(q);
      if (Math.abs(mr - mc) < 0.5) {
        return q;
      }
    }
    return 30; // fallback
  };

  const qMonopoly = findMonopolyEquilibrium();
  const pMonopoly = demandPrice(qMonopoly);

  // Find competitive equilibrium: P = MC (demand intersects MC)
  const findCompetitiveEquilibrium = () => {
    for (let q = 1; q <= 100; q += 0.1) {
      const demand = demandPrice(q);
      const mc = marginalCost(q);
      if (Math.abs(demand - mc) < 0.5) {
        return q;
      }
    }
    return 40; // fallback
  };

  const qCompetitive = findCompetitiveEquilibrium();
  const pCompetitive = demandPrice(qCompetitive);

  // Calculate ATC using controllable fixed cost
  const atc = (q: number) => {
    if (q === 0) return Infinity;
    // Total cost = FC + integral of MC
    // MC = mcIntercept + mcSlope*Q + 0.02Q²
    // TVC = ∫MC dQ = mcIntercept*Q + 0.6*mcSlope*Q² + 0.00667Q³
    const totalVariableCost = mcIntercept * q + 0.6 * mcSlope * q * q + 0.00667 * q * q * q;
    const totalCost = fixedCostControl + totalVariableCost;
    return totalCost / q;
  };

  const atcAtMonopoly = atc(qMonopoly);
  const monopolyProfit = qMonopoly * (pMonopoly - atcAtMonopoly);

  // Merge profit rectangle into main chart data
  // ONLY generate data within the zoom range [0, 50]
  const generateCombinedData = () => {
    const data: {
      quantity: number;
      demand: number;
      mr: number;
      mc: number;
      atc: number | null;
      profitBase: number | null;
      profitHeight: number | null;
    }[] = [];
    const profitHeight = pMonopoly - atcAtMonopoly;
    const pointsSet = new Set<number>();

    // Add all regular points with step 0.5
    for (let q = 0; q <= 50; q += 0.5) {
      pointsSet.add(q);
    }

    // IMPORTANT: Add exact Q*M point for perfect alignment
    pointsSet.add(qMonopoly);

    // Sort all points
    const sortedPoints = Array.from(pointsSet).sort((a, b) => a - b);

    // Generate data for each point
    sortedPoints.forEach(q => {
      const isInProfitZone = q <= qMonopoly;
      const atcValue = atc(q);

      data.push({
        quantity: q,
        demand: demandPrice(q),
        mr: marginalRevenue(q),
        mc: marginalCost(q),
        atc: atcValue > 90 ? null : atcValue, // Don't show ATC above 90
        // Profit rectangle components (stacked)
        profitBase: isInProfitZone ? atcAtMonopoly : null,
        profitHeight: isInProfitZone ? profitHeight : null,
      });
    });

    return data;
  };

  const chartData = generateCombinedData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 rounded-lg">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Monopoly Equilibrium
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              A monopoly is the sole supplier in a market with no threat of entry. Unlike competitive firms that are price-takers,
              monopolists have <strong>market power</strong> - the ability to choose their own price.
            </p>
          </div>
        </div>
      </div>

      {/* Definition */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          What is a Monopoly?
        </h3>
        <div className="space-y-3 text-blue-800 dark:text-blue-200">
          <p>
            <strong>Monopoly:</strong> A market structure with a single seller and no threat of entry by competitors.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-300 dark:border-blue-700">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Natural Monopoly</h4>
              <p className="text-sm">Economies of scale so large that one firm can supply the entire market cheaper than multiple firms (e.g., water utilities)</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-300 dark:border-blue-700">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Patent Protection</h4>
              <p className="text-sm">Government grants exclusive rights to sell an innovation for a limited time (e.g., pharmaceutical drugs)</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-blue-300 dark:border-blue-700">
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Resource Control</h4>
              <p className="text-sm">A firm controls a key resource needed for production (e.g., ALCOA and bauxite)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Profit Maximization Rule */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
          Monopoly Profit Maximization Rule
        </h3>
        <div className="bg-white dark:bg-gray-800 p-6 rounded border border-purple-300 dark:border-purple-700 mb-4">
          <p className="text-center font-mono font-bold text-2xl text-purple-900 dark:text-purple-100">
            MR = MC
          </p>
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
            Marginal Revenue = Marginal Cost
          </p>
        </div>
        <div className="space-y-3 text-purple-800 dark:text-purple-200">
          <p>
            The monopolist chooses quantity Q where MR = MC, then sets price according to the demand curve at that quantity.
          </p>
          <div className="bg-purple-100 dark:bg-purple-900/40 p-4 rounded">
            <p className="text-sm font-semibold mb-2">Key Difference from Competition:</p>
            <ul className="space-y-1 text-sm">
              <li>• <strong>Perfect Competition:</strong> P = MC (price equals marginal cost)</li>
              <li>• <strong>Monopoly:</strong> P &gt; MC (price exceeds marginal cost)</li>
              <li>• This means monopolies produce <strong>less</strong> and charge <strong>more</strong> than the competitive level</li>
            </ul>
          </div>
        </div>
      </div>

      {/* MR Derivation */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
          <TrendingDown className="w-5 h-5" />
          Marginal Revenue: Mathematical Derivation
        </h3>
        <div className="space-y-4 text-amber-800 dark:text-amber-200">
          <div className="bg-white dark:bg-gray-800 p-5 rounded border border-amber-300 dark:border-amber-700">
            <p className="font-semibold mb-3 text-amber-900 dark:text-amber-100">Step 1: Define Marginal Revenue</p>
            <div className="space-y-2 text-sm font-mono bg-amber-50 dark:bg-amber-900/20 p-3 rounded">
              <p>MR = dTR/dQ</p>
              <p className="text-xs font-sans text-amber-700 dark:text-amber-300">Marginal Revenue is the derivative of Total Revenue with respect to Quantity</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded border border-amber-300 dark:border-amber-700">
            <p className="font-semibold mb-3 text-amber-900 dark:text-amber-100">Step 2: Express Total Revenue</p>
            <div className="space-y-2 text-sm font-mono bg-amber-50 dark:bg-amber-900/20 p-3 rounded">
              <p>TR = P × Q</p>
              <p className="text-xs font-sans text-amber-700 dark:text-amber-300">Total Revenue equals Price times Quantity</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded border border-amber-300 dark:border-amber-700">
            <p className="font-semibold mb-3 text-amber-900 dark:text-amber-100">Step 3: Substitute Demand Function</p>
            <div className="space-y-2 text-sm font-mono bg-amber-50 dark:bg-amber-900/20 p-3 rounded">
              <p>If P = a - bQ (linear demand)</p>
              <p>Then TR = (a - bQ) × Q</p>
              <p>TR = aQ - bQ²</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded border-2 border-amber-500 dark:border-amber-600">
            <p className="font-semibold mb-3 text-amber-900 dark:text-amber-100">Step 4: Take the Derivative</p>
            <div className="space-y-2 text-sm font-mono bg-amber-50 dark:bg-amber-900/20 p-3 rounded">
              <p>MR = d(aQ - bQ²)/dQ</p>
              <p>MR = a - 2bQ</p>
              <p className="mt-3 pt-3 border-t border-amber-300 dark:border-amber-700 font-bold text-base text-amber-900 dark:text-amber-100">
                ✓ MR = a - 2bQ
              </p>
              <p className="text-xs font-sans text-amber-700 dark:text-amber-300 mt-2">
                Same intercept (a), but slope is <strong>2b</strong> — exactly <strong>TWICE</strong> the demand slope (b)!
              </p>
            </div>
          </div>

          <div className="bg-indigo-100 dark:bg-indigo-900/40 p-4 rounded mt-4">
            <p className="font-semibold mb-2 text-indigo-900 dark:text-indigo-100">Why MR &lt; P for Monopolist:</p>
            <p className="text-sm text-indigo-800 dark:text-indigo-200">
              To sell one more unit, the monopolist must lower price for <strong>ALL</strong> units. The gain from the new unit is offset by revenue lost on previous units, making MR &lt; P.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
            <p className="text-sm font-semibold mb-2">Numerical Example:</p>
            <ul className="space-y-1 text-sm">
              <li>• At price $100, sell 50 units → Revenue = $5,000</li>
              <li>• To sell 51 units, must lower price to $99 → Revenue = $5,049</li>
              <li>• MR = $5,049 - $5,000 = $49</li>
              <li>• Gain $99 from new buyer, lose $1×50 = $50 on existing sales</li>
              <li>• <strong>MR = $49 &lt; P = $99</strong> ✓</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Interactive Market Simulator
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Adjust market parameters to see how they affect monopoly pricing, output, and profit
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Market Demand Controls */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 border-b pb-2">📊 Market Demand</h4>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Consumer Willingness to Pay
                </label>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">${demandIntercept}</span>
              </div>
              <input
                type="range"
                min="80"
                max="150"
                value={demandIntercept}
                onChange={(e) => setDemandIntercept(Number(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer dark:bg-blue-700"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Higher = consumers value product more (demand shifts up)
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Price Sensitivity (Demand Slope)
                </label>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{demandSlope.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={demandSlope}
                onChange={(e) => setDemandSlope(Number(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer dark:bg-blue-700"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Higher = more elastic demand (steeper curve, more price-sensitive)
              </p>
            </div>
          </div>

          {/* Cost Structure Controls */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200 border-b pb-2">🏭 Cost Structure</h4>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Fixed Costs (Overhead)
                </label>
                <span className="text-sm font-bold text-orange-600 dark:text-orange-400">${fixedCostControl}</span>
              </div>
              <input
                type="range"
                min="200"
                max="1000"
                step="50"
                value={fixedCostControl}
                onChange={(e) => setFixedCostControl(Number(e.target.value))}
                className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer dark:bg-orange-700"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Higher = more overhead (raises ATC, may reduce profit)
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Variable Cost Growth Rate
                </label>
                <span className="text-sm font-bold text-orange-600 dark:text-orange-400">{mcSlope.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={mcSlope}
                onChange={(e) => setMcSlope(Number(e.target.value))}
                className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer dark:bg-orange-700"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Higher = costs rise faster with output (steeper MC curve)
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 p-4 rounded-lg">
            <div className="text-sm text-red-700 dark:text-red-300 font-medium">Monopoly Q</div>
            <div className="text-2xl font-bold text-red-900 dark:text-red-100">{qMonopoly.toFixed(1)}</div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 p-4 rounded-lg">
            <div className="text-sm text-red-700 dark:text-red-300 font-medium">Monopoly P</div>
            <div className="text-2xl font-bold text-red-900 dark:text-red-100">${pMonopoly.toFixed(1)}</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg">
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Competitive Q</div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{qCompetitive.toFixed(1)}</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg">
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Competitive P</div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">${pCompetitive.toFixed(1)}</div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700">
          <div className="text-sm text-purple-700 dark:text-purple-300 font-medium mb-2">Monopoly Profit</div>
          <div className="text-3xl font-bold text-purple-900 dark:text-purple-100">${monopolyProfit.toFixed(2)}</div>
          <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">
            Profit = Q × (P - ATC) = {qMonopoly.toFixed(1)} × (${pMonopoly.toFixed(1)} - ${atcAtMonopoly.toFixed(1)})
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Monopoly Equilibrium Graph (Zoomed: Q=0-50, P=0-90)
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          The monopolist produces where MR = MC, then charges the price consumers are willing to pay at that quantity (from the demand curve).
        </p>

        <ResponsiveContainer width="100%" height={550}>
          <ComposedChart data={chartData} margin={{ top: 30, right: 80, left: 80, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (Q)', position: 'insideBottom', offset: -10 }}
              stroke="#6B7280"
              domain={[0, 50]}
              type="number"
              allowDataOverflow={false}
              scale="linear"
            />
            <YAxis
              label={{ value: 'Price / Cost ($)', angle: -90, position: 'insideLeft' }}
              stroke="#6B7280"
              domain={[0, 90]}
              type="number"
              allowDataOverflow={false}
              scale="linear"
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

            {/* Profit Rectangle - Base (transparent) */}
            <Area
              type="monotone"
              dataKey="profitBase"
              stackId="profit"
              stroke="none"
              fill="transparent"
              isAnimationActive={false}
            />

            {/* Profit Rectangle - Visible part (from ATC to P_M) */}
            <Area
              type="monotone"
              dataKey="profitHeight"
              stackId="profit"
              stroke="none"
              fill="url(#profitGradient)"
              fillOpacity={0.4}
              name="Monopoly Profit (π)"
              isAnimationActive={false}
            />

            {/* Define gradient for profit area */}
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A855F7" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#A855F7" stopOpacity={0.3} />
              </linearGradient>
            </defs>

            {/* MC Curve */}
            <Line
              type="monotone"
              dataKey="mc"
              stroke="#DC2626"
              strokeWidth={3}
              dot={false}
              name="MC (Marginal Cost)"
            />

            {/* ATC Curve */}
            <Line
              type="monotone"
              dataKey="atc"
              stroke="#F59E0B"
              strokeWidth={2.5}
              dot={false}
              name="ATC (Average Total Cost)"
            />

            {/* Demand Curve */}
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              name="Demand (D)"
            />

            {/* MR Curve */}
            <Line
              type="monotone"
              dataKey="mr"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={false}
              name="MR (Marginal Revenue)"
              strokeDasharray="5 5"
            />

            {/* Monopoly Quantity vertical line */}
            <ReferenceLine
              x={qMonopoly}
              stroke="#6B7280"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label
                value={`Q*_M = ${qMonopoly.toFixed(1)}`}
                position="insideBottomRight"
                fill="#DC2626"
                fontWeight="bold"
                offset={10}
              />
            </ReferenceLine>

            {/* Monopoly Price horizontal line */}
            <ReferenceLine
              y={pMonopoly}
              stroke="#6B7280"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label
                value={`P_M = $${pMonopoly.toFixed(1)}`}
                position="insideTopLeft"
                fill="#3B82F6"
                fontWeight="bold"
                offset={10}
              />
            </ReferenceLine>

            {/* ATC at Monopoly Quantity horizontal line */}
            <ReferenceLine
              y={atcAtMonopoly}
              stroke="#F59E0B"
              strokeWidth={1.5}
              strokeDasharray="3 3"
            >
              <Label
                value={`ATC = $${atcAtMonopoly.toFixed(1)}`}
                position="insideBottomLeft"
                fill="#F59E0B"
                fontWeight="bold"
                offset={10}
              />
            </ReferenceLine>
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-700">
            <p className="text-sm text-red-800 dark:text-red-200">
              <strong>Monopoly Equilibrium:</strong> MR = MC at Q = {qMonopoly.toFixed(1)}, then price is read from demand curve at P = ${pMonopoly.toFixed(1)}
            </p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded border border-green-200 dark:border-green-700">
            <p className="text-sm text-green-800 dark:text-green-200">
              <strong>Competitive Equilibrium:</strong> P = MC (demand intersects supply) at Q = {qCompetitive.toFixed(1)}, P = ${pCompetitive.toFixed(1)}
            </p>
          </div>
        </div>

        {/* Profit Rectangle Explanation */}
        <div className="mt-6 bg-purple-50 dark:bg-purple-900/20 p-5 rounded-lg border border-purple-200 dark:border-purple-800">
          <h4 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
            Understanding the Profit Rectangle
          </h4>
          <div className="space-y-3 text-purple-800 dark:text-purple-200">
            <p>
              The <strong className="text-purple-900 dark:text-purple-100">shaded purple rectangle</strong> represents the monopolist's economic profit:
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-purple-300 dark:border-purple-700">
              <div className="space-y-2">
                <p className="font-semibold text-purple-900 dark:text-purple-100">Profit Calculation:</p>
                <div className="font-mono text-sm space-y-1">
                  <p>Profit = Quantity × (Price - Average Total Cost)</p>
                  <p className="text-purple-700 dark:text-purple-300">Profit = Q_M × (P_M - ATC)</p>
                  <p className="text-purple-700 dark:text-purple-300">Profit = {qMonopoly.toFixed(1)} × (${pMonopoly.toFixed(1)} - ${atcAtMonopoly.toFixed(1)})</p>
                  <p className="text-xl font-bold text-purple-900 dark:text-purple-100 mt-2">Profit = ${monopolyProfit.toFixed(2)}</p>
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3 mt-3">
              <div className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded">
                <p className="text-sm font-semibold mb-1">Rectangle Width:</p>
                <p className="text-sm">Q_M = {qMonopoly.toFixed(1)} units (monopoly output)</p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded">
                <p className="text-sm font-semibold mb-1">Rectangle Height:</p>
                <p className="text-sm">(P_M - ATC) = ${pMonopoly.toFixed(1)} - ${atcAtMonopoly.toFixed(1)} = ${(pMonopoly - atcAtMonopoly).toFixed(1)} per unit</p>
              </div>
            </div>
            <div className="mt-3 p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded">
              <p className="text-sm text-indigo-900 dark:text-indigo-100">
                <strong>Key Points on the Graph:</strong>
              </p>
              <ul className="text-sm space-y-1 mt-2">
                <li>• <strong>Top of rectangle:</strong> P_M (${pMonopoly.toFixed(1)}) - where Q_M intersects the Demand curve</li>
                <li>• <strong>Bottom of rectangle:</strong> ATC (${atcAtMonopoly.toFixed(1)}) - average cost at Q_M</li>
                <li>• <strong>Left edge:</strong> Q = 0</li>
                <li>• <strong>Right edge:</strong> Q = Q_M ({qMonopoly.toFixed(1)}) - where MR = MC</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Market Structure Continuum */}
      <div className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Market Structure Continuum
        </h3>
        <div className="flex items-center justify-between mb-2">
          <div className="text-center">
            <div className="w-4 h-4 rounded-full bg-red-600 mx-auto mb-1"></div>
            <p className="text-sm font-semibold">Monopoly</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">(1 firm)</p>
          </div>
          <div className="flex-1 h-2 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 mx-4 rounded"></div>
          <div className="text-center">
            <div className="w-4 h-4 rounded-full bg-green-600 mx-auto mb-1"></div>
            <p className="text-sm font-semibold">Perfect Competition</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">(Many firms)</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center mt-3">
          Between these extremes lies <strong>oligopoly</strong> (few firms competing)
        </p>
      </div>
    </div>
  );
};

export default MonopolyEquilibrium;
