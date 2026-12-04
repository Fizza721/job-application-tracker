const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Testing direct MongoDB connection...");

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("✅ MongoDB connected successfully!");

    console.log("Connection state:", mongoose.connection.readyState);

    await mongoose.disconnect();
  } catch (error) {
    console.error("❌ Connection failed");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);

    if (error.reason) {
      console.error("Failure reason:", error.reason);
    }
  }
}

testConnection();
