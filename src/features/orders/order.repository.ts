import type { PgAsyncTransaction } from "drizzle-orm/pg-core";
import type { CreateOrderInput } from "./order.schema.ts";
import type { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { ordersTable } from "../../db/schema.ts";

// create order
export const createOrderQuery = (orderData: CreateOrderInput) => {
  // insert data into orders table
  // insert data into order_products table
};

// get order by id
// update order
// delete order

const insertOrderQuery = async (
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  orderData: CreateOrderInput,
) => {
  // get user id
  // generate order number
  // calculate total price
  // insert data into orders table
};
