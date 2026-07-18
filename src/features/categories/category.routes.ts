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
const categoryRouter = express.Router();

// GET /categories
categoryRouter.get("/", getAllCategories);

// GET /categories/:id
categoryRouter.get("/:id", validateParams(idParamSchema), getCategoryById);

// POST /categories
categoryRouter.post("/", validateBody(createCategoryInput), createCategory);

// PUT /categories/:id
categoryRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(createCategoryInput),
  updateCategory,
);

// DELETE /categories/:id
categoryRouter.delete("/:id", validateParams(idParamSchema), deleteCategory);

export default categoryRouter;
