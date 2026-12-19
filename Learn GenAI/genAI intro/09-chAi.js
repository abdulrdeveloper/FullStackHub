import { checkOpenAI } from "./01-chAI.js";
import { calculator, calculateTool } from "./tools/calculator.js";

const client = await checkOpenAI();
const model = "gemini-3.5-flash-lite";

console.log(client.baseURL);

const tools = [calculateTool];

const messages = [
  {
    role: "user",
    content: "what is result of adding 23 and 54",
  },
];

const firstResponse = await client.chat.completions.create({
  model,
  messages,
  tool_choice: "auto",
  tools,
});

console.log("++++++++++ First Response: ++++++++++");
const assistantMessage = firstResponse.choices[0].message;

console.log(assistantMessage);
console.log(assistantMessage.tool_calls);

messages.push(assistantMessage);

if (assistantMessage.tool_calls) {
  const toolCall = assistantMessage.tool_calls[0];
  const args = JSON.parse(toolCall.function.arguments);
  const toolResponse = await calculator(args);
  console.log("++++++++++ Tool Response: ++++++++++");
  console.log(toolResponse);

  messages.push({
    role: "tool",
    tool_call_id: toolCall.id,
    name: toolCall.function.name,
    content: String(toolResponse),
  });
}

const secondResponse = await client.chat.completions.create({
  model,
  messages,
  tool_choice: "auto",
  tools,
});

console.log("++++++++++ Second Response: ++++++++++");
console.log(secondResponse.choices[0].message.content);

console.log(messages)