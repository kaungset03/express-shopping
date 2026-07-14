import "dotenv/config";
import express from "express";
import { env } from "./config/env.ts";
import userRouter from "./routes/users.ts";

export const app = express();

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/users", userRouter);
