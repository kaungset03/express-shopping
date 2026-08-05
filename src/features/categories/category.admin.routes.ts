import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from "./category.controller.ts";
import { validateBody, validateParams } from "../../middlewares/validate.ts";
import { idParamSchema } from "../../types/globalSchema.ts";
import { createCategoryInput } from "./category.schema.ts";

const adminCategoryRouter = express.Router();

// GET /categories
adminCategoryRouter.get("/", getAllCategories);

// GET /categories/:id
adminCategoryRouter.get("/:id", validateParams(idParamSchema), getCategoryById);

// POST /categories
adminCategoryRouter.post("/", validateBody(createCategoryInput), createCategory);

// PUT /categories/:id
adminCategoryRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(createCategoryInput),
  updateCategory,
);

// DELETE /categories/:id
adminCategoryRouter.delete("/:id", validateParams(idParamSchema), deleteCategory);

export default adminCategoryRouter;
