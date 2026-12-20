import { Inngest } from "inngest";
import OpenAI from "openai";

export const inngest = new Inngest({
  id: "chaicode-inngest-ai",
});

export const aiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});

export const aiModel = "gemini-3.5-flash-lite";
