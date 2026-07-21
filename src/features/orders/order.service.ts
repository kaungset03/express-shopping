import { getOrderNumber } from "../../utils/utils.ts";
import { createOrderQuery } from "./order.repository.ts";
import type { CreateOrderInput } from "./order.schema.ts";

export const createOrderService = async (
  userId: string,
  orderData: CreateOrderInput,
) => {
  const orderNumber = await getOrderNumber();
  await createOrderQuery(userId, orderNumber, orderData);
  return orderNumber;
};
