import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, Users, TrendingUp, AlertTriangle, Play, RotateCcw, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';

const WinnersCurse = () => {
  const [numBidders, setNumBidders] = useState(10);
  const [trueValue, setTrueValue] = useState(100);
  const [bidVariance, setBidVariance] = useState(20);
  const [simulationRun, setSimulationRun] = useState(false);
  const [bids, setBids] = useState<number[]>([]);
  const [winningBid, setWinningBid] = useState<number | null>(null);

  // Generate normally distributed random number using Box-Muller transform
  const normalRandom = (mean: number, std: number) => {
    const u1 = Math.random();
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return mean + z0 * std;
  };

  const runSimulation = () => {
    const newBids: number[] = [];
    for (let i = 0; i < numBidders; i++) {
      const bid = normalRandom(trueValue, bidVariance);
      newBids.push(Math.max(0, Math.round(bid)));
    }
    newBids.sort((a, b) => a - b);
    setBids(newBids);
    setWinningBid(Math.max(...newBids));
    setSimulationRun(true);
  };

  const resetSimulation = () => {
    setBids([]);
    setWinningBid(null);
    setSimulationRun(false);
  };

  const chartData = useMemo(() => {
    return bids.map((bid, index) => ({
      bidder: `B${index + 1}`,
      bid,
      isWinner: bid === winningBid,
    }));
  }, [bids, winningBid]);

  const averageBid = bids.length > 0 ? bids.reduce((a, b) => a + b, 0) / bids.length : 0;
  const overpayment = winningBid ? winningBid - trueValue : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-600 rounded-lg">
            <Gavel className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              The Winner's Curse
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              In auctions for items with uncertain value, the winner is often the bidder who
              <strong> most overestimated</strong> the true value. Winning itself is bad news —
              it signals you were too optimistic!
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
            What is the Winner's Curse?
          </h3>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p>
              <strong>Winner's Curse</strong> occurs in common-value auctions where the item has the
              same value to all bidders, but that value is uncertain.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-700">
              <p className="font-mono text-sm">
                E[True Value | Win] &lt; Your estimate
              </p>
              <p className="text-sm mt-2">
                If you won, the other n-1 bidders all valued it lower than you did!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Real-World Example: Oil Leases
          </h3>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p>
              The US government auctions drilling rights for offshore oil tracts. Companies must
              estimate the oil reserves before bidding.
            </p>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Each company's geologists make independent estimates</li>
              <li>Estimates form a distribution around the true value</li>
              <li>The winning bid tends to be the most optimistic estimate</li>
              <li>Winners often find less oil than expected</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Interactive Simulation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Auction Simulation
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Simulate a sealed-bid auction where bidders estimate the value of an asset with uncertainty.
          Each bidder's estimate is drawn from a normal distribution around the true value.
        </p>

        {/* Controls */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              True Value: ${trueValue}
            </label>
            <input
              type="range"
              min="50"
              max="200"
              value={trueValue}
              onChange={(e) => { setTrueValue(Number(e.target.value)); resetSimulation(); }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              The actual value of the asset (unknown to bidders)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Number of Bidders: {numBidders}
            </label>
            <input
              type="range"
              min="3"
              max="20"
              value={numBidders}
              onChange={(e) => { setNumBidders(Number(e.target.value)); resetSimulation(); }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              More bidders = higher winning bid
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Estimate Variance: ±${bidVariance}
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={bidVariance}
              onChange={(e) => { setBidVariance(Number(e.target.value)); resetSimulation(); }}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              How uncertain each bidder's estimate is
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={runSimulation}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all"
          >
            <Play className="w-5 h-5" />
            Run Auction
          </button>
          <button
            onClick={resetSimulation}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>

        {/* Results */}
        <AnimatePresence>
          {simulationRun && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {/* Chart */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Bid Distribution
                </h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                    <XAxis dataKey="bidder" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" domain={[0, 'dataMax + 20']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '1px solid #374151',
                        borderRadius: '0.5rem',
                        color: '#F3F4F6'
                      }}
                      formatter={(value: number) => [`$${value}`, 'Bid']}
                    />
                    <ReferenceLine
                      y={trueValue}
                      stroke="#10B981"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      label={{ value: `True Value: $${trueValue}`, fill: '#10B981', fontSize: 12 }}
                    />
                    <ReferenceLine
                      y={averageBid}
                      stroke="#6366F1"
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      label={{ value: `Avg Bid: $${averageBid.toFixed(0)}`, fill: '#6366F1', fontSize: 12, position: 'right' }}
                    />
                    <Bar dataKey="bid" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.isWinner ? '#EF4444' : '#F59E0B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Statistics */}
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
                  <p className="text-sm text-green-700 dark:text-green-300">True Value</p>
                  <p className="text-2xl font-bold text-green-900 dark:text-green-100">${trueValue}</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                  <p className="text-sm text-blue-700 dark:text-blue-300">Average Bid (μ)</p>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">${averageBid.toFixed(0)}</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
                  <p className="text-sm text-red-700 dark:text-red-300">Winning Bid</p>
                  <p className="text-2xl font-bold text-red-900 dark:text-red-100">${winningBid}</p>
                </div>
                <div className={`p-4 rounded-lg border ${
                  overpayment > 0
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
                    : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'
                }`}>
                  <p className={`text-sm ${overpayment > 0 ? 'text-red-700 dark:text-red-300' : 'text-green-700 dark:text-green-300'}`}>
                    Overpayment
                  </p>
                  <p className={`text-2xl font-bold ${overpayment > 0 ? 'text-red-900 dark:text-red-100' : 'text-green-900 dark:text-green-100'}`}>
                    {overpayment > 0 ? '+' : ''}${overpayment}
                  </p>
                </div>
              </div>

              {/* Analysis */}
              <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Winner's Curse Analysis</h4>
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      {overpayment > 0 ? (
                        <>
                          The winner overpaid by <strong>${overpayment}</strong> ({((overpayment / trueValue) * 100).toFixed(1)}% above true value).
                          The average bid of ${averageBid.toFixed(0)} was much closer to the true value.
                          The winning bid was ${(winningBid! - averageBid).toFixed(0)} above average — this bidder was the most optimistic!
                        </>
                      ) : (
                        <>
                          In this simulation, the winner got lucky and didn't overpay.
                          But on average, with many bidders and high variance, the winner typically pays more than true value.
                          Try running more simulations to see the pattern!
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Strategic Solution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Solution: Bid Strategically
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
              <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2">Naive Bidding (Wrong)</h4>
              <p className="text-sm text-red-800 dark:text-red-200">
                Bid exactly what your geologist/analyst tells you the asset is worth.
              </p>
              <p className="text-sm text-red-700 dark:text-red-300 mt-2">
                <strong>Problem:</strong> If you win, you were likely the most optimistic — you probably overbid!
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
              <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Strategic Bidding (Correct)</h4>
              <p className="text-sm text-green-800 dark:text-green-200">
                Condition your bid on the fact that winning means you had the highest estimate.
              </p>
              <p className="text-sm text-green-700 dark:text-green-300 mt-2">
                <strong>Solution:</strong> Shade your bid down to account for the information contained in winning.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Strategic Bid Formula</h4>
            <div className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-600">
              <p className="font-mono text-sm text-center mb-3">
                Optimal Bid = E[Value | Win] − Risk Adjustment
              </p>
              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <p>Where E[Value | Win] accounts for:</p>
                <ul className="list-disc list-inside ml-2">
                  <li>Number of competing bidders</li>
                  <li>Variance in estimates</li>
                  <li>Your own estimate's precision</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
              The more bidders and the more uncertainty, the more you should shade your bid down.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Takeaways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-xl border border-indigo-200 dark:border-indigo-800"
      >
        <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-4">
          Key Takeaways
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-indigo-800 dark:text-indigo-200">When Does Winner's Curse Occur?</h4>
            <ul className="text-sm text-indigo-700 dark:text-indigo-300 space-y-1">
              <li>• Common-value auctions (same value to all)</li>
              <li>• Uncertain true value at time of bidding</li>
              <li>• Multiple bidders with independent estimates</li>
              <li>• Sealed-bid format (can't see others' bids)</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-indigo-800 dark:text-indigo-200">Real-World Examples</h4>
            <ul className="text-sm text-indigo-700 dark:text-indigo-300 space-y-1">
              <li>• Oil and gas lease auctions</li>
              <li>• Mergers and acquisitions</li>
              <li>• Government contract bidding</li>
              <li>• IPO allocations to investment banks</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WinnersCurse;
