/**
 * 🍃 DAO VoteChain MongoDB Connection Helper File
 * 
 * Hey young developer! 🌟
 * Think of MongoDB as a giant, magical notebook in the clouds.
 * This file tells our server how to log into that notebook using a secret key
 * called the MONGODB_URI.
 * 
 * We keep this connection optional so the app works instantly. If you add your
 * database password, this file will safely link your DAO to your cloud cluster!
 */

import { MongoClient } from "mongodb";

// Fetch the secret MongoDB link from our hidden .env configuration file
const uri = process.env.MONGODB_URI || "";

// Initialize our variables
let client: MongoClient | null = null;
let clientPromise: Promise<MongoClient> | null = null;

/**
 * 🛠️ Function to get connected to our Cloud Database!
 */
export async function connectToDatabase() {
  // If we don't have a secure database link configured in the .env file yet...
  if (!uri) {
    console.warn(
      "⚠️ NO MONGODB_URI FOUND: We are automatically using our fast in-memory server database cache instead! This is perfect for local sandbox testing."
    );
    return { client: null, db: null, mode: "in-memory" };
  }

  try {
    // If we've already connected, just reuse that open door to save electricity!
    if (client) {
      return { client, db: client.db("DAO_VoteChain"), mode: "mongodb" };
    }

    console.log("🌊 Connecting to MongoDB cloud database cluster...");
    
    // Open a new door (client connection) to our database
    client = new MongoClient(uri);
    await client.connect();
    
    const db = client.db("DAO_VoteChain");
    console.log("💪 MongoDB Connected successfully! Your DAO proposals are now saved persistently.");
    
    return { client, db, mode: "mongodb" };
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    // If anything fails, don't break the app! Return local mode fallback
    return { client: null, db: null, mode: "fallback-in-memory" };
  }
}
