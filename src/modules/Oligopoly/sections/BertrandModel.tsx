import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Play, RotateCcw, DollarSign, TrendingDown, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const BertrandModel = () => {
  // Market parameters
  const [marginalCost, setMarginalCost] = useState(10);
  const marketSize = 100; // Total demand at competitive price

  // Firm prices
  const [price1, setPrice1] = useState(50);
  const [price2, setPrice2] = useState(50);

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);
  const [priceHistory, setPriceHistory] = useState<{step: number, p1: number, p2: number}[]>([]);

  // Calculate market shares and profits
  const calculateOutcomes = (p1: number, p2: number) => {
    let share1 = 0;
    let share2 = 0;

    if (p1 < p2) {
      share1 = 1;
      share2 = 0;
    } else if (p2 < p1) {
      share1 = 0;
      share2 = 1;
    } else {
      share1 = 0.5;
      share2 = 0.5;
    }

    // Quantity demanded decreases with price (simple linear demand)
    const totalDemand = Math.max(0, marketSize - Math.min(p1, p2));

    const q1 = totalDemand * share1;
    const q2 = totalDemand * share2;
    const profit1 = (p1 - marginalCost) * q1;
    const profit2 = (p2 - marginalCost) * q2;

    return { share1, share2, q1, q2, profit1, profit2, totalDemand };
  };

  const outcomes = calculateOutcomes(price1, price2);

  // Animate the undercutting process
  const startAnimation = () => {
    setIsAnimating(true);
    setPriceHistory([]);

    // Start with higher prices to show more undercutting steps
    let p1 = 50;
    let p2 = 48;
    const history: {step: number, p1: number, p2: number}[] = [{step: 0, p1, p2}];

    setPrice1(p1);
    setPrice2(p2);
    setPriceHistory([...history]);

    let step = 0;
    const animationDelay = 1000; // Slower animation for better visibility

    const animate = () => {
      step++;
      // Firm 1 undercuts Firm 2 by $2 for slower convergence
      p1 = Math.max(marginalCost, p2 - 2);
      history.push({step, p1, p2});
      setPrice1(p1);
      setPriceHistory([...history]);

      if (p1 > marginalCost) {
        setTimeout(() => {
          step++;
          // Firm 2 undercuts Firm 1 by $2
          p2 = Math.max(marginalCost, p1 - 2);
          history.push({step, p1, p2});
          setPrice2(p2);
          setPriceHistory([...history]);

          if (p2 > marginalCost) {
            setTimeout(animate, animationDelay);
          } else {
            // Final step: both at MC
            setTimeout(() => {
              setPrice1(marginalCost);
              setPrice2(marginalCost);
              setIsAnimating(false);
            }, animationDelay);
          }
        }, animationDelay);
      } else {
        // Final step: both at MC
        setTimeout(() => {
          setPrice2(marginalCost);
          setIsAnimating(false);
        }, animationDelay);
      }
    };

    setTimeout(animate, animationDelay);
  };

  const resetPrices = () => {
    setPrice1(50);
    setPrice2(50);
    setPriceHistory([]);
    setIsAnimating(false);
  };

  // Data for profit comparison chart
  const profitData = [
    { name: 'Firm 1', profit: outcomes.profit1, color: '#3b82f6' },
    { name: 'Firm 2', profit: outcomes.profit2, color: '#8b5cf6' },
  ];

  // Monopoly vs Bertrand comparison
  const monopolyPrice = (100 + marginalCost) / 2;
  const monopolyQuantity = (100 - marginalCost) / 2;
  const monopolyProfit = (monopolyPrice - marginalCost) * monopolyQuantity;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-xl border border-purple-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-600 rounded-lg">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Bertrand Competition
            </h2>
            <p className="text-gray-300 leading-relaxed">
              The <strong>Bertrand model</strong> (1883) describes oligopolistic competition where firms
              compete by setting <strong>prices</strong>. Named after French mathematician Joseph Bertrand.
            </p>
          </div>
        </div>
      </motion.div>

      {/* The Bertrand Paradox */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-500" />
          The Bertrand Paradox
        </h3>
        <div className="bg-red-900/20 p-4 rounded-lg border border-red-800 mb-4">
          <p className="text-red-400 font-semibold mb-2">Surprising Result:</p>
          <p className="text-red-400">
            With just <strong>two firms</strong> selling identical products, the equilibrium price
            equals <strong>marginal cost (P = MC = ${marginalCost})</strong> — the same as perfect competition!
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-900/50 rounded-lg text-center">
            <p className="text-sm text-gray-400">Number of Firms</p>
            <p className="text-2xl font-bold text-white">2</p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg text-center">
            <p className="text-sm text-gray-400">Equilibrium Price</p>
            <p className="text-2xl font-bold text-purple-600">${marginalCost}</p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg text-center">
            <p className="text-sm text-gray-400">Economic Profit</p>
            <p className="text-2xl font-bold text-red-600">$0</p>
          </div>
        </div>
      </motion.div>

      {/* Interactive Price Competition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Interactive Price Competition</h3>
          <div className="flex gap-2">
            <button
              onClick={startAnimation}
              disabled={isAnimating}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              {isAnimating ? 'Undercutting...' : 'Watch Price War'}
            </button>
            <button
              onClick={resetPrices}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        {/* Marginal Cost Slider */}
        <div className="mb-6 p-4 bg-slate-900/50 rounded-lg">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Marginal Cost (MC): ${marginalCost}
          </label>
          <input
            type="range"
            min="5"
            max="30"
            value={marginalCost}
            onChange={(e) => setMarginalCost(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            disabled={isAnimating}
          />
        </div>

        {/* Price Sliders */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-blue-600" />
              <label className="block text-sm font-medium text-blue-300">
                Firm 1 Price: ${price1}
              </label>
            </div>
            <input
              type="range"
              min={marginalCost}
              max="80"
              value={price1}
              onChange={(e) => setPrice1(Number(e.target.value))}
              className="w-full h-2 bg-blue-300 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <div className="mt-3 space-y-1 text-sm">
              <p className="text-blue-400">Market Share: <strong>{(outcomes.share1 * 100).toFixed(0)}%</strong></p>
              <p className="text-blue-400">Quantity Sold: <strong>{outcomes.q1.toFixed(0)}</strong></p>
              <p className="text-blue-400">Profit: <strong>${outcomes.profit1.toFixed(0)}</strong></p>
            </div>
          </div>

          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-purple-600" />
              <label className="block text-sm font-medium text-purple-300">
                Firm 2 Price: ${price2}
              </label>
            </div>
            <input
              type="range"
              min={marginalCost}
              max="80"
              value={price2}
              onChange={(e) => setPrice2(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              disabled={isAnimating}
            />
            <div className="mt-3 space-y-1 text-sm">
              <p className="text-purple-400">Market Share: <strong>{(outcomes.share2 * 100).toFixed(0)}%</strong></p>
              <p className="text-purple-400">Quantity Sold: <strong>{outcomes.q2.toFixed(0)}</strong></p>
              <p className="text-purple-400">Profit: <strong>${outcomes.profit2.toFixed(0)}</strong></p>
            </div>
          </div>
        </div>

        {/* Price Comparison Visual */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-300 mb-3">Price Comparison (Race to the Bottom)</h4>
          <div className="relative h-20 bg-slate-900 rounded-lg overflow-hidden">
            {/* Marginal Cost Reference Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
              style={{ left: `${(marginalCost / 80) * 100}%` }}
            >
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-red-600 font-semibold whitespace-nowrap">MC=${marginalCost}</span>
            </div>

            {/* Firm 1 Price Bar */}
            <motion.div
              className="absolute top-2 h-6 bg-blue-500 rounded-r-lg flex items-center justify-end pr-2"
              initial={false}
              animate={{ width: `${(price1 / 80) * 100}%` }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-white text-xs font-bold">P₁=${price1}</span>
            </motion.div>

            {/* Firm 2 Price Bar */}
            <motion.div
              className="absolute top-10 h-6 bg-purple-500 rounded-r-lg flex items-center justify-end pr-2"
              initial={false}
              animate={{ width: `${(price2 / 80) * 100}%` }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-white text-xs font-bold">P₂=${price2}</span>
            </motion.div>

            {/* Labels */}
            <div className="absolute left-2 top-2 text-xs text-blue-400 font-medium">Firm 1</div>
            <div className="absolute left-2 top-10 text-xs text-purple-400 font-medium">Firm 2</div>
          </div>
          <div className="flex justify-between mt-1 text-xs text-gray-400">
            <span>$0</span>
            <span>$40</span>
            <span>$80</span>
          </div>
        </div>

        {/* Profit Comparison Chart */}
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={profitData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" domain={[0, Math.max(2000, outcomes.profit1, outcomes.profit2)]} />
              <YAxis type="category" dataKey="name" />
              <Tooltip formatter={(value: number) => `$${value.toFixed(0)}`} />
              <ReferenceLine x={0} stroke="#000" />
              <Bar dataKey="profit" radius={[0, 4, 4, 0]}>
                {profitData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Equilibrium Reached Message */}
        {price1 === marginalCost && price2 === marginalCost && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 p-4 bg-green-900/20 rounded-lg border-2 border-green-400 text-center"
          >
            <p className="text-green-400 font-bold text-lg">🎯 Bertrand-Nash Equilibrium Reached!</p>
            <p className="text-green-400 mt-1">P₁ = P₂ = MC = ${marginalCost} → Zero economic profit for both firms</p>
            <p className="text-green-600 text-sm mt-2">This is the "Bertrand Paradox" - just 2 firms achieve the competitive outcome!</p>
          </motion.div>
        )}

        {/* Status Messages */}
        <AnimatePresence mode="wait">
          {price1 < price2 && (
            <motion.div
              key="firm1-wins"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-800"
            >
              <p className="text-blue-400">
                <strong>Firm 1 captures the entire market!</strong> At P₁=${price1} &lt; P₂=${price2}, all customers buy from Firm 1.
              </p>
            </motion.div>
          )}
          {price2 < price1 && (
            <motion.div
              key="firm2-wins"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-4 bg-purple-900/20 rounded-lg border border-purple-800"
            >
              <p className="text-purple-400">
                <strong>Firm 2 captures the entire market!</strong> At P₂=${price2} &lt; P₁=${price1}, all customers buy from Firm 2.
              </p>
            </motion.div>
          )}
          {price1 === price2 && (
            <motion.div
              key="split"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700"
            >
              <p className="text-gray-300">
                <strong>Market is split 50-50!</strong> At P₁=P₂=${price1}, customers are indifferent.
                {price1 === marginalCost && <span className="text-green-600 font-semibold"> This is the Bertrand-Nash Equilibrium!</span>}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Undercutting Logic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-red-500" />
          The Undercutting Dynamic
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg">
            <span className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
            <div>
              <p className="font-semibold text-white">If Firm 1 sets P₁ &gt; MC...</p>
              <p className="text-gray-400">Firm 2 can set P₂ = P₁ - ε and capture the entire market!</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg">
            <span className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
            <div>
              <p className="font-semibold text-white">Then Firm 1 responds...</p>
              <p className="text-gray-400">Firm 1 undercuts back: P₁ = P₂ - ε to recapture the market!</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg">
            <span className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
            <div>
              <p className="font-semibold text-white">This continues until...</p>
              <p className="text-gray-400">Neither firm can profitably undercut: P₁ = P₂ = MC = ${marginalCost}</p>
            </div>
          </div>
        </div>

        {/* Price History */}
        {priceHistory.length > 0 && (
          <div className="mt-4 p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">Price War History</h4>
            <div className="flex flex-wrap gap-2">
              {priceHistory.map((h, i) => (
                <div key={i} className="px-3 py-1 bg-slate-800 rounded-full text-sm border border-amber-800">
                  Step {h.step}: P₁=${h.p1}, P₂=${h.p2}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Cournot vs Bertrand Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-700">
                <th className="px-4 py-3 text-left font-semibold text-gray-300">Aspect</th>
                <th className="px-4 py-3 text-center font-semibold text-blue-400">Cournot (Quantity)</th>
                <th className="px-4 py-3 text-center font-semibold text-purple-400">Bertrand (Price)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Strategic Variable</td>
                <td className="px-4 py-3 text-center">Output quantity</td>
                <td className="px-4 py-3 text-center">Price</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Equilibrium Price</td>
                <td className="px-4 py-3 text-center text-blue-600 font-semibold">P &gt; MC</td>
                <td className="px-4 py-3 text-center text-purple-600 font-semibold">P = MC = ${marginalCost}</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Economic Profit</td>
                <td className="px-4 py-3 text-center text-blue-600 font-semibold">Positive</td>
                <td className="px-4 py-3 text-center text-purple-600 font-semibold">Zero</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Consumer Welfare</td>
                <td className="px-4 py-3 text-center">Lower</td>
                <td className="px-4 py-3 text-center">Higher (same as competition)</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3 font-medium text-white">Best Applies When</td>
                <td className="px-4 py-3 text-center">Capacity constraints exist</td>
                <td className="px-4 py-3 text-center">Flexible production capacity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Monopoly Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Why Not Collude?</h3>
        <p className="text-gray-300 mb-4">
          If both firms agreed to act as a monopolist, they could charge ${monopolyPrice.toFixed(0)} and split
          total profits of ${monopolyProfit.toFixed(0)}. But...
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-red-300 mb-2">The Cheating Incentive</h4>
            <p className="text-sm text-red-400">
              If Firm 1 charges ${monopolyPrice.toFixed(0)}, Firm 2 can charge ${(monopolyPrice - 1).toFixed(0)}
              and capture the entire market! This deviation is always profitable.
            </p>
          </div>
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2">Result</h4>
            <p className="text-sm text-green-400">
              Collusion is unstable. The unique Nash equilibrium is P = MC with zero profit.
              Competition benefits consumers!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Takeaways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 p-6 rounded-xl border border-purple-800"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Key Takeaways</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
            <p className="text-gray-300">Price competition leads to more aggressive outcomes than quantity competition</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
            <p className="text-gray-300">The Bertrand Paradox: just 2 firms achieve competitive outcome (P = MC)</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
            <p className="text-gray-300">Product differentiation or capacity constraints can restore positive profits</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
            <p className="text-gray-300">Bertrand competition is most intense when products are homogeneous</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BertrandModel;
