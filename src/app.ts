import "dotenv/config";
import express from "express";
import cors from "cors";
import { env } from "./config/env.ts";
import categoryRouter from "./features/categories/category.routes.ts";
import productRouter from "./features/products/product.routes.ts";
import tagRouter from "./features/tags/tag.routes.ts";
import errorHandler from "./middlewares/errorHandler.ts";

export const app = express();

app.use(express.json());

app.use(cors());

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
app.use("/products", productRouter);
app.use("/tags", tagRouter);

app.use(errorHandler);
