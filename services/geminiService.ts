import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let chatSession: Chat | null = null;

export const initChatSession = async (apiKey: string) => {
  if (!apiKey) {
      throw new Error("API Key is required");
  }
  
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Slightly creative but factual
        maxOutputTokens: 500,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize chat session:", error);
    throw error;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized.");
  }

  try {
    const result: GenerateContentResponse = await chatSession.sendMessage({ message });
    return result.text || "抱歉，我暂时无法回答，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "网络连接似乎有点问题，请检查你的网络。";
  }
};
