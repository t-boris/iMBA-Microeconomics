import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Wheat,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Minus,
} from 'lucide-react';

interface RealMarket {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  conditions: {
    manyParticipants: { status: 'yes' | 'partial' | 'no'; note: string };
    homogeneous: { status: 'yes' | 'partial' | 'no'; note: string };
    freeEntry: { status: 'yes' | 'partial' | 'no'; note: string };
    perfectInfo: { status: 'yes' | 'partial' | 'no'; note: string };
  };
  overallMatch: number; // 0-100
  keyDeviations: string[];
}

const realMarkets: RealMarket[] = [
  {
    id: 'agriculture',
    name: 'Agricultural Markets',
    description: 'Wheat, corn, soybeans, and other commodity crops',
    icon: <Wheat className="w-8 h-8" />,
    color: 'from-green-500 to-emerald-600',
    conditions: {
      manyParticipants: {
        status: 'yes',
        note: 'Thousands of farmers and buyers worldwide',
      },
      homogeneous: {
        status: 'yes',
        note: 'Standardized grades (e.g., #2 Yellow Corn)',
      },
      freeEntry: {
        status: 'partial',
        note: 'Need land and capital, but relatively accessible',
      },
      perfectInfo: {
        status: 'yes',
        note: 'Prices published daily, futures markets provide transparency',
      },
    },
    overallMatch: 85,
    keyDeviations: [
      'Government subsidies can distort prices',
      'Weather creates supply uncertainty',
      'Some entry barriers (land costs, equipment)',
    ],
  },
  {
    id: 'stock-market',
    name: 'Stock Market',
    description: 'Trading of publicly listed company shares',
    icon: <TrendingUp className="w-8 h-8" />,
    color: 'from-blue-500 to-indigo-600',
    conditions: {
      manyParticipants: {
        status: 'yes',
        note: 'Millions of traders worldwide',
      },
      homogeneous: {
        status: 'yes',
        note: 'One share of stock is identical to another',
      },
      freeEntry: {
        status: 'yes',
        note: 'Anyone can open a brokerage account',
      },
      perfectInfo: {
        status: 'partial',
        note: 'Prices are transparent, but insider information exists',
      },
    },
    overallMatch: 80,
    keyDeviations: [
      'Information asymmetries (insider trading)',
      'Market makers and institutional investors have advantages',
      'Behavioral biases affect individual traders',
    ],
  },
  {
    id: 'forex',
    name: 'Foreign Exchange (Forex)',
    description: 'Currency trading in global markets',
    icon: <DollarSign className="w-8 h-8" />,
    color: 'from-purple-500 to-pink-600',
    conditions: {
      manyParticipants: {
        status: 'yes',
        note: 'Banks, institutions, governments, and individuals',
      },
      homogeneous: {
        status: 'yes',
        note: '$1 USD is identical regardless of source',
      },
      freeEntry: {
        status: 'yes',
        note: 'Low barriers for retail trading',
      },
      perfectInfo: {
        status: 'yes',
        note: 'Real-time price quotes globally available',
      },
    },
    overallMatch: 90,
    keyDeviations: [
      'Central bank interventions can affect prices',
      'Large institutions may have market impact',
      'Geopolitical events create volatility',
    ],
  },
];

const conditionLabels = {
  manyParticipants: 'Many Participants',
  homogeneous: 'Homogeneous Product',
  freeEntry: 'Free Entry/Exit',
  perfectInfo: 'Perfect Information',
};

const StatusIcon = ({ status }: { status: 'yes' | 'partial' | 'no' }) => {
  switch (status) {
    case 'yes':
      return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case 'partial':
      return <Minus className="w-5 h-5 text-amber-500" />;
    case 'no':
      return <XCircle className="w-5 h-5 text-red-500" />;
  }
};

