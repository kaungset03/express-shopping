import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "./product.controller.ts";
import { validateBody, validateParams } from "../../middlewares/validate.ts";
import { idParamSchema } from "../../types/globalSchema.ts";
import { createProductInput, updateProductInput } from "./product.schema.ts";

const productRouter = express.Router();

// GET /products
productRouter.get("/", getAllProducts);

// GET /products/:id
productRouter.get("/:id", validateParams(idParamSchema), getProductById);

// POST /products
productRouter.post("/", validateBody(createProductInput), createProduct);

// PUT /products/:id
productRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateProductInput),
  updateProduct,
);

// DELETE /products/:id
productRouter.delete("/:id", validateParams(idParamSchema), deleteProduct);

export default productRouter;
