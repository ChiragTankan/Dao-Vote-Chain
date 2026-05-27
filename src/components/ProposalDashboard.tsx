import { useState, useEffect } from "react";
import { Vote, FileText, CheckCircle, XCircle, Timer, Award, User, Layers, CalendarCheck, BarChart3, TrendingUp } from "lucide-react";
import { Proposal, WalletState, PlatformStats } from "../types";

/**
 * 📊 PROPOSAL DASHBOARD COMPONENT
 * 
 * Hey young governor! 🌟
 * The Dashboard is the central town hall of our DAO.
 * It's where the community gathers to read every proposed idea, view current votes in beautiful colored progress bars,
 * and cast YES 🟢 or NO 🔴 ballots!
 * 
 * It also features mock "Loading Skeletons" that look like shimmering digital ghost-cards, letting the user
 * feel that a major Web3 database is fetching the latest blocks on-chain!
 */

interface ProposalDashboardProps {
  wallet: WalletState;
  proposals: Proposal[];
  isLoading: boolean;
  onCastVote: (proposalId: number, support: boolean) => void;
  triggerRefresh: () => void;
}

export default function ProposalDashboard({
  wallet,
  proposals,
  isLoading,
  onCastVote,
  triggerRefresh,
}: ProposalDashboardProps) {
  const [filter, setFilter] = useState<"all" | "active" | "closed">("all");
  const [stats, setStats] = useState<PlatformStats | null>(null);

  // Load backend analytics to show statistics!
  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStats(data.data);
        }
      })
      .catch((err) => console.log("Error loading stats:", err));
  }, [proposals]);

  // Truncate wallet address for neat looks
  const truncateAddr = (addr: string) => {
    if (!addr) return "Unknown";
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  // Convert milliseconds into human dates
  const formatDeadlineDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Check if a proposal is Active or Closed based on clock
  const isProposalActive = (proposal: Proposal) => {
    return proposal.deadline > Date.now();
  };

  // Filter proposals list
  const filteredProposals = proposals.filter((p) => {
    const active = isProposalActive(p);
    if (filter === "active") return active;
    if (filter === "closed") return !active;
    return true;
  });

  // Calculate percentages
  const getVotePercentages = (yes: number, no: number) => {
    const total = yes + no;
    if (total === 0) return { yesPercent: 50, noPercent: 50, total: 0 };
    return {
      yesPercent: Math.round((yes / total) * 100),
      noPercent: Math.round((no / total) * 100),
      total,
    };
  };

  return (
    <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto space-y-10" id="proposal-dashboard">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-8" id="dashboard-header">
        <div>
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-bold font-mono">
            Live Dao Ledger
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1 animate-fade-in">
            Governance Central
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Review, audit, and cast democratic ballots transparently on the blockchain.
          </p>
        </div>

        {/* Action controls or status banner */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-3 w-full md:w-auto shadow-inner" id="dashboard-hud-card">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
          <div className="text-xs">
            <span className="text-slate-400 block font-sans">Active Voter Endpoint:</span>
            <span className="text-white font-mono font-bold block mt-0.5">
              {wallet.isConnected ? truncateAddr(wallet.address) : "No connected wallet"}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Platform Stats Cards Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="dashboard-stats-grid">
          
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 transition duration-150 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Layers className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-mono font-bold">Total Proposals</span>
              <span className="text-lg font-bold text-white block">{stats.totalProposals}</span>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 transition duration-150 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Vote className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-mono font-bold">Total Votes Cast</span>
              <span className="text-lg font-bold text-white block">{stats.totalVotesCast}</span>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 transition duration-150 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-mono font-bold">Active Sessions</span>
              <span className="text-lg font-bold text-white block">{stats.activeProposals}</span>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 transition duration-150 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
              <CalendarCheck className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 uppercase block font-mono font-bold">Closed Sessions</span>
              <span className="text-lg font-bold text-white block">{stats.closedProposals}</span>
            </div>
          </div>

        </div>
      )}

      {/* 3. Filters Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="dashboard-filters-toolbar">
        
        {/* Category togglers */}
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5 self-start" id="dashboard-filters-group">
          {(["all", "active", "closed"] as const).map((type) => (
            <button
              key={type}
              type="button"
              id={`filter-btn-${type}`}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 capitalize cursor-pointer ${
                filter === type
                  ? "bg-[#0a0a0c] text-blue-400 font-bold border border-white/10 shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {type} Proposals
            </button>
          ))}
        </div>

        {/* Quick Refresh buttons */}
        <button
          type="button"
          id="refresh-dashboard-btn"
          onClick={triggerRefresh}
          className="px-4 py-2 text-xs font-bold text-slate-300 border border-white/10 rounded-xl hover:border-white/20 hover:bg-white/5 transition duration-150 cursor-pointer"
        >
          🔄 Refresh Chain Data
        </button>

      </div>

      {/* 4. Proposals Loader/Grid */}
      {isLoading ? (
        /* Shimmer Loading Skeletons as requested */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="dashboard-skeletons">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/5 rounded-3xl p-6 space-y-4 animate-pulse"
              id={`proposal-skeleton-${i}`}
            >
              <div className="flex justify-between items-center">
                <div className="h-4 bg-white/10 rounded w-1/4"></div>
                <div className="h-6 bg-white/10 rounded-full w-20"></div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="h-5 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-full"></div>
                <div className="h-4 bg-white/10 rounded w-5/6"></div>
              </div>
              <div className="h-2 bg-white/10 rounded-full w-full mt-6"></div>
              <div className="flex gap-4 pt-4">
                <div className="h-10 bg-white/10 rounded-xl flex-1"></div>
                <div className="h-10 bg-white/10 rounded-xl flex-1"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProposals.length === 0 ? (
        /* Empty State */
        <div className="bg-white/2 border border-white/5 text-center py-16 px-6 rounded-3xl max-w-xl mx-auto space-y-4 shadow-xl" id="empty-proposals-card">
          <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mx-auto border border-white/5">
            <FileText className="w-6 h-6 text-slate-600 animate-bounce" />
          </div>
          <div className="space-y-1">
            <h3 className="text-white font-extrabold text-md">No proposals found</h3>
            <p className="text-slate-500 text-xs">
              Be the pioneer! Propose the very first consensus action to the decentralized community ledger.
            </p>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal leading-relaxed text-center font-sans">
            💡 <b>Child Tip:</b> A catalog being empty simply means nobody has published an idea yet. Click <b>"Create Proposal"</b> at the top of the navbar to write the first one!
          </p>
        </div>
       ) : (
        /* Active Proposals list */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="proposals-grid-container">
          {filteredProposals.map((proposal) => {
            const active = isProposalActive(proposal);
            const { yesPercent, noPercent, total } = getVotePercentages(proposal.yesVotes, proposal.noVotes);
            
            // Check if user has already voted locally or via metamask
            const hasAlreadyVoted = wallet.address && proposal.voters.includes(wallet.address.toLowerCase());

            return (
              <div
                key={proposal.id}
                id={`proposal-card-${proposal.id}`}
                className="group bg-white/[0.02] backdrop-blur-md border border-white/5 hover:border-blue-500/20 hover:bg-white/[0.04] rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl"
              >
                
                {/* Card Top Row - Proposal ID & badge state */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold font-mono text-slate-400 bg-[#0a0a0c]/60 border border-white/5 px-2 py-0.5 rounded-full uppercase tracking-wider shadow-inner font-mono">
                    Proposal #{proposal.id}
                  </span>
                  
                  {active ? (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                      ACTIVE VOTING
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center gap-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                      VOTING CLOSED
                    </span>
                  )}
                </div>

                {/* Primary Proposal text */}
                <div className="space-y-2 mb-4">
                  <h3 className="text-md font-bold text-white group-hover:text-blue-400 transition tracking-tight duration-200">
                    {proposal.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans font-medium line-clamp-3">
                    {proposal.description}
                  </p>
                </div>

                {/* Voter metadata line */}
                <div className="py-2 px-3 bg-[#0a0a0c]/45 border border-white/5 rounded-2xl mb-4 text-[10px] flex items-center gap-2 text-slate-500 font-mono">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-500">Proposed by:</span>
                  <span className="text-slate-300 text-left truncate flex-1">{proposal.creator}</span>
                </div>

                {/* Progress bar visual analytics */}
                <div className="space-y-2.5 mb-5" id={`proposal-analytics-${proposal.id}`}>
                  
                  {/* Yes vote percentages count */}
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-blue-400 font-bold flex items-center gap-1.5">
                      🔵 YES: {proposal.yesVotes} votes ({yesPercent}%)
                    </span>
                    <span className="text-pink-400 font-bold flex items-center gap-1.5">
                      🔴 NO: {proposal.noVotes} votes ({noPercent}%)
                    </span>
                  </div>

                  {/* Dual progress bar */}
                  <div className="h-2.5 bg-[#0a0a0c]/60 rounded-full overflow-hidden flex border border-white/5 shadow-inner">
                    {total === 0 ? (
                      <div className="h-full bg-white/5 w-full" title="No votes yet cast. Default loading ratios."></div>
                    ) : (
                      <>
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-500"
                          style={{ width: `${yesPercent}%` }}
                        ></div>
                        <div
                          className="h-full bg-gradient-to-r from-pink-600 to-pink-500"
                          style={{ width: `${noPercent}%` }}
                        ></div>
                      </>
                    )}
                  </div>

                  {/* Deadline text timer block */}
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Timer className="w-3.5 h-3.5 text-slate-405" />
                      Voting Deadline:
                    </span>
                    <span className="text-slate-400">{formatDeadlineDate(proposal.deadline)}</span>
                  </div>
                </div>

                {/* YES / NO Interactive casting panel */}
                {active ? (
                  hasAlreadyVoted ? (
                    <div className="px-4 py-3 bg-blue-950/20 border border-blue-500/25 text-blue-400 rounded-2xl text-xs font-semibold text-center mt-auto flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-400 animate-pulse" />
                      <span>Ballot Authenticated: Your vote was successfully saved in blocks!</span>
                    </div>
                  ) : (
                    <div className="flex gap-3 mt-auto" id={`vote-btns-container-${proposal.id}`}>
                      {wallet.isConnected ? (
                        <>
                          {/* YES button */}
                          <button
                            type="button"
                            id={`vote-yes-btn-${proposal.id}`}
                            onClick={() => onCastVote(proposal.id, true)}
                            className="flex-1 py-3 text-xs font-bold bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white rounded-xl transition-all duration-200 cursor-pointer active:scale-95 text-center flex items-center justify-center gap-1.5"
                          >
                            <span>Vote YES</span>
                            <span>🔵</span>
                          </button>

                          {/* NO button */}
                          <button
                            type="button"
                            id={`vote-no-btn-${proposal.id}`}
                            onClick={() => onCastVote(proposal.id, false)}
                            className="flex-1 py-3 text-xs font-bold bg-pink-500/10 border border-pink-500/30 text-pink-400 hover:bg-pink-500 hover:text-white rounded-xl transition-all duration-200 cursor-pointer active:scale-95 text-center flex items-center justify-center gap-1.5"
                          >
                            <span>Vote NO</span>
                            <span>🔴</span>
                          </button>
                        </>
                      ) : (
                        <div className="w-full text-center py-2 px-3 bg-white/5 border border-white/5 rounded-2xl text-[11px] text-slate-500 font-sans">
                          🔒 Connect wallet above to cast on-chain votes!
                        </div>
                      )}
                    </div>
                  )
                ) : (
                  <div className="px-4 py-3 bg-white/5 text-slate-500 font-semibold text-center border border-white/5 rounded-2xl text-xs mt-auto flex items-center justify-center gap-2">
                    <XCircle className="w-4 h-4 text-slate-600" />
                    <span>Voting session is officially closed. Archive status complete.</span>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

      {/* Educational message */}
      <div className="bg-white/[0.02] border border-white/5 hover:border-white/10 transition rounded-3xl p-6 text-xs max-w-4xl mx-auto space-y-4">
        <h4 className="font-bold text-white text-sm">💡 Governance School: How does a vote change the screen?</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-400 font-sans">
          <div>
            <p className="font-semibold text-blue-400 mb-1">Step 1: MetaMask Confirms</p>
            <p className="leading-relaxed">When you click YES or NO, MetaMask wraps that decision in encryption and calculates the tiny cost to run the contract's code globally.</p>
          </div>
          <div>
            <p className="font-semibold text-indigo-400 mb-1">Step 2: Smart Contract Updates</p>
            <p className="leading-relaxed">The contract parses the identity of your wallet address and updates the state (e.g., increments "yesVotes" or "noVotes"), rendering it unalterable.</p>
          </div>
          <div>
            <p className="font-semibold text-purple-400 mb-1">Step 3: Cached Sync and Read</p>
            <p className="leading-relaxed">Our backend database listens for the Solidity event, records the voter ID to prevent duplicate actions, and provides updated dashboard reports.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
