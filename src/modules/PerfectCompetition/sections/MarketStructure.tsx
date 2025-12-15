import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, Users, TrendingUp, Zap } from 'lucide-react';

interface MarketType {
  id: string;
  name: string;
  firms: string;
  marketPower: number;
  characteristics: string[];
  examples: string[];
  color: string;
  icon: React.ReactNode;
}

const marketTypes: MarketType[] = [
  {
    id: 'monopoly',
    name: 'Monopoly',
    firms: '1 firm',
    marketPower: 100,
    characteristics: [
      'Single seller in the market',
      'No close substitutes',
      'High barriers to entry',
      'Price maker - full control over price',
    ],
    examples: ['Local utilities', 'Patented drugs', 'Natural monopolies'],
    color: 'from-red-500 to-rose-600',
    icon: <Building className="w-8 h-8" />,
  },
  {
    id: 'oligopoly',
    name: 'Oligopoly',
    firms: '2-4 firms',
    marketPower: 70,
    characteristics: [
      'Few large firms dominate',
      'Strategic interdependence',
      'Significant barriers to entry',
      'Game theory applies',
    ],
    examples: ['Airlines', 'Telecom providers', 'Auto manufacturers'],
    color: 'from-orange-500 to-amber-600',
    icon: <Users className="w-8 h-8" />,
  },
  {
    id: 'perfect-competition',
    name: 'Perfect Competition',
    firms: 'Many firms',
    marketPower: 0,
    characteristics: [
      'Many small buyers and sellers',
      'Homogeneous products',
      'Free entry and exit',
      'Price takers - no market power',
    ],
    examples: ['Agricultural markets', 'Stock market', 'Currency exchange'],
    color: 'from-blue-500 to-cyan-600',
    icon: <Zap className="w-8 h-8" />,
  },
];

const MarketStructure = () => {
  const [selectedMarket, setSelectedMarket] = useState<string>('perfect-competition');

  const selectedType = marketTypes.find(m => m.id === selectedMarket);

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-900/20 to-secondary-900/20 rounded-xl p-8 border border-primary-800"
      >
        <h3 className="text-2xl font-bold text-white mb-4">
          Why Market Structure Matters
        </h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Market structure determines how firms behave, how resources are allocated,
          how prices are set, and how efficient the market is. Even with identical costs,
          firms in different market structures make vastly different decisions.
        </p>
        <div className="bg-slate-800 rounded-lg p-4 border-l-4 border-primary-500">
          <p className="text-gray-400 italic">
            "A firm in perfect competition is like a grain of sand on a beach, while a
            monopoly is like a boulder in a stream - each shapes its environment differently."
          </p>
        </div>
      </motion.div>

      {/* Market Structure Spectrum */}
      <div className="bg-slate-800 rounded-xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6">Market Structure Spectrum</h3>

        {/* Visual Spectrum */}
        <div className="relative mb-12">
          <div className="h-3 bg-gradient-to-r from-red-500 via-orange-500 to-blue-500 rounded-full"></div>
          <div className="flex justify-between mt-6">
            {marketTypes.map((market, index) => (
              <motion.div
                key={market.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center flex-1"
              >
                <motion.button
                  onClick={() => setSelectedMarket(market.id)}
                  className={`
                    w-20 h-20 rounded-full shadow-lg mx-auto flex items-center justify-center
                    transition-all duration-300
                    ${selectedMarket === market.id ? 'scale-125 shadow-2xl' : 'hover:scale-110'}
                  `}
                  style={{
                    background: `linear-gradient(to bottom right, ${
                      market.id === 'monopoly' ? 'rgb(239, 68, 68), rgb(225, 29, 72)' :
                      market.id === 'oligopoly' ? 'rgb(249, 115, 22), rgb(245, 158, 11)' :
                      'rgb(59, 130, 246), rgb(6, 182, 212)'
                    })`,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-white">{market.icon}</span>
                </motion.button>
                <p className="mt-3 font-semibold text-white">{market.name}</p>
                <p className="text-sm text-gray-400">{market.firms}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Market Power Indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-300">Market Power</span>
            <span className="text-sm font-medium text-primary-400">
              {selectedType?.marketPower}%
            </span>
          </div>
          <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${selectedType?.marketPower}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full bg-gradient-to-r ${selectedType?.color}`}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Price Taker (0%)</span>
            <span>Price Maker (100%)</span>
          </div>
        </div>

        {/* Selected Market Details */}
        {selectedType && (
          <motion.div
            key={selectedType.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Characteristics */}
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800 p-6 rounded-xl border border-slate-700">
              <h4 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-400" />
                Key Characteristics
              </h4>
              <ul className="space-y-3">
                {selectedType.characteristics.map((char, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${selectedType.color} mt-2`}></div>
                    <span className="text-gray-300">{char}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Examples */}
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800 p-6 rounded-xl border border-slate-700">
              <h4 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Building className="w-5 h-5 text-primary-400" />
                Real-World Examples
              </h4>
              <div className="space-y-3">
                {selectedType.examples.map((example, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-3 bg-slate-900 rounded-lg shadow-lg border border-slate-700 hover:shadow-xl transition-shadow"
                  >
                    <span className="text-gray-300 font-medium">{example}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Number of Firms Comparison */}
      <div className="bg-slate-800 rounded-xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6">
          Number of Firms Comparison
        </h3>
        <div className="grid grid-cols-3 gap-6">
          {marketTypes.map((market, index) => (
            <motion.div
              key={market.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              className="text-center p-6 bg-gradient-to-br from-slate-900/50 to-slate-800 rounded-xl border border-slate-700"
            >
              <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${market.color} mb-4`}>
                <span className="text-white">{market.icon}</span>
              </div>
              <h4 className="font-bold text-white mb-2">{market.name}</h4>
              <p className="text-2xl font-bold text-primary-400 mb-2">{market.firms}</p>

              {/* Visual representation of firms */}
              <div className="flex justify-center gap-1 flex-wrap mt-4">
                {Array.from({ length:
                  market.id === 'monopoly' ? 1 :
                  market.id === 'oligopoly' ? 3 :
                  12
                }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.15 + i * 0.05 }}
                    className={`
                      ${market.id === 'monopoly' ? 'w-12 h-12' :
                        market.id === 'oligopoly' ? 'w-6 h-6' :
                        'w-3 h-3'}
                      rounded-full bg-gradient-to-r ${market.color}
                    `}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketStructure;
