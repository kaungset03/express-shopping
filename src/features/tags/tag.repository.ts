import { eq } from "drizzle-orm";
import { db } from "../../db/database.ts";
import { tagsTable } from "../../db/schema.ts";

export const getAllTagsQuery = async () => {
  const tags = await db.select().from(tagsTable);
  return tags;
};

export const createTagQuery = async (name: string) => {
  const [tag] = await db.insert(tagsTable).values({ name }).returning();
  return tag;
};

export const getTagQuery = async (id: string) => {
  const [tag] = await db.select().from(tagsTable).where(eq(tagsTable.id, id));
  return tag;
};

export const updateTagQuery = async (id: string, name: string) => {
  const [tag] = await db
    .update(tagsTable)
    .set({ name })
    .where(eq(tagsTable.id, id))
    .returning();
  return tag;
};

export const deleteTagQuery = async (id: string) => {
  const [tag] = await db.delete(tagsTable).where(eq(tagsTable.id, id)).returning();
  return tag;
};
