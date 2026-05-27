import { Wallet, Compass, HelpCircle, ArrowRight } from "lucide-react";
import { WalletState } from "../types";

/**
 * 👑 The Hero Section Component
 * 
 * Hey there! 🌟
 * The Hero section is the "hook" of our page. It is the big, elegant billboard at the top of the homepage 
 * that instantly tells visitors what we do, using neat large fonts and clickable starter buttons!
 */

interface HeroProps {
  wallet: WalletState;
  connectWallet: () => void;
  setActiveTab: (tab: string) => void;
}

export default function Hero({ wallet, connectWallet, setActiveTab }: HeroProps) {
  return (
    <div className="relative py-20 md:py-32 px-4 overflow-hidden animate-fade-in" id="hero-section">
      
      {/* Radiant background blob for cyber aesthetic */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-gradient-to-tr from-blue-600/10 via-indigo-900/5 to-transparent blur-[80px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
        
        {/* Glow announcement pill */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-mono text-blue-400 hover:border-blue-500/30 transition-all duration-300 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span>Web3 Sandbox Ready: Experience Genuine DAO Voting</span>
        </div>

        {/* Medium and Display Size Hero Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Governance <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Made Simple.</span>
        </h1>
        
        {/* Subtitle explaining governance simply */}
        <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Your voice matters in the decentralized world. Join the community, propose revolutionary changes, and vote on the future of our protocol securely on the Polygon blockchain.
        </p>

        {/* Teaching child note */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/5 max-w-xl mx-auto p-5 rounded-3xl text-left text-xs text-slate-400 leading-relaxed font-sans shadow-lg shadow-black/15">
          💡 <b className="text-slate-200">How it works:</b> Instead of a website owner deciding what happens, a <b>DAO</b> (Decentralized Autonomous Organization) lets the community rule! Proposals are safe smart-contract contracts. When you vote, your choice is secured permanently by computers globally!
        </div>

        {/* Call to action active buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4" id="hero-button-group">
          
          {wallet.isConnected ? (
            <button
              type="button"
              id="hero-dashboard-btn"
              onClick={() => setActiveTab("dashboard")}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 transition duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Active Proposals</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          ) : (
            <button
              type="button"
              id="hero-connect-wallet-btn"
              onClick={connectWallet}
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 transition duration-200 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Wallet className="w-4 h-4 text-white group-hover:rotate-12 transition" />
              <span>Connect Wallet</span>
            </button>
          )}

          <button
            type="button"
            id="hero-view-proposals-secondary-btn"
            onClick={() => setActiveTab("dashboard")}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 hover:border-white/20 transition duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-slate-400" />
            <span>View Proposals</span>
          </button>

        </div>

        {/* Network status badges */}
        <div className="pt-8 flex items-center justify-center gap-6 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span>Solidity Contracts Enabled</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>Local Memory DB Cache</span>
          </div>
        </div>

      </div>
    </div>
  );
}
