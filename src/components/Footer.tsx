import { Github, Twitter, MessageSquare, ShieldAlert } from "lucide-react";

/**
 * 🗺️ The Footer Component
 * 
 * Hey young developer! 🌟
 * The footer is the welcoming sign at the very bottom of the website page.
 * It's where we say thank you for visiting, show legal licensing stuff,
 * and provide links to join our social media channels or view our code repository!
 */

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0c] border-t border-white/5 py-12 px-4 md:px-8" id="app-footer">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo and Brand tagline */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
              <span className="text-xs font-bold text-blue-500 font-mono">VC</span>
            </div>
            <span className="font-extrabold text-white tracking-wide text-sm font-sans">DAO VOTECHAIN</span>
          </div>
          <p className="text-slate-500 text-xs text-center md:text-left">
            Empowering micro-communities with decentralization blocks. Built for Web3 builders.
          </p>
        </div>

        {/* Dynamic navigational fast-links */}
        <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
          <button 
            type="button"
            id="footer-nav-home"
            onClick={() => setActiveTab("home")} 
            className="hover:text-blue-400 transition duration-155 cursor-pointer"
          >
            Home
          </button>
          <button 
            type="button"
            id="footer-nav-dashboard"
            onClick={() => setActiveTab("dashboard")} 
            className="hover:text-blue-400 transition duration-155 cursor-pointer"
          >
            Dashboard
          </button>
          <button 
            type="button"
            id="footer-nav-create"
            onClick={() => setActiveTab("create")} 
            className="hover:text-blue-400 transition duration-155 cursor-pointer"
          >
            Create Proposal
          </button>
        </div>

        {/* Social channels and GitHub linkages */}
        <div className="flex flex-col items-center md:items-end space-y-2.5">
          <div className="flex items-center gap-4 text-slate-400" id="social-links-holder">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              id="footer-github-link"
              className="hover:text-blue-400 transition duration-150 p-1.5 bg-white/5 rounded-lg border border-white/5"
              title="View source on GitHub"
            >
              <Github className="w-4 h-4 text-slate-400 hover:text-white" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              id="footer-twitter-link"
              className="hover:text-blue-400 transition duration-150 p-1.5 bg-white/5 rounded-lg border border-white/5"
              title="Follow us on Twitter/X"
            >
              <Twitter className="w-4 h-4 text-slate-400 hover:text-white" />
            </a>
            <a 
              href="https://discord.com" 
              target="_blank" 
              rel="noreferrer" 
              id="footer-discord-link"
              className="hover:text-blue-400 transition duration-150 p-1.5 bg-white/5 rounded-lg border border-white/5"
              title="Join us on Discord"
            >
              <MessageSquare className="w-4 h-4 text-slate-400 hover:text-white" />
            </a>
          </div>
          
          <span className="text-[10px] text-slate-600 font-mono tracking-wider">
            © {currentYear} DAO VoteChain. MIT License. Permanent Ledger Proof.
          </span>
        </div>

      </div>
    </footer>
  );
}
