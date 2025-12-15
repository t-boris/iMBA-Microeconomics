import { useState } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, ComposedChart, ResponsiveContainer, ReferenceLine, Label } from 'recharts';
import { DollarSign } from 'lucide-react';

const ConsumerSurplus = () => {
  const [price, setPrice] = useState(50);
  const [maxWTP, setMaxWTP] = useState(100);

  // Calculate quantity demanded at current price
  const quantityDemanded = ((maxWTP - price) / maxWTP) * 100;

  // Calculate consumer surplus
  const consumerSurplus = 0.5 * quantityDemanded * (maxWTP - price);

  // Generate combined data for the chart
  const generateCombinedData = () => {
    const combinedData = [];
    for (let q = 0; q <= 100; q += 2) {
      const demandP = maxWTP - (maxWTP / 100) * q;
      const csValue = q <= quantityDemanded ? (demandP - price) : 0;

      combinedData.push({
        quantity: q,
        demand: demandP,           // Full demand curve
        price: price,              // Price line
        cs: csValue > 0 ? csValue : 0,  // Consumer surplus height
        priceBase: q <= quantityDemanded ? price : null,  // Base for CS area
      });
    }
    return combinedData;
  };

  const chartData = generateCombinedData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-600 rounded-lg">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Consumer Surplus
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Consumer surplus measures the benefit consumers receive from purchasing goods at prices below their maximum willingness to pay.
              It represents the "extra value" consumers capture in market transactions.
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
          <strong>Consumer Surplus (CS)</strong> = Total Value to Consumers - Total Expenditure
        </p>
        <p className="text-blue-800 dark:text-blue-200">
          CS = (Willingness to Pay) - (Actual Price Paid)
        </p>
        <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border border-blue-300 dark:border-blue-700">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Example:</strong> If you value a Snickers bar at $2.50 but only pay $1.00, your consumer surplus is $1.50.
            This represents the benefit you gain from the transaction beyond what you paid.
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
              min="10"
              max="90"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Maximum Willingness to Pay: ${maxWTP}
            </label>
            <input
              type="range"
              min="60"
              max="150"
              value={maxWTP}
              onChange={(e) => setMaxWTP(Number(e.target.value))}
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
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">Quantity Demanded</div>
            <div className="text-2xl font-bold text-green-900 dark:text-green-100">{quantityDemanded.toFixed(1)}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-4 rounded-lg">
            <div className="text-sm text-purple-700 dark:text-purple-300 font-medium">Consumer Surplus</div>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">${consumerSurplus.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Consumer Surplus Visualization
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          The shaded green area represents consumer surplus - the difference between what consumers are willing to pay (demand curve) and what they actually pay (market price).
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
              domain={[0, maxWTP + 10]}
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

            {/* Base area at price level (invisible, just for stacking) */}
            <Area
              type="monotone"
              dataKey="priceBase"
              stackId="1"
              stroke="none"
              fill="transparent"
              name=""
            />

            {/* Consumer Surplus Area - stacked on top of priceBase */}
            <Area
              type="monotone"
              dataKey="cs"
              stackId="1"
              stroke="none"
              fill="#10B981"
              fillOpacity={0.6}
              name="Consumer Surplus"
            />

            {/* Full Demand Curve - extends all the way to the right */}
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              name="Demand (MWTP)"
            />

            {/* Market Price Line */}
            <ReferenceLine
              y={price}
              stroke="#EF4444"
              strokeWidth={2}
              strokeDasharray="5 5"
            >
              <Label value={`Market Price: $${price}`} position="right" fill="#EF4444" />
            </ReferenceLine>

            {/* Vertical line at quantity demanded */}
            <ReferenceLine
              x={quantityDemanded}
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="3 3"
            >
              <Label value={`Q = ${quantityDemanded.toFixed(1)}`} position="top" fill="#10B981" />
            </ReferenceLine>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Interpretation */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
          Interpretation
        </h3>
        <ul className="space-y-2 text-amber-800 dark:text-amber-200">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>The demand curve represents the <strong>marginal willingness to pay (MWTP)</strong> of different consumers</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>Consumers with MWTP above the market price purchase the good and receive surplus</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>Consumers with MWTP below the market price do not purchase (no surplus)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 dark:text-amber-400 mt-1">•</span>
            <span>Lower prices increase consumer surplus by allowing more trades and giving existing buyers more benefit</span>
          </li>
        </ul>
      </div>

      {/* Application */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-lg border border-indigo-200 dark:border-indigo-800">
        <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-3">
          Real-World Application: Cost-Benefit Analysis
        </h3>
        <p className="text-indigo-800 dark:text-indigo-200 mb-3">
          Consumer surplus is crucial for evaluating government policies and regulations:
        </p>
        <div className="bg-white dark:bg-gray-800 p-4 rounded border border-indigo-300 dark:border-indigo-700">
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
            <strong>Example: Mandatory Side Airbags in Cars</strong>
          </p>
          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
            <li>• <strong>Benefits:</strong> Saved lives and reduced injuries (measured in CS)</li>
            <li>• <strong>Costs:</strong> Higher car prices → reduced CS for some consumers</li>
            <li>• Regulators compare total benefits vs. total costs using consumer surplus metrics</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ConsumerSurplus;
