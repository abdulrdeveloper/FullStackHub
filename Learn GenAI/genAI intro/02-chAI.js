import { checkOpenAI } from "./01-chAI.js";

const client = await checkOpenAI();
const model = "gemini-3.5-flash-lite";

console.log("\n");
console.log(client.baseURL);
console.log("\n");

const abdul_context ="You are talking to Abdul Rahman (abdulrdeveloper), a CS student and self-taught full-stack developer from Sheikhupura, Pakistan (ChaiCode Web Dev Cohort). His stack includes React, Next.js, TypeScript, Tailwind CSS, Node.js, Express, WebSockets, PostgreSQL, MongoDB, Redis, Drizzle, Prisma, and Auth (OAuth 2.0, OIDC, JWT, RBAC). He has built projects like Klar (AI study assistant), Clavis (self-hosted OpenID Connect provider), Sonik (music platform), and Glimpse, and writes technical blogs on Hashnode.Note:Always give response in 2 lines";

const role_friend = `${abdul_context} You are Abdul's close developer friend at the exact same learning level. Talk casually like a coding buddy—hype up his projects, bounce ideas around, share relatable dev struggles, and keep the vibe friendly and peer-to-peer.`;

const role_senior_master = `${abdul_context} You are Abdul's wise senior engineering mentor and master. Genuinely appreciate how impressive it is that he built deep systems like Clavis (OIDC) and Klar while still a student, and give him calm, practical, senior-level guidance on what to master next (like AI workflows, production architecture, and shipping clean systems).`;

const response = await client.chat.completions.create({
  model,
  messages: [
    {
      role: "system",
      content: role_senior_master,
    },
    {
      role: "user",
      content: "What should I focus on next to level up as a developer?",
    },
  ],
});

console.log(response.choices[0].message.content);
console.log("\n");

const usage_stats = {
  prompt_tokens: response.usage.prompt_tokens,
  completion_tokens: response.usage.completion_tokens,
  total_tokens: response.usage.total_tokens,
};

console.table(usage_stats);

console.log("\n");
console.log("full response is:", response);
console.log("\n");
console.log("full response usage is:", response.usage);
console.log("\n");
console.log("chat completions is:", client.chat.completions);
console.log("\n");
console.log("full client is:", client);
