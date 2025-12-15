import { useState } from 'react';
import { Scale, Shield, AlertOctagon, CheckCircle2, XCircle, Gavel } from 'lucide-react';

const AntitrustLaw = () => {
  const [selectedCase, setSelectedCase] = useState<'standard-oil' | 'alcoa' | 'microsoft' | null>(null);

  const cases = {
    'standard-oil': {
      name: 'Standard Oil (1911)',
      outcome: 'Broken up into 34 companies',
      reason: 'Predatory pricing, forcing competitors out of business',
      result: 'Created companies like ExxonMobil, Chevron, BP',
      icon: '🛢️',
      color: 'red',
    },
    'alcoa': {
      name: 'ALCOA (1945)',
      outcome: 'Found guilty of monopolization',
      reason: 'Controlled 90% of aluminum production',
      result: 'Market share gradually decreased through competition',
      icon: '⚙️',
      color: 'blue',
    },
    'microsoft': {
      name: 'Microsoft (2001)',
      outcome: 'Settlement with restrictions',
      reason: 'Bundling Internet Explorer with Windows',
      result: 'Behavioral remedies imposed, no breakup',
      icon: '💻',
      color: 'green',
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <Gavel className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Antitrust Law & Government Intervention
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Because monopolies create deadweight loss and reduce social welfare, governments intervene through antitrust laws
              to prevent monopolization, break up existing monopolies, and prohibit anticompetitive behavior.
            </p>
          </div>
        </div>
      </div>

      {/* Why Government Intervenes */}
      <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
        <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Why Does Government Intervene?
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
            <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Economic Reasons</h4>
            <ul className="space-y-2 text-sm text-amber-800 dark:text-amber-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600" />
                <span>Deadweight loss reduces total social welfare</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600" />
                <span>Underproduction means valuable goods aren't produced</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600" />
                <span>High prices harm consumers and reduce access</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600" />
                <span>Lack of competition reduces innovation</span>
              </li>
            </ul>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-amber-300 dark:border-amber-700">
            <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-2">Government Actions</h4>
            <ul className="space-y-2 text-sm text-amber-800 dark:text-amber-200">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                <span>Prevent attempts to monopolize industries</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                <span>Prohibit collusion and price-fixing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                <span>Break up large monopolies (structural relief)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 mt-0.5">•</span>
                <span>Sue firms for anticompetitive behavior</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Sherman Antitrust Act */}
      <div className="bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Scale className="w-6 h-6" />
          The Sherman Antitrust Act (1890)
        </h3>
        <p className="text-slate-700 dark:text-slate-300 mb-4">
          The cornerstone of U.S. antitrust law, the Sherman Act has two main sections:
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Section 1 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-lg border-2 border-blue-300 dark:border-blue-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-bold text-blue-900 dark:text-blue-100">Section 1: Price Fixing & Collusion</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Prohibits agreements between firms that restrict competition:
            </p>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Price fixing:</strong> Competitors agreeing to set prices</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Market division:</strong> Dividing territories or customers</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Bid rigging:</strong> Coordinating bids in auctions</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Output restrictions:</strong> Agreeing to limit production</span>
              </li>
            </ul>
            <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded">
              <p className="text-xs text-blue-800 dark:text-blue-200">
                These are <strong>per se illegal</strong> - automatically illegal without needing to prove harm.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-lg border-2 border-purple-300 dark:border-purple-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-bold text-purple-900 dark:text-purple-100">Section 2: Monopolization</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              Prohibits monopolization and attempts to monopolize:
            </p>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Predatory pricing:</strong> Pricing below cost to drive out competitors</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Exclusive dealing:</strong> Forcing customers to buy only from you</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Tying:</strong> Forcing purchase of unwanted products</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0" />
                <span><strong>Sabotage:</strong> Deliberately harming competitors</span>
              </li>
            </ul>
            <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded">
              <p className="text-xs text-purple-800 dark:text-purple-200">
                Requires proving both <strong>monopoly power</strong> and <strong>bad conduct</strong> (Rule of Reason).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-300 dark:border-yellow-700">
          <p className="text-sm text-yellow-900 dark:text-yellow-100">
            <strong>Important:</strong> Simply <em>being</em> a monopoly is not illegal. What's illegal is <strong>monopolizing</strong> -
            using anticompetitive tactics to gain or maintain monopoly power. A firm that becomes a monopoly through superior
            products, efficiency, or innovation is legal.
          </p>
        </div>
      </div>

      {/* Rule of Reason */}
      <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          The "Rule of Reason"
        </h3>
        <p className="text-green-800 dark:text-green-200 mb-4">
          Courts apply a <strong>rule of reason</strong> to determine if monopolization is illegal:
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-green-300 dark:border-green-700">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              <h4 className="font-semibold text-green-900 dark:text-green-100">Legal Monopoly</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
              Gained through "skill, foresight, and industry":
            </p>
            <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
              <li>• Superior product quality</li>
              <li>• More efficient operations</li>
              <li>• Better customer service</li>
              <li>• Innovation and R&D</li>
              <li>• Economies of scale</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-red-400 dark:border-red-600">
            <div className="flex items-center gap-2 mb-3">
              <AlertOctagon className="w-6 h-6 text-red-600" />
              <h4 className="font-semibold text-red-900 dark:text-red-100">Illegal Monopolization</h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
              Achieved through anticompetitive tactics:
            </p>
            <ul className="space-y-1 text-sm text-red-800 dark:text-red-200">
              <li>• Predatory pricing to bankrupt rivals</li>
              <li>• Sabotaging competitors</li>
              <li>• Blocking market access</li>
              <li>• Coercive contracts</li>
              <li>• Abuse of market power</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Establishing Monopoly Power */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-lg border border-indigo-200 dark:border-indigo-800">
        <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100 mb-3">
          Establishing Monopoly Power: Market Definition
        </h3>
        <p className="text-indigo-800 dark:text-indigo-200 mb-4">
          To prove monopoly power, courts must first define the <strong>relevant market</strong>. This is crucial because
          market share depends on how broadly or narrowly you define the market.
        </p>

        <div className="bg-white dark:bg-gray-800 p-4 rounded border border-indigo-300 dark:border-indigo-700">
          <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-100 mb-2">Example: Glass Container Case</p>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <p>
              A company controlled <strong>90% of glass jar production</strong>. Is this a monopoly?
            </p>
            <div className="grid md:grid-cols-2 gap-3 mt-3">
              <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-700">
                <p className="font-semibold text-red-900 dark:text-red-100 mb-1">Narrow Market: Glass Jars</p>
                <p className="text-xs text-red-700 dark:text-red-300">90% share → Clear monopoly power</p>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-700">
                <p className="font-semibold text-green-900 dark:text-green-100 mb-1">Broad Market: All Containers</p>
                <p className="text-xs text-green-700 dark:text-green-300">&lt;30% share → No monopoly power</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-indigo-700 dark:text-indigo-300">
              Court ruled the relevant market was <strong>all containers</strong> (glass, plastic, metal, etc.),
              so the company did not have monopoly power.
            </p>
          </div>
        </div>
      </div>

      {/* Historic Cases */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Landmark Antitrust Cases
        </h3>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {Object.entries(cases).map(([key, caseData]) => (
            <button
              key={key}
              onClick={() => setSelectedCase(selectedCase === key ? null : key as any)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                selectedCase === key
                  ? `border-${caseData.color}-500 bg-${caseData.color}-50 dark:bg-${caseData.color}-900/20`
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
              }`}
            >
              <div className="text-3xl mb-2">{caseData.icon}</div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{caseData.name}</h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Click for details</p>
            </button>
          ))}
        </div>

        {selectedCase && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-5 rounded-lg border border-blue-300 dark:border-blue-700">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-4xl">{cases[selectedCase].icon}</div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{cases[selectedCase].name}</h4>
                <div className="mt-3 space-y-2">
                  <div>
                    <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">Reason for Action:</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{cases[selectedCase].reason}</p>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">Outcome:</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{cases[selectedCase].outcome}</p>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">Result:</span>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{cases[selectedCase].result}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Structural Relief */}
      <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">
          Structural Relief: Breaking Up Monopolies
        </h3>
        <p className="text-purple-800 dark:text-purple-200 mb-4">
          When a monopoly is found to be illegal, courts can order <strong>structural relief</strong> - breaking the company
          into smaller, competing firms.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-purple-300 dark:border-purple-700">
            <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">How It Works</h4>
            <ul className="space-y-2 text-sm text-purple-800 dark:text-purple-200">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 mt-1">1.</span>
                <span>Court orders company to split into multiple entities</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 mt-1">2.</span>
                <span>Each entity becomes an independent competitor</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 mt-1">3.</span>
                <span>Competition is restored to the market</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 dark:text-purple-400 mt-1">4.</span>
                <span>Prices fall, output increases, DWL eliminated</span>
              </li>
            </ul>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded border border-purple-300 dark:border-purple-700">
            <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Famous Example</h4>
            <p className="text-sm text-purple-800 dark:text-purple-200 mb-2">
              <strong>Standard Oil (1911):</strong>
            </p>
            <ul className="space-y-1 text-sm text-purple-800 dark:text-purple-200">
              <li>• Controlled ~90% of U.S. oil refining</li>
              <li>• Used predatory tactics to crush rivals</li>
              <li>• Broken into 34 separate companies</li>
              <li>• Created ExxonMobil, Chevron, BP America, and others</li>
              <li>• These companies still exist and compete today</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
        <h3 className="text-lg font-semibold text-emerald-900 dark:text-emerald-100 mb-3">
          Key Takeaways
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-sm text-emerald-800 dark:text-emerald-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Antitrust laws exist to protect competition and consumer welfare</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Monopoly power alone isn't illegal - bad conduct is required</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Courts use "rule of reason" to distinguish good from bad monopolies</span>
            </li>
          </ul>
          <ul className="space-y-2 text-sm text-emerald-800 dark:text-emerald-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Market definition is crucial for establishing monopoly power</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Remedies range from behavioral restrictions to corporate breakup</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span>Goal is to restore competition and eliminate deadweight loss</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AntitrustLaw;
