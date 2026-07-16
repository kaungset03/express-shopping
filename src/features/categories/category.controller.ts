import {
  createCategoryService,
  deleteCategoryService,
  getAllCategoriesService,
  getCategoryService,
  updateCategoryService,
} from "./category.service.ts";
import type { Request, Response } from "express";

// get all categories
export const getAllCategories = async (req: Request, res: Response) => {
  const categories = await getAllCategoriesService();
  res.json({ data: categories }).status(200);
};

// get category by id
export const getCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category = await getCategoryService(id as string);
  res.json({ data: category }).status(200);
};

// create category
export const createCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  const category = await createCategoryService(name);
  res
    .json({ message: "Category created successfully", data: category })
    .status(201);
};

// update category
export const updateCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  const category = await updateCategoryService(id as string, name);
  res
    .json({ message: "Category updated successfully", data: category })
    .status(200);
};

// delete category
export const deleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;

  const category = await deleteCategoryService(id as string);
  res
    .json({ message: "Category deleted successfully", data: category })
    .status(200);
};
