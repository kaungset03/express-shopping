import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  updateProductVisibility,
} from "./product.controller.ts";
import {
  validateBody,
  validateParams,
  validateQuery,
} from "../../middlewares/validate.ts";
import {
  idParamSchema,
  paginationQuerySchema,
} from "../../types/globalSchema.ts";
import {
  createProductInput,
  updateProductInput,
  updateProductVisibilityInput,
} from "./product.schema.ts";

const adminProductRouter = express.Router();

// GET /products
adminProductRouter.get(
  "/",
  validateQuery(paginationQuerySchema),
  getAllProducts,
);

// GET /products/:id
adminProductRouter.get("/:id", validateParams(idParamSchema), getProductById);

// POST /products
adminProductRouter.post("/", validateBody(createProductInput), createProduct);

// PUT /products/:id
adminProductRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateProductInput),
  updateProduct,
);

// toggle visibility of product
adminProductRouter.patch(
  "/:id/visibility",
  validateParams(idParamSchema),
  validateBody(updateProductVisibilityInput),
  updateProductVisibility,
);

export default adminProductRouter;
