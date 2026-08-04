import type { CreateOrderInput } from "./order.schema.ts";
import { orderItemsTable, ordersTable } from "../../db/schema.ts";
import { db } from "../../db/database.ts";

export const getAllOrdersQuery = async () => {
  const orders = await db.select().from(ordersTable);
  return orders;
};

// // get order details by id
// export const getOrderByIdQuery = async (orderId: string) => {
//   const order = await db
//     .select()
//     .from(ordersTable)
//     .where(ordersTable.id.eq(orderId))
//     .leftJoin(orderItemsTable, orderItemsTable.orderId.eq(ordersTable.id));
//   return order;
// }


// create order
export const createOrderQuery = async (
  userId: string,
  orderNumber: string,
  orderData: CreateOrderInput,
) => {
  await db.transaction(async (tx) => {
    // insert data into orders table
    const order = await tx
      .insert(ordersTable)
      .values({
        orderNumber,
        customerName: orderData.customerName,
        customerPhone: orderData.customerPhone,
        customerAddress: orderData.customerAddress,
        totalAmount: orderData.products.reduce(
          (acc, product) => acc + product.unitPrice * product.quantity,
          0,
        ),
        status: "pending",
        userId: userId,
      })
      .returning();

    await Promise.all(
      orderData.products.map((product) =>
        tx.insert(orderItemsTable).values({
          orderId: order[0].id,
          productId: product.productId,
          quantity: product.quantity,
          unitPrice: product.unitPrice,
          subTotal: product.unitPrice * product.quantity,
        }),
      ),
    );
  });
  return orderNumber;
};

// get order by id
// update order
// delete order
