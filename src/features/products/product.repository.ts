import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import { productsTable } from "../../db/schema.ts";
import {
  productSelectResponse,
  type CreateProductInput,
} from "./product.schema.ts";

// get all products
export const getAllProductsQuery = async () => {
  const products = await db.select().from(productsTable);
  return productSelectResponse.array().parse(products);
};

// create product
export const createProductQuery = async (productData: CreateProductInput) => {
  const [product] = await db
    .insert(productsTable)
    .values(productData)
    .returning();
  return productSelectResponse.parse(product);
};

// get single product
export const getProductQuery = async (id: string) => {
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, id));
  return productSelectResponse.parse(product);
};

// update product
// delete product
