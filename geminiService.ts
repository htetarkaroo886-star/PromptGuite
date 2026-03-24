
import { GoogleGenAI } from "@google/genai";
import { CraftData } from "../types";

export const refinePromptWithAI = async (data: CraftData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemInstruction = `You are an expert Prompt Engineer. Your task is to take components of a prompt (Context, Role, Action, Format, Tone) and combine them into a highly optimized, effective prompt for a large language model. Output ONLY the optimized prompt text without any introductory or concluding remarks.`;

  const prompt = `
    Based on the following CRAFT components, generate one single masterpiece prompt:
    - Context: ${data.context}
    - Role: ${data.role}
    - Action: ${data.action}
    - Format: ${data.format}
    - Tone: ${data.tone}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Failed to generate prompt.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("AI refinement failed. Please check your connection.");
  }
};
