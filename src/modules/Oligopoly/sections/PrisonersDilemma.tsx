import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Users, TrendingDown, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';

type Strategy = 'cooperate' | 'defect';

interface GameResult {
  playerA: Strategy;
  playerB: Strategy;
  payoffA: number;
  payoffB: number;
}

const PrisonersDilemma = () => {
  const [playerAChoice, setPlayerAChoice] = useState<Strategy | null>(null);
  const [playerBChoice, setPlayerBChoice] = useState<Strategy | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameHistory, setGameHistory] = useState<GameResult[]>([]);
  const [scenario, setScenario] = useState<'prison' | 'business'>('business');

  // Payoff matrices
  const prisonPayoffs = {
    'cooperate-cooperate': [-1, -1],
    'cooperate-defect': [-10, 0],
    'defect-cooperate': [0, -10],
    'defect-defect': [-5, -5],
  };

  const businessPayoffs = {
    'cooperate-cooperate': [100, 100], // Both keep high prices
    'cooperate-defect': [20, 150],     // A keeps high, B cuts
    'defect-cooperate': [150, 20],     // A cuts, B keeps high
    'defect-defect': [50, 50],         // Both cut prices
  };

  const payoffs = scenario === 'prison' ? prisonPayoffs : businessPayoffs;

  const getPayoff = (a: Strategy, b: Strategy): [number, number] => {
    const key = `${a}-${b}` as keyof typeof payoffs;
    return payoffs[key] as [number, number];
  };

  const handlePlay = () => {
    if (playerAChoice && playerBChoice) {
      const [payoffA, payoffB] = getPayoff(playerAChoice, playerBChoice);
      setGameHistory([
        ...gameHistory,
        { playerA: playerAChoice, playerB: playerBChoice, payoffA, payoffB }
      ]);
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setPlayerAChoice(null);
    setPlayerBChoice(null);
    setShowResult(false);
  };

  const handleClearHistory = () => {
    setGameHistory([]);
    handleReset();
  };

  const totalPayoffA = gameHistory.reduce((sum, g) => sum + g.payoffA, 0);
  const totalPayoffB = gameHistory.reduce((sum, g) => sum + g.payoffB, 0);

  // Get strategy label
  const getStrategyLabel = (_strategy: Strategy, isCooperate: boolean) => {
    if (scenario === 'prison') {
      return isCooperate ? 'Stay Silent' : 'Confess';
    }
    return isCooperate ? 'High Price' : 'Cut Price';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-900/20 to-orange-900/20 p-6 rounded-xl border border-red-800"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-600 rounded-lg">
            <Swords className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              The Prisoner's Dilemma
            </h2>
            <p className="text-gray-300 leading-relaxed">
              The most famous game in game theory. It demonstrates why rational individuals might
              not cooperate, even when cooperation appears to be in everyone's best interest.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key Definitions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Key Definitions</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-900/20 rounded-lg border border-green-800">
            <h4 className="font-semibold text-green-300 mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Cooperate Strategy
            </h4>
            <p className="text-sm text-green-400 mb-2">
              <strong>Definition:</strong> A strategy where a player acts in the collective interest,
              trusting the other player to do the same.
            </p>
            <div className="text-sm text-green-400 space-y-1">
              <p><strong>In Prison:</strong> Stay Silent (don't betray your partner)</p>
              <p><strong>In Business:</strong> Keep High Price (don't undercut competitor)</p>
            </div>
          </div>

          <div className="p-4 bg-red-900/20 rounded-lg border border-red-800">
            <h4 className="font-semibold text-red-300 mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Defect Strategy
            </h4>
            <p className="text-sm text-red-400 mb-2">
              <strong>Definition:</strong> A strategy where a player acts in pure self-interest,
              betraying the other player to gain a personal advantage.
            </p>
            <div className="text-sm text-red-400 space-y-1">
              <p><strong>In Prison:</strong> Confess (betray your partner for a lighter sentence)</p>
              <p><strong>In Business:</strong> Cut Price (undercut competitor to steal market share)</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-amber-900/20 rounded-lg border border-amber-800">
          <h4 className="font-semibold text-amber-300 mb-2">Dominant Strategy</h4>
          <p className="text-sm text-amber-400">
            <strong>Definition:</strong> A strategy that yields the highest payoff for a player
            <strong> regardless of what the opponent does</strong>. In the Prisoner's Dilemma,
            <strong> Defect is the dominant strategy</strong> for both players — it's always better
            to defect, no matter what the other player chooses.
          </p>
        </div>
      </motion.div>

      {/* Scenario Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Choose Scenario</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => { setScenario('prison'); handleReset(); setGameHistory([]); }}
            className={`p-4 rounded-lg border-2 transition-all ${
              scenario === 'prison'
                ? 'border-red-500 bg-red-900/20'
                : 'border-slate-700 hover:border-slate-600'
            }`}
          >
            <h4 className="font-semibold text-white mb-2">Classic Prison Scenario</h4>
            <p className="text-sm text-gray-300">
              Two suspects must decide whether to confess (defect) or stay silent (cooperate).
              Payoffs are years in prison (negative = bad).
            </p>
          </button>
          <button
            onClick={() => { setScenario('business'); handleReset(); setGameHistory([]); }}
            className={`p-4 rounded-lg border-2 transition-all ${
              scenario === 'business'
                ? 'border-blue-500 bg-blue-900/20'
                : 'border-slate-700 hover:border-slate-600'
            }`}
          >
            <h4 className="font-semibold text-white mb-2">Business Price War</h4>
            <p className="text-sm text-gray-300">
              Two firms decide whether to keep high prices (cooperate) or cut prices (defect).
              Payoffs are profits in dollars (positive = good).
            </p>
          </button>
        </div>
      </motion.div>

      {/* All Four Outcomes Explained */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">
          All Possible Outcomes {scenario === 'business' ? '(Business Scenario)' : '(Prison Scenario)'}
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Outcome 1: Both Cooperate */}
          <div className="p-4 bg-green-900/20 rounded-lg border-2 border-green-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-green-300">
                Both Cooperate
              </h4>
              <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded">PARETO OPTIMAL</span>
            </div>
            <div className="mb-3">
              <p className="text-sm text-green-400 font-medium">
                Firm A: {getStrategyLabel('cooperate', true)} | Firm B: {getStrategyLabel('cooperate', true)}
              </p>
            </div>
            <div className="flex gap-4 mb-3">
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm A</p>
                <p className="text-xl font-bold text-blue-400">
                  {scenario === 'business' ? '$' : ''}{payoffs['cooperate-cooperate'][0]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm B</p>
                <p className="text-xl font-bold text-purple-400">
                  {scenario === 'business' ? '$' : ''}{payoffs['cooperate-cooperate'][1]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
            </div>
            <p className="text-xs text-green-400">
              {scenario === 'business'
                ? 'Best combined outcome! Both firms maintain high prices and earn solid profits. Total: $200.'
                : 'Best combined outcome! Both stay silent and get light sentences. Total: 2 years.'}
            </p>
          </div>

          {/* Outcome 2: A Cooperates, B Defects */}
          <div className="p-4 bg-amber-900/20 rounded-lg border-2 border-amber-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-amber-300">
                A Cooperates, B Defects
              </h4>
              <span className="text-xs bg-slate-700 text-amber-400 px-2 py-1 rounded">A IS EXPLOITED</span>
            </div>
            <div className="mb-3">
              <p className="text-sm text-amber-400 font-medium">
                Firm A: {getStrategyLabel('cooperate', true)} | Firm B: {getStrategyLabel('defect', false)}
              </p>
            </div>
            <div className="flex gap-4 mb-3">
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm A (Sucker)</p>
                <p className="text-xl font-bold text-blue-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['cooperate-defect'][0]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm B (Winner)</p>
                <p className="text-xl font-bold text-purple-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['cooperate-defect'][1]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
            </div>
            <p className="text-xs text-amber-400">
              {scenario === 'business'
                ? 'B undercuts and steals customers. A loses most business while keeping high prices. B wins big!'
                : 'B confesses and goes free. A takes the full blame and gets maximum sentence.'}
            </p>
          </div>

          {/* Outcome 3: A Defects, B Cooperates */}
          <div className="p-4 bg-amber-900/20 rounded-lg border-2 border-amber-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-amber-300">
                A Defects, B Cooperates
              </h4>
              <span className="text-xs bg-slate-700 text-amber-400 px-2 py-1 rounded">B IS EXPLOITED</span>
            </div>
            <div className="mb-3">
              <p className="text-sm text-amber-400 font-medium">
                Firm A: {getStrategyLabel('defect', false)} | Firm B: {getStrategyLabel('cooperate', true)}
              </p>
            </div>
            <div className="flex gap-4 mb-3">
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm A (Winner)</p>
                <p className="text-xl font-bold text-blue-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['defect-cooperate'][0]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm B (Sucker)</p>
                <p className="text-xl font-bold text-purple-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['defect-cooperate'][1]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
            </div>
            <p className="text-xs text-amber-400">
              {scenario === 'business'
                ? 'A undercuts and steals customers. B loses most business while keeping high prices. A wins big!'
                : 'A confesses and goes free. B takes the full blame and gets maximum sentence.'}
            </p>
          </div>

          {/* Outcome 4: Both Defect */}
          <div className="p-4 bg-red-900/20 rounded-lg border-2 border-red-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-red-300">
                Both Defect
              </h4>
              <span className="text-xs bg-red-200 text-red-400 px-2 py-1 rounded">NASH EQUILIBRIUM</span>
            </div>
            <div className="mb-3">
              <p className="text-sm text-red-400 font-medium">
                Firm A: {getStrategyLabel('defect', false)} | Firm B: {getStrategyLabel('defect', false)}
              </p>
            </div>
            <div className="flex gap-4 mb-3">
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm A</p>
                <p className="text-xl font-bold text-blue-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['defect-defect'][0]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-400">Firm B</p>
                <p className="text-xl font-bold text-purple-600">
                  {scenario === 'business' ? '$' : ''}{payoffs['defect-defect'][1]}{scenario === 'prison' ? ' yrs' : ''}
                </p>
              </div>
            </div>
            <p className="text-xs text-red-400">
              {scenario === 'business'
                ? 'Both cut prices, destroying profits. Total: $100 — half of what cooperation yields! This is the stable outcome.'
                : 'Both confess and share the punishment. Total: 10 years — worse than cooperation! This is the stable outcome.'}
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-purple-900/20 rounded-lg border border-purple-800">
          <h4 className="font-semibold text-purple-300 mb-2">The Dilemma Explained</h4>
          <p className="text-sm text-purple-400">
            <strong>Pareto Optimal</strong> means no one can be made better off without making someone worse off.
            Both cooperating gives the best <em>combined</em> outcome.
            <br /><br />
            <strong>Nash Equilibrium</strong> is the outcome where neither player wants to change their strategy
            given what the other is doing. Both defecting is stable — but it's <em>worse</em> for everyone than
            mutual cooperation!
          </p>
        </div>
      </motion.div>

      {/* Interactive Payoff Matrix */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">
          Payoff Matrix {scenario === 'prison' ? '(Years in Prison — lower is better)' : '(Profit in $ — higher is better)'}
        </h3>

        {/* Matrix Visualization */}
        <div className="flex justify-center mb-6">
          <div className="inline-block">
            {/* Header */}
            <div className="flex">
              <div className="w-32"></div>
              <div className="text-center font-semibold text-purple-400 mb-2" style={{ width: '200px' }}>
                Firm B
              </div>
            </div>
            <div className="flex">
              <div className="w-32"></div>
              <div className="flex">
                <div className="w-24 text-center text-sm font-medium text-gray-400">
                  {scenario === 'prison' ? 'Stay Silent' : 'High Price'}
                  <br />
                  <span className="text-xs text-green-600">(Cooperate)</span>
                </div>
                <div className="w-24 text-center text-sm font-medium text-gray-400">
                  {scenario === 'prison' ? 'Confess' : 'Cut Price'}
                  <br />
                  <span className="text-xs text-red-600">(Defect)</span>
                </div>
              </div>
            </div>

            {/* Matrix Body */}
            <div className="flex">
              {/* Row Labels */}
              <div className="w-32 flex flex-col justify-center">
                <div className="font-semibold text-blue-400 text-right pr-4">
                  Firm A
                </div>
              </div>

              <div className="flex flex-col">
                {/* Row 1: Cooperate */}
                <div className="flex">
                  <div className="w-8 flex items-center justify-end pr-2">
                    <span className="text-xs text-gray-400 writing-mode-vertical">
                      {scenario === 'prison' ? 'Silent' : 'High'}
                      <br />
                      <span className="text-green-600">(Coop)</span>
                    </span>
                  </div>
                  <div
                    className={`w-24 h-24 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      playerAChoice === 'cooperate' && playerBChoice === 'cooperate'
                        ? 'border-green-500 bg-green-100'
                        : 'border-slate-600 hover:border-green-400 hover:bg-green-900/20'
                    }`}
                    onClick={() => { setPlayerAChoice('cooperate'); setPlayerBChoice('cooperate'); setShowResult(false); }}
                  >
                    <span className="text-blue-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['cooperate-cooperate'][0]}</span>
                    <span className="text-xs text-gray-400">/</span>
                    <span className="text-purple-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['cooperate-cooperate'][1]}</span>
                    <span className="text-xs text-green-600 mt-1">Best for all</span>
                  </div>
                  <div
                    className={`w-24 h-24 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      playerAChoice === 'cooperate' && playerBChoice === 'defect'
                        ? 'border-amber-500 bg-amber-100'
                        : 'border-slate-600 hover:border-amber-400 hover:bg-amber-900/20'
                    }`}
                    onClick={() => { setPlayerAChoice('cooperate'); setPlayerBChoice('defect'); setShowResult(false); }}
                  >
                    <span className="text-blue-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['cooperate-defect'][0]}</span>
                    <span className="text-xs text-gray-400">/</span>
                    <span className="text-purple-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['cooperate-defect'][1]}</span>
                    <span className="text-xs text-amber-600 mt-1">B exploits A</span>
                  </div>
                </div>

                {/* Row 2: Defect */}
                <div className="flex">
                  <div className="w-8 flex items-center justify-end pr-2">
                    <span className="text-xs text-gray-400 writing-mode-vertical">
                      {scenario === 'prison' ? 'Confess' : 'Cut'}
                      <br />
                      <span className="text-red-600">(Defect)</span>
                    </span>
                  </div>
                  <div
                    className={`w-24 h-24 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      playerAChoice === 'defect' && playerBChoice === 'cooperate'
                        ? 'border-amber-500 bg-amber-100'
                        : 'border-slate-600 hover:border-amber-400 hover:bg-amber-900/20'
                    }`}
                    onClick={() => { setPlayerAChoice('defect'); setPlayerBChoice('cooperate'); setShowResult(false); }}
                  >
                    <span className="text-blue-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['defect-cooperate'][0]}</span>
                    <span className="text-xs text-gray-400">/</span>
                    <span className="text-purple-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['defect-cooperate'][1]}</span>
                    <span className="text-xs text-amber-600 mt-1">A exploits B</span>
                  </div>
                  <div
                    className={`w-24 h-24 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      playerAChoice === 'defect' && playerBChoice === 'defect'
                        ? 'border-red-500 bg-red-100'
                        : 'border-slate-600 hover:border-red-400 hover:bg-red-900/20'
                    }`}
                    onClick={() => { setPlayerAChoice('defect'); setPlayerBChoice('defect'); setShowResult(false); }}
                  >
                    <span className="text-blue-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['defect-defect'][0]}</span>
                    <span className="text-xs text-gray-400">/</span>
                    <span className="text-purple-600 font-bold">{scenario === 'business' ? '$' : ''}{payoffs['defect-defect'][1]}</span>
                    <span className="text-xs text-red-600 mt-1">Nash Eq.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 text-center text-xs text-gray-400">
              <span className="text-blue-600 font-medium">Blue = Firm A's payoff</span>
              {' '}/{' '}
              <span className="text-purple-600 font-medium">Purple = Firm B's payoff</span>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-900/30 border-2 border-green-500 rounded"></div>
            <span>Pareto Optimal (Best combined)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-900/30 border-2 border-red-500 rounded"></div>
            <span>Nash Equilibrium (Stable but worse)</span>
          </div>
        </div>
      </motion.div>

      {/* Dominant Strategy Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5" />
          Why Defect is the Dominant Strategy
        </h3>

        <p className="text-gray-300 mb-4">
          Let's analyze from Firm A's perspective. No matter what Firm B does, A is always better off defecting:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">If Firm B Cooperates ({scenario === 'prison' ? 'Stays Silent' : 'High Price'})...</h4>
            <div className="space-y-2 text-sm">
              <p className="text-blue-400">
                A Cooperates: {scenario === 'business' ? '$' : ''}{payoffs['cooperate-cooperate'][0]}{scenario === 'prison' ? ' years' : ''}
              </p>
              <p className="text-blue-400 font-bold">
                A Defects: {scenario === 'business' ? '$' : ''}{payoffs['defect-cooperate'][0]}{scenario === 'prison' ? ' years' : ''} ← BETTER!
              </p>
            </div>
            <p className="text-xs text-blue-400 mt-2">
              {scenario === 'business'
                ? 'Defecting gives $150 vs $100 — a gain of $50!'
                : 'Defecting gives 0 years vs 1 year — go free!'}
            </p>
          </div>
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-2">If Firm B Defects ({scenario === 'prison' ? 'Confesses' : 'Cuts Price'})...</h4>
            <div className="space-y-2 text-sm">
              <p className="text-blue-400">
                A Cooperates: {scenario === 'business' ? '$' : ''}{payoffs['cooperate-defect'][0]}{scenario === 'prison' ? ' years' : ''}
              </p>
              <p className="text-blue-400 font-bold">
                A Defects: {scenario === 'business' ? '$' : ''}{payoffs['defect-defect'][0]}{scenario === 'prison' ? ' years' : ''} ← BETTER!
              </p>
            </div>
            <p className="text-xs text-blue-400 mt-2">
              {scenario === 'business'
                ? 'Defecting gives $50 vs $20 — saves $30!'
                : 'Defecting gives 5 years vs 10 years — saves 5 years!'}
            </p>
          </div>
        </div>

        <div className="bg-red-900/20 p-4 rounded-lg border border-red-800">
          <p className="text-red-400">
            <strong>Conclusion:</strong> Defect is the dominant strategy — it's better no matter what the opponent does.
            Since both players reason the same way, both defect. They end up with{' '}
            {scenario === 'business' ? '$50 each (total $100)' : '5 years each (total 10 years)'} instead of{' '}
            {scenario === 'business' ? '$100 each (total $200)' : '1 year each (total 2 years)'} from mutual cooperation.
            <br /><br />
            <strong>This is the tragedy of non-cooperation:</strong> Individual rationality leads to collective irrationality.
          </p>
        </div>
      </motion.div>

      {/* Interactive Game */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Play the Game
        </h3>

        <p className="text-gray-400 mb-4">
          Select strategies for both firms and see the outcome. Try different combinations!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Player A */}
          <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-800">
            <h4 className="font-semibold text-blue-300 mb-3">Firm A's Choice</h4>
            <div className="flex gap-2">
              <button
                onClick={() => { setPlayerAChoice('cooperate'); setShowResult(false); }}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  playerAChoice === 'cooperate'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 border border-blue-800 text-blue-400 hover:bg-blue-900/30'
                }`}
              >
                {scenario === 'prison' ? 'Stay Silent' : 'High Price'}
                <br />
                <span className="text-xs opacity-75">(Cooperate)</span>
              </button>
              <button
                onClick={() => { setPlayerAChoice('defect'); setShowResult(false); }}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  playerAChoice === 'defect'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 border border-blue-800 text-blue-400 hover:bg-blue-900/30'
                }`}
              >
                {scenario === 'prison' ? 'Confess' : 'Cut Price'}
                <br />
                <span className="text-xs opacity-75">(Defect)</span>
              </button>
            </div>
            {playerAChoice && (
              <p className="text-sm text-blue-400 mt-2">
                Selected: <strong>{playerAChoice === 'cooperate' ? (scenario === 'prison' ? 'Stay Silent' : 'High Price') : (scenario === 'prison' ? 'Confess' : 'Cut Price')}</strong>
              </p>
            )}
          </div>

          {/* Player B */}
          <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-800">
            <h4 className="font-semibold text-purple-300 mb-3">Firm B's Choice</h4>
            <div className="flex gap-2">
              <button
                onClick={() => { setPlayerBChoice('cooperate'); setShowResult(false); }}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  playerBChoice === 'cooperate'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 border border-purple-800 text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                {scenario === 'prison' ? 'Stay Silent' : 'High Price'}
                <br />
                <span className="text-xs opacity-75">(Cooperate)</span>
              </button>
              <button
                onClick={() => { setPlayerBChoice('defect'); setShowResult(false); }}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  playerBChoice === 'defect'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 border border-purple-800 text-purple-400 hover:bg-purple-900/30'
                }`}
              >
                {scenario === 'prison' ? 'Confess' : 'Cut Price'}
                <br />
                <span className="text-xs opacity-75">(Defect)</span>
              </button>
            </div>
            {playerBChoice && (
              <p className="text-sm text-purple-400 mt-2">
                Selected: <strong>{playerBChoice === 'cooperate' ? (scenario === 'prison' ? 'Stay Silent' : 'High Price') : (scenario === 'prison' ? 'Confess' : 'Cut Price')}</strong>
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={handlePlay}
            disabled={!playerAChoice || !playerBChoice}
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:bg-slate-700 disabled:cursor-not-allowed transition-all"
          >
            Play Round
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-slate-700 text-gray-300 rounded-lg font-medium hover:bg-slate-600 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Reset
          </button>
        </div>

        {/* Result */}
        <AnimatePresence>
          {showResult && playerAChoice && playerBChoice && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-4 bg-amber-900/20 rounded-lg border border-amber-800"
            >
              <h4 className="font-semibold text-amber-300 mb-2">Result:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-amber-400">
                    Firm A: {playerAChoice === 'cooperate' ? (scenario === 'prison' ? 'Stayed Silent' : 'High Price') : (scenario === 'prison' ? 'Confessed' : 'Cut Price')}
                  </p>
                  <p className="text-lg font-bold text-blue-600">
                    Payoff: {scenario === 'business' ? '$' : ''}{getPayoff(playerAChoice, playerBChoice)[0]}
                    {scenario === 'prison' ? ' years' : ''}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-amber-400">
                    Firm B: {playerBChoice === 'cooperate' ? (scenario === 'prison' ? 'Stayed Silent' : 'High Price') : (scenario === 'prison' ? 'Confessed' : 'Cut Price')}
                  </p>
                  <p className="text-lg font-bold text-purple-600">
                    Payoff: {scenario === 'business' ? '$' : ''}{getPayoff(playerAChoice, playerBChoice)[1]}
                    {scenario === 'prison' ? ' years' : ''}
                  </p>
                </div>
              </div>
              <p className="text-sm text-amber-400 mt-3">
                {playerAChoice === 'defect' && playerBChoice === 'defect'
                  ? '⚠️ Both defected — Nash Equilibrium achieved, but not the best outcome!'
                  : playerAChoice === 'cooperate' && playerBChoice === 'cooperate'
                  ? '✓ Both cooperated — Pareto Optimal outcome! Best for society.'
                  : '⚠️ One exploited the other — unstable outcome.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-white">Game History</h4>
              <button
                onClick={handleClearHistory}
                className="text-sm text-red-600 hover:text-red-400"
              >
                Clear History
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-900">
                    <th className="px-3 py-2 text-left">Round</th>
                    <th className="px-3 py-2 text-left">Firm A</th>
                    <th className="px-3 py-2 text-left">Firm B</th>
                    <th className="px-3 py-2 text-right">A's Payoff</th>
                    <th className="px-3 py-2 text-right">B's Payoff</th>
                  </tr>
                </thead>
                <tbody>
                  {gameHistory.map((game, index) => (
                    <tr key={index} className="border-b">
                      <td className="px-3 py-2">{index + 1}</td>
                      <td className="px-3 py-2">
                        {game.playerA === 'cooperate'
                          ? (scenario === 'prison' ? 'Silent' : 'High')
                          : (scenario === 'prison' ? 'Confess' : 'Cut')}
                      </td>
                      <td className="px-3 py-2">
                        {game.playerB === 'cooperate'
                          ? (scenario === 'prison' ? 'Silent' : 'High')
                          : (scenario === 'prison' ? 'Confess' : 'Cut')}
                      </td>
                      <td className="px-3 py-2 text-right text-blue-600">
                        {scenario === 'business' ? '$' : ''}{game.payoffA}
                      </td>
                      <td className="px-3 py-2 text-right text-purple-600">
                        {scenario === 'business' ? '$' : ''}{game.payoffB}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-900 font-semibold">
                    <td className="px-3 py-2" colSpan={3}>Total</td>
                    <td className="px-3 py-2 text-right text-blue-600">
                      {scenario === 'business' ? '$' : ''}{totalPayoffA}
                    </td>
                    <td className="px-3 py-2 text-right text-purple-600">
                      {scenario === 'business' ? '$' : ''}{totalPayoffB}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>

      {/* Real-World Applications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 p-6 rounded-xl border border-indigo-800"
      >
        <h3 className="text-lg font-semibold text-indigo-300 mb-4">
          Real-World Applications
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Arms Races</h4>
            <p className="text-sm text-gray-300">
              Countries build weapons even though mutual disarmament would be better for all.
              Each country's dominant strategy is to arm, leading to expensive arms races.
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Price Wars</h4>
            <p className="text-sm text-gray-300">
              Firms cut prices, reducing everyone's profits, instead of maintaining high prices.
              Classic oligopoly behavior — each firm's dominant strategy is to undercut.
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Environmental Pollution</h4>
            <p className="text-sm text-gray-300">
              Countries avoid costly environmental regulations even though global cooperation would help all.
              Each country has an incentive to "defect" and keep polluting.
            </p>
          </div>
          <div className="p-4 bg-slate-800 rounded-lg">
            <h4 className="font-semibold text-white mb-2">Advertising Wars</h4>
            <p className="text-sm text-gray-300">
              Firms spend heavily on advertising that mostly cancels out, wasting resources.
              If all firms reduced advertising, profits would increase — but no one wants to unilaterally disarm.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PrisonersDilemma;
