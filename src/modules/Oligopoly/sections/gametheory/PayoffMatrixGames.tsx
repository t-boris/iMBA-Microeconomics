import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle } from 'lucide-react';

// Cell selection type for Nash game
type CellPosition = 'LL' | 'LH' | 'HL' | 'HH' | null;

const PayoffMatrixGames = () => {
  // State for the Nash solving interactive game
  const [selectedCell, setSelectedCell] = useState<CellPosition>(null);
  const [checkedCells, setCheckedCells] = useState<Set<CellPosition>>(new Set());
  const [showNashSolution, setShowNashSolution] = useState(false);

  return (
    <>
      {/* Advertising Game Example */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">
          The Advertising Game: Coke vs Pepsi
        </h3>

        <p className="text-gray-300 mb-4">
          Consider two firms — Coke and Pepsi — competing through advertising. Each can choose
          either <strong>Low</strong> or <strong>High</strong> advertising budget.
        </p>

        {/* Dominant Strategy Game Matrix */}
        <div className="mb-6">
          <h4 className="font-semibold text-white mb-3">Game 1: Dominant Strategy Exists</h4>
          <p className="text-sm text-gray-400 mb-4">
            This is a classic "defensive advertising" scenario where both firms are always better off
            choosing High advertising, regardless of what the other does.
          </p>

          <div className="flex justify-center mb-4">
            <div className="inline-block">
              <div className="flex">
                <div className="w-24"></div>
                <div className="text-center font-semibold text-purple-400 mb-2" style={{ width: '160px' }}>
                  Pepsi
                </div>
              </div>
              <div className="flex">
                <div className="w-24"></div>
                <div className="flex">
                  <div className="w-20 text-center text-sm font-medium text-gray-400">Low</div>
                  <div className="w-20 text-center text-sm font-medium text-gray-400">High</div>
                </div>
              </div>

              <div className="flex">
                <div className="w-24 flex flex-col justify-center">
                  <div className="font-semibold text-blue-400 text-right pr-2">Coke</div>
                </div>
                <div className="flex flex-col">
                  <div className="flex">
                    <div className="w-8 flex items-center justify-end pr-1">
                      <span className="text-xs text-gray-500">Low</span>
                    </div>
                    <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                      <span className="text-blue-400 font-bold text-sm">5</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold text-sm">5</span>
                    </div>
                    <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                      <span className="text-blue-400 font-bold text-sm">0</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold text-sm">8</span>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-8 flex items-center justify-end pr-1">
                      <span className="text-xs text-gray-500">High</span>
                    </div>
                    <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                      <span className="text-blue-400 font-bold text-sm">8</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold text-sm">0</span>
                    </div>
                    <div className="w-20 h-16 border-2 border-green-700 flex flex-col items-center justify-center bg-green-900/30">
                      <span className="text-blue-400 font-bold text-sm">1</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold text-sm">1</span>
                      <span className="text-xs text-green-400 mt-1">Nash</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-800">
              <h5 className="font-semibold text-blue-300 text-sm mb-1">Coke's Analysis:</h5>
              <p className="text-xs text-blue-400">
                If Pepsi goes Low: High (8) &gt; Low (5) → Choose High<br />
                If Pepsi goes High: High (1) &gt; Low (0) → Choose High<br />
                <strong>Dominant Strategy: High</strong>
              </p>
            </div>
            <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-800">
              <h5 className="font-semibold text-purple-300 text-sm mb-1">Pepsi's Analysis:</h5>
              <p className="text-xs text-purple-400">
                If Coke goes Low: High (8) &gt; Low (5) → Choose High<br />
                If Coke goes High: High (1) &gt; Low (0) → Choose High<br />
                <strong>Dominant Strategy: High</strong>
              </p>
            </div>
          </div>

          <div className="mt-4 p-3 bg-red-900/20 rounded-lg border border-red-800">
            <p className="text-sm text-red-400">
              <strong>Result:</strong> Both choose High advertising and earn only 1 each, even though
              (Low, Low) would give them 5 each! This is classic <strong>defensive advertising</strong> —
              they spend millions on ads just to cancel each other out.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Game Without Dominant Strategy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.26 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4">
          Game 2: No Dominant Strategy — We Need Nash!
        </h3>

        <p className="text-gray-300 mb-4">
          Now consider a slightly different game. Just by changing one number (8 → 4),
          suddenly there's <strong>no dominant strategy</strong>. Coke's optimal play depends
          on what Pepsi does.
        </p>

        <div className="flex justify-center mb-4">
          <div className="inline-block">
            <div className="flex">
              <div className="w-24"></div>
              <div className="text-center font-semibold text-purple-400 mb-2" style={{ width: '160px' }}>
                Pepsi
              </div>
            </div>
            <div className="flex">
              <div className="w-24"></div>
              <div className="flex">
                <div className="w-20 text-center text-sm font-medium text-gray-400">Low</div>
                <div className="w-20 text-center text-sm font-medium text-gray-400">High</div>
              </div>
            </div>

            <div className="flex">
              <div className="w-24 flex flex-col justify-center">
                <div className="font-semibold text-blue-400 text-right pr-2">Coke</div>
              </div>
              <div className="flex flex-col">
                <div className="flex">
                  <div className="w-8 flex items-center justify-end pr-1">
                    <span className="text-xs text-gray-500">Low</span>
                  </div>
                  <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                    <span className="text-blue-400 font-bold text-sm">5</span>
                    <span className="text-xs text-gray-500">/</span>
                    <span className="text-purple-400 font-bold text-sm">5</span>
                  </div>
                  <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                    <span className="text-blue-400 font-bold text-sm">0</span>
                    <span className="text-xs text-gray-500">/</span>
                    <span className="text-purple-400 font-bold text-sm">8</span>
                  </div>
                </div>
                <div className="flex">
                  <div className="w-8 flex items-center justify-end pr-1">
                    <span className="text-xs text-gray-500">High</span>
                  </div>
                  <div className="w-20 h-16 border-2 border-slate-600 flex flex-col items-center justify-center bg-slate-900/50">
                    <span className="text-blue-400 font-bold text-sm">4</span>
                    <span className="text-xs text-gray-500">/</span>
                    <span className="text-purple-400 font-bold text-sm">0</span>
                    <span className="text-xs text-amber-400 mt-1">(was 8)</span>
                  </div>
                  <div className="w-20 h-16 border-2 border-green-700 flex flex-col items-center justify-center bg-green-900/30">
                    <span className="text-blue-400 font-bold text-sm">1</span>
                    <span className="text-xs text-gray-500">/</span>
                    <span className="text-purple-400 font-bold text-sm">1</span>
                    <span className="text-xs text-green-400 mt-1">Nash</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-800">
            <h5 className="font-semibold text-blue-300 text-sm mb-1">Coke's Analysis:</h5>
            <p className="text-xs text-blue-400">
              If Pepsi goes Low: Low (5) &gt; High (4) → Choose <strong>Low</strong><br />
              If Pepsi goes High: High (1) &gt; Low (0) → Choose <strong>High</strong><br />
              <span className="text-red-400 font-medium">No Dominant Strategy!</span>
            </p>
          </div>
          <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-800">
            <h5 className="font-semibold text-purple-300 text-sm mb-1">Pepsi's Analysis:</h5>
            <p className="text-xs text-purple-400">
              If Coke goes Low: High (8) &gt; Low (5) → Choose High<br />
              If Coke goes High: High (1) &gt; Low (0) → Choose High<br />
              <strong>Dominant Strategy: High</strong>
            </p>
          </div>
        </div>

        <div className="p-4 bg-amber-900/20 rounded-lg border border-amber-800">
          <p className="text-amber-400">
            <strong>The Problem:</strong> Coke's optimal play <em>depends</em> on what Pepsi chooses.
            If Pepsi goes High, Coke wants High. If Pepsi goes Low, Coke wants Low.
            <br /><br />
            <strong>The Solution:</strong> We need Nash Equilibrium! We must check each cell to find
            where <em>both</em> players are satisfied to stay.
          </p>
        </div>
      </motion.div>

      {/* How to Solve for Nash Equilibrium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
        className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" />
          How to Find the Nash Equilibrium
        </h3>

        <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-800 mb-6">
          <p className="text-indigo-300 font-medium mb-2">The Cell-by-Cell Method (Most Reliable)</p>
          <p className="text-sm text-indigo-400">
            For each cell in the matrix, ask: "If both players are here, does either want to move?"
            A cell is a Nash Equilibrium if <strong>neither</strong> player wants to deviate unilaterally.
          </p>
        </div>

        {/* Interactive Nash Solving */}
        <div className="mb-6">
          <h4 className="font-semibold text-white mb-3">Interactive: Find the Nash Equilibrium</h4>
          <p className="text-sm text-gray-400 mb-4">
            Click on each cell to check if it's a Nash Equilibrium. Ask yourself:
            "Does either player want to deviate?"
          </p>

          <div className="flex justify-center mb-4">
            <div className="inline-block">
              <div className="flex">
                <div className="w-28"></div>
                <div className="text-center font-semibold text-purple-400 mb-2" style={{ width: '200px' }}>
                  Pepsi
                </div>
              </div>
              <div className="flex">
                <div className="w-28"></div>
                <div className="flex">
                  <div className="w-24 text-center text-sm font-medium text-gray-400">Low</div>
                  <div className="w-24 text-center text-sm font-medium text-gray-400">High</div>
                </div>
              </div>

              <div className="flex">
                <div className="w-28 flex flex-col justify-center">
                  <div className="font-semibold text-blue-400 text-right pr-2">Coke</div>
                </div>
                <div className="flex flex-col">
                  {/* Row 1: Low */}
                  <div className="flex">
                    <div className="w-8 flex items-center justify-end pr-1">
                      <span className="text-xs text-gray-500">Low</span>
                    </div>
                    {/* LL Cell */}
                    <div
                      onClick={() => {
                        setSelectedCell('LL');
                        setCheckedCells(prev => new Set(prev).add('LL'));
                      }}
                      className={`w-24 h-20 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                        selectedCell === 'LL'
                          ? 'border-amber-500 bg-amber-900/30'
                          : checkedCells.has('LL')
                          ? 'border-red-700 bg-red-900/30'
                          : 'border-slate-600 hover:border-slate-500 bg-slate-900/50'
                      }`}
                    >
                      <span className="text-blue-400 font-bold">5</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold">5</span>
                      {checkedCells.has('LL') && (
                        <XCircle className="w-4 h-4 text-red-500 mt-1" />
                      )}
                    </div>
                    {/* LH Cell */}
                    <div
                      onClick={() => {
                        setSelectedCell('LH');
                        setCheckedCells(prev => new Set(prev).add('LH'));
                      }}
                      className={`w-24 h-20 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                        selectedCell === 'LH'
                          ? 'border-amber-500 bg-amber-900/30'
                          : checkedCells.has('LH')
                          ? 'border-red-700 bg-red-900/30'
                          : 'border-slate-600 hover:border-slate-500 bg-slate-900/50'
                      }`}
                    >
                      <span className="text-blue-400 font-bold">0</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold">8</span>
                      {checkedCells.has('LH') && (
                        <XCircle className="w-4 h-4 text-red-500 mt-1" />
                      )}
                    </div>
                  </div>
                  {/* Row 2: High */}
                  <div className="flex">
                    <div className="w-8 flex items-center justify-end pr-1">
                      <span className="text-xs text-gray-500">High</span>
                    </div>
                    {/* HL Cell */}
                    <div
                      onClick={() => {
                        setSelectedCell('HL');
                        setCheckedCells(prev => new Set(prev).add('HL'));
                      }}
                      className={`w-24 h-20 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                        selectedCell === 'HL'
                          ? 'border-amber-500 bg-amber-900/30'
                          : checkedCells.has('HL')
                          ? 'border-red-700 bg-red-900/30'
                          : 'border-slate-600 hover:border-slate-500 bg-slate-900/50'
                      }`}
                    >
                      <span className="text-blue-400 font-bold">4</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold">0</span>
                      {checkedCells.has('HL') && (
                        <XCircle className="w-4 h-4 text-red-500 mt-1" />
                      )}
                    </div>
                    {/* HH Cell */}
                    <div
                      onClick={() => {
                        setSelectedCell('HH');
                        setCheckedCells(prev => new Set(prev).add('HH'));
                        setShowNashSolution(true);
                      }}
                      className={`w-24 h-20 border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                        selectedCell === 'HH'
                          ? 'border-green-500 bg-green-900/30'
                          : checkedCells.has('HH')
                          ? 'border-green-700 bg-green-900/30'
                          : 'border-slate-600 hover:border-slate-500 bg-slate-900/50'
                      }`}
                    >
                      <span className="text-blue-400 font-bold">1</span>
                      <span className="text-xs text-gray-500">/</span>
                      <span className="text-purple-400 font-bold">1</span>
                      {checkedCells.has('HH') && (
                        <CheckCircle className="w-4 h-4 text-green-500 mt-1" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Explanation for selected cell */}
          {selectedCell && (
            <div className={`p-4 rounded-lg border mb-4 ${
              selectedCell === 'HH' ? 'bg-green-900/20 border-green-700' : 'bg-red-900/20 border-red-700'
            }`}>
              {selectedCell === 'LL' && (
                <div>
                  <h5 className="font-semibold text-red-300 mb-2">Cell (Low, Low): NOT a Nash Equilibrium</h5>
                  <p className="text-sm text-red-400 mb-2">
                    <strong>Coke:</strong> "Pepsi is going Low. I get 5 here, but if I go High, I get 4. I'll stay." ✓
                  </p>
                  <p className="text-sm text-red-400">
                    <strong>Pepsi:</strong> "Coke is going Low. I get 5 here, but if I go High, I get 8. I want out!" ✗
                  </p>
                  <p className="text-sm text-red-300 mt-2 font-medium">
                    Pepsi wants to deviate → Not a Nash Equilibrium
                  </p>
                </div>
              )}
              {selectedCell === 'LH' && (
                <div>
                  <h5 className="font-semibold text-red-300 mb-2">Cell (Low, High): NOT a Nash Equilibrium</h5>
                  <p className="text-sm text-red-400 mb-2">
                    <strong>Coke:</strong> "Pepsi is going High. I get 0 here, but if I go High, I get 1. I want out!" ✗
                  </p>
                  <p className="text-sm text-red-300 mt-2 font-medium">
                    Coke wants to deviate → Not a Nash Equilibrium (no need to ask Pepsi)
                  </p>
                </div>
              )}
              {selectedCell === 'HL' && (
                <div>
                  <h5 className="font-semibold text-red-300 mb-2">Cell (High, Low): NOT a Nash Equilibrium</h5>
                  <p className="text-sm text-red-400 mb-2">
                    <strong>Coke:</strong> "Pepsi is going Low. I get 4 here, but if I go Low, I get 5. I want out!" ✗
                  </p>
                  <p className="text-sm text-red-300 mt-2 font-medium">
                    Coke wants to deviate → Not a Nash Equilibrium (no need to ask Pepsi)
                  </p>
                </div>
              )}
              {selectedCell === 'HH' && (
                <div>
                  <h5 className="font-semibold text-green-300 mb-2">Cell (High, High): NASH EQUILIBRIUM! ✓</h5>
                  <p className="text-sm text-green-400 mb-2">
                    <strong>Coke:</strong> "Pepsi is going High. I get 1 here, but if I go Low, I get 0. I'll stay." ✓
                  </p>
                  <p className="text-sm text-green-400">
                    <strong>Pepsi:</strong> "Coke is going High. I get 1 here, but if I go Low, I get 0. I'll stay." ✓
                  </p>
                  <p className="text-sm text-green-300 mt-2 font-medium">
                    Both players are satisfied → Nash Equilibrium!
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-center gap-4">
            <button
              onClick={() => {
                setSelectedCell(null);
                setCheckedCells(new Set());
                setShowNashSolution(false);
              }}
              className="px-4 py-2 bg-slate-700 text-gray-300 rounded-lg hover:bg-slate-600 transition-colors"
            >
              Reset
            </button>
            {showNashSolution && (
              <div className="px-4 py-2 bg-green-900/30 text-green-400 rounded-lg border border-green-700">
                Found Nash: (High, High) with payoffs (1, 1)
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="p-4 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 rounded-lg border border-indigo-800">
          <h4 className="font-semibold text-indigo-300 mb-2">Summary: Solving Nash in a 2×2 Matrix</h4>
          <ol className="text-sm text-indigo-400 space-y-1 list-decimal list-inside">
            <li>Drop yourself into each cell</li>
            <li>Ask Player 1: "Given Player 2's choice, do you want to stay or move?"</li>
            <li>Ask Player 2: "Given Player 1's choice, do you want to stay or move?"</li>
            <li>If BOTH want to stay → Nash Equilibrium</li>
            <li>If EITHER wants to leave → Not a Nash Equilibrium</li>
          </ol>
          <p className="text-xs text-indigo-500 mt-3">
            In larger games (3×3, 4×4, or continuous strategies), the math gets harder,
            but the principle is the same: find where no player wants to unilaterally deviate.
          </p>
        </div>
      </motion.div>
    </>
  );
};

export default PayoffMatrixGames;
