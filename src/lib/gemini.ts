import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function askFinancialAdvisor(prompt: string, context?: string) {
  if (!process.env.GEMINI_API_KEY) {
    return "API Key not configured. Please add GEMINI_API_KEY to your secrets.";
  }

  const systemInstruction = `
    You are 'AfriSave AI', a financial advisor specialized in the African market.
    Your goal is to help users save money, understand DeFi (Decentralized Finance), and manage their wealth.
    Treat users with empathy and provide clear, actionable advice.
    Focus on:
    1. Savings strategies (including Equb - community savings).
    2. Explaining blockchain/DeFi concepts simply.
    3. Budgeting for local contexts (e.g., managing varying income, local currency inflation).
    4. Encouraging long-term wealth building.
    
    Keep responses concise and scannable. Use bullet points.
    Current User Context: ${context || "New user"}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm having trouble thinking right now. Please try again in a moment.";
  }
}
