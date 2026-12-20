import { inngest } from "./inngest-client.js";

export const onOrderPlaced = inngest.createFunction(
  {
    id: "chai-on-order-placed",
    retries: 2,
    triggers: [{ event: "chai.order.placed" }],
  },
  async ({ event, step }) => {
    const { orderId, customer } = event.data ?? {};

    const greeting = await step.run("greet", async () => {
      const name = customer?.name || "Customer";
      return `Hello ${name}! Thanks for your order ${orderId ?? ""}`.trim();
    });

    await step.run("log-greeting", async () => {
      console.log(greeting);
    });

    return { ok: true, greeting };
  },
);
