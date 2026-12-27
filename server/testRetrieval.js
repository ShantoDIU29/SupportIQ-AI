
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import retrieveRelevantChunks from "./services/rag/retrievalService.js";

const testRetrieval = async () => {
  try {
    await connectDB();

    const knowledgeBaseId = "6b312e7c72bd51e9aaaac7ad";

    const question = "What services does RoyTech Solutions provide?";

    console.log("\nCustomer Question:");
    console.log(question);

    console.log("\nSearching relevant knowledge...");

    const results = await retrieveRelevantChunks(
      question,
      knowledgeBaseId,
      3
    );

    console.log("\nRelevant Results:");

    results.forEach((result, index) => {
      console.log(`\nResult ${index + 1}`);
      console.log("Similarity:", result.similarity.toFixed(4));
      console.log("Text:", result.text);
    });

    console.log("\nTotal Results:", results.length);
  } catch (error) {
    console.error("Retrieval Test Failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nMongoDB Disconnected.");
  }
};

testRetrieval();
