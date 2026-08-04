import { AppError } from "../../types/AppError.ts";
import { getCategoryQuery } from "../categories/category.repository.ts";
import {
  createProductQuery,
  getAllProductsQuery,
  getProductQuery,
  updateProductQuery,
  updateProductVisibilityQuery,
} from "./product.repository.ts";
import type {
  CreateProductInput,
  UpdateProductInput,
} from "./product.schema.ts";

//
export const getAllProductsService = async () => {
  const products = await getAllProductsQuery();
  return products;
};

export const createProductService = async (productData: CreateProductInput) => {
  // check category exists
  const category = await getCategoryQuery(productData.categoryId);
  if (!category) {
    throw new Error("Category not found");
  }
  // check tags exists
  const product = await createProductQuery(productData);
  return product;
};

export const getProductService = async (id: string) => {
  const product = await getProductQuery(id);
  return product;
};

export const updateProductService = async (
  id: string,
  productData: UpdateProductInput,
) => {
  if (productData.categoryId) {
    const category = await getCategoryQuery(productData.categoryId);
    if (!category) {
      throw new AppError("Category not found", 404);
    }
  }
  const product = await updateProductQuery(id, productData);
  return product;
};

export const updateProductVisibilityService = async (
  id: string,
  isVisible: boolean,
) => {
  const product = await updateProductVisibilityQuery(id, isVisible);
  return product;
};