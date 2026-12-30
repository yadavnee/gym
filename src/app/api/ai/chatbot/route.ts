import { NextRequest, NextResponse } from "next/server";
import { getGeminiModel, FITNESS_SYSTEM_PROMPT } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const model = getGeminiModel();

    if (!model) {
      // Fallback response when API key is not configured
      return NextResponse.json({
        reply: "Hi! I'm your AI fitness assistant. I can help with workout advice, nutrition tips, and fitness guidance. However, the AI service is currently being configured. Please check back soon!",
      });
    }

    const chatHistory = (history || []).map((msg: { role: string; content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: "You are a fitness assistant. Please follow these instructions: " + FITNESS_SYSTEM_PROMPT }] },
        { role: "model", parts: [{ text: "Understood! I'm ready to help with fitness advice, workout planning, nutrition guidance, and more. How can I assist you today?" }] },
        ...chatHistory,
      ],
    });

    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chatbot error:", error);
    return NextResponse.json({ error: "AI service error" }, { status: 500 });
  }
}
