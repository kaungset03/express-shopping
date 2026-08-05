import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.ts";
import errorHandler from "./middlewares/errorHandler.ts";
import authRouter from "./features/auth/auth.routes.ts";
import authenticate from "./middlewares/authenticate.ts";
import orderRouter from "./features/orders/order.routes.ts";
import adminProductRouter from "./features/products/product.admin.routes.ts";
import checkAdmin from "./middlewares/checkAdmin.ts";
import adminCategoryRouter from "./features/categories/category.admin.routes.ts";
import adminTagRouter from "./features/tags/tag.admin.routes.ts";

export const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({ origin: true, credentials: true }));

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});

app.get("/", (req, res) => {
  res.json({
    message: "Hello World",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/admin/auth", authRouter);

//app.use("/products", productRouter);

app.use("/admin/products", authenticate, checkAdmin, adminProductRouter);
app.use("/admin/categories", authenticate, checkAdmin, adminCategoryRouter );
app.use("/admin/tags", authenticate, checkAdmin, adminTagRouter);

app.use("/orders", orderRouter);

app.use("/user", authenticate, (req, res) => {
  res.json({
    message: "User authenticated successfully",
    user: req.user,
  });
});

app.use(errorHandler);
