// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DAO VoteChain Smart Contract
 * @dev This is a decentralized smart contract that handles DAO voting.
 * 
 * Hey there, future Web3 developer! 🌟
 * Think of this Smart Contract as a permanent, honest robot that lives on the blockchain.
 * Once we deploy it, nobody (not even us!) can edit it, hack it, or delete it.
 * It is completely self-running and guarantees everyone's vote is counted perfectly.
 */
contract VoteChain {

    // --- STRUCTS (Custom Data Packages) ---
    // A Stuct is like a container that bundles multiple related pieces of information.
    // Here, we define what a "Proposal" contains.
    struct Proposal {
        uint256 id;             // Unique identification number for this proposal
        string title;           // The title (name) of the proposal
        string description;     // Detailed explanation of what the community is voting on
        uint256 deadline;       // A timestamp telling us when voting closes (in Unix epoch seconds)
        uint256 yesVotes;       // Total count of YES votes cast for this proposal
        uint256 noVotes;        // Total count of NO votes cast for this proposal
        address creator;        // The wallet address of the person who created this proposal
        bool exists;            // A simple flag to check if this proposal actually exists
    }

    // --- STATE VARIABLES (Permanent Storage) ---
    // These variables act like drawers in our robot's filing cabinet. They are saved on the blockchain forever.
    
    // A mapping is like a super-fast dictionary.
    // It maps a Proposal ID (number) to its specific Proposal data package.
    mapping(uint256 => Proposal) public proposals;

    // This double-mapping is our secure record of who voted.
    // It maps: Proposal ID -> Voter Address -> Yes/No status (true if they've voted).
    // This makes sure nobody can vote twice on the same proposal!
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    // A counter to keep track of how many proposals have been created.
    // Since proposal starts at 0, this helps us generate unique IDs!
    uint256 public proposalCount;

    // --- EVENTS (Blockchain Megaphones) ---
    // Events allow the smart contract to shout out to our Next/Vite frontend.
    // Whenever something happens here, the frontend hears the event and updates the screen instantly!
    event ProposalCreated(uint256 indexed id, string title, address indexed creator, uint256 deadline);
    event VoteCast(uint256 indexed id, address indexed voter, bool support, uint256 yesVotes, uint256 noVotes);

    // --- FUNCTIONS (Robot Instructions) ---

    /**
     * @notice Create a brand new proposal for the DAO to vote on!
     * @param _title The short, punchy title of the proposal.
     * @param _description Why this proposal exists and what it does.
     * @param _durationInSeconds How long the voting will last in seconds (e.g., 3600 for 1 hour).
     */
    function createProposal(
        string memory _title,
        string memory _description,
        uint256 _durationInSeconds
    ) public {
        // Validation: Ensure the title is not empty.
        require(bytes(_title).length > 0, "Wait, the title cannot be empty!");
        // Validation: Ensure duration is at least 1 minute (60 seconds) to be practical.
        require(_durationInSeconds >= 60, "The voting duration must be at least 60 seconds!");

        // Increment our total proposals count.
        proposalCount++;

        // Calculate the voting deadline: Current Time + Duration
        uint256 votingDeadline = block.timestamp + _durationInSeconds;

        // Store this new proposal in our fast dictionary mapping.
        proposals[proposalCount] = Proposal({
            id: proposalCount,
            title: _title,
            description: _description,
            deadline: votingDeadline,
            yesVotes: 0,
            noVotes: 0,
            creator: msg.sender, //msg.sender is the wallet address of the user who signed this transaction!
            exists: true
        });

        // Broadcast the news of the creation to the blockchain network!
        emit ProposalCreated(proposalCount, _title, msg.sender, votingDeadline);
    }

    /**
     * @notice Cast a YES or NO vote on a specific proposal.
     * @param _proposalId The ID number of the proposal you are voting on.
     * @param _support True if voting YES, false if voting NO.
     */
    function vote(uint256 _proposalId, bool _support) public {
        // 1. Fetch the proposal from storage using its ID.
        // We use 'storage' because we want to modify this proposal in the filing cabinet directly.
        Proposal storage proposal = proposals[_proposalId];

        // 2. Perform validations (Checks)
        // Check A: Does this proposal exist?
        require(proposal.exists, "That proposal ID does not exist!");
        // Check B: Is voting still open? (Is block.timestamp less than the deadline?)
        require(block.timestamp < proposal.deadline, "Sorry! The deadline has passed and voting is closed.");
        // Check C: Has this address voted before?
        require(!hasVoted[_proposalId][msg.sender], "You have already cast your vote for this proposal!");

        // 3. Update the state of who has voted
        hasVoted[_proposalId][msg.sender] = true;

        // 4. Record the vote count
        if (_support) {
            proposal.yesVotes++;
        } else {
            proposal.noVotes++;
        }

        // 5. Broadcast this vote so the website updates in real-time!
        emit VoteCast(_proposalId, msg.sender, _support, proposal.yesVotes, proposal.noVotes);
    }

    /**
     * @notice Get all data of a single proposal.
     * @param _proposalId The ID of the proposal.
     */
    function getProposal(uint256 _proposalId) public view returns (Proposal memory) {
        require(proposals[_proposalId].exists, "Proposal does not exist!");
        return proposals[_proposalId];
    }

    /**
     * @notice Get all proposals in one single call!
     * @dev Helpful helper for frontend apps to load everything at once.
     */
    function getAllProposals() public view returns (Proposal[] memory) {
        // Create a temporary array in memory to hold our data.
        Proposal[] memory allProposals = new Proposal[](proposalCount);
        
        // Loop through each ID from 1 to the proposalCount and add them to our list.
        for (uint256 i = 1; i <= proposalCount; i++) {
            allProposals[i - 1] = proposals[i];
        }
        
        return allProposals;
    }
}
