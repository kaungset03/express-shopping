import type { Request, Response } from "express";
import { createOrderService } from "./order.service.ts";

// create customer order
export const createOrder = async (req: Request, res: Response) => {
  const userId = req.user?.sub;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const orderData = req.body;
    const orderNumber = await createOrderService(userId, orderData);
    return res.status(201).json({ message: "Order created", orderNumber });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Sorry, something went wrong." });
  }
};
