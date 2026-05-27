/**
 * 🏷️ DAO VoteChain TypeScript Models
 * 
 * Hey young programmer! 🌟
 * Think of this file as our "Dictionary of Blueprints".
 * It tells the typescript compiler exactly what "shape" our custom data objects have,
 * so we don't accidentally mix up letters, numbers, or true/false values.
 */

export interface Proposal {
  id: number;              // The unique ID number of the proposal (e.g., 1, 2, 3)
  title: string;           // The name or headline of the proposal
  description: string;     // A paragraph explaining the details of the vote
  deadline: number;        // Future date as a timestamp (in milliseconds)
  yesVotes: number;        // Number of community members who voted YES
  noVotes: number;         // Number of community members who voted NO
  creator: string;         // The wallet address of the creator (e.g., 0xf39Fd...)
  voters: string[];        // A list of addresses who have already voted to prevent cheating
}

export interface WalletState {
  address: string;         // The current metamask wallet address (starts with 0x)
  isConnected: boolean;    // Is the wallet currently linked to our website? (true/false)
  balance: string;         // How much ETH does this user have back in their wallet?
  network: string;         // Which blockchain network are we on? (e.g., Sepolia Main, Simulated)
  isSimulated: boolean;    // Is this a simulated workspace wallet? (keeps things working in sandbox)
}

export interface PlatformStats {
  totalProposals: number;  // The total number of ideas proposed in the DAO
  totalVotesCast: number;  // Sum of all YES and NO votes
  totalYesVotes: number;   // Grand total of YES votes across everthing
  totalNoVotes: number;    // Grand total of NO votes across everything
  activeProposals: number; // Proposals that are still ticking and accepts votes
  closedProposals: number; // Proposals whose deadlines have run out
}
