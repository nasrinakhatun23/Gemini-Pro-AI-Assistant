
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ImagePart, TextPart } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

type GeminiRequestPart = { text: string } | { inlineData: { mimeType: string; data: string } };

export const generateResponse = async (prompt: string, image?: { mimeType: string, data: string }): Promise<string> => {
  try {
    const parts: GeminiRequestPart[] = [{ text: prompt }];

    if (image) {
      parts.unshift({ // Add image before text for better context in some cases
        inlineData: {
          mimeType: image.mimeType,
          data: image.data,
        },
      });
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
        // Use gemini-2.5-flash for its strong multimodal capabilities and speed
        model: 'gemini-2.5-flash',
        contents: { parts: parts },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating response from Gemini API:", error);
    if (error instanceof Error) {
        return `Error: ${error.message}. Please check your API key and network connection.`;
    }
    return "An unknown error occurred while contacting the AI.";
  }
};
