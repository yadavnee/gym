import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export function getGeminiModel(modelName: string = "gemini-2.0-flash") {
  if (!genAI) {
    console.warn("GEMINI_API_KEY not set — AI features will use fallback responses");
    return null;
  }
  return genAI.getGenerativeModel({ model: modelName });
}

export const FITNESS_SYSTEM_PROMPT = `You are an expert AI fitness assistant for Neeraj Fitness, a premium gym and fitness platform. 
You provide helpful, accurate, and motivating fitness advice. 
You specialize in workout planning, nutrition guidance, exercise form, injury prevention, and general wellness.
Always be encouraging but honest. Recommend consulting a doctor for medical issues.
Keep responses concise, actionable, and formatted with bullet points or numbered lists when appropriate.
Use metric units (kg, cm) by default.`;

export { genAI };
