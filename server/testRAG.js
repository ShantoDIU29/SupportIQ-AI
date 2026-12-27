
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import retrieveRelevantChunks from "./services/rag/retrievalService.js";
import generateAnswer from "./services/ai/answerService.js";

const testRAG = async () => {
  try {
    await connectDB();

    const knowledgeBaseId = "6b312e7c72bd51e9aaaac7ad";

    const question = "What services does RoyTech Solutions provide?";

    console.log("\nCustomer Question:");
    console.log(question);

    // Step 1: Retrieve Relevant Knowledge
    console.log("\nSearching Knowledge Base...");

    const relevantChunks = await retrieveRelevantChunks(
      question,
      knowledgeBaseId,
      3
    );

    if (relevantChunks.length === 0) {
      console.log("No relevant information found.");
      return;
    }

    console.log(
      `Retrieved ${relevantChunks.length} relevant chunks.`
    );

    // Step 2: Generate AI Answer
    console.log("\nGenerating AI Answer...");

    const answer = await generateAnswer(
      question,
      relevantChunks
    );

    // Step 3: Display Final Answer
    console.log("\n================================");
    console.log("SupportIQ AI Answer:");
    console.log("================================\n");

    console.log(answer);

    console.log("\n================================");
    console.log("RAG Test Completed Successfully!");
  } catch (error) {
    console.error("\nRAG Test Failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nMongoDB Disconnected.");
  }
};

testRAG();
