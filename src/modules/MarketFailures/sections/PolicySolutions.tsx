import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Factory, Leaf, ArrowRightLeft, TrendingDown, Play, RotateCcw, CheckCircle, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line, ReferenceLine } from 'recharts';

interface Firm {
  id: string;
  name: string;
  baseEmissions: number;
  abatementCost: number; // Cost per unit to reduce emissions
  permits: number;
  actualEmissions: number;
  color: string;
}

const PolicySolutions = () => {
  const [year, setYear] = useState(1);
  const [cap, setCap] = useState(100);
  const [permitPrice, setPermitPrice] = useState(0);
  const [firms, setFirms] = useState<Firm[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [history, setHistory] = useState<{ year: number; cap: number; price: number; totalEmissions: number }[]>([]);
  const [tradeLog, setTradeLog] = useState<string[]>([]);

  // Initialize firms
  const initializeFirms = () => {
    const initialFirms: Firm[] = [
      { id: 'A', name: 'Steel Corp', baseEmissions: 40, abatementCost: 10, permits: 0, actualEmissions: 40, color: '#3B82F6' },
      { id: 'B', name: 'Chem Industries', baseEmissions: 35, abatementCost: 20, permits: 0, actualEmissions: 35, color: '#10B981' },
      { id: 'C', name: 'Power Co', baseEmissions: 30, abatementCost: 30, permits: 0, actualEmissions: 30, color: '#F59E0B' },
      { id: 'D', name: 'Auto Manufacturing', baseEmissions: 25, abatementCost: 40, permits: 0, actualEmissions: 25, color: '#EF4444' },
    ];
    setFirms(initialFirms);
    setCap(100);
    setYear(1);
    setPermitPrice(0);
    setHistory([]);
    setTradeLog([]);
    setIsRunning(false);
  };

  useEffect(() => {
    initializeFirms();
  }, []);

  // Calculate equilibrium permit price and allocations
  const calculateEquilibrium = () => {
    // Total base emissions
    const totalBase = firms.reduce((sum, f) => sum + f.baseEmissions, 0);

    // If cap >= total emissions, no trading needed, price = 0
    if (cap >= totalBase) {
      return { price: 0, allocations: firms.map(f => ({ ...f, permits: f.baseEmissions, actualEmissions: f.baseEmissions })) };
    }

    // Required total abatement
    const totalAbatement = totalBase - cap;

    // Sort firms by abatement cost (cheapest first)
    const sortedFirms = [...firms].sort((a, b) => a.abatementCost - b.abatementCost);

    // Allocate abatement to cheapest firms first
    const abatements: { [key: string]: number } = {};

    for (const firm of sortedFirms) {
      abatements[firm.id] = 0;
    }

    // Simple equilibrium: marginal abatement costs should equalize
    // The price will be set by the marginal firm

    // For simplicity, distribute permits proportionally but let trading happen
    const permitsPerFirm = cap / firms.length;

    // Calculate what each firm needs to abate
    let marginalPrice = 0;
    for (const firm of sortedFirms) {
      const neededAbatement = Math.max(0, firm.baseEmissions - permitsPerFirm);
      if (neededAbatement > 0) {
        abatements[firm.id] = neededAbatement;
        marginalPrice = Math.max(marginalPrice, firm.abatementCost);
      }
    }

    // Equilibrium price is where supply meets demand
    // In equilibrium, firms with abatement cost < price will abate and sell permits
    // Firms with abatement cost > price will buy permits

    // Find equilibrium price by iteration
    let price = 0;
    for (let p = 5; p <= 50; p += 5) {
      let wouldAbate = 0;
      for (const firm of firms) {
        if (firm.abatementCost <= p) {
          wouldAbate += firm.baseEmissions; // Would abate everything
        }
      }
      // Price settles where abatement = required reduction
      if (wouldAbate >= totalAbatement) {
        price = p;
        break;
      }
    }

    // Calculate final allocations with trading
    const allocations = firms.map(firm => {
      // If abatement cost < price, firm abates and sells permits
      // If abatement cost > price, firm buys permits and doesn't abate
      const shouldAbate = firm.abatementCost <= price;

      return {
        ...firm,
        permits: Math.round(cap / firms.length), // Initial allocation
        actualEmissions: Math.round(Math.max(0, firm.baseEmissions - (shouldAbate ? firm.baseEmissions : 0))),
      };
    });

    return { price, allocations };
  };

  // Run one year of cap-and-trade
  const runYear = () => {
    const { price, allocations } = calculateEquilibrium();

    setPermitPrice(price);

    // Generate trade log
    const newTradeLog: string[] = [];
    const totalEmissions = allocations.reduce((sum, f) => sum + f.actualEmissions, 0);

    allocations.forEach((firm, index) => {
      const originalFirm = firms[index];
      const abated = originalFirm.baseEmissions - firm.actualEmissions;
      if (abated > 0) {
        newTradeLog.push(`${firm.name}: Abated ${abated} units (cost $${abated * originalFirm.abatementCost}), sold excess permits`);
      } else if (firm.actualEmissions > firm.permits) {
        newTradeLog.push(`${firm.name}: Bought ${firm.actualEmissions - firm.permits} permits at $${price}/unit`);
      }
    });

    setTradeLog(newTradeLog);

    // Update firms
    setFirms(allocations);

    // Update history
    setHistory([...history, {
      year,
      cap,
      price,
      totalEmissions: Math.min(totalEmissions, cap),
    }]);

    // Reduce cap for next year (typical policy)
    setCap(Math.max(cap - 10, 40));
    setYear(year + 1);
  };

  // Auto-run simulation
  useEffect(() => {
    if (isRunning && year <= 7) {
      const timer = setTimeout(runYear, 1500);
      return () => clearTimeout(timer);
    } else if (year > 7) {
      setIsRunning(false);
    }
  }, [isRunning, year]);

  // Chart data
  const firmChartData = firms.map(f => ({
    name: f.name,
    baseEmissions: f.baseEmissions,
    actualEmissions: f.actualEmissions,
    abated: f.baseEmissions - f.actualEmissions,
    abatementCost: f.abatementCost,
  }));

  const totalBaseEmissions = firms.reduce((sum, f) => sum + f.baseEmissions, 0);
  const totalActualEmissions = firms.reduce((sum, f) => sum + f.actualEmissions, 0);
  const totalAbated = totalBaseEmissions - totalActualEmissions;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 p-6 rounded-xl border border-emerald-200 dark:border-emerald-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-600 rounded-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Policy Solutions: Cap-and-Trade
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Cap-and-trade creates a <strong>market for pollution permits</strong>. The government sets a cap on total
              emissions and issues permits. Firms can trade permits, ensuring emissions reductions happen where they're
              <strong> cheapest</strong>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600" />
          How Cap-and-Trade Works
        </h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <div className="text-3xl font-bold text-blue-600 mb-2">1. Cap</div>
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Set Total Limit</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Government decides the maximum total emissions allowed (e.g., 100 tons SO2).
              This is the environmental constraint.
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <div className="text-3xl font-bold text-green-600 mb-2">2. Permits</div>
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Issue Allowances</h4>
            <p className="text-sm text-green-800 dark:text-green-200">
              Each permit allows 1 unit of emissions. Permits can be auctioned or given out.
              Total permits = Cap.
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
            <div className="text-3xl font-bold text-amber-600 mb-2">3. Trade</div>
            <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Market Allocation</h4>
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Firms can buy/sell permits. Low-cost abaters reduce emissions and sell.
              High-cost firms buy permits instead of abating.
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700">
          <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2 flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5" />
            Why Trading Works
          </h4>
          <p className="text-sm text-purple-800 dark:text-purple-200">
            Permit price = marginal abatement cost of the marginal firm. Firms with low abatement costs
            abate and profit from selling permits. Firms with high abatement costs buy permits instead.
            <strong> Total cost of achieving the cap is minimized!</strong>
          </p>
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
          <Factory className="w-5 h-5" />
          Cap-and-Trade Simulation
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Watch how firms with different abatement costs respond to a shrinking emissions cap.
          Low-cost abaters clean up and sell permits; high-cost firms buy permits.
        </p>

        {/* Current Status */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-blue-700 dark:text-blue-300">Year</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{year}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <p className="text-sm text-green-700 dark:text-green-300">Emissions Cap</p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">{cap} tons</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
            <p className="text-sm text-amber-700 dark:text-amber-300">Permit Price</p>
            <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">${permitPrice}/ton</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <p className="text-sm text-red-700 dark:text-red-300">Total Abated</p>
            <p className="text-2xl font-bold text-red-900 dark:text-red-100">{totalAbated} tons</p>
          </div>
        </div>

        {/* Firm Details */}
        <div className="mb-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="px-4 py-2 text-left">Firm</th>
                <th className="px-4 py-2 text-right">Base Emissions</th>
                <th className="px-4 py-2 text-right">Abatement Cost</th>
                <th className="px-4 py-2 text-right">Actual Emissions</th>
                <th className="px-4 py-2 text-right">Abated</th>
                <th className="px-4 py-2 text-center">Strategy</th>
              </tr>
            </thead>
            <tbody>
              {firms.map(firm => {
                const abated = firm.baseEmissions - firm.actualEmissions;
                const isSeller = firm.abatementCost < permitPrice;
                return (
                  <tr key={firm.id} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="px-4 py-2 font-medium flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: firm.color }}></div>
                      {firm.name}
                    </td>
                    <td className="px-4 py-2 text-right">{firm.baseEmissions}</td>
                    <td className="px-4 py-2 text-right">${firm.abatementCost}/ton</td>
                    <td className="px-4 py-2 text-right">{firm.actualEmissions}</td>
                    <td className="px-4 py-2 text-right text-green-600">{abated > 0 ? `-${abated}` : '0'}</td>
                    <td className="px-4 py-2 text-center">
                      {permitPrice > 0 ? (
                        isSeller ? (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Sells Permits</span>
                        ) : (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Buys Permits</span>
                        )
                      ) : (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs">No Trade</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Chart */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Emissions by Firm
          </h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={firmChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6'
                }}
              />
              <Legend />
              <Bar dataKey="actualEmissions" fill="#10B981" name="Actual Emissions" />
              <Bar dataKey="abated" fill="#F59E0B" name="Abated" />
              <ReferenceLine y={cap / 4} stroke="#EF4444" strokeDasharray="3 3" label={{ value: 'Fair Share', fill: '#EF4444' }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={runYear}
            disabled={isRunning || year > 7}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <TrendingDown className="w-5 h-5" />
            Run Year {year}
          </button>
          <button
            onClick={() => setIsRunning(!isRunning)}
            disabled={year > 7}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              isRunning
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Play className="w-5 h-5" />
            {isRunning ? 'Stop' : 'Auto-Run'}
          </button>
          <button
            onClick={initializeFirms}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>

        {/* Trade Log */}
        {tradeLog.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Year {year - 1} Activity</h4>
            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
              {tradeLog.map((log, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  {log}
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>

      {/* History Chart */}
      {history.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Cap-and-Trade Evolution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={history} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="year" stroke="#6B7280" />
              <YAxis yAxisId="left" stroke="#6B7280" />
              <YAxis yAxisId="right" orientation="right" stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6'
                }}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="cap" stroke="#10B981" strokeWidth={2} name="Cap" />
              <Line yAxisId="left" type="monotone" dataKey="totalEmissions" stroke="#3B82F6" strokeWidth={2} name="Emissions" />
              <Line yAxisId="right" type="monotone" dataKey="price" stroke="#F59E0B" strokeWidth={2} name="Permit Price ($)" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Real-World Example */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800"
      >
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
          Real-World Success: US Acid Rain Program (1990s)
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-blue-800 dark:text-blue-200 mb-4">
              The EPA's SO2 cap-and-trade program is considered one of the most successful environmental
              regulations ever implemented.
            </p>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Reduced SO2 emissions by 50% between 1990-2007</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Cost 75-90% less than traditional regulation would have</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Cap was gradually reduced each year, incentivizing clean tech investment</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Permit prices were transparent through EPA auctions</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Economic Insight</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Cap-and-trade "psychologically" seems like "selling the right to pollute." But economically,
              it <strong>prices pollution</strong> and lets the market find the cheapest way to reduce it.
              The cap ensures environmental goals are met; trading ensures cost efficiency.
            </p>
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded border border-amber-200 dark:border-amber-700">
              <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                "Internalize the externality" — make polluters face the cost they impose on society.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PolicySolutions;
