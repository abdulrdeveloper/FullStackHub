# Learn GenAI

Hands-on experiments covering LLM SDKs (OpenAI / Gemini OpenAI-compatible API), streaming responses, tool/function calling, and durable background AI workflows with **Inngest**.

## Modules

| Module | Topic | Description |
| --- | --- | --- |
| `01-chAI.js` | Client Setup | Initializes the OpenAI SDK client with `OPENAI_API_KEY` and `OPENAI_BASE_URL` |
| `02-chAI.js` – `05-chAI.js` | Prompts & Chat | Basic completions, persistent streaming CLI chat (`03-chAI.js`), and structured prompt examples |
| `06-await-for.js` | Async Iterators | Manual `Symbol.asyncIterator` demo showing how streaming works under the hood |
| `07-chAI.js` – `08-chAI-bot.js` | Streaming & Bot | Live token streaming with `for await...of` and an interactive terminal chatbot |
| `09-chAi.js` + `tools/calculator.js` | Tool Calling | Function calling loop (`firstResponse` → local tool execution → `secondResponse`) |
| `10-todo-inngest/` | Inngest Workflows | Express API + event-driven `onTodoCreated` and `onTodoDeleted` steps with retries |
| `11-inngest-ai/` | Inngest AI Pipeline | Multi-step AI chaining (`summarize` → `translate`) with durable `step.run` execution |

## Quick Start

```bash
npm install
cp .env.example .env   # add your OPENAI_API_KEY and OPENAI_BASE_URL
```

Run any script with Node.js (v20+):

```bash
node 03-chAI.js
node 09-chAi.js
```

For the Inngest Express apps (`10-todo-inngest` and `11-inngest-ai`), start the app server and the Inngest Dev Server:

```bash
INNGEST_DEV=1 node 10-todo-inngest/server.js
npx inngest-cli@latest dev
```
