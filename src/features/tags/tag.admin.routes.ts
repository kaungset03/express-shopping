import express from "express";
import {
  createTag,
  deleteTag,
  getAllTags,
  getTagById,
  updateTag,
} from "./tag.controller.ts";
import { validateBody, validateParams } from "../../middlewares/validate.ts";
import { idParamSchema } from "../../types/globalSchema.ts";
import { createTagInput, updateTagInput } from "./tag.schema.ts";

const adminTagRouter = express.Router();

// GET /tags
adminTagRouter.get("/", getAllTags);

// GET /tags/:id
adminTagRouter.get("/:id", validateParams(idParamSchema), getTagById);

// POST /tags
adminTagRouter.post("/", validateBody(createTagInput), createTag);

// PUT /tags/:id
adminTagRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateTagInput),
  updateTag,
);

// DELETE /tags/:id
adminTagRouter.delete("/:id", validateParams(idParamSchema), deleteTag);

export default adminTagRouter;
