import type { Request, Response } from "express";
import {
  createTagService,
  deleteTagService,
  getAllTagsService,
  getTagService,
  updateTagService,
} from "./tag.service.ts";

export const getAllTags = async (req: Request, res: Response) => {
  const tags = await getAllTagsService();
  res.status(200).json({ data: tags });
};

export const getTagById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const tag = await getTagService(id as string);
  res.status(200).json({ data: tag });
};

export const createTag = async (req: Request, res: Response) => {
  const { name } = req.body;
  const tag = await createTagService(name);
  res.status(201).json({ message: "Tag created successfully", data: tag });
};

export const updateTag = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;
  const tag = await updateTagService(id as string, name);
  res.status(200).json({ message: "Tag updated successfully", data: tag });
};

export const deleteTag = async (req: Request, res: Response) => {
  const { id } = req.params;
  const tag = await deleteTagService(id as string);
  res.status(200).json({ message: "Tag deleted successfully", data: tag });
};
