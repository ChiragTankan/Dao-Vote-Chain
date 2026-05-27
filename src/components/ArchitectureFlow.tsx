import { User, Globe, Wallet, FileCode, Server, BarChart3, ArrowRight, CornerRightDown } from "lucide-react";

/**
 * 🗺️ The Architecture Flow Section
 * 
 * Hey there! 🌟
 * This component visually maps how a vote travels from a user's index finger click
 * all the way into the permanent, unchangeable database of the blockchain.
 * We draw animated arrows to make the data pipeline crystal clear!
 */

export default function ArchitectureFlow() {
  const steps = [
    {
      icon: <User className="w-5 h-5 text-blue-400 animate-[pulse_2s_infinite]" />,
      title: "1. The Community User",
      subtitle: "You (the absolute decider!)",
      childDesc: "Goes to our website, reads active proposals, and clicks the YES or NO button to vote.",
      meta: "Actions: Click buttons, load parameters"
    },
    {
      icon: <Globe className="w-5 h-5 text-indigo-400" />,
      title: "2. Vite Frontend",
      subtitle: "The Beautiful Screen Webpage",
      childDesc: "Reads your button click, prepares values, and contacts your web browser extension.",
      meta: "Stack: React, Ethers.js, Tailwind v4"
    },
    {
      icon: <Wallet className="w-5 h-5 text-purple-400" />,
      title: "3. MetaMask Wallet",
      subtitle: "The Cryptographic Vault",
      childDesc: "Displays a popup ask sheet, calculates gas, and asks you to securely sign with your private key.",
      meta: "Crypto: Private Key, SHA256, ECDSA"
    },
    {
      icon: <FileCode className="w-5 h-5 text-pink-400" />,
      title: "4. Solidity Smart Contract",
      subtitle: "The Self-Running Robot Code",
      childDesc: "Receives the signed data, validates that you haven't voted twice, and increments the vote ledger.",
      meta: "Specs: EVM Bytecode, VoteChain.sol"
    },
    {
      icon: <Server className="w-5 h-5 text-cyan-400" />,
      title: "5. Safe Blockchain",
      subtitle: "Thousands of Computers Connected",
      childDesc: "Miners bundle your transaction into a digital 'block' locked forever by math inside the ledger.",
      meta: "Consensus: Proof of Stake / Authority"
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-blue-400" />,
      title: "6. Transparent Results",
      subtitle: "Instant Public Statistics",
      childDesc: "The frontend listens to on-chain Events, fetches the latest counts, and shows the updated progress bar!",
      meta: "UI: Live React State, Cached Server Sync"
    }
  ];

  return (
    <div className="py-20 md:py-28 px-4 bg-[#0a0a0c] border-t border-b border-white/5" id="architecture-flow-section">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title elements */}
        <div className="text-center space-y-3">
          <div className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-mono tracking-wider uppercase border border-white/5">
            TRANSACTION LIFE-CYCLE PIPELINE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How a Vote is Saved Forever
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto">
            Witness the journey of a transaction from your web browser to millions of nodes around the globe.
          </p>
        </div>

        {/* Vertical/Horizontal Flexible Grid block */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative" id="arch-cards-container">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center relative" id={`arch-step-${idx}`}>
              
              {/* Actual box details containing visual details */}
              <div className="w-full bg-white/[0.02] border border-white/5 rounded-3xl p-5 flex flex-col items-center h-full relative z-10 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-300">
                
                {/* Visual Icon Node Housing */}
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-4 text-center shadow-inner">
                  {step.icon}
                </div>

                {/* Typography metadata */}
                <h3 className="font-bold text-white text-xs md:text-sm tracking-tight mb-1">
                  {step.title}
                </h3>
                
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2.5">
                  {step.subtitle}
                </p>

                <p className="text-slate-400 text-[11px] leading-relaxed mb-3">
                  {step.childDesc}
                </p>

                <div className="mt-auto pt-2.5 border-t border-white/5 w-full">
                  <span className="text-[9px] font-mono text-slate-500 block truncate">
                    ⚙️ {step.meta}
                  </span>
                </div>
              </div>

              {/* Connecting arrow indicators visually */}
              {idx < steps.length - 1 && (
                <>
                  {/* Desktop Right Arrow */}
                  <div className="hidden md:flex absolute top-1/2 -right-4.5 -translate-y-1/2 z-20 text-blue-500/20 font-bold animate-[pulse_2s_infinite]">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  {/* Mobile Down Arrow */}
                  <div className="flex md:hidden my-2 text-blue-500/20">
                    <CornerRightDown className="w-5 h-5" />
                  </div>
                </>
              )}

            </div>
          ))}
        </div>

        {/* Explain the flow to a 10 year old */}
        <div className="bg-white/[0.02] border border-white/5 transition p-6 rounded-3xl max-w-3xl mx-auto space-y-2">
          <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest font-mono">
            ⚡ Blockchain Golden Rule (Explain it like I am 10):
          </p>
          <p className="text-slate-400 text-xs leading-relaxed">
            In standard games or websites (like Facebook or Fortnite), a central server owned by a single company stores your points or votes. If that company turns off their server or gets hacked, your data is gone!
          </p>
          <p className="text-slate-400 text-xs leading-relaxed">
            But on a <b>Blockchain</b>, when you confirm a transaction with MetaMask, thousands of different computer systems around the world make a copy of your vote. If 100 computers break down, the remaining thousands still contain the perfect records. Since every record must match perfectly, <i className="text-slate-300">nobody can ever double-vote, alter the scores, or fake a past proposal!</i>
          </p>
        </div>

      </div>
    </div>
  );
}
