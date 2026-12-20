import type { Request, Response } from "express";
import { db } from "../config/db.js";

// GET /health
export const check = async (req: Request, res: Response) => {
  await db.query("SELECT 1");

  return res.status(200).json({
    status: "ok",
    database: "connected",
  });
};
