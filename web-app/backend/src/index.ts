import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { env } from "./env.js";

const app = new Hono();

app.use(
  "/*",
  cors({
    origin: [env.FRONTEND_URL],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log("Server is running on http://localhost:${info.port}");
  },
);

app.get("/transactions", async (c) => {
  const type = c.req.query("type");

  if (!type || !["income", "expense", "all"].includes(type)) {
    return c.json(
      { message: "typeはincome,expense,allのいずれかである必要があります" },
      400,
    );
  }

  const transactionList = [
    {
      id: 1,
      item: "給料",
      amount: 100000,
      date: "2025-01-01",
    },
    {
      id: 2,
      item: "食費",
      amount: -10000,
      date: "2025-01-02",
    },
  ];

  const result = {
    transactions: transactionList,
    totalCount: transactionList.length,
    totalAmount: transactionList.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    ),
  };

  return c.json(result, 200);
});

app.post("/transactions", async (c) => {
  const body = await c.req.json();
  const { item, amount, date } = body;

  if (!item || amount === undefined || !date) {
    return c.json({ message: "必要項目が不足してます" }, 400);
  }

  if (typeof amount !== "number" || amount === 0) {
    return c.json({ message: "金額は0以外の数値である必要があります" }, 400);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return c.json({ message: "日付はYYY-MM-DD形式で入力してください" }, 400);
  }

  return c.json(body, 201);
});
