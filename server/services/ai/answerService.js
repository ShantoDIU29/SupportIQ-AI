
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateAnswer = async (question, contextChunks) => {
  try {
    if (!question || !question.trim()) {
      throw new Error("Question is required.");
    }

    if (!Array.isArray(contextChunks) || contextChunks.length === 0) {
      return "Sorry, I couldn't find relevant information in our knowledge base.";
    }

    // Combine retrieved chunks into context
    const context = contextChunks
      .map((chunk, index) => `Context ${index + 1}:\n${chunk.text}`)
      .join("\n\n");

    // AI Prompt
    const prompt = `
You are SupportIQ AI, a professional customer support assistant.

Your task is to answer customer questions using ONLY the provided context.

STRICT RULES:
1. Use only the information available in the context.
2. Do not invent or assume any information.
3. If the answer is not available in the context, clearly say:
   "Sorry, I couldn't find that information in our knowledge base."
4. Keep answers clear, friendly, and professional.
5. Answer in the same language as the customer's question.

KNOWLEDGE BASE CONTEXT:
${context}

CUSTOMER QUESTION:
${question}

ANSWER:
`;

    // Generate AI Answer
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const answer = response.text;

    if (!answer) {
      throw new Error("AI could not generate an answer.");
    }

    return answer.trim();
  } catch (error) {
    console.error("AI Answer Generation Error:", error.message);
    throw error;
  }
};

export default generateAnswer;
