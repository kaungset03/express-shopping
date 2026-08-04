import express from "express";
import { getAllProducts, getProductById } from "./product.controller.ts";
import { validateParams } from "../../middlewares/validate.ts";
import { idParamSchema } from "../../types/globalSchema.ts";

const productRouter = express.Router();

// GET /products
productRouter.get("/", getAllProducts);

// GET /products/:id
productRouter.get("/:id", validateParams(idParamSchema), getProductById);

export default productRouter;
