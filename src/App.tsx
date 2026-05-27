import { useState, useEffect } from "react";
import { Sparkles, Megaphone, Terminal, CheckCircle2 } from "lucide-react";

// --- IMPORT TYPES & UTILS ---
import { Proposal, WalletState } from "./types";
import { hasMetaMask, connectRealMetaMask, createRealProposal, voteRealProposal } from "./utils/blockchain";

// --- IMPORT COMPONENTS ---
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ArchitectureFlow from "./components/ArchitectureFlow";
import Footer from "./components/Footer";
import ProposalDashboard from "./components/ProposalDashboard";
import CreateProposalForm from "./components/CreateProposalForm";
import SandboxSimulator from "./components/SandboxSimulator";

export default function App() {
  // 1. STATE VARIABLES
  const [activeTab, setActiveTab] = useState<string>("home");
  const [sandboxMode, setSandboxMode] = useState<boolean>(true); // Default to Sandbox mode to bypass iframe blockers
  
  // Wallet state tracking
  const [wallet, setWallet] = useState<WalletState>({
    address: "",
    isConnected: false,
    balance: "0.0000 ETH",
    network: "Not Connected",
    isSimulated: true,
  });

  // Proposals cache list
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Transaction simulator triggers
  const [activeTx, setActiveTx] = useState<{
    type: "vote" | "create" | null;
    proposalId?: number;
    support?: boolean;
    title?: string;
    description?: string;
    durationDays?: number;
  }>({ type: null });

  // Custom inline feedback toast
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    type: "success" | "error" | "info";
  }>({ show: false, message: "", type: "info" });

  // 2. HELPER FUNCTIONS

  // Trigger temporary notification
  const triggerToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  // Fetch all proposals cache from backend API Express server
  const fetchProposalsFromBackend = async () => {
    setIsLoading(true);
    try {
      console.log("Fetching proposals cache...");
      const response = await fetch("/api/proposals");
      if (!response.ok) throw new Error("Backend server error");
      const result = await response.json();
      if (result.success) {
        setProposals(result.data);
      } else {
        triggerToast("Failed to sync cached list: " + result.error, "error");
      }
    } catch (err: any) {
      console.error(err);
      triggerToast("Error loading server cache: " + err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Run initial fetch on mount
  useEffect(() => {
    fetchProposalsFromBackend();
  }, []);

  // Handle Wallet Connection (supports both real and simulated mode)
  const handleConnectWallet = async () => {
    if (sandboxMode) {
      // Connect to simulated playground wallet instantly!
      setWallet({
        address: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266", // Seed phrase account #0 (standard hardhat test key)
        isConnected: true,
        balance: "100.0000 ETH",
        network: "Ethereum Sepolia (Simulated)",
        isSimulated: true,
      });
      triggerToast("🎉 Connected to Simulated Sandbox Wallet! Account balance: 100 ETH.", "success");
    } else {
      // Connect to real MetaMask!
      try {
        if (!hasMetaMask()) {
          triggerToast("🦊 MetaMask extension not found! Swapped automatic helper to Sandbox Wallet.", "info");
          setSandboxMode(true);
          // Auto connect sandbox
          setWallet({
            address: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
            isConnected: true,
            balance: "100.0000 ETH",
            network: "Ethereum Sepolia (Simulated)",
            isSimulated: true,
          });
          return;
        }

        const realAccount = await connectRealMetaMask();
        setWallet({
          address: realAccount.address,
          isConnected: true,
          balance: realAccount.balance,
          network: realAccount.network,
          isSimulated: false,
        });
        triggerToast(`🦊 Connected MetaMask wallet: ${realAccount.address.slice(0, 8)}... Successfully!`, "success");
      } catch (err: any) {
        console.error(err);
        triggerToast("MetaMask Connection Declined: " + err.message, "error");
      }
    }
  };

  // Disconnect wallet
  const handleDisconnectWallet = () => {
    setWallet({
      address: "",
      isConnected: false,
      balance: "0.0000 ETH",
      network: "Not Connected",
      isSimulated: true,
    });
    triggerToast("🔌 Wallet disconnected successfully.", "info");
  };

  // Automatically reset wallet context if sandbox toggled
  useEffect(() => {
    if (wallet.isConnected) {
      handleDisconnectWallet();
    }
  }, [sandboxMode]);

  // --- GOVERNANCE CAST BALLOT ACTION ---
  const handleInitiateVote = (proposalId: number, support: boolean) => {
    if (!wallet.isConnected) {
      triggerToast("Please connect your Web3 wallet address before voting!", "error");
      return;
    }

    // Capture context and prompt blockchain signature layer
    setActiveTx({
      type: "vote",
      proposalId,
      support,
    });
  };

  // --- GOVERNANCE CREATE PROPOSAL ACTION ---
  const handleInitiateCreate = (title: string, description: string, durationDays: number) => {
    if (!wallet.isConnected) {
      triggerToast("Please connect your Web3 wallet address to draft proposals!", "error");
      return;
    }

    setActiveTx({
      type: "create",
      title,
      description,
      durationDays,
    });
  };

  // --- CONFIRMATION HANDLER Triggered by real block receipt or sandbox confirm ---
  const handleConfirmTransaction = async (txHash: string) => {
    const isVoteTx = activeTx.type === "vote";
    const currentTx = { ...activeTx };
    setActiveTx({ type: null }); // close the modal instantly

    try {
      if (!isVoteTx) {
        // A. CREATE PROPOSAL ROUTE
        if (!sandboxMode) {
          // Send real transaction to EVM Contract
          triggerToast("Broadcasting transaction bytes to EVM Node...", "info");
          const realTxHash = await createRealProposal(currentTx.title!, currentTx.description!, currentTx.durationDays!);
          console.log("Real TX Hash:", realTxHash);
        }

        // Write proposal details to server cache API to synchronize lists
        const response = await fetch("/api/proposals", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: currentTx.title,
            description: currentTx.description,
            duration: currentTx.durationDays,
            creator: wallet.address,
          }),
        });

        if (!response.ok) throw new Error("Could not sync data memory with server");
        await response.json();

        triggerToast("🎉 Proposal minted on-chain successfully! Redirecting...", "success");
        setActiveTab("dashboard");
        fetchProposalsFromBackend();

      } else {
        // B. CAST VOTE ROUTE
        if (!sandboxMode) {
          triggerToast("Broadcasting Vote Transaction on-chain...", "info");
          const realTxHash = await voteRealProposal(currentTx.proposalId!, currentTx.support!);
          console.log("Real Vote TX Hash:", realTxHash);
        }

        // Increment votes in local backend database cache API
        const response = await fetch(`/api/proposals/${currentTx.proposalId}/vote`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            support: currentTx.support,
            voterAddress: wallet.address,
          }),
        });

        if (!response.ok) {
          const errRes = await response.json();
          throw new Error(errRes.error || "Failed database sync");
        }
        await response.json();

        // Increment stats locally in client array to preserve immediate layout reaction
        setProposals((prev) =>
          prev.map((p) => {
            if (p.id === currentTx.proposalId) {
              const votersMerged = [...p.voters, wallet.address.toLowerCase()];
              return currentTx.support
                ? { ...p, yesVotes: p.yesVotes + 1, voters: votersMerged }
                : { ...p, noVotes: p.noVotes + 1, voters: votersMerged };
            }
            return p;
          })
        );

        triggerToast(`🎉 Your ballot on Proposal #${currentTx.proposalId} has been permanented in consensus block!`, "success");
      }
    } catch (err: any) {
      console.error(err);
      triggerToast("Transaction error: " + err.message, "error");
    }
  };

  // 3. RENDER FUNCTION
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 flex flex-col selection:bg-blue-500/30 selection:text-blue-400 font-sans antialiased" id="dao-votechain-root">
      
      {/* Visual background star particles theme */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.08),rgba(255,255,255,0))]" />

      {/* 🚀 Sticky Notification Banner telling kids the URL links */}
      <div className="bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-blue-950/40 border-b border-white/5 text-[11px] font-mono py-2 text-center text-slate-300 relative z-50 flex items-center justify-center gap-2 px-4 shadow-md shadow-black/20" id="education-banner">
        <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-spin-slow" />
        <span><b>DAO Class 101:</b> Connect in Sandbox mode to test casting votes without spend real gas! Or toggle MetaMask to test real wallets.</span>
      </div>

      {/* Global Toast Feedback overlay drawer */}
      {toast.show && (
        <div 
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full mx-4 bg-[#0a0a0c]/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-4 flex gap-3.5 items-start transition duration-300 animate-[bounce_1s_infinite_0.5s] sm:animate-none"
          id="toast-notifications-container"
        >
          <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xs">
            <span className="font-bold text-white block">Audit Alert</span>
            <span className="text-slate-300 mt-1 block leading-relaxed">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Wallet Interactive Sandbox Simulator Popovers */}
      {activeTx.type && (
        <SandboxSimulator
          txDetails={activeTx}
          onConfirm={handleConfirmTransaction}
          onReject={() => setActiveTx({ type: null })}
          userAddress={wallet.isConnected ? wallet.address : "0x0000000000000000000000000000000000000000"}
        />
      )}

      {/* Navigation header row */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        wallet={wallet}
        connectWallet={handleConnectWallet}
        disconnectWallet={handleDisconnectWallet}
        sandboxMode={sandboxMode}
        setSandboxMode={setSandboxMode}
      />

      {/* 🎭 PAGES SELECT ROUTER */}
      <main className="flex-1 relative z-10">
        
        {activeTab === "home" && (
          <div className="fade-in space-y-4">
            <Hero
              wallet={wallet}
              connectWallet={handleConnectWallet}
              setActiveTab={setActiveTab}
            />
            <Features />
            <ArchitectureFlow />
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="fade-in">
            <ProposalDashboard
              wallet={wallet}
              proposals={proposals}
              isLoading={isLoading}
              onCastVote={handleInitiateVote}
              triggerRefresh={fetchProposalsFromBackend}
            />
          </div>
        )}

        {activeTab === "create" && (
          <div className="fade-in">
            <CreateProposalForm
              wallet={wallet}
              connectWallet={handleConnectWallet}
              onSubmitProposal={handleInitiateCreate}
            />
          </div>
        )}

      </main>

      {/* Footer copyright rows */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
