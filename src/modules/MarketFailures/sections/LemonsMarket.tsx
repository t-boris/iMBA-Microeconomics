import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, AlertTriangle, CheckCircle, XCircle, DollarSign, RefreshCw, Info, TrendingDown } from 'lucide-react';

interface CarListing {
  id: number;
  quality: 'good' | 'bad';
  sellerPrice: number;
  actualValue: number;
}

const LemonsMarket = () => {
  const [buyerOffer, setBuyerOffer] = useState(7500);
  const [marketState, setMarketState] = useState<'initial' | 'offer' | 'result'>('initial');
  const [carsForSale, setCarsForSale] = useState<CarListing[]>([]);
  const [transaction, setTransaction] = useState<{ sold: CarListing | null; message: string } | null>(null);
  const [round, setRound] = useState(1);
  const [history, setHistory] = useState<{ round: number; offer: number; result: string; carQuality?: string }[]>([]);

  // Good car worth $10,000 to seller, $12,000 to buyer
  // Bad car worth $5,000 to seller, $6,000 to buyer
  const GOOD_CAR_SELLER_VALUE = 10000;
  const GOOD_CAR_BUYER_VALUE = 12000;
  const BAD_CAR_SELLER_VALUE = 5000;
  const BAD_CAR_BUYER_VALUE = 6000;

  const initializeMarket = () => {
    // Create a mix of 50% good and 50% bad cars
    const cars: CarListing[] = [];
    for (let i = 0; i < 5; i++) {
      cars.push({
        id: i * 2,
        quality: 'good',
        sellerPrice: GOOD_CAR_SELLER_VALUE,
        actualValue: GOOD_CAR_BUYER_VALUE,
      });
      cars.push({
        id: i * 2 + 1,
        quality: 'bad',
        sellerPrice: BAD_CAR_SELLER_VALUE,
        actualValue: BAD_CAR_BUYER_VALUE,
      });
    }
    setCarsForSale(cars.sort(() => Math.random() - 0.5));
    setMarketState('offer');
    setTransaction(null);
  };

  const makeOffer = () => {
    // Sellers will accept if offer >= their reservation price
    const acceptingCars = carsForSale.filter(car => buyerOffer >= car.sellerPrice);

    if (acceptingCars.length === 0) {
      setTransaction({
        sold: null,
        message: 'No seller accepted your offer. Try offering more!',
      });
      setHistory([...history, { round, offer: buyerOffer, result: 'No sale' }]);
    } else {
      // Randomly select from accepting sellers
      const soldCar = acceptingCars[Math.floor(Math.random() * acceptingCars.length)];
      const profit = soldCar.actualValue - buyerOffer;

      setTransaction({
        sold: soldCar,
        message: profit >= 0
          ? `You bought a ${soldCar.quality} car! You ${profit > 0 ? 'made' : 'broke even with'} $${Math.abs(profit)}.`
          : `You bought a ${soldCar.quality} car and lost $${Math.abs(profit)}!`,
      });

      setHistory([...history, {
        round,
        offer: buyerOffer,
        result: profit >= 0 ? `+$${profit}` : `-$${Math.abs(profit)}`,
        carQuality: soldCar.quality
      }]);

      // Remove sold car from market
      setCarsForSale(carsForSale.filter(car => car.id !== soldCar.id));
    }

    setMarketState('result');
  };

  const nextRound = () => {
    setRound(round + 1);
    setMarketState('offer');
    setTransaction(null);
  };

  const resetGame = () => {
    setRound(1);
    setMarketState('initial');
    setCarsForSale([]);
    setTransaction(null);
    setHistory([]);
    setBuyerOffer(7500);
  };

  // Calculate statistics
  const goodCarsRemaining = carsForSale.filter(c => c.quality === 'good').length;
  const badCarsRemaining = carsForSale.filter(c => c.quality === 'bad').length;
  const totalCarsRemaining = carsForSale.length;
  const expectedValue = totalCarsRemaining > 0
    ? (goodCarsRemaining * GOOD_CAR_BUYER_VALUE + badCarsRemaining * BAD_CAR_BUYER_VALUE) / totalCarsRemaining
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 p-6 rounded-xl border border-amber-200 dark:border-amber-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-600 rounded-lg">
            <Car className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              The Market for Lemons
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              George Akerlof's Nobel Prize-winning insight: when sellers know more about product quality than buyers,
              <strong> good products get driven out of the market</strong>. Only "lemons" (bad cars) remain!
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
          Asymmetric Information Problem
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-700">
              <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Good Cars ("Peaches")
              </h4>
              <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                <li>• Worth <strong>${GOOD_CAR_BUYER_VALUE.toLocaleString()}</strong> to buyer</li>
                <li>• Seller won't accept less than <strong>${GOOD_CAR_SELLER_VALUE.toLocaleString()}</strong></li>
                <li>• Potential surplus: ${(GOOD_CAR_BUYER_VALUE - GOOD_CAR_SELLER_VALUE).toLocaleString()}</li>
              </ul>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
              <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2 flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                Bad Cars ("Lemons")
              </h4>
              <ul className="text-sm text-red-800 dark:text-red-200 space-y-1">
                <li>• Worth <strong>${BAD_CAR_BUYER_VALUE.toLocaleString()}</strong> to buyer</li>
                <li>• Seller won't accept less than <strong>${BAD_CAR_SELLER_VALUE.toLocaleString()}</strong></li>
                <li>• Potential surplus: ${(BAD_CAR_BUYER_VALUE - BAD_CAR_SELLER_VALUE).toLocaleString()}</li>
              </ul>
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
            <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              The Problem
            </h4>
            <div className="space-y-3 text-sm text-amber-800 dark:text-amber-200">
              <p>
                <strong>Sellers know</strong> if their car is good or bad.
              </p>
              <p>
                <strong>Buyers can't tell</strong> — they only know the market average.
              </p>
              <p>
                If buyers offer the <strong>average value</strong> ($9,000 for 50/50 mix):
              </p>
              <ul className="list-disc list-inside ml-2">
                <li>Good car sellers <strong>reject</strong> (need $10,000)</li>
                <li>Bad car sellers <strong>accept</strong> (only need $5,000)</li>
              </ul>
              <p className="font-semibold text-amber-900 dark:text-amber-100 mt-2">
                Result: Only lemons remain in the market!
              </p>
            </div>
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
          <DollarSign className="w-5 h-5" />
          Used Car Market Simulation
        </h3>

        <AnimatePresence mode="wait">
          {marketState === 'initial' && (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8"
            >
              <Car className="w-16 h-16 mx-auto text-amber-500 mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Welcome to the Used Car Market
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                You're a buyer looking for a used car. The market has 10 cars: 5 good ones and 5 lemons.
                You can't tell which is which, but sellers know their car's quality!
              </p>
              <button
                onClick={initializeMarket}
                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all"
              >
                Enter the Market
              </button>
            </motion.div>
          )}

          {marketState === 'offer' && (
            <motion.div
              key="offer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Market Status */}
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Round</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{round}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Cars Remaining</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {totalCarsRemaining}
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      ({goodCarsRemaining} good, {badCarsRemaining} bad)
                    </span>
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                  <p className="text-sm text-blue-700 dark:text-blue-300">Expected Value</p>
                  <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                    ${expectedValue.toLocaleString()}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    If you could pick randomly
                  </p>
                </div>
              </div>

              {/* Offer Slider */}
              {totalCarsRemaining > 0 ? (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Offer: <span className="text-xl font-bold text-amber-600">${buyerOffer.toLocaleString()}</span>
                  </label>
                  <input
                    type="range"
                    min="4000"
                    max="12000"
                    step="500"
                    value={buyerOffer}
                    onChange={(e) => setBuyerOffer(Number(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <span>$4,000</span>
                    <span className="text-red-500">Bad car seller min: $5,000</span>
                    <span className="text-green-500">Good car seller min: $10,000</span>
                    <span>$12,000</span>
                  </div>

                  <div className="mt-4 flex gap-4 justify-center">
                    <button
                      onClick={makeOffer}
                      className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all"
                    >
                      Make Offer
                    </button>
                    <button
                      onClick={resetGame}
                      className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertTriangle className="w-16 h-16 mx-auto text-red-500 mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Market Collapsed!
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    No cars remain in the market.
                  </p>
                  <button
                    onClick={resetGame}
                    className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all"
                  >
                    Start Over
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {marketState === 'result' && transaction && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-6"
            >
              {transaction.sold ? (
                <div className={`p-6 rounded-lg ${
                  transaction.sold.quality === 'good'
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700'
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700'
                }`}>
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    transaction.sold.quality === 'good' ? 'bg-green-100 dark:bg-green-800' : 'bg-red-100 dark:bg-red-800'
                  }`}>
                    {transaction.sold.quality === 'good' ? (
                      <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                    ) : (
                      <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
                    )}
                  </div>
                  <h4 className={`text-xl font-bold mb-2 ${
                    transaction.sold.quality === 'good'
                      ? 'text-green-900 dark:text-green-100'
                      : 'text-red-900 dark:text-red-100'
                  }`}>
                    You bought a {transaction.sold.quality === 'good' ? 'Good Car!' : 'Lemon!'}
                  </h4>
                  <p className={`text-sm ${
                    transaction.sold.quality === 'good'
                      ? 'text-green-700 dark:text-green-300'
                      : 'text-red-700 dark:text-red-300'
                  }`}>
                    {transaction.message}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-4 max-w-xs mx-auto">
                    <div>
                      <p className="text-xs text-gray-500">You Paid</p>
                      <p className="font-bold">${buyerOffer.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Car's True Value</p>
                      <p className="font-bold">${transaction.sold.actualValue.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <AlertTriangle className="w-16 h-16 mx-auto text-amber-500 mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    No Sale
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {transaction.message}
                  </p>
                </div>
              )}

              <div className="mt-6 flex gap-4 justify-center">
                {totalCarsRemaining > 0 && (
                  <button
                    onClick={nextRound}
                    className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium hover:from-amber-700 hover:to-orange-700 transition-all"
                  >
                    Continue Shopping
                  </button>
                )}
                <button
                  onClick={resetGame}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Start Over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transaction History */}
        {history.length > 0 && (
          <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Transaction History</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-700">
                    <th className="px-3 py-2 text-left">Round</th>
                    <th className="px-3 py-2 text-left">Offer</th>
                    <th className="px-3 py-2 text-left">Car Type</th>
                    <th className="px-3 py-2 text-right">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((h, i) => (
                    <tr key={i} className="border-b border-gray-200 dark:border-gray-700">
                      <td className="px-3 py-2">{h.round}</td>
                      <td className="px-3 py-2">${h.offer.toLocaleString()}</td>
                      <td className="px-3 py-2">
                        {h.carQuality ? (
                          <span className={h.carQuality === 'good' ? 'text-green-600' : 'text-red-600'}>
                            {h.carQuality === 'good' ? 'Good' : 'Lemon'}
                          </span>
                        ) : (
                          <span className="text-gray-500">—</span>
                        )}
                      </td>
                      <td className={`px-3 py-2 text-right font-medium ${
                        h.result.startsWith('+') ? 'text-green-600' : h.result.startsWith('-') ? 'text-red-600' : 'text-gray-500'
                      }`}>
                        {h.result}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>

      {/* Unraveling Mechanism */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
      >
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-red-600" />
          Market Unraveling Process
        </h3>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
            <div className="text-2xl font-bold text-blue-600 mb-2">1</div>
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Initial Market</h4>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              50% good cars, 50% lemons. Average value = $9,000.
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700">
            <div className="text-2xl font-bold text-amber-600 mb-2">2</div>
            <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Buyer Offers $9,000</h4>
            <p className="text-sm text-amber-800 dark:text-amber-200">
              Good car sellers reject (need $10k). Only lemon sellers accept!
            </p>
          </div>

          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-700">
            <div className="text-2xl font-bold text-orange-600 mb-2">3</div>
            <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Good Cars Exit</h4>
            <p className="text-sm text-orange-800 dark:text-orange-200">
              Market now has mostly lemons. Buyers learn to expect bad quality.
            </p>
          </div>

          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-700">
            <div className="text-2xl font-bold text-red-600 mb-2">4</div>
            <h4 className="font-semibold text-red-900 dark:text-red-100 mb-2">Market Collapse</h4>
            <p className="text-sm text-red-800 dark:text-red-200">
              Buyers offer lemon prices. Only lemons remain. Good trades are lost!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Real-World Solutions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800"
      >
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4">
          Real-World Solutions to the Lemons Problem
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Warranties</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Sellers of good cars can <strong>signal quality</strong> by offering warranties.
              Lemon sellers can't afford to do this!
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Certification</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Third-party inspections (like Carfax, certified pre-owned programs)
              <strong> reduce information asymmetry</strong>.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Reputation</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Repeat sellers (dealers) have incentive to maintain quality to
              <strong> preserve their reputation</strong>.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LemonsMarket;
