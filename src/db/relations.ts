import { defineRelations } from "drizzle-orm";
import {
  authAccountsTable,
  categoriesTable,
  productTagsTable,
  productsTable,
  refreshTokensTable,
  tagsTable,
  usersTable,
} from "./schema.ts";

const relations = defineRelations(
  {
    authAccountsTable,
    categoriesTable,
    productTagsTable,
    productsTable,
    tagsTable,
    usersTable,
    refreshTokensTable,
  },
  (r) => ({
    productsTable: {
      category: r.one.categoriesTable({
        from: r.productsTable.categoryId,
        to: r.categoriesTable.id,
      }),
      productTags: r.many.productTagsTable({
        from: r.productsTable.id,
        to: r.productTagsTable.productId,
      }),
    },

    categoriesTable: {
      products: r.many.productsTable({
        from: r.categoriesTable.id,
        to: r.productsTable.categoryId,
      }),
    },

    productTagsTable: {
      product: r.one.productsTable({
        from: r.productTagsTable.productId,
        to: r.productsTable.id,
      }),
      tag: r.one.tagsTable({
        from: r.productTagsTable.tagId,
        to: r.tagsTable.id,
      }),
    },

    tagsTable: {
      productTags: r.many.productTagsTable({
        from: r.tagsTable.id,
        to: r.productTagsTable.tagId,
      }),
    },

    usersTable: {
      authAccounts: r.one.authAccountsTable({
        from: r.usersTable.id,
        to: r.authAccountsTable.userId,
      }),
      refreshTokens: r.many.refreshTokensTable({
        from: r.usersTable.id,
        to: r.refreshTokensTable.userId,
      }),
    },

    refreshTokensTable: {
      user: r.one.usersTable({
        from: r.refreshTokensTable.userId,
        to: r.usersTable.id,
      }),
    },

    authAccountsTable: {
      user: r.one.usersTable({
        from: r.authAccountsTable.userId,
        to: r.usersTable.id,
      }),
    },
  }),
);

export default relations;
