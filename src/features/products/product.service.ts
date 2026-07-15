import {
  createProductQuery,
  deleteProductQuery,
  getAllProductsQuery,
  getProductQuery,
  updateProductQuery,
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
  const product = await updateProductQuery(id, productData);
  return product;
};

export const deleteProductService = async (id: string) => {
  const product = await deleteProductQuery(id);
  return product;
};
