import { useState, useEffect } from "react";
import { ShieldCheck, Activity, Award, HelpCircle, HardDrive, CheckCircle2 } from "lucide-react";
import { VOTECHAIN_CONTRACT_ADDRESS } from "../utils/blockchain";

/**
 * 🦊 Welcome to the MetaMask Sandbox Simulator!
 * 
 * Think of this as a mini-blockchain simulator inside our website.
 * Sometimes, connecting MetaMask fails inside nested sandboxed browser tabs (like this preview).
 * To solve this, we built a beautiful, fully-functional simulator that mimics a real Web3 browser!
 */

interface SandboxSimulatorProps {
  txDetails: {
    type: "vote" | "create" | null;
    proposalId?: number;
    support?: boolean;
    title?: string;
    description?: string;
    durationDays?: number;
  };
  onConfirm: (txHash: string) => void;
  onReject: () => void;
  userAddress: string;
}

export default function SandboxSimulator({ txDetails, onConfirm, onReject, userAddress }: SandboxSimulatorProps) {
  const [gasPrice, setGasPrice] = useState("24 Gwei");
  const [gasLimit] = useState("85,240");
  const [miningStatus, setMiningStatus] = useState<"signing" | "broadcasting" | "mining" | "success" | null>(null);
  const [simulatedBlock, setSimulatedBlock] = useState(19827341);
  const [tempHash, setTempHash] = useState("");

  const displayGasEth = "0.00204 ETH";

  // Simulate blockchain calculations!
  useEffect(() => {
    // Randomize gas slightly to feel live & real
    const interval = setInterval(() => {
      const gwei = Math.floor(Math.random() * 8) + 18;
      setGasPrice(`${gwei} Gwei`);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!txDetails.type) return null;

  const handleConfirmTransaction = () => {
    setMiningStatus("signing");
    
    // Step 1: Sign credentials (0.8s)
    setTimeout(() => {
      setMiningStatus("broadcasting");
      
      // Step 2: Push to mempool (1.0s)
      setTimeout(() => {
        setMiningStatus("mining");
        
        // Generate a random hex TX Hash
        const hash = "0x" + Array.from({ length: 64 }, () => 
          Math.floor(Math.random() * 16).toString(16)
        ).join("");
        setTempHash(hash);

        // Step 3: Block validation & mining (1.5s)
        setTimeout(() => {
          setMiningStatus("success");
          
          // Complete transfer!
          setTimeout(() => {
            setMiningStatus(null);
            onConfirm(hash);
          }, 1200);
        }, 1500);
      }, 1000);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in" id="sandbox-modal">
      <div className="w-full max-w-md bg-[#0a0a0c] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 transform scale-100">
        
        {/* Top Header representing MetaMask styling */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-spin-slow">🦊</span>
            <div>
              <h3 className="font-semibold text-white tracking-tight text-sm md:text-md">MetaMask Sandbox Mode</h3>
              <p className="text-[11px] text-blue-100 font-mono">Demo Ethereum Provider (Chain ID: 11155111)</p>
            </div>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-black/30 text-[10px] text-blue-200 font-medium font-mono uppercase tracking-wider">
            SANDBOX ACTIVE
          </div>
        </div>

        {/* Content Details or Mining overlay */}
        {miningStatus ? (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-6 min-h-[380px]">
            {miningStatus === "signing" && (
              <>
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-t-blue-500 border-white/5 animate-spin flex items-center justify-center"></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xl">✍️</span>
                </div>
                <div>
                  <h4 className="font-medium text-white text-lg">Signing Transaction...</h4>
                  <p className="text-slate-400 text-xs mt-1">Creating secure cryptographic signature with simulated key pair matching {userAddress.slice(0, 8)}...</p>
                </div>
              </>
            )}

            {miningStatus === "broadcasting" && (
              <>
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-t-cyan-500 border-white/5 animate-spin flex items-center justify-center"></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xl">📡</span>
                </div>
                <div>
                  <h4 className="font-medium text-cyan-400 text-lg">Broadcasting to Mempool</h4>
                  <p className="text-slate-400 text-xs mt-1">Sending transaction bytes to 14,842 nodes worldwide. Pending placement inside next Ethereum block...</p>
                </div>
                <div className="w-full max-w-[200px] h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 animate-[pulse_1s_infinite] w-3/4"></div>
                </div>
              </>
            )}

            {miningStatus === "mining" && (
              <>
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-t-purple-500 border-white/5 animate-spin flex items-center justify-center"></div>
                  <span className="absolute inset-0 flex items-center justify-center text-xl">⛏️</span>
                </div>
                <div>
                  <h4 className="font-medium text-purple-400 text-lg">Mining Block #{simulatedBlock}</h4>
                  <p className="text-slate-400 text-xs mt-1">Simulated validators are compiling consensus proofs... Estimated block gas limit: 30,000,000.</p>
                </div>
                <div className="bg-[#0a0a0c]/80 px-3 py-1.5 rounded-xl text-[10px] text-slate-500 font-mono text-left w-full truncate border border-white/5 shadow-inner">
                  TX: {tempHash || "calculating..."}
                </div>
              </>
            )}

            {miningStatus === "success" && (
              <>
                <div className="w-16 h-16 rounded-full bg-green-500/10 border-4 border-green-500 flex items-center justify-center animate-bounce">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-400 text-xl">Transaction Confirmed!</h4>
                  <p className="text-slate-300 text-xs mt-1">Gas Spent: 0.00185 ETH. State variable updated directly inside the sandbox chain.</p>
                </div>
                <div className="px-3 py-1.5 bg-green-950/20 border border-green-500/30 rounded-xl text-[10px] text-green-400 font-mono truncate w-full">
                  Receipt Status: SUCCESS (1 Block Confirmation)
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="p-5 flex-1 flex flex-col space-y-4">
            
            {/* Wallet representation card */}
            <div className="bg-[#0a0a0c]/80 p-4 rounded-2xl border border-white/5 flex justify-between items-center shadow-inner">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">Simulated Account</p>
                <p className="font-mono text-xs text-white mt-0.5">{userAddress}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase font-bold font-mono">Balance</p>
                <p className="font-bold text-blue-400 text-sm">100.0000 ETH</p>
              </div>
            </div>

            {/* Smart contract payload information */}
            <div className="space-y-2.5">
              <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Contract Interaction</h4>
              
              <div className="bg-[#0a0a0c]/80 p-3 rounded-2xl border border-white/5 space-y-2 text-xs font-mono text-slate-300 shadow-inner">
                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-400">Target Contract:</span>
                  <span className="text-indigo-400 text-right">{VOTECHAIN_CONTRACT_ADDRESS.slice(0, 10)}...{VOTECHAIN_CONTRACT_ADDRESS.slice(-8)}</span>
                </div>

                <div className="flex justify-between border-b border-white/5 pb-1.5">
                  <span className="text-slate-400">Function Signature:</span>
                  <span className="text-blue-400 text-right">
                    {txDetails.type === "vote" ? `vote(uint256 id = ${txDetails.proposalId}, bool support = ${txDetails.support})` : `createProposal(${txDetails.title?.slice(0,12)}...)`}
                  </span>
                </div>

                {txDetails.type === "vote" ? (
                  <div className="bg-[#0a0a0c]/40 p-2.5 rounded-xl border border-white/5 mt-2 text-left">
                    <p className="text-[10px] font-bold text-slate-400 uppercase font-mono">Interactive Action</p>
                    <p className="text-xs text-slate-200 mt-1">
                      Casting vote choice <b className={txDetails.support ? "text-blue-405 text-blue-450 text-blue-400 font-bold" : "text-pink-400 font-bold"}>{txDetails.support ? "YES 🔵" : "NO 🔴"}</b> on Proposal #{txDetails.proposalId}.
                    </p>
                  </div>
                ) : (
                  <div className="bg-[#0a0a0c]/40 p-2.5 rounded-xl border border-white/5 mt-2 text-left space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase font-mono">Submitting New Proposal Data</p>
                    <p className="text-xs text-slate-200 truncate">Title: <span className="text-slate-100 font-bold">{txDetails.title}</span></p>
                    <p className="text-xs text-slate-400 truncate">Duration: <span className="text-slate-300 font-bold">{txDetails.durationDays} Days</span></p>
                  </div>
                )}
              </div>
            </div>

            {/* Real Gas explanation fee */}
            <div className="bg-blue-950/10 border border-blue-900/10 rounded-2xl p-3.5 space-y-2">
              <div className="flex justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Activity className="w-3.5 h-3.5 text-blue-400" />
                  <span>Interactive Gas Price:</span>
                </div>
                <span className="text-slate-200 font-mono">{gasPrice}</span>
              </div>

              <div className="flex justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <HardDrive className="w-3.5 h-3.5 text-blue-400" />
                  <span>Required Gas Limit:</span>
                </div>
                <span className="text-slate-200 font-mono">{gasLimit}</span>
              </div>

              <hr className="border-white/5" />

              <div className="flex justify-between text-sm font-semibold">
                <span className="text-blue-300 flex items-center gap-1">
                  Estimated Fee:
                </span>
                <span className="text-blue-400 font-mono">{displayGasEth}</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                💡 <b>Child Explanation:</b> Gas is like paying for fuel to start the smart contract robot engine. Since the robot works tirelessly for millions of nodes, it consumes fuel (represented as tiny fractions of Ethereum) which goes directly to the network validators!
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                id="sandbox-reject-btn"
                onClick={onReject}
                className="flex-1 py-3 px-4 rounded-xl font-medium text-sm border border-white/10 text-slate-400 hover:bg-white/5 hover:text-white transition duration-200 cursor-pointer"
              >
                Reject / Cancel
              </button>
              <button
                type="button"
                id="sandbox-confirm-btn"
                onClick={handleConfirmTransaction}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-md active:scale-95 transition duration-200 cursor-pointer"
              >
                Sign & Confirm
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
