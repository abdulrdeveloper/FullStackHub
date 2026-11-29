import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.OPENAI_API_KEY;
const BASE_URL = process.env.OPENAI_BASE_URL;


export const apikeyChecker = () => {
  if (!API_KEY || !BASE_URL) {
    console.error(
      "Error: OPENAI_API_KEY or OPENAI_BASE_URL is not set in the environment variables.",
    );
    process.exit(1);
  }
};


export const checkOpenAI = async () => {
  const openai = (await import("openai")).default;
  const client = new openai.OpenAI({
    apiKey: API_KEY,
    baseURL: BASE_URL,
  });

  if (!client) {
    console.error("Error: Failed to initialize OpenAI client.");
    process.exit(1);
  }
  console.log("OpenAI client initialized successfully.");
  return client;
};
