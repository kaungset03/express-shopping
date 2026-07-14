import express from "express";
const userRouter = express.Router();

// GET /users
userRouter.get("/", (req, res) => {
  res.send("Displaying all users (ES Module style)");
});

// GET /users/:id
userRouter.get("/:id", (req, res) => {
  res.send(`Displaying user details for ID: ${req.params.id}`);
});

// POST /users
userRouter.post("/", (req, res) => {
  res.send("Creating a new user account");
});

export default userRouter;
