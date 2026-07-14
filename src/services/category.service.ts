import {
  createCategoryQuery,
  deleteCategoryQuery,
  getAllCategoriesQuery,
  getCategoryQuery,
  updateCategoryQuery,
} from "../repositories/category.repository.ts";

export const getAllCategoriesService = async () => {
  const categories = await getAllCategoriesQuery();
  return categories;
};

export const createCategoryService = async (name: string) => {
  const category = await createCategoryQuery(name);
  return category;
};

export const getCategoryService = async (id: string) => {
  const category = await getCategoryQuery(id);
  return category;
};

export const updateCategoryService = async (id: string, name: string) => {
  const category = await updateCategoryQuery(id, name);
  return category;
};

export const deleteCategoryService = async (id: string) => {
  const category = await deleteCategoryQuery(id);
  return category;
};
