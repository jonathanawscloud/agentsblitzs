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
          <a href="#agents" className="text-gray-400 hover:text-white transition-colors text-sm">Agents</a>
          <a href="#deploy" className="text-gray-400 hover:text-white transition-colors text-sm">Deploy</a>
          <a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a>
          <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-32">
        <div className="inline-block bg-blue-500/10 text-blue-400 text-xs font-medium px-3 py-1 rounded-full border border-blue-500/20 mb-6">
          AI agents built for AWS
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl">
          One platform.
          <span className="text-blue-500"> Infinite agents.</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mb-10">
          AgentsBlitz puts a fleet of specialized AI agents at your fingertips — each one built for a specific AWS task. Deploy architectures, chat with your infrastructure, monitor in real time, and let agents act autonomously or under your supervision.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Start for free
          </a>
          <a href="#agents" className="border border-gray-700 hover:border-gray-500 text-gray-300 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Explore agents
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-8 max-w-3xl mx-auto px-8 py-16 border-t border-gray-800">
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">10+</div>
          <div className="text-gray-400 text-sm">specialized agents</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">24/7</div>
          <div className="text-gray-400 text-sm">autonomous operation</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-2">10 min</div>
          <div className="text-gray-400 text-sm">to connect your AWS</div>
        </div>
      </section>

      {/* Agents Grid */}
      <section id="agents" className="max-w-6xl mx-auto px-8 py-24 border-t border-gray-800">
        <h2 className="text-3xl font-bold text-center mb-4">A dedicated agent for every job</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
          Each agent is an expert in its domain. Pick the ones you need — or let the Super Agent handle everything at once.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">🤖</div>
            <h3 className="font-semibold text-lg mb-2">Chatbot Agent</h3>
            <p className="text-gray-400 text-sm">Talk to your AWS infrastructure in plain language. Ask questions, get instant answers, and trigger actions through a conversational interface.</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">🏗️</div>
            <h3 className="font-semibold text-lg mb-2">Deploy Agent</h3>
            <p className="text-gray-400 text-sm">Describe the architecture you need and the agent designs and deploys it in AWS — with full supervision or fully autonomous, your choice.</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">🔒</div>
            <h3 className="font-semibold text-lg mb-2">Security Agent</h3>
            <p className="text-gray-400 text-sm">Continuously audits your AWS environment for misconfigurations, open ports, public buckets, and IAM risks before they become incidents.</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">📊</div>
            <h3 className="font-semibold text-lg mb-2">Monitoring Agent</h3>
            <p className="text-gray-400 text-sm">Watches your services around the clock. Detects anomalies, spikes, and failures — and can auto-remediate or alert you instantly.</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">💰</div>
            <h3 className="font-semibold text-lg mb-2">Cost Agent</h3>
            <p className="text-gray-400 text-sm">Identifies idle resources, unused services, and over-provisioned instances. Gives you clear savings recommendations backed by real data.</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/40 transition-colors">
            <div className="text-blue-500 text-2xl mb-4">⚡</div>
            <h3 className="font-semibold text-lg mb-2">War Room Agent</h3>
            <p className="text-gray-400 text-sm">When something breaks, this agent jumps in — finds the root cause, coordinates the response, and guides your team to resolution in minutes.</p>
          </div>

        </div>
      </section>

      {/* Deploy Section */}
      <section id="deploy" className="border-t border-gray-800 py-24">
        <div className="max-w-5xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center mb-4">Deploy AWS architectures on demand</h2>
          <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">
            Tell the Deploy Agent what you need. It designs the architecture, shows you the plan, and executes it — at whatever level of control you want.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">S</div>
                <h3 className="font-semibold text-lg">Supervised mode</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                The agent proposes every change before executing it. You review, approve or modify each step. Full control at every stage.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✓ Step-by-step approval flow</li>
                <li>✓ Diff preview before each action</li>
                <li>✓ Rollback at any point</li>
                <li>✓ Audit log of all decisions</li>
              </ul>
            </div>
            <div className="bg-gray-900 border border-blue-500/30 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">A</div>
                <h3 className="font-semibold text-lg">Autonomous mode</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Define your goals and constraints, then let the agent execute end-to-end without interruption. Ideal for routine or well-defined deployments.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✓ Zero-touch execution</li>
                <li>✓ Smart guardrails & limits</li>
                <li>✓ Real-time progress feed</li>
                <li>✓ Auto-rollback on failure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Super Agent teaser */}
      <section className="border-t border-gray-800 py-24">
        <div className="max-w-3xl mx-auto px-8 text-center">
          <div className="inline-block bg-yellow-500/10 text-yellow-400 text-xs font-medium px-3 py-1 rounded-full border border-yellow-500/20 mb-6">
            Coming soon
          </div>
          <h2 className="text-3xl font-bold mb-4">Meet the Super Agent</h2>
          <p className="text-gray-400 text-lg mb-6">
            One agent that orchestrates all the others. Give it a high-level goal — deploy, secure, monitor, optimize — and it coordinates every specialized agent to get it done in a single run.
          </p>
          <p className="text-gray-500 text-sm">
            The Super Agent is in development. Join the waitlist to be first in line.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <input
              type="email"
              placeholder="your@email.com"
              className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 w-64"
            />
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg text-sm font-semibold transition-colors">
              Join waitlist
            </button>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-5xl mx-auto px-8 py-24 border-t border-gray-800">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-gray-400 text-center mb-16">Choose the agents you need. Scale as you grow.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="text-sm text-gray-400 mb-2">Starter</div>
            <div className="text-4xl font-bold mb-1">$249<span className="text-lg text-gray-400 font-normal">/mo</span></div>
            <div className="text-gray-500 text-sm mb-6">Up to 2 AWS accounts</div>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>✓ 3 agents of your choice</li>
              <li>✓ Chatbot Agent</li>
              <li>✓ Supervised deployments</li>
              <li>✓ Email alerts</li>
              <li>✓ 30-day audit log</li>
            </ul>
          </div>
          <div className="bg-blue-600 border border-blue-500 rounded-xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-blue-600 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
            <div className="text-sm text-blue-200 mb-2">Growth</div>
            <div className="text-4xl font-bold mb-1">$599<span className="text-lg text-blue-200 font-normal">/mo</span></div>
            <div className="text-blue-200 text-sm mb-6">Up to 5 AWS accounts</div>
            <ul className="space-y-3 text-sm text-white">
              <li>✓ All agents included</li>
              <li>✓ Supervised & autonomous modes</li>
              <li>✓ War Room Agent</li>
              <li>✓ CFO Report PDF</li>
              <li>✓ Slack & PagerDuty alerts</li>
              <li>✓ Industry benchmarks</li>
            </ul>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <div className="text-sm text-gray-400 mb-2">Enterprise</div>
            <div className="text-4xl font-bold mb-1">$2,500<span className="text-lg text-gray-400 font-normal">/mo</span></div>
            <div className="text-gray-500 text-sm mb-6">Unlimited accounts</div>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>✓ Everything in Growth</li>
              <li>✓ Custom agents on request</li>
              <li>✓ Super Agent early access</li>
              <li>✓ SSO + team roles</li>
              <li>✓ SLA guarantee</li>
              <li>✓ Dedicated support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center px-8 py-24 border-t border-gray-800">
        <h2 className="text-4xl font-bold mb-4">Your AWS. Fully automated.</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Connect your AWS in 10 minutes and put your first agent to work today.</p>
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
