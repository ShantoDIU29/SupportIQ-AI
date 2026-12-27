
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import processKnowledgeBase from "./services/rag/knowledgeProcessingService.js";

const runProcessing = async () => {
  try {
    await connectDB();

    const knowledgeId = "6b312e7c72bd51e9aaaac7ad";

    console.log("Starting Knowledge Processing...");

    const result = await processKnowledgeBase(knowledgeId);

    console.log("\nProcessing Result:");
    console.log(result);
  } catch (error) {
    console.error("Test Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected.");
  }
};

runProcessing();
