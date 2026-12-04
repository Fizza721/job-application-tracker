const { loadEnvConfig } = require("@next/env");
loadEnvConfig(process.cwd());

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Testing direct MongoDB connection...");

    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Check .env.local");
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("MongoDB connected successfully!");
    console.log("Connection state:", mongoose.connection.readyState);
  } catch (error) {
    console.error("Connection failed");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);

    if (error.reason) {
      console.error("Failure reason:", error.reason);
    }
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }

    console.log("Test connection closed.");
  }
}

testConnection();
