import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Users, TrendingDown, AlertTriangle, Play, RotateCcw, Heart, HeartCrack, Info } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Person {
  id: number;
  healthScore: number; // 0-100, higher = healthier
  expectedCost: number;
  willingToPay: number;
  insured: boolean;
}

const AdverseSelection = () => {
  const [population, setPopulation] = useState<Person[]>([]);
  const [premium, setPremium] = useState(500);
  const [autoPlay, setAutoPlay] = useState(false);
  const [round, setRound] = useState(0);
  const [history, setHistory] = useState<{ round: number; premium: number; insured: number; avgCost: number; profit: number }[]>([]);

  // Initialize population with bell-curve health distribution
  const initializePopulation = () => {
    const people: Person[] = [];
    for (let i = 0; i < 100; i++) {
      // Use Box-Muller for normal distribution centered at 50
      const u1 = Math.random();
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const healthScore = Math.max(0, Math.min(100, 50 + z * 20));

      // Higher health = lower expected medical cost
      const expectedCost = Math.max(100, 1000 - healthScore * 9);

      // Willingness to pay is roughly proportional to expected cost + risk premium
      const willingToPay = expectedCost * (1.1 + Math.random() * 0.2);

      people.push({
        id: i,
        healthScore,
        expectedCost,
        willingToPay,
        insured: true, // Start with everyone insured
      });
    }
    setPopulation(people);
    setRound(0);
    setHistory([]);
    setPremium(calculateBreakEvenPremium(people));
  };

  const calculateBreakEvenPremium = (people: Person[]) => {
    const insured = people.filter(p => p.insured);
    if (insured.length === 0) return 0;
    return insured.reduce((sum, p) => sum + p.expectedCost, 0) / insured.length;
  };

  const runSelectionRound = () => {
    const newPopulation = population.map(p => ({
      ...p,
      // People drop out if premium exceeds their willingness to pay
      insured: p.insured && p.willingToPay >= premium,
    }));

    const insured = newPopulation.filter(p => p.insured);
    const avgCost = insured.length > 0
      ? insured.reduce((sum, p) => sum + p.expectedCost, 0) / insured.length
      : 0;

    const profit = insured.length > 0 ? (premium - avgCost) * insured.length : 0;

    setHistory([...history, {
      round: round + 1,
      premium,
      insured: insured.length,
      avgCost,
      profit,
    }]);

    setPopulation(newPopulation);
    setRound(round + 1);

    // Set new premium to break-even
    if (insured.length > 0) {
      setPremium(Math.round(avgCost));
    }
  };

  useEffect(() => {
    initializePopulation();
  }, []);

  useEffect(() => {
    if (autoPlay) {
      const insured = population.filter(p => p.insured);
      if (insured.length > 0 && round < 20) {
        const timer = setTimeout(runSelectionRound, 1000);
        return () => clearTimeout(timer);
      } else {
        setAutoPlay(false);
      }
    }
  }, [autoPlay, round, population]);

  // Calculate current statistics
  const insuredPeople = population.filter(p => p.insured);
  const uninsuredPeople = population.filter(p => !p.insured);
  const avgHealthInsured = insuredPeople.length > 0
    ? insuredPeople.reduce((sum, p) => sum + p.healthScore, 0) / insuredPeople.length
    : 0;
  const avgHealthUninsured = uninsuredPeople.length > 0
    ? uninsuredPeople.reduce((sum, p) => sum + p.healthScore, 0) / uninsuredPeople.length
    : 0;
  const avgCostInsured = insuredPeople.length > 0
    ? insuredPeople.reduce((sum, p) => sum + p.expectedCost, 0) / insuredPeople.length
    : 0;

  // Generate histogram data
  const generateHistogramData = () => {
    const bins = Array(10).fill(0).map((_, i) => ({
      range: `${i * 10}-${(i + 1) * 10}`,
      insured: 0,
      uninsured: 0,
    }));

    population.forEach(p => {
      const binIndex = Math.min(9, Math.floor(p.healthScore / 10));
      if (p.insured) {
        bins[binIndex].insured++;
      } else {
        bins[binIndex].uninsured++;
      }
    });

    return bins;
  };

  const histogramData = generateHistogramData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 p-6 rounded-xl border border-red-200 dark:border-red-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Adverse Selection in Insurance
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              When insurers can't distinguish high-risk from low-risk customers, they must charge an average premium.
              But this drives away <strong>healthy people</strong>, leaving only sick people — and the market unravels!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Concept */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600" />
          The Adverse Selection Spiral
        </h3>

        <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700 mb-4">
          <div className="font-mono text-sm text-center mb-3 text-amber-800 dark:text-amber-200">
            Premium = average expected cost in pool
            <br />
            If low-risk leave → average cost ↑ → premium ↑ → more low-risk leave
            <br />
            <span className="text-red-600 dark:text-red-400 font-bold">(DEATH SPIRAL)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2 flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Healthy People
            </h4>
            <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
              <li>• Low expected medical costs</li>
              <li>• Low willingness to pay for insurance</li>
              <li>• First to leave when premium rises</li>
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
              <HeartCrack className="w-5 h-5" />
              Sick People
            </h4>
            <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
              <li>• High expected medical costs</li>
              <li>• High willingness to pay for insurance</li>
              <li>• Stay insured even at high premiums</li>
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
          Insurance Market Simulation
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Watch how a health insurance market unravels due to adverse selection.
          Starting with 100 people, the insurer sets premium at break-even.
          Each round, people who find the premium too expensive drop out.
        </p>

        {/* Current Statistics */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-blue-700 dark:text-blue-300">Round</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{round}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <p className="text-sm text-green-700 dark:text-green-300">Currently Insured</p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">{insuredPeople.length}</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
            <p className="text-sm text-amber-700 dark:text-amber-300">Current Premium</p>
            <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">${premium.toFixed(2)}</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <p className="text-sm text-red-700 dark:text-red-300">Avg Cost (Insured)</p>
            <p className="text-2xl font-bold text-red-900 dark:text-red-100">${avgCostInsured.toFixed(0)}</p>
          </div>
        </div>

        {/* Health Distribution Chart */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Health Distribution (Higher = Healthier)
          </h4>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={histogramData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="range" stroke="#6B7280" fontSize={12} />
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
              <Area
                type="monotone"
                dataKey="insured"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.6}
                name="Insured"
              />
              <Area
                type="monotone"
                dataKey="uninsured"
                stackId="1"
                stroke="#EF4444"
                fill="#EF4444"
                fillOpacity={0.6}
                name="Uninsured"
              />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
            Notice how healthy people (right side) leave first!
          </p>
        </div>

        {/* Health Comparison */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
            <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Insured Population</h4>
            <p className="text-sm text-green-800 dark:text-green-200">
              Avg Health Score: <strong>{avgHealthInsured.toFixed(1)}</strong>/100
            </p>
            <p className="text-sm text-green-800 dark:text-green-200">
              Count: <strong>{insuredPeople.length}</strong> people
            </p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2">Uninsured Population</h4>
            <p className="text-sm text-red-800 dark:text-red-200">
              Avg Health Score: <strong>{avgHealthUninsured.toFixed(1)}</strong>/100
            </p>
            <p className="text-sm text-red-800 dark:text-red-200">
              Count: <strong>{uninsuredPeople.length}</strong> people
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={runSelectionRound}
            disabled={insuredPeople.length === 0 || autoPlay}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <TrendingDown className="w-5 h-5" />
            Next Round
          </button>
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            disabled={insuredPeople.length === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              autoPlay
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Play className="w-5 h-5" />
            {autoPlay ? 'Stop' : 'Auto-Play'}
          </button>
          <button
            onClick={initializePopulation}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>

        {/* Market Collapse Warning */}
        <AnimatePresence>
          {insuredPeople.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-6 p-4 bg-red-100 dark:bg-red-900/30 rounded-lg border-2 border-red-400 dark:border-red-600"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
                <div>
                  <h4 className="font-bold text-red-900 dark:text-red-100 text-lg">Market Collapsed!</h4>
                  <p className="text-red-800 dark:text-red-200">
                    Everyone has left the insurance market. This is the end result of the adverse selection death spiral.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
            Market Evolution Over Time
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={history} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="round" stroke="#6B7280" />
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
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="insured"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.3}
                name="# Insured"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="premium"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.3}
                name="Premium ($)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Policy Solutions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800"
      >
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
          Policy Solutions: The Affordable Care Act Example
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Individual Mandate</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Require everyone to have insurance</strong> (or pay a penalty).
              This keeps healthy people in the pool, preventing the death spiral.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">No Pre-existing Conditions</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Insurers must accept everyone</strong> at the same price.
              But this only works WITH the mandate — otherwise only sick people buy!
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Subsidies</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Help lower-income people afford insurance</strong>.
              Makes the premium more acceptable to healthy people who might otherwise exit.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Employer-Based Insurance</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Group insurance through employers</strong> creates pools that mix healthy and sick,
              avoiding individual selection.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdverseSelection;
