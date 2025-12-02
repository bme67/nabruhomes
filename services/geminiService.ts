import { GoogleGenAI, Type } from "@google/genai";
import { SERVICES } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const searchServices = async (query: string): Promise<string[]> => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return [];
  }

  // Create a simplified list of services for the model to process
  const serviceList = SERVICES.map(s => `ID: ${s.id}, Name: ${s.name}, Desc: ${s.description}, Cat: ${s.categoryId}`).join('\n');

  const prompt = `
    You are a smart search assistant for a home services app called "Nabru Homes" in Assam.
    User Query: "${query}"

    Available Services:
    ${serviceList}

    Task: Return a JSON array of Service IDs that match the user's intent.
    If the user mentions specific problems (e.g., "water dripping"), map to the most relevant repair service.
    If the query is generic, return the most popular relevant services.
    Limit to top 5 matches.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as string[];

  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
};
