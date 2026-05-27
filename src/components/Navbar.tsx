import { Wallet, ShieldCheck, ToggleLeft, ToggleRight, Sparkles, AlertCircle } from "lucide-react";
import { WalletState } from "../types";

/**
 * 🗺️ The Navigation Bar Component
 * 
 * Hey young developer! 🌟
 * The Navbar lives at the very top of our website page.
 * It's like the map on a video game screen—helping people teleport between the
 * "Landing Page", the "Proposals board", and the "Create Proposal Form" instantly!
 * 
 * It also holds the critical "Connect Wallet" button, showing whether we are logged in!
 */

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  wallet: WalletState;
  connectWallet: () => void;
  disconnectWallet: () => void;
  sandboxMode: boolean;
  setSandboxMode: (active: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  wallet,
  connectWallet,
  disconnectWallet,
  sandboxMode,
  setSandboxMode,
}: NavbarProps) {
  
  // Truncate a long wallet address to make it look clean (e.g., 0xf39F...2266)
  const truncateAddress = (addr: string) => {
    if (!addr) return "";
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-4 shrink-0 shadow-lg shadow-black/10" id="app-navbar">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Logo Section */}
        <div 
          onClick={() => setActiveTab("home")} 
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo-container"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)] group-hover:rotate-6 transition-all duration-300">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-white">
              DAO <span className="text-blue-500">VoteChain</span>
            </span>
            <div className="text-[10px] text-slate-400 font-mono tracking-widest leading-none">
              DECIDED BY CONSENSUS
            </div>
          </div>
        </div>

        {/* Navigation Tabs Section */}
        <div className="flex bg-white/5 p-1 rounded-full border border-white/5" id="nav-tabs-container">
          {[
            { id: "home", label: "Home" },
            { id: "dashboard", label: "Dashboard" },
            { id: "create", label: "Create Proposal" }
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isSelected 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-900/10" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Web3 Environment Controls & Wallet Button */}
        <div className="flex items-center gap-3.5 flex-wrap justify-center">
          
          {/* Environment Switcher */}
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5" id="sandbox-toggle-holder">
            <span className="text-[10px] font-mono text-slate-400 select-none">
              {sandboxMode ? "⚡ Sandbox (Free Simulation)" : "🦊 MetaMask Client"}
            </span>
            <button
              type="button"
              id="env-toggle-btn"
              onClick={() => setSandboxMode(!sandboxMode)}
              className="text-slate-400 hover:text-white transition duration-150"
              title={sandboxMode ? "Switch to real MetaMask providers" : "Switch to fallback sandbox simulator"}
            >
              {sandboxMode ? (
                <ToggleRight className="w-5 h-5 text-blue-500 cursor-pointer" />
              ) : (
                <ToggleLeft className="w-5 h-5 text-slate-500 cursor-pointer" />
              )}
            </button>
          </div>

          {/* Wallet Trigger Button */}
          {wallet.isConnected ? (
            <div className="flex items-center gap-2" id="wallet-badge-container">
              {/* Connected State Box */}
              <div 
                className="bg-white/5 border border-white/10 text-slate-200 pl-3 pr-2 py-1.5 rounded-full text-xs font-mono flex items-center gap-2 group cursor-pointer hover:bg-white/10 relative transition-all"
                onClick={disconnectWallet}
                title="Click to disconnect wallet"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-slate-300 font-sans tracking-tight">{truncateAddress(wallet.address)}</span>
                <span className="bg-white/10 px-2 py-0.5 rounded-full text-[10px] font-bold text-blue-400">
                  {wallet.balance}
                </span>
                
                {/* Micro tooltip */}
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-white/10 text-[9px] text-slate-400 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-50">
                  Disconnect Wallet
                </span>
              </div>
            </div>
          ) : (
            <button
              type="button"
              id="nav-connect-wallet-btn"
              onClick={connectWallet}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2 text-xs font-semibold cursor-pointer"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Connect Wallet</span>
            </button>
          )}

        </div>

      </div>
    </nav>
  );
}
