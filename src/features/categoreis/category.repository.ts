import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import { categoriesTable } from "../../db/schema.ts";

export const getAllCategoriesQuery = async () => {
  const categories = await db.select().from(categoriesTable);
  return categories;
};

// create
export const createCategoryQuery = async (name: string) => {
  const [category] = await db
    .insert(categoriesTable)
    .values({ name })
    .returning();
  return category;
};

// get
export const getCategoryQuery = async (id: string) => {
  const [category] = await db
    .select()
    .from(categoriesTable)
    .where(eq(categoriesTable.id, id));
  return category;
};

// update
export const updateCategoryQuery = async (id: string, name: string) => {
  const [category] = await db
    .update(categoriesTable)
    .set({ name })
    .where(eq(categoriesTable.id, id))
    .returning();
  return category;
};

// delete
export const deleteCategoryQuery = async (id: string) => {
  const [category] = await db
    .delete(categoriesTable)
    .where(eq(categoriesTable.id, id))
    .returning();
  return category;
};
