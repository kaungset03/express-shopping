// get all orders
// create order
// get order by id
// update order by id
import express from "express";
import { createOrder } from "./order.controller.ts";
import { validateBody } from "../../middlewares/validate.ts";
import { createOrderInput } from "./order.schema.ts";
import authenticate from "../../middlewares/authenticate.ts";

const orderRouter = express.Router();

orderRouter.get("/", (req, res) => {
  res.send("Get all orders");
});

// customer creating order
orderRouter.post(
  "/",
  authenticate,
  validateBody(createOrderInput),
  createOrder,
);

orderRouter.get("/:id", (req, res) => {
  res.send(`Get order by id: ${req.params.id}`);
});

orderRouter.put("/:id", (req, res) => {
  res.send(`Update order by id: ${req.params.id}`);
});

export default orderRouter;
