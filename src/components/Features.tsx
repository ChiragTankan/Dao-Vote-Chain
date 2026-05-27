import { Eye, Shield, Users } from "lucide-react";

/**
 * 🎨 The Features Section Component
 * 
 * Hey young programmer! 🌟
 * The Features section lists the 3 major "superpowers" of our application.
 * Each superpower is placed in a glossy box called a card that slightly floats up
 * when you hover your mouse pointer over it!
 */

export default function Features() {
  const cards = [
    {
      icon: (
        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shadow-lg shadow-blue-900/10 border border-blue-500/20">
          <Eye className="w-6 h-6 text-blue-400 animate-[pulse_3s_infinite]" />
        </div>
      ),
      title: "100% Transparent Voting",
      explanation: "Every single vote is cast as a digital cryptographic transaction. Anyone, anywhere in the world can verify the absolute count. Cheat-proof and completely public!",
      childTip: "Imagine a clear glass box where you can see every ballot paper instantly!"
    },
    {
      icon: (
        <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center shadow-lg shadow-purple-900/10 border border-purple-500/20">
          <Shield className="w-6 h-6 text-purple-400" />
        </div>
      ),
      title: "Secure Smart Contracts",
      explanation: "Our voting rules are written in Solidity code and live permanently inside the immutable blockchain. Nobody can tamper with the deadlines, override code, or hack the results.",
      childTip: "Think of this like an unbreakable iron lockbox that counts ballot keys autonomously!"
    },
    {
      icon: (
        <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shadow-lg shadow-green-900/10 border border-green-500/20">
          <Users className="w-6 h-6 text-green-400" />
        </div>
      ),
      title: "Community Autonomous Rule",
      explanation: "Decide everything together as a group. Proposals are created directly by stakeholders, and the platform implements voting ratios automatically. True democratic decentralization.",
      childTip: "No main bosses! Instead, every community citizen holds a voting remote controller!"
    }
  ];

  return (
    <div className="py-16 md:py-24 px-4 max-w-7xl mx-auto" id="features-section">
      
      {/* Small title header */}
      <div className="text-center mb-12 space-y-2">
        <h2 className="text-sm font-bold uppercase tracking-widest text-blue-400">
          Why VoteChain?
        </h2>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
          Governance Made Simple
        </h3>
        <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
          Built on zero-trust cryptography to give equal voice to every decentralized participant.
        </p>
      </div>

      {/* Grid wrapper for three beautiful responsive cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {cards.map((card, idx) => (
          <div
            key={idx}
            id={`feature-card-${idx}`}
            className="group relative bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-3xl p-6 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl cursor-default"
          >
            {/* Soft decorative glow behind icon */}
            <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/2 blur-[10px] pointer-events-none group-hover:bg-blue-500/5 transition"></div>

            {/* Icon housing */}
            <div className="mb-5 relative z-10">
              {card.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-blue-400 transition">
              {card.title}
            </h3>

            {/* Detailed text */}
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              {card.explanation}
            </p>

            {/* Friendly child note tip */}
            <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-500 leading-normal font-sans italic">
              ⭐ <b>Simple explanation:</b> {card.childTip}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
