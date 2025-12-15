import { useState } from 'react';
import { ComposedChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Line } from 'recharts';
import { TrendingUp } from 'lucide-react';

const ProducerSurplus = () => {
  const [price, setPrice] = useState(60);
  const [minCost, setMinCost] = useState(20);

  // Calculate quantity supplied at current price
  const quantitySupplied = Math.min((price - minCost) / 0.6, 100);

  // Calculate producer surplus (area above MC/Supply curve, below price)
  const actualPS = 0.5 * quantitySupplied * (price - minCost);

  // Generate combined data for the chart
  const generateCombinedData = () => {
    const combinedData = [];
    for (let q = 0; q <= 100; q += 2) {
      const mc = minCost + (q * 0.6); // MC increases with quantity
      const psValue = q <= quantitySupplied ? (price - mc) : 0;

      combinedData.push({
        quantity: q,
        mc: mc,                        // Full supply/MC curve
        price: price,                  // Price line
        ps: psValue > 0 ? psValue : 0, // Producer surplus height
        mcBase: q <= quantitySupplied ? mc : null,  // Base for PS area
      });
    }
    return combinedData;
  };

  const chartData = generateCombinedData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-orange-600 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Producer Surplus
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Producer surplus measures the benefit producers receive from selling goods at prices above their minimum acceptable price.
              It represents the net revenue above the minimum cost needed to bring output to market.
            </p>
          </div>
        </div>
      </div>

      {/* Key Concept */}
      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Definition
        </h3>
        <p className="text-blue-800 dark:text-blue-200 mb-4">
          <strong>Producer Surplus (PS)</strong> = Total Revenue - Minimum Cost to Produce
        </p>
        <p className="text-blue-800 dark:text-blue-200">
          PS = (Market Price) - (Marginal Cost for each unit)
        </p>
        <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border border-blue-300 dark:border-blue-700">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Key Insight:</strong> The supply curve represents the sum of all firms' marginal cost curves.
            For a competitive industry, each firm produces where P = MC, so the market supply is the horizontal sum of all MC curves.
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Interactive Controls
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Market Price: ${price}
            </label>
            <input
              type="range"
              min="25"
              max="100"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Minimum Cost (MC intercept): ${minCost}
            </label>
            <input
              type="range"
              min="10"
              max="40"
              value={minCost}
              onChange={(e) => setMinCost(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-4 rounded-lg">
            <div className="text-sm text-blue-700 dark:text-blue-300 font-medium">Market Price</div>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">${price.toFixed(2)}</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg">
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Quantity Supplied</div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{quantitySupplied.toFixed(1)}</div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 p-4 rounded-lg">
            <div className="text-sm text-orange-700 dark:text-orange-300 font-medium">Producer Surplus</div>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">${actualPS.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Producer Surplus Visualization
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          The shaded orange area represents producer surplus - the difference between what producers receive (market price)
          and their marginal cost of production (supply curve).
        </p>

        <ResponsiveContainer width="100%" height={400}>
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

            {/* Base area at MC level (invisible, just for stacking) */}
            <Area
              type="monotone"
              dataKey="mcBase"
              stackId="1"
              stroke="none"
              fill="transparent"
              name=""
            />

            {/* Producer Surplus Area - stacked on top of mcBase */}
            <Area
              type="monotone"
              dataKey="ps"
              stackId="1"
              stroke="none"
              fill="#F97316"
              fillOpacity={0.6}
              name="Producer Surplus"
            />

            {/* Full Supply Curve (MC) - extends all the way to the right */}
            <Line
              type="monotone"
              dataKey="mc"
              stroke="#DC2626"
              strokeWidth={3}
              dot={false}
              name="Supply (MC)"
            />

            {/* Market Price Line */}
            <ReferenceLine
              y={price}
              stroke="#3B82F6"
              strokeWidth={2}
              strokeDasharray="5 5"
            >
              <Label value={`Market Price: $${price}`} position="right" fill="#3B82F6" />
            </ReferenceLine>

            {/* Vertical line at quantity supplied */}
            <ReferenceLine
              x={quantitySupplied}
              stroke="#F97316"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`Q = ${quantitySupplied.toFixed(1)}`} position="top" fill="#F97316" />
            </ReferenceLine>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Economic Meaning */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
          Economic Meaning
        </h3>
        <ul className="space-y-2 text-amber-800 dark:text-amber-200">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>For each unit produced, the firm receives the market price P but only needs to cover MC</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>The difference (P - MC) for each unit is the producer's gain or "rent"</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>Marginal cost rises due to <strong>diminishing marginal returns</strong> - as more is produced, each additional unit becomes costlier</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>Higher prices increase producer surplus and incentivize greater production</span>
          </li>
        </ul>
      </div>

      {/* Supply Curve Construction */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-lg border border-indigo-200 dark:border-indigo-800">
        <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-3">
          Why the Supply Curve Equals Marginal Cost
        </h3>
        <div className="space-y-3 text-indigo-800 dark:text-indigo-200">
          <p>
            In a <strong>competitive market</strong>, each firm is a price-taker and maximizes profit by producing where:
          </p>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-indigo-300 dark:border-indigo-700">
            <p className="text-center font-mono font-bold text-lg">P = MC</p>
          </div>
          <p>
            This means at any given price, firms collectively supply the quantity where their marginal cost equals that price.
            Therefore, the <strong>market supply curve is the horizontal sum of all firms' MC curves</strong>.
          </p>
          <div className="mt-3 p-3 bg-indigo-100 dark:bg-indigo-900/40 rounded">
            <p className="text-sm">
              <strong>Example:</strong> If the market price is $60, firms will produce up to the point where their MC = $60.
              Any unit with MC &lt; $60 generates positive surplus; any unit with MC &gt; $60 would reduce profit.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Producer Surplus vs Consumer Surplus
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-green-300 dark:border-green-700">
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Consumer Surplus</h4>
            <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>• Benefit to buyers</li>
              <li>• Area <strong>below</strong> demand, <strong>above</strong> price</li>
              <li>• WTP - Price</li>
              <li>• Increases when price falls</li>
            </ul>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-orange-300 dark:border-orange-700">
            <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Producer Surplus</h4>
            <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <li>• Benefit to sellers</li>
              <li>• Area <strong>above</strong> supply, <strong>below</strong> price</li>
              <li>• Price - MC</li>
              <li>• Increases when price rises</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProducerSurplus;
