import {
  createTagQuery,
  deleteTagQuery,
  getAllTagsQuery,
  getTagQuery,
  updateTagQuery,
} from "./tag.repository.ts";

export const getAllTagsService = async () => {
  const tags = await getAllTagsQuery();
  return tags;
};

export const createTagService = async (name: string) => {
  const tag = await createTagQuery(name);
  return tag;
};

export const getTagService = async (id: string) => {
  const tag = await getTagQuery(id);
  return tag;
};

export const updateTagService = async (id: string, name: string) => {
  const tag = await updateTagQuery(id, name);
  return tag;
};

export const deleteTagService = async (id: string) => {
  const tag = await deleteTagQuery(id);
  return tag;
};
