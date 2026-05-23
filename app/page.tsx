export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-white">Agents</span>
          <span className="text-2xl font-bold text-blue-500">Blitz</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</a>
          <a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a>
          <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-32">
        <div className="inline-block bg-blue-500/10 text-blue-400 text-xs font-medium px-3 py-1 rounded-full border border-blue-500/20 mb-6">
          AI-powered AWS optimization
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl">
          Stop wasting money
          <span className="text-blue-500"> on AWS</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mb-10">
          AgentsBlitz deploys AI agents that monitor your AWS account 24/7, detect waste, and tell you exactly how to save money. No more surprise bills.
        </p>
        <div className="flex gap-4">
          <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Start for free
          </a>
          <a href="#features" className="border border-gray-700 hover:border-gray-500 text-gray-300 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            See how it works
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-8 max-w-3xl mx-auto px-8 py-16 border-t border-gray-800">
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">$4.2k</div>
          <div className="text-gray-400 text-sm">avg monthly savings detected</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">24/7</div>
          <div className="text-gray-400 text-sm">agents never sleep</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">10 min</div>
          <div className="text-gray-400 text-sm">to connect your AWS</div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-8 py-24 border-t border-gray-800">
        <h2 className="text-3xl font-bold text-center mb-4">Everything your AWS needs</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">One platform. Multiple agents. Each one specialized in saving you time and money.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-blue-500 text-2xl mb-4">💰</div>
            <h3 className="font-semibold text-lg mb-2">Cost Agent</h3>
            <p className="text-gray-400 text-sm">Detects idle EC2, unused EBS, orphan snapshots and tells you exactly how much you can save.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-blue-500 text-2xl mb-4">🔒</div>
            <h3 className="font-semibold text-lg mb-2">Security Agent</h3>
            <p className="text-gray-400 text-sm">Finds open Security Groups, public S3 buckets and IAM users without MFA before they become a problem.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="text-blue-500 text-2xl mb-4">⚡</div>
            <h3 className="font-semibold text-lg mb-2">War Room</h3>
            <p className="text-gray-400 text-sm">Real-time alerts when your bill spikes. The agent finds the cause and guides you to fix it in minutes.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-8 py-24 border-t border-gray-800">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-gray-400 text-center mb-16">Pays for itself in the first week.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="text-sm text-gray-400 mb-2">Starter</div>
            <div className="text-4xl font-bold mb-1">$249<span className="text-lg text-gray-400 font-normal">/mo</span></div>
            <div className="text-gray-500 text-sm mb-6">Up to 2 AWS accounts</div>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>✓ Daily automated scans</li>
              <li>✓ Cost agent</li>
              <li>✓ AWS Waste Score</li>
              <li>✓ Email alerts</li>
              <li>✓ Chat with agent</li>
            </ul>
          </div>
          <div className="bg-blue-600 border border-blue-500 rounded-xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-blue-600 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
            <div className="text-sm text-blue-200 mb-2">Growth</div>
            <div className="text-4xl font-bold mb-1">$599<span className="text-lg text-blue-200 font-normal">/mo</span></div>
            <div className="text-blue-200 text-sm mb-6">Up to 5 AWS accounts</div>
            <ul className="space-y-3 text-sm text-white">
              <li>✓ Everything in Starter</li>
              <li>✓ Security agent</li>
              <li>✓ War Room alerts</li>
              <li>✓ CFO Report PDF</li>
              <li>✓ Change simulator</li>
              <li>✓ Industry benchmark</li>
            </ul>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="text-sm text-gray-400 mb-2">Enterprise</div>
            <div className="text-4xl font-bold mb-1">$2,500<span className="text-lg text-gray-400 font-normal">/mo</span></div>
            <div className="text-gray-500 text-sm mb-6">Unlimited accounts</div>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>✓ Everything in Growth</li>
              <li>✓ Auto-remediation</li>
              <li>✓ Supervised deployments</li>
              <li>✓ SSO + team roles</li>
              <li>✓ SLA guarantee</li>
              <li>✓ Dedicated support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center px-8 py-24 border-t border-gray-800">
        <h2 className="text-4xl font-bold mb-4">Ready to stop the bleeding?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Connect your AWS in 10 minutes. See exactly how much you are wasting. Start saving today.</p>
        <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-colors">
          Start for free
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-8 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">Agents</span>
          <span className="font-bold text-blue-500">Blitz</span>
        </div>
        <div className="text-gray-500 text-sm">© 2025 AgentsBlitz. All rights reserved.</div>
      </footer>
    </main>
  );
}