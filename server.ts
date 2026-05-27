import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

/**
 * Welcome to the backend server! 🚀
 * Think of the server as the brain of our website that runs in the clouds.
 * It's responsible for responding to API requests, saving a local copy (cache)
 * of proposals, and sending the visual website files to the visitor's browser!
 */

// Create our Express Application (this is our server framework)
const app = express();
const PORT = 3000;

// Enable JSON mode! This lets our server read and write data in JSON format easily.
app.use(express.json());

// --- IN-MEMORY DATABASE CACHE (Optional MongoDB substitute for instant demo) ---
// Since we want this demo to work immediately without requiring our young developers to
// sign up, create, and pay for database accounts, we create an "In-Memory" collection.
// It works EXACTLY like a real database, but resides comfortably in the server's memory!
interface ProposalCache {
  id: number;
  title: string;
  description: string;
  deadline: number; // Unix timestamp
  yesVotes: number;
  noVotes: number;
  creator: string;
  voters: string[]; // List of addresses who voted to prevent duplicate votes
}

let proposalsCollection: ProposalCache[] = [
  {
    id: 1,
    title: "Upgrading DAO-v1 Smart Contracts to v2",
    description: "Should we migrate our core voting smart contracts to v2 with lower gas optimization fee models? This transition lowers our interaction footprint by 34%.",
    deadline: Date.now() + 600000, // Closes in 10 minutes
    yesVotes: 145,
    noVotes: 23,
    creator: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266",
    voters: [],
  },
  {
    id: 2,
    title: "Allocate 25 ETH for Q3 Developer Hackathons",
    description: "Establish a rewards fund for amateur visual artists and developers building decentralized on-chain interfaces for DAO VoteChain.",
    deadline: Date.now() + 86400000 * 5, // Closes in 5 days
    yesVotes: 350,
    noVotes: 12,
    creator: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
    voters: [],
  },
  {
    id: 3,
    title: "Approve DAO VoteChain Branded Swag & Shirts",
    description: "Authorize the design, printing, and carbon-neutral distribution of 500 organic-cotton hoodies & tees for active voters.",
    deadline: Date.now() - 3600000, // Closed 1 hour ago
    yesVotes: 98,
    noVotes: 130,
    creator: "0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC",
    voters: [],
  }
];

// --- BACKEND API ENDPOINTS ---

/**
 * 📡 API 1: Fetch All Proposals (GET)
 * The frontend calls this to get a list of all proposals to show on the dashboard.
 */
app.get("/api/proposals", (req, res) => {
  console.log("📥 GET /api/proposals - Fetching all proposals from the server cache.");
  res.json({
    success: true,
    data: proposalsCollection
  });
});

/**
 * 📡 API 2: Create a Proposal (POST)
 * The frontend calls this when a user submits the "Create Proposal" form.
 */
app.post("/api/proposals", (req, res) => {
  console.log("📤 POST /api/proposals - Creating new proposal cache:", req.body);
  const { title, description, duration } = req.body;

  if (!title || !description) {
    return res.status(400).json({ success: false, error: "Title and description are required!" });
  }

  // default duration is 3 days in seconds, or custom provided duration in minutes
  const parsedDuration = Number(duration) || 3; // default 3 days
  const durationInMs = parsedDuration * 86400 * 1000; // translate days to milliseconds

  const newId = proposalsCollection.length > 0 
    ? Math.max(...proposalsCollection.map(p => p.id)) + 1 
    : 1;

  const newProposal: ProposalCache = {
    id: newId,
    title: title,
    description: description,
    deadline: Date.now() + durationInMs,
    yesVotes: 0,
    noVotes: 0,
    creator: req.body.creator || "0x0000000000000000000000000000000000000000",
    voters: []
  };

  proposalsCollection.unshift(newProposal); // Add to the top of the list!

  res.json({
    success: true,
    message: "Woohoo! Your proposal was successfully saved on our server!",
    data: newProposal
  });
});

/**
 * 📡 API 3: Cast a vote in local database cache (POST)
 * This increments the cached votes so they match the blockchain.
 */
app.post("/api/proposals/:id/vote", (req, res) => {
  const { id } = req.params;
  const { support, voterAddress } = req.body;

  console.log(`📥 Vote cast on Proposal #${id} - Support: ${support}, Voter: ${voterAddress}`);

  const proposal = proposalsCollection.find(p => p.id === Number(id));

  if (!proposal) {
    return res.status(404).json({ success: false, error: "Oops! We could not find that proposal ID." });
  }

  // Prevent multiple votes in our local mock database!
  if (voterAddress && proposal.voters.includes(voterAddress.toLowerCase())) {
    return res.status(400).json({ success: false, error: "Wait, our database records say you already voted!" });
  }

  if (voterAddress) {
    proposal.voters.push(voterAddress.toLowerCase());
  }

  if (support === true || support === "yes") {
    proposal.yesVotes++;
  } else {
    proposal.noVotes++;
  }

  res.json({
    success: true,
    message: "Awesome! Vote updated in database cache.",
    data: proposal
  });
});

/**
 * 📡 API 4: Analytics Stats (GET)
 * Provides analytics insights about our DAO platform.
 */
app.get("/api/analytics", (req, res) => {
  const total = proposalsCollection.length;
  let totalYes = 0;
  let totalNo = 0;
  let active = 0;
  let closed = 0;

  proposalsCollection.forEach(p => {
    totalYes += p.yesVotes;
    totalNo += p.noVotes;
    if (p.deadline > Date.now()) {
      active++;
    } else {
      closed++;
    }
  });

  res.json({
    success: true,
    data: {
      totalProposals: total,
      totalVotesCast: totalYes + totalNo,
      totalYesVotes: totalYes,
      totalNoVotes: totalNo,
      activeProposals: active,
      closedProposals: closed,
      mostPopular: proposalsCollection.reduce((prev, current) => 
        ((prev.yesVotes + prev.noVotes) > (current.yesVotes + current.noVotes)) ? prev : current, 
        proposalsCollection[0] || null
      )
    }
  });
});

// --- VITE MIDDLEWARE CONFIGURATION ---
// This part is crucial! In "Development" mode, we let Vite handle frontend assets dynamic reloading.
// In "Production" mode, we serve compiled static HTML/CSS/JS files from "/dist/".
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    
    // Express will route any frontend requests to Vite
    app.use(vite.middlewares);
    console.log("🛠️  Vite Development Middleware loaded successfully.");
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve our client build folder as static files
    app.use(express.static(distPath));
    
    // Any remaining route requested will be fallback to index.html
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("📦 Serving production assets compiled in /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 DAO VoteChain running on http://localhost:${PORT}`);
  });
}

startServer();
