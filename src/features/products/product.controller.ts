import {
  createProductService,
  deleteProductService,
  getAllProductsService,
  getProductService,
  updateProductService,
} from "./product.service.ts";
import type { Request, Response } from "express";

export const getAllProducts = async (req: Request, res: Response) => {
  const products = await getAllProductsService();
  res.json({ data: products }).status(200);
};

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await getProductService(id as string);
  res.json({ data: product }).status(200);
};

export const createProduct = async (req: Request, res: Response) => {
  const productData = req.body;
  const product = await createProductService(productData);
  res
    .json({ message: "Product created successfully", data: product })
    .status(201);
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const productData = req.body;
  const product = await updateProductService(id as string, productData);
  res
    .json({ message: "Product updated successfully", data: product })
    .status(200);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await deleteProductService(id as string);
  res
    .json({ message: "Product deleted successfully", data: product })
    .status(200);
};
