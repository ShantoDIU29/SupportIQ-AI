import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import KnowledgeBase from "./models/KnowledgeBase.js";

const testKnowledge = async () => {
  try {
    await connectDB();

    const documents = await KnowledgeBase.find({})
      .select("_id title fileName status filePath")
      .sort({ createdAt: -1 });

    console.log("\nTotal Documents:", documents.length);

    documents.forEach((doc, index) => {
      console.log(`\nDocument ${index + 1}`);
      console.log("ID:", doc._id);
      console.log("Title:", doc.title);
      console.log("File:", doc.fileName);
      console.log("Status:", doc.status);
      console.log("Path:", doc.filePath);
    });
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testKnowledge();