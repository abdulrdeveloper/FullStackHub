import { checkOpenAI } from "./01-chAI.js";

const client = await checkOpenAI();
const model = "gemini-3.5-flash-lite";

console.log(client.baseURL);

const MAX_HISTORY = 6;
let conversation = [];

async function askQuestion(systemPrompt, userPrompt, history = []) {
  const recentHistory = history.slice(-MAX_HISTORY);

  const response = await client.chat.completions.create({
    model,
    max_tokens: 150,
    messages: [
      { role: "system", content: systemPrompt },
      ...recentHistory,
      { role: "user", content: userPrompt },
    ],
  });

  const reply = response.choices[0].message.content;

  return {
    reply,
    usage: response.usage,
    history: [
      ...history,
      { role: "user", content: userPrompt },
      { role: "assistant", content: reply },
    ],
  };
}

const systemPrompt = "You always respond in 1 line.";

const userQuestion =
  "My name is Abdul Rahman and I build systems that help humans to solve hard problems, tell me a 1 line joke";

const res1 = await askQuestion(systemPrompt, userQuestion, conversation);
conversation = res1.history;

console.log("++++++++++ Response 1: ++++++++++");
console.log(res1.reply);

const userQuestion2 = "Tell me my Name";

const res2 = await askQuestion(systemPrompt, userQuestion2, conversation);
conversation = res2.history;

console.log("++++++++++ Response 2: ++++++++++");
console.log(res2.reply);

console.table(res2.usage);


console.log("\n");
console.log("all conversation: ", conversation);
console.log("\n");
