import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  Legend,
} from 'recharts';

const BestResponseCurves = () => {
  const [player1Strategy, setPlayer1Strategy] = useState(60);
  const [player2Strategy, setPlayer2Strategy] = useState(60);

  // Best response functions for a simple game
  // Player 1's best response: S1* = 100 - 0.5*S2
  // Player 2's best response: S2* = 100 - 0.5*S1
  // Nash equilibrium: S1 = S2 = 66.67
  const bestResponse1 = (s2: number) => Math.max(0, Math.min(100, 100 - 0.5 * s2));
  const bestResponse2 = (s1: number) => Math.max(0, Math.min(100, 100 - 0.5 * s1));

  // Nash equilibrium point
  const nashS1 = 200 / 3; // ≈ 66.67
  const nashS2 = 200 / 3;

  // Generate best response curve data
  const brData = useMemo(() => {
    const data = [];
    for (let s = 0; s <= 100; s += 2) {
      data.push({
        s1: s,
        br1: bestResponse1(s),
        br2: bestResponse2(s),
      });
    }
    return data;
  }, []);

  // Check if current strategies are best responses
  const isPlayer1BestResponse = Math.abs(player1Strategy - bestResponse1(player2Strategy)) < 3;
  const isPlayer2BestResponse = Math.abs(player2Strategy - bestResponse2(player1Strategy)) < 3;
  const isNashEquilibrium = isPlayer1BestResponse && isPlayer2BestResponse;

  // Payoffs (simplified)
  const payoff1 = player1Strategy * (100 - player1Strategy - 0.5 * player2Strategy);
  const payoff2 = player2Strategy * (100 - player2Strategy - 0.5 * player1Strategy);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
    >
      <h3 className="text-xl font-semibold text-white mb-4">
        Interactive: Finding Nash Equilibrium with Best Response Curves
      </h3>
      <p className="text-gray-300 mb-4">
        Drag the sliders to choose strategies for each player. The Nash equilibrium is where
        both best response curves intersect — where each player is simultaneously best-responding
        to the other.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Player 1 Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-blue-400">
              Player 1 Strategy (S₁): <span className="font-bold">{player1Strategy}</span>
            </label>
            {isPlayer1BestResponse ? (
              <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded">Best Response!</span>
            ) : (
              <span className="text-xs bg-red-900/30 text-red-400 px-2 py-1 rounded">Not Best Response</span>
            )}
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={player1Strategy}
            onChange={(e) => setPlayer1Strategy(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-400 mt-1">
            Best response to S₂={player2Strategy}: {bestResponse1(player2Strategy).toFixed(1)}
          </p>
        </div>

        {/* Player 2 Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-green-400">
              Player 2 Strategy (S₂): <span className="font-bold">{player2Strategy}</span>
            </label>
            {isPlayer2BestResponse ? (
              <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded">Best Response!</span>
            ) : (
              <span className="text-xs bg-red-900/30 text-red-400 px-2 py-1 rounded">Not Best Response</span>
            )}
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={player2Strategy}
            onChange={(e) => setPlayer2Strategy(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-400 mt-1">
            Best response to S₁={player1Strategy}: {bestResponse2(player1Strategy).toFixed(1)}
          </p>
        </div>
      </div>

      {/* Status */}
      <div className={`p-4 rounded-lg mb-6 ${isNashEquilibrium ? 'bg-green-900/20 border border-green-800' : 'bg-yellow-900/20 border border-yellow-800'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-4 h-4 rounded-full ${isNashEquilibrium ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
          <div>
            <p className={`font-semibold ${isNashEquilibrium ? 'text-green-300' : 'text-yellow-300'}`}>
              {isNashEquilibrium ? 'Nash Equilibrium Reached!' : 'Not in Equilibrium'}
            </p>
            <p className={`text-sm ${isNashEquilibrium ? 'text-green-400' : 'text-yellow-400'}`}>
              {isNashEquilibrium
                ? 'Both players are playing their best response. Neither wants to deviate.'
                : 'At least one player could improve by changing strategy.'}
            </p>
          </div>
        </div>
      </div>

      {/* Payoffs */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-800">
          <div className="text-sm text-blue-400">Player 1 Payoff</div>
          <div className="text-2xl font-bold text-blue-300">{payoff1.toFixed(0)}</div>
        </div>
        <div className="bg-green-900/20 p-4 rounded-lg border border-green-800">
          <div className="text-sm text-green-400">Player 2 Payoff</div>
          <div className="text-2xl font-bold text-green-300">{payoff2.toFixed(0)}</div>
        </div>
      </div>

      {/* Best Response Curves Graph */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            type="number"
            dataKey="s1"
            domain={[0, 100]}
            label={{ value: 'Strategy (S)', position: 'insideBottom', offset: -10, fill: '#9CA3AF' }}
            stroke="#6B7280"
          />
          <YAxis
            type="number"
            domain={[0, 100]}
            label={{ value: 'Best Response', angle: -90, position: 'insideLeft', fill: '#9CA3AF' }}
            stroke="#6B7280"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem',
              color: '#F3F4F6'
            }}
            formatter={(value: number) => value.toFixed(1)}
          />
          <Legend />

          {/* Player 1's Best Response Curve: BR1(S2) */}
          <Line
            data={brData}
            type="monotone"
            dataKey="br1"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={false}
            name="BR₁(S₂): Player 1's Best Response"
          />

          {/* Player 2's Best Response Curve: BR2(S1) */}
          <Line
            data={brData}
            type="monotone"
            dataKey="br2"
            stroke="#10B981"
            strokeWidth={3}
            dot={false}
            name="BR₂(S₁): Player 2's Best Response"
          />

          {/* Nash Equilibrium Point */}
          <ReferenceDot
            x={nashS1}
            y={nashS2}
            r={8}
            fill="#EF4444"
            stroke="#FCA5A5"
            strokeWidth={2}
          />

          {/* Current Position */}
          <ReferenceDot
            x={player1Strategy}
            y={player2Strategy}
            r={10}
            fill={isNashEquilibrium ? '#10B981' : '#F59E0B'}
            stroke={isNashEquilibrium ? '#059669' : '#D97706'}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-800">
          <p className="text-sm text-blue-400">
            <strong>Blue line (BR₁):</strong> Player 1's best response to each possible S₂
          </p>
        </div>
        <div className="p-3 bg-green-900/20 rounded-lg border border-green-800">
          <p className="text-sm text-green-400">
            <strong>Green line (BR₂):</strong> Player 2's best response to each possible S₁
          </p>
        </div>
      </div>
      <div className="mt-2 p-3 bg-red-900/20 rounded-lg border border-red-800">
        <p className="text-sm text-red-400">
          <strong>Red dot:</strong> Nash Equilibrium at (S₁={nashS1.toFixed(1)}, S₂={nashS2.toFixed(1)}) —
          where best response curves intersect
        </p>
      </div>
    </motion.div>
  );
};

export default BestResponseCurves;
