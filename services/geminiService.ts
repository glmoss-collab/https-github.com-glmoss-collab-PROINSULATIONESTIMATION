
import { GoogleGenAI } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from '../constants';
import { AiAnalysisResponse } from "../types";

async function fileToGenerativePart(file: File) {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
}


export async function processProjectDocuments(files: File[]): Promise<AiAnalysisResponse> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const fileParts = await Promise.all(files.map(fileToGenerativePart));

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: { parts: [
            { text: "Analyze the attached project documents (specifications and drawings). Extract project info, perform a full insulation takeoff, and provide a summary. Adhere strictly to the provided JSON schema." },
            ...fileParts
        ]},
        config: {
            systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
        },
    });

    const jsonText = response.text.trim();
    // The response should be valid JSON due to responseSchema, but we parse defensively.
    return JSON.parse(jsonText) as AiAnalysisResponse;

  } catch (error) {
    console.error("Error analyzing documents with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`An error occurred while analyzing the documents: ${error.message}`);
    }
    throw new Error("An unknown error occurred during AI analysis.");
  }
}
