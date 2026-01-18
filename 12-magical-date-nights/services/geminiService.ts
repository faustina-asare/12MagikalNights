
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIGeneratedDate = async (month: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest one magical and romantic date night activity specifically for the month of ${month}. 
      The vibe should be trendy, girly, and aesthetic. 
      Keep the suggestion brief (max 15 words).`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text.trim().replace(/^"|"$/g, '') || "A surprise magical adventure!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A cozy magical night in";
  }
};
