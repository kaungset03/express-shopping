import { eq, sql } from "drizzle-orm";
import { db } from "../../db/database.ts";
import { productsTable, productTagsTable } from "../../db/schema.ts";
import {
  productSelectResponse,
  type CreateProductInput,
  type UpdateProductInput,
} from "./product.schema.ts";
import type { PaginationQuery } from "../../types/globalSchema.ts";

// get all products
export const getAllProductsQuery = async ({
  page,
  pageSize,
}: PaginationQuery) => {
  const [products, productsCount] = await Promise.all([
    db.query.productsTable.findMany({
      limit: pageSize,
      offset: (page - 1) * pageSize,
      orderBy: (product, { asc }) => asc(product.createdAt),
      with: {
        category: {
          columns: {
            id: true,
            name: true,
          },
        },
        productTags: {
          columns: {
            tagId: false,
            productId: false,
            created_at: false,
            updated_at: false,
          },
          with: {
            tag: {
              columns: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    }),

    db.select({ count: sql<number>`count(*)` }).from(productsTable),
  ]);

  const totalItems = Number(productsCount[0].count || 0);
  const totalPages = Math.ceil(totalItems / pageSize);

  const metadata = {
    totalItems,
    totalPages,
    currentPage: page,
    limit: pageSize,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };

  return { products, metadata };
};

// create product
export const createProductQuery = async (productData: CreateProductInput) => {
  let returnedProduct;
  await db.transaction(async (tx) => {
    // insert data into products table
    const [product] = await tx
      .insert(productsTable)
      .values(productData)
      .returning();

    // if there is tags, insert data into product_tags table
    if (productData.tags && productData.tags.length > 0) {
      await tx.insert(productTagsTable).values(
        productData.tags.map((tagId) => ({
          productId: product.id,
          tagId,
        })),
      );
    }
    returnedProduct = product;
  });
  return returnedProduct;
};

// get single product
export const getProductQuery = async (id: string) => {
  const product = await db.query.productsTable.findFirst({
    where: { id },
    with: {
      category: {
        columns: {
          name: true,
        },
      },
      productTags: {
        columns: {
          tagId: false,
          productId: false,
          created_at: false,
          updated_at: false,
        },
        with: {
          tag: {
            columns: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });
  return product;
};

// update product
export const updateProductQuery = async (
  id: string,
  productData: UpdateProductInput,
) => {
  let returnedProduct;
  await db.transaction(async (tx) => {
    const [product] = await tx
      .update(productsTable)
      .set(productData)
      .where(eq(productsTable.id, id))
      .returning();

    if (!product) {
      throw new Error("Product not found");
    }
    if (productData.tags) {
      // delete existing product tags and attach new tags
      await tx
        .delete(productTagsTable)
        .where(eq(productTagsTable.productId, id));
      await tx.insert(productTagsTable).values(
        productData.tags.map((tagId) => ({
          productId: product.id,
          tagId,
        })),
      );
    }
    returnedProduct = product;
  });
  return returnedProduct;
};

// update product visibility
export const updateProductVisibilityQuery = async (
  id: string,
  isVisible: boolean,
) => {
  const [product] = await db
    .update(productsTable)
    .set({ isVisible })
    .where(eq(productsTable.id, id))
    .returning();
  return product;
};
