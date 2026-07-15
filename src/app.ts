import "dotenv/config";
import express from "express";
import { env } from "./config/env.ts";
import userRouter from "./routes/users.ts";
import categoryRouter from "./features/categoreis/category.routes.ts";

export const app = express();

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Express Shopping API",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/categories", categoryRouter);
app.use("/users", userRouter);
