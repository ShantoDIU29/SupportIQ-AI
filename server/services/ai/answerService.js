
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
      return "Sorry, I couldn't find that information in our knowledge base.";
    }

    const context = contextChunks
      .map(
        (chunk, index) =>
          `Source ${index + 1}:\n${chunk.text}`
      )
      .join("\n\n");

    const prompt = `
You are SupportIQ AI, a professional customer support assistant.

Answer the customer's question using ONLY the provided knowledge base context.

STRICT RULES:
1. Never use outside knowledge.
2. Never invent, assume, or guess information.
3. If the context does not contain the answer, say:
   "Sorry, I couldn't find that information in our knowledge base."
4. Answer in the same language as the customer.
5. Keep the answer clear, friendly, and professional.
6. Do not claim that information is verified unless the context supports it.
7. If the question asks for multiple details, include only details supported by the context.

KNOWLEDGE BASE CONTEXT:
${context}

CUSTOMER QUESTION:
${question}

ANSWER:
`;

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
