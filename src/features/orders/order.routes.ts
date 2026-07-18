// get all orders
// create order
// get order by id
// update order by id
import express from "express";

const orderRouter = express.Router();

orderRouter.get("/", (req, res) => {
  res.send("Get all orders");
});

orderRouter.post("/", (req, res) => {
  res.send("Create order");
});

orderRouter.get("/:id", (req, res) => {
  res.send(`Get order by id: ${req.params.id}`);
});

orderRouter.put("/:id", (req, res) => {
  res.send(`Update order by id: ${req.params.id}`);
});

export default orderRouter;
