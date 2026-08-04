import type { NextFunction, Request, Response } from "express";

const checkAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Unauthorized" });
  }

  next();
};

export default checkAdmin;
