import { inngest, aiClient, aiModel } from "./inngest-client.js";

export const summarizeThenTranslate = inngest.createFunction(
  {
    id: "chai-summarize-then-translate",
    triggers: [{ event: "chai.summarize-then-translate" }],
  },
  async ({ event, step }) => {
    const text = event.data?.text?.trim();
    if (!text) {
      throw new Error("event.data.text is required");
    }

    const summary = await step.run("summarize", async () => {
      const res = await aiClient.chat.completions.create({
        model: aiModel,
        messages: [
          {
            role: "user",
            content: `Summarize the following text in 1 line: ${text}`,
          },
        ],
      });
      return res.choices?.[0]?.message?.content?.trim() || "";
    });

    const translation = await step.run("translate", async () => {
      const res = await aiClient.chat.completions.create({
        model: aiModel,
        messages: [
          {
            role: "user",
            content: `Translate the following text to Punjabi Gurmukhi: ${summary}`,
          },
        ],
      });
      return res.choices?.[0]?.message?.content?.trim() || "";
    });

    return { summary, translation };
  },
);
