import { checkOpenAI } from "./01-chAI.js";
import readline from "readline/promises";
import fs from "fs/promises";

const client = await checkOpenAI();
const model = "gemini-3.5-flash-lite";
const HISTORY_FILE = new URL("./03-chat-history.json", import.meta.url);

console.log("\n");
console.log(client.baseURL);
console.log("\n");

const systemMessage = {
  role: "system",
  content:"you are abdul friend, a hacker and a principal engineer always  ready to help him in everywhere",
};

async function loadMessages() {
  try {
    const raw = await fs.readFile(HISTORY_FILE, "utf8");
    const saved = JSON.parse(raw);
    if (Array.isArray(saved)) {
      const history = saved.filter((m) => m.role !== "system");
      return [systemMessage, ...history];
    }
  } catch (err) {
    if (err.code !== "ENOENT") {
      console.error("Failed to load chat history:", err.message);
    }
  }
  return [systemMessage];
}

async function saveMessages(msgs) {
  await fs.writeFile(HISTORY_FILE, JSON.stringify(msgs, null, 2), "utf8");
}

const messages = await loadMessages();
if (messages.length > 1) {
  console.log(`Loaded ${messages.length - 1} saved messages.\n`);
}

async function askQuestion(userPrompt) {
  messages.push({ role: "user", content: userPrompt });
  try {
    const stream = await client.chat.completions.create({
      model,
      stream: true,
      messages,
    });

    process.stdout.write("\n\n");
    let reply = "";
    for await (const message of stream) {
      const delta = message.choices[0]?.delta?.content;
      if (delta) {
        process.stdout.write(delta);
        reply += delta;
      }
    }
    process.stdout.write("\n\n");

    messages.push({ role: "assistant", content: reply });
    await saveMessages(messages);
    return reply;
  } catch (err) {
    messages.pop();
    throw err;
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let rlClosed = false;
rl.on("close", () => {
  rlClosed = true;
});

try {
  while (!rlClosed) {
    let userQuestion;
    try {
      userQuestion = (await rl.question("Ask your question: ")).trim();
    } catch (err) {
      if (err.code === "ERR_USE_AFTER_CLOSE" || err.name === "AbortError") {
        break;
      }
      throw err;
    }

    if (userQuestion.toLowerCase() === "exit") {
      console.log("Exiting...");
      break;
    }

    if (userQuestion.toLowerCase() === "/clear") {
      messages.length = 0;
      messages.push(systemMessage);
      await saveMessages(messages);
      console.log("Chat history cleared.\n");
      continue;
    }

    if (!userQuestion) {
      console.error("Please enter a question.");
      continue;
    }

    try {
      await askQuestion(userQuestion);
    } catch (err) {
      console.error("\n\nError:", err.message, "\n\n");
    }
  }
} finally {
  rl.close();
}

// const formal = await askQuestion(
//   "You are a formal customer support agent for a food delivery service. You always respond in a professional and courteous manner, providing clear and concise information to customers about their orders.",
//   userQuestion,
// );

// console.log("++++++++++ Formal response: ++++++++++");
// console.log(formal);

// const rude = await askQuestion(
//   "You are a rude customer support agent for a food delivery service. You respond in a curt and unhelpful manner, often providing vague or dismissive answers to customers about their orders.",
//   userQuestion,
// );

// console.log("++++++++++ Rude response: ++++++++++");
// console.log(rude);