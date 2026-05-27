import { useState, FormEvent } from "react";
import { FilePlus2, Sparkles, HelpCircle, HardDriveIcon, Clock, MessageSquare, AlertTriangle, ArrowRightCircle } from "lucide-react";
import { WalletState } from "../types";

/**
 * 📝 CREATE PROPOSAL COMPONENT
 * 
 * Hey young builder! 🌟
 * This is the drafting room of our DAO!
 * Here, any citizen with a connected wallet can draft a new law, request, or project funding proposal.
 * 
 * Once you click "Submit", we send this data to the blockchain. The smart contract will record your
 * idea and create an automated countdown timer. Anyone in the world can then vote on it!
 */

interface CreateProposalFormProps {
  wallet: WalletState;
  connectWallet: () => void;
  onSubmitProposal: (title: string, description: string, durationDays: number) => void;
}

export default function CreateProposalForm({
  wallet,
  connectWallet,
  onSubmitProposal,
}: CreateProposalFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [durationDays, setDurationDays] = useState(3);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // 1. Validation checks
    if (!wallet.isConnected) {
      setErrorMsg("Whoops! You must connect your Web3 Wallet to declare new proposals.");
      return;
    }

    if (!title.trim()) {
      setErrorMsg("Wait! Your proposal needs a clean and understandable Title.");
      return;
    }

    if (!description.trim()) {
      setErrorMsg("Hold on! Your proposal needs a description so community members know what they are voting on!");
      return;
    }

    if (description.trim().length < 15) {
      setErrorMsg("Your description is too short. Please write at least 15 characters describing your idea!");
      return;
    }

    if (durationDays < 1 || durationDays > 30) {
      setErrorMsg("The voting duration must be between 1 day and 30 days!");
      return;
    }

    // 2. Submit!
    setIsSubmitting(true);
    try {
      onSubmitProposal(title, description, durationDays);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong sending transaction.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 px-4 md:px-8 max-w-4xl mx-auto space-y-8" id="create-proposal-section">
      
      {/* 1. Header block */}
      <div className="border-b border-white/5 pb-6 text-center md:text-left">
        <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-bold">
          Decentralized Policy Room
        </span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1 animate-fade-in text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Draft a New Proposal
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Complete the legal specifications to write a fresh proposal directly to the blockchain's memory banks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* 2. Interactive Form Card */}
        <div className="md:col-span-2 bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-3xl p-6 md:p-8" id="create-proposal-form-container">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Field A: Proposal Title */}
            <div className="space-y-2">
              <label htmlFor="prop-title" className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wide block font-mono">
                Proposal Title
              </label>
              <input
                type="text"
                id="prop-title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrorMsg("");
                }}
                placeholder="e.g. Expand Development Squad to 5 Developers"
                className="w-full bg-[#0a0a0c]/40 border border-white/10 focus:border-blue-500 text-white rounded-xl py-3 px-4 text-xs transition placeholder:text-slate-600 focus:outline-none"
              />
              <p className="text-[10px] text-slate-500 font-sans">
                💡 Keep it short and explanatory. Describe what policy is changing.
              </p>
            </div>

            {/* Field B: Proposal Description */}
            <div className="space-y-2">
              <label htmlFor="prop-desc" className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wide block font-mono">
                Detailed Description
              </label>
              <textarea
                id="prop-desc"
                rows={5}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrorMsg("");
                }}
                placeholder="Write an awesome explanation detailing the budget, developers, milestones, or rules we should adopt! Be as transparent as possible so voters can decide easily."
                className="w-full bg-[#0a0a0c]/40 border border-white/10 focus:border-blue-500 text-white rounded-xl py-3 px-4 text-xs transition placeholder:text-slate-600 focus:outline-none resize-none leading-relaxed"
              ></textarea>
              <p className="text-[10px] text-slate-500">
                💡 Tell the DAO why this proposal makes our community better!
              </p>
            </div>

            {/* Field C: Session Duration days */}
            <div className="space-y-2">
              <label htmlFor="prop-duration" className="text-xs font-bold font-mono text-slate-300 uppercase tracking-wide block font-mono">
                Ballot Active Duration (Days)
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  id="prop-duration"
                  value={durationDays}
                  min={1}
                  max={30}
                  onChange={(e) => {
                    setDurationDays(Number(e.target.value));
                    setErrorMsg("");
                  }}
                  className="w-24 bg-[#0a0a0c]/40 border border-white/10 text-white rounded-xl py-3 px-4 text-xs font-mono focus:outline-none focus:border-blue-500 text-center"
                />
                <span className="text-slate-400 text-xs">
                  Days (Voting closes precisely {durationDays} days from transaction mine block)
                </span>
              </div>
            </div>

            {/* Custom Errors indicator */}
            {errorMsg && (
              <div className="p-4 bg-pink-950/20 border border-pink-500/20 text-pink-400 rounded-xl text-xs flex items-center gap-3" id="proposal-error-banner">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form actions submitting button */}
            {wallet.isConnected ? (
              <button
                type="submit"
                id="submit-proposal-btn"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg active:scale-95 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer text-xs"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Broadcasting Proposal Hex Bytes...</span>
                  </>
                ) : (
                  <>
                    <FilePlus2 className="w-4 h-4 text-white" />
                    <span>Deploy Proposal On-chain</span>
                  </>
                )}
              </button>
            ) : (
              <div className="bg-[#0a0a0c]/40 border border-white/5 rounded-2xl p-4 text-center space-y-3" id="cta-wallet-required">
                <p className="text-xs text-slate-500">
                  🔒 You must connect your secure MetaMask browser wallet to interact with on-chain methods.
                </p>
                <button
                  type="button"
                  id="connect-submit-cta-btn"
                  onClick={connectWallet}
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition duration-150 shadow-md cursor-pointer"
                >
                  Connect Wallet Instantly
                </button>
              </div>
            )}

          </form>
        </div>

        {/* 3. Educational Context Sidebar */}
        <div className="space-y-6" id="create-proposal-sidebar">
          
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2.5 text-blue-400 font-bold text-xs font-mono uppercase">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Smart Contract Lesson</span>
            </div>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              🌟 When you click <b>"Deploy Proposal"</b>:
            </p>

            <ul className="text-[11px] text-slate-400 space-y-3 font-sans leading-relaxed list-disc list-inside">
              <li>
                <span className="text-slate-200 font-semibold font-mono">createProposal()</span>: This Solidity smart contract function is requested.
              </li>
              <li>
                <span className="text-slate-200 font-semibold text-slate-300">Immutable Store</span>: Your text is stored in the distributed nodes. Once saved, nobody can edit the text.
              </li>
              <li>
                <span className="text-slate-200 font-semibold text-slate-300">Permanent Deadline</span>: The timestamp is locked. The countdown starts instantly!
              </li>
            </ul>

            <hr className="border-white/5" />

            <p className="text-[10px] text-slate-500 italic">
              📢 <b>Tip:</b> A smart contract only accepts proposals that pass validations. Always write complete thoughts so developers understand!
            </p>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-5 space-y-2 text-xs shadow-sm">
            <span className="text-[10px] font-mono font-bold text-slate-500 block uppercase">Contract Target Location</span>
            <span className="font-mono text-[10px] text-slate-400 block break-all p-2 bg-[#0a0a0c]/60 rounded-xl border border-white/5 shadow-inner">
              0x5FbDB2315678afecb367f032d93F642f64180aa3
            </span>
            <span className="text-[9px] text-slate-500 italic leading-none block">
              Deploy Net: Local Hardhat Network Node / Amoy / Sepolia Testnet
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
