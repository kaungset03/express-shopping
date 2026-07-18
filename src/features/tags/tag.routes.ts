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

const tagRouter = express.Router();

// GET /tags
tagRouter.get("/", getAllTags);

// GET /tags/:id
tagRouter.get("/:id", validateParams(idParamSchema), getTagById);

// POST /tags
tagRouter.post("/", validateBody(createTagInput), createTag);

// PUT /tags/:id
tagRouter.put(
  "/:id",
  validateParams(idParamSchema),
  validateBody(updateTagInput),
  updateTag,
);

// DELETE /tags/:id
tagRouter.delete("/:id", validateParams(idParamSchema), deleteTag);

export default tagRouter;
