import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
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

export default categoryRouter;
