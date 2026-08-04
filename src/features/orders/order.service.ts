import { getOrderNumber } from "../../utils/utils.ts";
import { createOrderQuery } from "./order.repository.ts";
import type { CreateOrderInput } from "./order.schema.ts";

export const createOrderService = async (
  userId: string,
  orderData: CreateOrderInput,
) => {

// Validate products exist
// Check stock
// Calculate total
// Generate order number
// Create order
// Create order_items
// Decrease stock
// Commit transaction
  const orderNumber = await getOrderNumber();
  await createOrderQuery(userId, orderNumber, orderData);
  return orderNumber;
};
