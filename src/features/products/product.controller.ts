import {
  createProductService,
  getAllProductsService,
  getProductService,
  updateProductService,
  updateProductVisibilityService,
} from "./product.service.ts";
import type { Request, Response } from "express";

// accept page and pageSize query params for pagination
export const getAllProducts = async (req: Request, res: Response) => {
  const { page, pageSize } = req.validatedQuery as {
    page: string;
    pageSize: string;
  };
  console.log("page:", page, "pageSize:", pageSize);
  const { products, metadata } = await getAllProductsService({
    page: parseInt(page, 10),
    pageSize: parseInt(pageSize, 10),
  });
  res.json({ data: products, metadata }).status(200);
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

export const updateProductVisibility = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { isVisible } = req.body;
  const product = await updateProductVisibilityService(
    id as string,
    isVisible as boolean,
  );
  res
    .json({ message: "Product visibility updated successfully", data: product })
    .status(200);
};
