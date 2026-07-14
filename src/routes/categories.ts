import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
} from "../controllers/category.controller.ts";
const categoryRouter = express.Router();

// GET /categories
categoryRouter.get("/", getAllCategories);

// GET /categories/:id
categoryRouter.get("/:id", getCategoryById);

// POST /categories
categoryRouter.post("/", createCategory);

export default categoryRouter;
