import { useState } from 'react';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Legend, Area } from 'recharts';
import { Rocket, Zap, TrendingUp, TrendingDown } from 'lucide-react';

const NewProductPricing = () => {
  const [demandIntercept, setDemandIntercept] = useState(120);
  const [demandSlope, setDemandSlope] = useState(1.5);
  const [marginalCost, setMarginalCost] = useState(20);

  // Demand: P = a - bQ
  const demandPrice = (q: number) => demandIntercept - demandSlope * q;

  // MR: MR = a - 2bQ (twice the slope of demand)
  const marginalRevenue = (q: number) => demandIntercept - 2 * demandSlope * q;

  // Find optimal quantity: MR = MC
  const qOptimal = (demandIntercept - marginalCost) / (2 * demandSlope);
  const pOptimal = demandPrice(qOptimal);

  // Calculate profit
  const totalRevenue = pOptimal * qOptimal;
  const totalCost = marginalCost * qOptimal;
  const profit = totalRevenue - totalCost;

  // Generate chart data
  const generateChartData = () => {
    const data: {
      quantity: number;
      demand: number | null;
      mr: number | null;
      mc: number;
      profitBase: number | null;
      profitHeight: number | null;
    }[] = [];

    const maxQ = demandIntercept / demandSlope + 5;
    const profitHeight = pOptimal - marginalCost;

    for (let q = 0; q <= maxQ; q += 0.5) {
      const demandVal = demandPrice(q);
      const mrVal = marginalRevenue(q);
      const isInProfitZone = q <= qOptimal && q >= 0;

      data.push({
        quantity: q,
        demand: demandVal >= 0 ? demandVal : null,
        mr: mrVal >= -20 ? mrVal : null,
        mc: marginalCost,
        profitBase: isInProfitZone ? marginalCost : null,
        profitHeight: isInProfitZone ? profitHeight : null,
      });
    }

    return data;
  };

  const chartData = generateChartData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900/20 to-violet-900/20 p-6 rounded-lg border border-indigo-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-600 rounded-lg">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              New Product Pricing: Being the Price Maker
            </h2>
            <p className="text-gray-300 leading-relaxed">
              When a company launches a <strong>new, unique product</strong>, there is no existing market price.
              The firm becomes a <strong>price maker</strong> (monopolist) and must determine the optimal price itself.
            </p>
          </div>
        </div>
      </div>

      {/* Price Taker vs Price Maker Comparison */}
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          Price Taker vs Price Maker
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-900/20 p-5 rounded-lg border border-green-700">
            <h4 className="font-bold text-green-400 mb-3">Price Taker (Perfect Competition)</h4>
            <ul className="space-y-2 text-green-200 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Market sets the price</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Horizontal demand curve: P = MR</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Firm chooses only quantity</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Example: Wheat farmer</span>
              </li>
            </ul>
          </div>
          <div className="bg-indigo-900/20 p-5 rounded-lg border border-indigo-700">
            <h4 className="font-bold text-indigo-400 mb-3">Price Maker (Monopolist)</h4>
            <ul className="space-y-2 text-indigo-200 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>Firm sets the price</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>Downward-sloping demand: P &gt; MR</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>Firm chooses price OR quantity</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>Example: Apple iPhone launch</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* How to Find Optimal Price */}
      <div className="bg-violet-900/20 p-6 rounded-lg border border-violet-800">
        <h3 className="text-lg font-semibold text-violet-100 mb-4">
          Finding the Optimal Price for a New Product
        </h3>
        <div className="space-y-4">
          <div className="bg-slate-800 p-4 rounded border border-violet-700">
            <p className="font-semibold text-violet-300 mb-2">Step 1: Estimate the Demand Curve</p>
            <p className="text-violet-200 text-sm">
              Research how much consumers are willing to pay at different quantities.
              Express as P = a - bQ (linear demand).
            </p>
          </div>
          <div className="bg-slate-800 p-4 rounded border border-violet-700">
            <p className="font-semibold text-violet-300 mb-2">Step 2: Derive the MR Curve</p>
            <p className="text-violet-200 text-sm">
              For linear demand P = a - bQ, marginal revenue is <strong>MR = a - 2bQ</strong>.
              The MR curve has the same intercept but <strong>twice the slope</strong>.
            </p>
          </div>
          <div className="bg-slate-800 p-4 rounded border border-violet-700">
            <p className="font-semibold text-violet-300 mb-2">Step 3: Find Q* where MR = MC</p>
            <p className="text-violet-200 text-sm">
              Set MR = MC and solve for quantity: a - 2bQ = MC → <strong>Q* = (a - MC) / 2b</strong>
            </p>
          </div>
          <div className="bg-slate-800 p-4 rounded border-2 border-violet-500">
            <p className="font-semibold text-violet-300 mb-2">Step 4: Set P* from Demand Curve</p>
            <p className="text-violet-200 text-sm">
              Plug Q* into the demand curve to find the optimal price:
              <strong> P* = a - bQ*</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">
          Interactive Price Optimizer
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          Adjust market conditions to see how the optimal price changes
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-300">
                Max Willingness to Pay (a)
              </label>
              <span className="text-sm font-bold text-indigo-400">${demandIntercept}</span>
            </div>
            <input
              type="range"
              min="80"
              max="200"
              value={demandIntercept}
              onChange={(e) => setDemandIntercept(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">Higher = stronger demand</p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-300">
                Price Sensitivity (b)
              </label>
              <span className="text-sm font-bold text-indigo-400">{demandSlope.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={demandSlope}
              onChange={(e) => setDemandSlope(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">Higher = more elastic demand</p>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-gray-300">
                Marginal Cost (MC)
              </label>
              <span className="text-sm font-bold text-orange-400">${marginalCost}</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              value={marginalCost}
              onChange={(e) => setMarginalCost(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500 mt-1">Cost to produce one unit</p>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-indigo-900/30 p-4 rounded-lg border border-indigo-700">
            <div className="text-sm text-indigo-300 font-medium">Optimal Q*</div>
            <div className="text-2xl font-bold text-indigo-100">{qOptimal.toFixed(1)}</div>
          </div>
          <div className="bg-indigo-900/30 p-4 rounded-lg border border-indigo-700">
            <div className="text-sm text-indigo-300 font-medium">Optimal P*</div>
            <div className="text-2xl font-bold text-indigo-100">${pOptimal.toFixed(2)}</div>
          </div>
          <div className="bg-green-900/30 p-4 rounded-lg border border-green-700">
            <div className="text-sm text-green-300 font-medium">Total Revenue</div>
            <div className="text-2xl font-bold text-green-100">${totalRevenue.toFixed(0)}</div>
          </div>
          <div className="bg-purple-900/30 p-4 rounded-lg border border-purple-700">
            <div className="text-sm text-purple-300 font-medium">Profit</div>
            <div className="text-2xl font-bold text-purple-100">${profit.toFixed(0)}</div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-900 rounded-lg border border-slate-600">
          <p className="text-sm text-gray-300 font-mono">
            Demand: P = {demandIntercept} - {demandSlope}Q | MR = {demandIntercept} - {(2 * demandSlope).toFixed(1)}Q | MC = {marginalCost}
          </p>
          <p className="text-sm text-gray-400 mt-2">
            At MR = MC: {demandIntercept} - {(2 * demandSlope).toFixed(1)}Q = {marginalCost} → Q* = {qOptimal.toFixed(1)} → P* = ${pOptimal.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">
          Price Maker Optimization Graph
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          The firm finds Q* where MR = MC, then sets P* from the demand curve at that quantity.
        </p>

        <ResponsiveContainer width="100%" height={450}>
          <ComposedChart data={chartData} margin={{ top: 20, right: 60, left: 60, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis
              dataKey="quantity"
              label={{ value: 'Quantity (Q)', position: 'insideBottom', offset: -10, fill: '#9CA3AF' }}
              stroke="#6B7280"
            />
            <YAxis
              label={{ value: 'Price / Cost ($)', angle: -90, position: 'insideLeft', fill: '#9CA3AF' }}
              stroke="#6B7280"
              domain={[0, 'auto']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem',
                color: '#F3F4F6'
              }}
              formatter={(value: number) => value !== null ? `$${value.toFixed(2)}` : 'N/A'}
            />
            <Legend />

            {/* Profit Area */}
            <defs>
              <linearGradient id="newProductProfitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.2} />
              </linearGradient>
            </defs>

            <Area
              type="monotone"
              dataKey="profitBase"
              stackId="profit"
              stroke="none"
              fill="transparent"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="profitHeight"
              stackId="profit"
              stroke="none"
              fill="url(#newProductProfitGradient)"
              name="Profit"
              isAnimationActive={false}
            />

            {/* MC Line */}
            <Line
              type="monotone"
              dataKey="mc"
              stroke="#F97316"
              strokeWidth={3}
              dot={false}
              name="MC (Marginal Cost)"
            />

            {/* Demand Curve */}
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              name="Demand (P = a - bQ)"
            />

            {/* MR Curve */}
            <Line
              type="monotone"
              dataKey="mr"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={false}
              name="MR (= a - 2bQ)"
              strokeDasharray="5 5"
            />

            {/* Optimal Q vertical line */}
            <ReferenceLine x={qOptimal} stroke="#10B981" strokeWidth={2} strokeDasharray="3 3">
              <Label value={`Q* = ${qOptimal.toFixed(1)}`} position="insideBottomRight" fill="#10B981" fontWeight="bold" />
            </ReferenceLine>

            {/* Optimal P horizontal line */}
            <ReferenceLine y={pOptimal} stroke="#3B82F6" strokeWidth={2} strokeDasharray="3 3">
              <Label value={`P* = $${pOptimal.toFixed(0)}`} position="insideTopLeft" fill="#3B82F6" fontWeight="bold" />
            </ReferenceLine>
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <div className="bg-indigo-900/20 p-3 rounded border border-indigo-700">
            <p className="text-sm text-indigo-200">
              <strong>Step 1:</strong> Find Q* where MR = MC (purple dashed line intersects orange line)
            </p>
          </div>
          <div className="bg-blue-900/20 p-3 rounded border border-blue-700">
            <p className="text-sm text-blue-200">
              <strong>Step 2:</strong> Read P* from demand curve at Q* (blue line at Q*)
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Strategies */}
      <div className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 p-6 rounded-lg border border-amber-800">
        <h3 className="text-lg font-semibold text-amber-100 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          New Product Pricing Strategies
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800 p-5 rounded-lg border border-amber-700">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-amber-300">Price Skimming</h4>
            </div>
            <p className="text-amber-200 text-sm mb-3">
              Start with a <strong>high price</strong>, then gradually lower it over time to capture
              different customer segments.
            </p>
            <div className="bg-amber-900/30 p-3 rounded">
              <p className="text-xs text-amber-300 font-semibold mb-1">Best for:</p>
              <ul className="text-xs text-amber-200 space-y-1">
                <li>• Innovative products with high R&D costs</li>
                <li>• Products with inelastic early adopters</li>
                <li>• Limited initial production capacity</li>
              </ul>
            </div>
            <p className="text-xs text-amber-400 mt-3">
              Example: Apple iPhone launches at premium price, then reduces over time
            </p>
          </div>

          <div className="bg-slate-800 p-5 rounded-lg border border-teal-700">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-teal-400" />
              <h4 className="font-bold text-teal-300">Penetration Pricing</h4>
            </div>
            <p className="text-teal-200 text-sm mb-3">
              Start with a <strong>low price</strong> to quickly gain market share, then potentially
              raise prices once established.
            </p>
            <div className="bg-teal-900/30 p-3 rounded">
              <p className="text-xs text-teal-300 font-semibold mb-1">Best for:</p>
              <ul className="text-xs text-teal-200 space-y-1">
                <li>• Markets with network effects</li>
                <li>• When scale economies are significant</li>
                <li>• To deter potential competitors</li>
              </ul>
            </div>
            <p className="text-xs text-teal-400 mt-3">
              Example: Netflix entering new markets with low subscription prices
            </p>
          </div>
        </div>

        <div className="mt-6 bg-slate-800 p-5 rounded-lg border border-purple-700">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-purple-400" />
            <h4 className="font-bold text-purple-300">Value-Based Pricing</h4>
          </div>
          <p className="text-purple-200 text-sm mb-3">
            Set price based on the <strong>perceived value</strong> to customers rather than costs.
            This requires deep understanding of customer willingness to pay.
          </p>
          <p className="text-xs text-purple-400">
            Example: Software priced based on ROI it delivers to businesses, not development cost
          </p>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-gradient-to-r from-emerald-900/20 to-green-900/20 p-6 rounded-lg border border-emerald-800">
        <h3 className="text-lg font-semibold text-emerald-100 mb-4">
          Key Insights for Price Makers
        </h3>
        <div className="space-y-3 text-emerald-200 text-sm">
          <div className="flex items-start gap-3">
            <span className="text-emerald-500 font-bold">1.</span>
            <p><strong>MR = MC still applies:</strong> Even as a price maker, profit maximization requires producing where marginal revenue equals marginal cost.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-500 font-bold">2.</span>
            <p><strong>P &gt; MC always:</strong> Price makers always charge above marginal cost. The markup depends on demand elasticity.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-500 font-bold">3.</span>
            <p><strong>Demand estimation is critical:</strong> The accuracy of your pricing depends on understanding how much customers will pay.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-500 font-bold">4.</span>
            <p><strong>Elasticity matters:</strong> More elastic demand → lower optimal price. Less elastic → higher optimal price.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-emerald-500 font-bold">5.</span>
            <p><strong>First-mover advantage:</strong> Being first allows you to set the market price, but competitors will eventually enter.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProductPricing;
