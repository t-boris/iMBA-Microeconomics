import { useState } from 'react';
import { motion } from 'framer-motion';
import { Handshake, Scale, AlertTriangle, TrendingUp, Users, Shield, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// SVG component for deadweight loss visualization
const DeadweightLossGraph = ({
  cartelPrice,
  cartelQ,
  competitivePrice,
  competitiveQ,
  maxPrice
}: {
  cartelPrice: number;
  cartelQ: number;
  competitivePrice: number;
  competitiveQ: number;
  maxPrice: number;
}) => {
  // SVG dimensions
  const width = 500;
  const height = 350;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  // Scale functions
  const scaleX = (q: number) => padding.left + (q / competitiveQ) * graphWidth * 0.9;
  const scaleY = (p: number) => padding.top + graphHeight - (p / maxPrice) * graphHeight * 0.9;

  // Points for the demand curve: P = maxPrice - (maxPrice - competitivePrice) * Q / competitiveQ
  // This ensures the line passes exactly through (0, maxPrice) and (competitiveQ, competitivePrice)
  const demandStart = { x: scaleX(0), y: scaleY(maxPrice) };
  // Extend line 10% beyond competitive Q, calculate exact y using demand equation
  const extendedQ = competitiveQ * 1.1;
  const extendedP = maxPrice - (maxPrice - competitivePrice) * (extendedQ / competitiveQ);
  const demandEnd = { x: scaleX(extendedQ), y: scaleY(Math.max(0, extendedP)) };

  // Key points
  const competitivePoint = { x: scaleX(competitiveQ), y: scaleY(competitivePrice) };
  const cartelQOnMC = { x: scaleX(cartelQ), y: scaleY(competitivePrice) };
  const cartelQOnDemand = { x: scaleX(cartelQ), y: scaleY(cartelPrice) };

  // Consumer Surplus under collusion (triangle above cartel price, below demand, to left of Q_cartel)
  const consumerSurplusPath = `
    M ${scaleX(0)} ${scaleY(maxPrice)}
    L ${cartelQOnDemand.x} ${cartelQOnDemand.y}
    L ${scaleX(0)} ${scaleY(cartelPrice)}
    Z
  `;

  // Producer Surplus under collusion (rectangle: P_cartel to MC, width Q_cartel)
  const producerSurplusPath = `
    M ${scaleX(0)} ${scaleY(cartelPrice)}
    L ${cartelQOnDemand.x} ${cartelQOnDemand.y}
    L ${cartelQOnMC.x} ${cartelQOnMC.y}
    L ${scaleX(0)} ${scaleY(competitivePrice)}
    Z
  `;

  // Deadweight Loss Triangle
  const deadweightLossPath = `
    M ${cartelQOnDemand.x} ${cartelQOnDemand.y}
    L ${competitivePoint.x} ${competitivePoint.y}
    L ${cartelQOnMC.x} ${cartelQOnMC.y}
    Z
  `;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-lg mx-auto">
      {/* Grid lines */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect x={padding.left} y={padding.top} width={graphWidth} height={graphHeight} fill="url(#grid)" />

      {/* Consumer Surplus (green, above cartel price) */}
      <path d={consumerSurplusPath} fill="#22c55e" fillOpacity="0.3" stroke="#22c55e" strokeWidth="1" />

      {/* Producer Surplus / Cartel Profit (amber) */}
      <path d={producerSurplusPath} fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="1" />

      {/* Deadweight Loss (red triangle) */}
      <path d={deadweightLossPath} fill="#ef4444" fillOpacity="0.5" stroke="#ef4444" strokeWidth="2" />

      {/* Axes */}
      <line x1={padding.left} y1={padding.top} x2={padding.left} y2={height - padding.bottom} stroke="#374151" strokeWidth="2" />
      <line x1={padding.left} y1={height - padding.bottom} x2={width - padding.right} y2={height - padding.bottom} stroke="#374151" strokeWidth="2" />

      {/* Demand curve (blue) - drawn as path through competitive point to ensure exact intersection */}
      <path
        d={`M ${demandStart.x} ${demandStart.y} L ${competitivePoint.x} ${competitivePoint.y} L ${demandEnd.x} ${demandEnd.y}`}
        stroke="#3b82f6"
        strokeWidth="3"
        fill="none"
      />
      <text x={demandEnd.x - 10} y={demandEnd.y + 20} fill="#3b82f6" fontSize="12" fontWeight="bold">D</text>

      {/* MC = AC line (horizontal, at competitive price) */}
      <line
        x1={padding.left}
        y1={scaleY(competitivePrice)}
        x2={width - padding.right - 20}
        y2={scaleY(competitivePrice)}
        stroke="#10b981"
        strokeWidth="2"
        strokeDasharray="5,5"
      />
      <text x={width - padding.right - 15} y={scaleY(competitivePrice) + 4} fill="#10b981" fontSize="11" fontWeight="bold">MC = AC</text>

      {/* Cartel price line (horizontal dashed) */}
      <line
        x1={padding.left}
        y1={scaleY(cartelPrice)}
        x2={cartelQOnDemand.x}
        y2={scaleY(cartelPrice)}
        stroke="#f59e0b"
        strokeWidth="1.5"
        strokeDasharray="4,4"
      />

      {/* Cartel quantity line (vertical dashed) */}
      <line
        x1={cartelQOnDemand.x}
        y1={scaleY(cartelPrice)}
        x2={cartelQOnDemand.x}
        y2={height - padding.bottom}
        stroke="#f59e0b"
        strokeWidth="1.5"
        strokeDasharray="4,4"
      />

      {/* Competitive quantity line (vertical dashed) */}
      <line
        x1={competitivePoint.x}
        y1={competitivePoint.y}
        x2={competitivePoint.x}
        y2={height - padding.bottom}
        stroke="#10b981"
        strokeWidth="1.5"
        strokeDasharray="4,4"
      />

      {/* Points */}
      <circle cx={cartelQOnDemand.x} cy={cartelQOnDemand.y} r="5" fill="#f59e0b" stroke="white" strokeWidth="2" />
      <circle cx={competitivePoint.x} cy={competitivePoint.y} r="5" fill="#10b981" stroke="white" strokeWidth="2" />

      {/* Labels */}
      <text x={padding.left - 45} y={scaleY(cartelPrice) + 4} fill="#f59e0b" fontSize="12" fontWeight="bold">P_fix</text>
      <text x={padding.left - 40} y={scaleY(competitivePrice) + 4} fill="#10b981" fontSize="12" fontWeight="bold">P_c</text>
      <text x={cartelQOnDemand.x - 10} y={height - padding.bottom + 20} fill="#f59e0b" fontSize="12" fontWeight="bold">Q_fix</text>
      <text x={competitivePoint.x - 10} y={height - padding.bottom + 20} fill="#10b981" fontSize="12" fontWeight="bold">Q_c</text>

      {/* Axis labels */}
      <text x={padding.left - 40} y={padding.top - 10} fill="#374151" fontSize="12" fontWeight="bold">Price ($)</text>
      <text x={width - padding.right - 40} y={height - padding.bottom + 35} fill="#374151" fontSize="12" fontWeight="bold">Quantity</text>

      {/* Legend labels on the graph */}
      <text x={scaleX(cartelQ * 0.3)} y={scaleY(cartelPrice + 15)} fill="#22c55e" fontSize="10" fontWeight="bold">Consumer</text>
      <text x={scaleX(cartelQ * 0.3)} y={scaleY(cartelPrice + 15) + 12} fill="#22c55e" fontSize="10" fontWeight="bold">Surplus</text>

      <text x={scaleX(cartelQ * 0.3)} y={scaleY((cartelPrice + competitivePrice) / 2)} fill="#f59e0b" fontSize="10" fontWeight="bold">Producer</text>
      <text x={scaleX(cartelQ * 0.3)} y={scaleY((cartelPrice + competitivePrice) / 2) + 12} fill="#f59e0b" fontSize="10" fontWeight="bold">Surplus</text>

      <text x={scaleX(cartelQ * 1.05)} y={scaleY((cartelPrice + competitivePrice) / 2) - 5} fill="#ef4444" fontSize="10" fontWeight="bold">DWL</text>
    </svg>
  );
};

const Collusion = () => {
  // Market parameters
  const [numFirms, setNumFirms] = useState(2);
  const a = 100; // Demand intercept
  const c = 10;  // Marginal cost

  // Calculate outcomes under different scenarios
  const monopolyQ = (a - c) / 2;
  const monopolyP = (a + c) / 2;
  const monopolyProfit = (monopolyP - c) * monopolyQ;

  const cartelQPerFirm = monopolyQ / numFirms;
  const cartelProfitPerFirm = monopolyProfit / numFirms;

  const cournotQPerFirm = (a - c) / (numFirms + 1);
  const cournotTotalQ = numFirms * cournotQPerFirm;
  const cournotP = a - cournotTotalQ;
  const cournotProfitPerFirm = (cournotP - c) * cournotQPerFirm;

  // Cheating payoff: if one firm deviates while others follow cartel
  const cartelOthersQ = cartelQPerFirm * (numFirms - 1);
  const cheaterBestResponse = (a - c - cartelOthersQ) / 2;
  const cheaterTotalQ = cheaterBestResponse + cartelOthersQ;
  const cheaterPrice = a - cheaterTotalQ;
  const cheaterProfit = (cheaterPrice - c) * cheaterBestResponse;
  const suckerProfit = (cheaterPrice - c) * cartelQPerFirm;

  // Comparison data for chart
  const comparisonData = [
    {
      name: 'Cartel',
      profit: cartelProfitPerFirm,
      color: '#10b981',
    },
    {
      name: 'Cournot',
      profit: cournotProfitPerFirm,
      color: '#3b82f6',
    },
    {
      name: 'Cheater',
      profit: cheaterProfit,
      color: '#ef4444',
    },
    {
      name: 'Sucker',
      profit: suckerProfit,
      color: '#f59e0b',
    },
  ];

  // Stability factors
  const [stabilityFactors, setStabilityFactors] = useState({
    fewFirms: true,
    similarCosts: true,
    homogeneous: false,
    highBarriers: true,
    frequentInteraction: true,
    transparentPrices: false,
  });

  const stabilityScore = Object.values(stabilityFactors).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-900/20 to-yellow-900/20 p-6 rounded-xl border border-amber-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-600 rounded-lg">
            <Handshake className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Collusion & Cartels
            </h2>
            <p className="text-gray-300 leading-relaxed">
              <strong>Collusion</strong> occurs when firms coordinate their actions to increase joint
              profits, typically by restricting output or fixing prices. A <strong>cartel</strong> is
              a formal agreement to collude.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Why Collude */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          Why Do Firms Collude?
        </h3>
        <p className="text-gray-300 mb-4">
          By acting together as a monopolist, firms can earn higher profits than competing individually.
          The cartel restricts total output to the monopoly level and splits the monopoly profit.
        </p>
        <div className="bg-green-900/20 p-4 rounded-lg border border-green-800 mb-4">
          <p className="text-green-400 font-mono text-center text-lg">
            π<sub>Cartel</sub> &gt; π<sub>Cournot</sub> &gt; π<sub>Bertrand</sub>
          </p>
          <p className="text-sm text-green-400 text-center mt-2">
            Cartel profits exceed competitive oligopoly profits
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800 text-center">
            <p className="text-sm text-green-400">Cartel Price</p>
            <p className="text-2xl font-bold text-green-400">${monopolyP.toFixed(0)}</p>
          </div>
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800 text-center">
            <p className="text-sm text-blue-400">Cournot Price</p>
            <p className="text-2xl font-bold text-blue-400">${cournotP.toFixed(0)}</p>
          </div>
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800 text-center">
            <p className="text-sm text-purple-400">Competitive Price</p>
            <p className="text-2xl font-bold text-purple-400">${c}</p>
          </div>
        </div>
      </motion.div>

      {/* Welfare Effects: Consumer Surplus, Producer Surplus, Deadweight Loss */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-red-600" />
          Welfare Effects of Collusion
        </h3>

        <div className="bg-red-900/20 p-4 rounded-lg border border-red-800 mb-4">
          <p className="text-red-400 italic text-center">
            "Collusion creates the same consequences as monopoly"
          </p>
        </div>

        <p className="text-gray-300 mb-4">
          When firms collude, they restrict output to raise prices above competitive levels. This creates
          a <strong>deadweight loss</strong> — a loss of total surplus that goes to no one.
        </p>

        {/* SVG Graph */}
        <div className="mb-6">
          <DeadweightLossGraph
            cartelPrice={monopolyP}
            cartelQ={monopolyQ}
            competitivePrice={c}
            competitiveQ={a - c}
            maxPrice={a}
          />
        </div>

        {/* Legend */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="flex items-center gap-2 p-2 bg-green-900/20 rounded border border-green-800">
            <div className="w-4 h-4 bg-green-500 opacity-50 rounded"></div>
            <span className="text-sm text-green-400 font-medium">Consumer Surplus</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-amber-900/20 rounded border border-amber-800">
            <div className="w-4 h-4 bg-amber-500 opacity-50 rounded"></div>
            <span className="text-sm text-amber-400 font-medium">Producer Surplus</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-red-900/20 rounded border border-red-800">
            <div className="w-4 h-4 bg-red-500 opacity-50 rounded"></div>
            <span className="text-sm text-red-400 font-medium">Deadweight Loss</span>
          </div>
        </div>

        {/* Explanation cards */}
        <div className="space-y-3">
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2">Consumer Surplus Shrinks</h4>
            <p className="text-sm text-green-400">
              At the cartel price P<sub>fix</sub> = ${monopolyP.toFixed(0)}, consumers pay more and buy less
              (Q<sub>fix</sub> = {monopolyQ.toFixed(0)} vs Q<sub>c</sub> = {(a - c).toFixed(0)}).
              Some consumer surplus is <strong>transferred to producers</strong> as higher profits,
              and some is <strong>lost entirely</strong> as deadweight loss.
            </p>
          </div>

          <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">Producer Surplus Increases</h4>
            <p className="text-sm text-amber-400">
              Producers gain the rectangle between P<sub>fix</sub> and P<sub>c</sub> (marginal cost),
              but this is a <strong>wealth transfer from consumers</strong>, not new value created.
              Cartel profit = ${((monopolyP - c) * monopolyQ).toFixed(0)}
            </p>
          </div>

          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-red-300 mb-2">Deadweight Loss (DWL)</h4>
            <p className="text-sm text-red-400">
              The red triangle represents trades that <strong>would have happened</strong> at competitive
              prices but don't occur due to collusion. This surplus is <strong>lost to society</strong> —
              it goes to neither consumers nor producers.
            </p>
            <p className="text-sm text-red-400 mt-2 font-mono">
              DWL = ½ × (P<sub>fix</sub> - P<sub>c</sub>) × (Q<sub>c</sub> - Q<sub>fix</sub>) = ${(0.5 * (monopolyP - c) * ((a - c) - monopolyQ)).toFixed(0)}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quotas and Coordination */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.13 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">How Cartels Coordinate: Quotas</h3>

        <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-800 mb-4">
          <p className="text-indigo-400 italic">
            <strong>Quota</strong> — an assigned production level used to maintain coordinated output in a cartel.
          </p>
        </div>

        <p className="text-gray-300 mb-4">
          To achieve monopoly profits, cartels must restrict total output. Each member is assigned a <strong>quota</strong> —
          a maximum quantity they can produce. The sum of all quotas equals the monopoly quantity.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-300 mb-2">Quota Allocation Methods</h4>
            <ul className="text-sm text-purple-400 space-y-1">
              <li>• <strong>Equal shares:</strong> Each firm gets Q<sub>m</sub>/n</li>
              <li>• <strong>Historical market share:</strong> Based on past sales</li>
              <li>• <strong>Production capacity:</strong> Proportional to capacity</li>
              <li>• <strong>Geographic regions:</strong> Territorial allocation</li>
            </ul>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
            <h4 className="font-semibold text-white mb-2">OPEC Example</h4>
            <p className="text-sm text-gray-300">
              OPEC assigns production quotas to member countries to control global oil supply.
              Total OPEC production target is set, then allocated among members based on reserves,
              capacity, and political negotiations.
            </p>
          </div>
        </div>

        <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
          <h4 className="font-semibold text-amber-300 mb-2">The Quota Problem</h4>
          <p className="text-sm text-amber-400">
            With {numFirms} firms, the monopoly quantity of {monopolyQ.toFixed(0)} is split into quotas of{' '}
            <strong>{cartelQPerFirm.toFixed(1)} units each</strong>. But each firm's profit-maximizing response
            (if others follow quotas) is to produce <strong>{cheaterBestResponse.toFixed(1)} units</strong> —
            {((cheaterBestResponse / cartelQPerFirm - 1) * 100).toFixed(0)}% more than their quota!
          </p>
        </div>
      </motion.div>

      {/* Interactive Profit Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Profit Comparison by Strategy</h3>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Number of Firms in Cartel: {numFirms}
          </label>
          <input
            type="range"
            min="2"
            max="8"
            value={numFirms}
            onChange={(e) => setNumFirms(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-400 mt-1">More firms = harder to maintain collusion</p>
        </div>

        <div className="h-64 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'Profit per Firm ($)', angle: -90, position: 'insideLeft' }} />
              <Tooltip formatter={(value: number) => `$${value.toFixed(0)}`} />
              <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
                {comparisonData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="p-3 bg-green-900/20 rounded-lg border border-green-800">
            <p className="text-green-400 font-medium">Cartel Member</p>
            <p className="text-green-300 font-bold">${cartelProfitPerFirm.toFixed(0)}</p>
          </div>
          <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-800">
            <p className="text-blue-400 font-medium">Cournot Competitor</p>
            <p className="text-blue-300 font-bold">${cournotProfitPerFirm.toFixed(0)}</p>
          </div>
          <div className="p-3 bg-red-900/20 rounded-lg border border-red-800">
            <p className="text-red-400 font-medium">Cheater (Defector)</p>
            <p className="text-red-300 font-bold">${cheaterProfit.toFixed(0)}</p>
          </div>
          <div className="p-3 bg-amber-900/20 rounded-lg border border-amber-800">
            <p className="text-amber-400 font-medium">Sucker (Loyal)</p>
            <p className="text-amber-300 font-bold">${suckerProfit.toFixed(0)}</p>
          </div>
        </div>
      </motion.div>

      {/* The Cheating Incentive */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          Why Cartels Are Unstable
        </h3>
        <p className="text-gray-300 mb-4">
          Cartels face a fundamental problem: each member has an incentive to cheat!
          This is exactly the Prisoner's Dilemma.
        </p>

        <div className="space-y-4">
          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-red-300 mb-2">The Cheating Incentive</h4>
            <p className="text-sm text-red-400 mb-2">
              If all other firms restrict output to cartel quota ({cartelQPerFirm.toFixed(1)} each),
              one firm can secretly produce more ({cheaterBestResponse.toFixed(1)}) and earn
              ${cheaterProfit.toFixed(0)} instead of ${cartelProfitPerFirm.toFixed(0)}!
            </p>
            <div className="flex items-center gap-2 text-red-400">
              <span className="font-mono text-lg">
                Gain from cheating: +${(cheaterProfit - cartelProfitPerFirm).toFixed(0)}
              </span>
            </div>
          </div>

          <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">The Sucker's Payoff</h4>
            <p className="text-sm text-amber-400">
              If you stay loyal while others cheat, you earn only ${suckerProfit.toFixed(0)} —
              less than Cournot competition (${cournotProfitPerFirm.toFixed(0)})!
            </p>
          </div>

          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">Detection Difficulty</h4>
            <p className="text-sm text-blue-400">
              Secret price cuts or output increases are hard to detect, making enforcement difficult.
              The more firms in the cartel, the harder it is to monitor everyone.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Factors Affecting Stability */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          Cartel Stability Factors
        </h3>
        <p className="text-gray-400 mb-4">
          Click to toggle factors that affect cartel stability:
        </p>

        <div className="grid md:grid-cols-2 gap-3 mb-4">
          {[
            { key: 'fewFirms', label: 'Few Firms', desc: 'Easier to monitor and coordinate' },
            { key: 'similarCosts', label: 'Similar Costs', desc: 'Less disagreement over pricing' },
            { key: 'homogeneous', label: 'Homogeneous Products', desc: 'Makes cheating more tempting' },
            { key: 'highBarriers', label: 'High Entry Barriers', desc: 'Prevents new competitors' },
            { key: 'frequentInteraction', label: 'Frequent Interaction', desc: 'Enables punishment strategies' },
            { key: 'transparentPrices', label: 'Transparent Prices', desc: 'Easier to detect cheating' },
          ].map((factor) => (
            <button
              key={factor.key}
              onClick={() => setStabilityFactors(prev => ({
                ...prev,
                [factor.key]: !prev[factor.key as keyof typeof prev]
              }))}
              className={`p-3 rounded-lg border text-left transition-all ${
                stabilityFactors[factor.key as keyof typeof stabilityFactors]
                  ? 'bg-green-900/20 border-green-800'
                  : 'bg-slate-900/50 border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                  stabilityFactors[factor.key as keyof typeof stabilityFactors]
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-400'
                }`}>
                  {stabilityFactors[factor.key as keyof typeof stabilityFactors] && (
                    <span className="text-white text-xs">✓</span>
                  )}
                </div>
                <span className="font-medium text-white">{factor.label}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1 ml-6">{factor.desc}</p>
            </button>
          ))}
        </div>

        <div className={`p-4 rounded-lg ${
          stabilityScore >= 5 ? 'bg-green-900/20 border border-green-800' :
          stabilityScore >= 3 ? 'bg-amber-900/20 border border-amber-800' :
          'bg-red-900/20 border border-red-800'
        }`}>
          <div className="flex items-center justify-between">
            <span className="font-semibold">Stability Score:</span>
            <span className={`text-xl font-bold ${
              stabilityScore >= 5 ? 'text-green-400' :
              stabilityScore >= 3 ? 'text-amber-400' :
              'text-red-400'
            }`}>
              {stabilityScore}/6
            </span>
          </div>
          <p className="text-sm mt-2">
            {stabilityScore >= 5 ? 'Cartel is likely to be stable' :
             stabilityScore >= 3 ? 'Cartel stability is uncertain' :
             'Cartel is likely to collapse'}
          </p>
        </div>
      </motion.div>

      {/* Legal Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5 text-purple-600" />
          Legal Status & Enforcement
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-red-300 mb-2">Illegal (Most Countries)</h4>
            <p className="text-sm text-red-400 mb-2">
              Price fixing and market allocation agreements violate antitrust laws:
            </p>
            <ul className="text-sm text-red-400 space-y-1">
              <li>• <strong>US:</strong> Sherman Act (1890) - criminal penalties</li>
              <li>• <strong>EU:</strong> Article 101 TFEU - fines up to 10% of revenue</li>
              <li>• <strong>UK:</strong> Competition Act 1998</li>
            </ul>
          </div>
          <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
            <h4 className="font-semibold text-amber-300 mb-2">Exceptions</h4>
            <p className="text-sm text-amber-400 mb-2">
              Some cartels operate legally:
            </p>
            <ul className="text-sm text-amber-400 space-y-1">
              <li>• <strong>OPEC:</strong> Sovereign nations, not private firms</li>
              <li>• <strong>Export cartels:</strong> Some countries allow</li>
              <li>• <strong>Crisis cartels:</strong> Temporary, regulated</li>
            </ul>
          </div>
        </div>

        <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
          <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Leniency Programs
          </h4>
          <p className="text-sm text-blue-400">
            Many jurisdictions offer immunity or reduced penalties to the first cartel member
            who reports the conspiracy. This destabilizes cartels by creating a "race to confess"
            when members suspect detection is imminent.
          </p>
        </div>
      </motion.div>

      {/* Famous Cartels */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Notable Cartel Cases</h3>
        <div className="space-y-3">
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-white">Lysine Cartel (1992-1995)</h4>
              <span className="text-red-600 font-medium">$100M+ fines</span>
            </div>
            <p className="text-sm text-gray-400">
              ADM and others fixed prices of lysine (animal feed additive). FBI recorded meetings.
              Inspired the movie "The Informant!"
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-white">LCD Panel Cartel (2001-2006)</h4>
              <span className="text-red-600 font-medium">$1.4B+ fines</span>
            </div>
            <p className="text-sm text-gray-400">
              Samsung, LG, AU Optronics, and others met monthly to fix LCD panel prices for TVs
              and monitors. Multiple executives imprisoned.
            </p>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold text-white">Auto Parts Cartels (2000s-2010s)</h4>
              <span className="text-red-600 font-medium">$2.9B+ fines</span>
            </div>
            <p className="text-sm text-gray-400">
              Dozens of Japanese suppliers fixed prices on parts sold to automakers. Over 65 companies
              and 90 individuals charged.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Takeaways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-amber-900/20 to-yellow-900/20 p-6 rounded-xl border border-amber-800"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Key Takeaways</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
            <p className="text-gray-300">Collusion can raise industry profits to monopoly levels by restricting output</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
            <p className="text-gray-300">Cartels are inherently unstable because each member has an incentive to cheat</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
            <p className="text-gray-300">Stability depends on few firms, detection ability, and repeated interaction</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
            <p className="text-gray-300">Most explicit collusion is illegal, with severe criminal and civil penalties</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Collusion;
