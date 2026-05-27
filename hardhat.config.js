/**
 * @type import('hardhat/config').HardhatUserConfig
 *
 * Hello again! 🚀
 * Hardhat is like a high-tech workshop for smart contracts.
 * It helps us compile (translate contract code into words a computer understands),
 * test (make sure it has no bugs), and deploy (publish to the blockchain).
 *
 * This configuration file is where we set up our networks!
 */

module.exports = {
  // We specify which compiler version we want to use (matching our contract file)
  solidity: "0.8.20",
  
  // Here we define the blockchains we want to publish this contract onto!
  networks: {
    // 1. Local Network (a mini blockchain running inside your terminal)
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    
    // 2. Sepolia Testnet (the free digital playground on the Ethereum network)
    sepolia: {
      url: "https://ethereum-sepolia-rpc.publicnode.com", // Public internet highway route to Sepolia
      // accounts: [process.env.PRIVATE_KEY] // Your personal secret key (uncomment when deploying!)
    },
    
    // 3. Polygon Amoy Testnet (the cheap and fast green playground on Polygon)
    amoy: {
      url: "https://rpc-amoy.polygon.technology",
      // accounts: [process.env.PRIVATE_KEY]
    }
  }
};