const PerfectCompetitionReality = () => {
  const [selectedMarket, setSelectedMarket] = useState<string>(realMarkets[0].id);

  const selected = realMarkets.find(m => m.id === selectedMarket);

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-xl p-8 border border-amber-800"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 text-amber-500 flex-shrink-0" />
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              The Theory vs. Reality Gap
            </h3>
            <p className="text-gray-300 leading-relaxed mb-3">
              Perfect competition is a <strong>theoretical ideal</strong>, not a description of
              real markets. While no market perfectly satisfies all four conditions, some markets
              come remarkably close.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Understanding which conditions hold and which don't helps us predict how real markets
              will behave and where they'll deviate from the perfect competition model.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Market Selection */}
      <div className="grid md:grid-cols-3 gap-4">
        {realMarkets.map((market, index) => (
          <motion.button
            key={market.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedMarket(market.id)}
            className={`
              text-left p-6 rounded-xl transition-all duration-300
              ${selectedMarket === market.id
                ? 'bg-slate-800 shadow-xl scale-105 ring-2 ring-primary-400'
                : 'bg-slate-800 shadow-lg hover:shadow-xl'
              }
            `}
          >
            <div className={`
              inline-block p-4 rounded-xl bg-gradient-to-r ${market.color} mb-4
            `}>
              <span className="text-white">{market.icon}</span>
            </div>
            <h4 className="font-bold text-white mb-2">{market.name}</h4>
            <p className="text-sm text-gray-400 mb-4">{market.description}</p>

            {/* Match percentage */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${market.overallMatch}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`h-full bg-gradient-to-r ${market.color}`}
                />
              </div>
              <span className="text-sm font-bold text-white">
                {market.overallMatch}%
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Detailed Analysis */}
      {selected && (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 rounded-xl shadow-lg overflow-hidden"
        >
          {/* Header */}
          <div className={`bg-gradient-to-r ${selected.color} p-8 text-white`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                  {selected.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{selected.name}</h3>
                  <p className="text-white/90 mt-2">{selected.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{selected.overallMatch}%</div>
                <div className="text-white/80">Match Score</div>
              </div>
            </div>
          </div>

          {/* Conditions Checklist */}
          <div className="p-8">
            <h4 className="text-2xl font-bold text-white mb-6">
              Condition-by-Condition Analysis
            </h4>
            <div className="space-y-4">
              {Object.entries(selected.conditions).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    p-6 rounded-xl border-2 transition-all
                    ${value.status === 'yes'
                      ? 'bg-green-900/30 border-green-700'
                      : value.status === 'partial'
                      ? 'bg-amber-900/30 border-amber-700'
                      : 'bg-red-900/30 border-red-700'
                    }
                  `}
                >
                  <div className="flex items-start gap-4">
                    <StatusIcon status={value.status} />
                    <div className="flex-1">
                      <h5 className="font-bold text-white mb-2">
                        {conditionLabels[key as keyof typeof conditionLabels]}
                      </h5>
                      <p className={`
                        ${value.status === 'yes'
                          ? 'text-green-400'
                          : value.status === 'partial'
                          ? 'text-amber-400'
                          : 'text-red-400'
                        }
                      `}>
                        {value.note}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Key Deviations */}
            <div className="mt-8 p-6 bg-slate-900/50 rounded-xl border border-slate-700">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Key Deviations from Perfect Competition
              </h4>
              <ul className="space-y-3">
                {selected.keyDeviations.map((deviation, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <span className="text-gray-300">{deviation}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {/* Key Takeaway */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-primary-900/20 to-secondary-900/20 rounded-xl p-8 border border-primary-800"
      >
        <h3 className="text-xl font-bold text-white mb-4">Key Takeaway</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          While perfect competition is rare, studying markets that come close helps us understand:
        </p>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
            <span>How competitive markets tend toward efficiency</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
            <span>What happens when specific conditions are violated</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
            <span>Why some markets function better than others</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default PerfectCompetitionReality;
