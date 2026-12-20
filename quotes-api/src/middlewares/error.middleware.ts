import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/http-error.js";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      error: error.message,
    });
  }

  // postgres errors (42P01 / 08006)
  if (typeof error === "object" && error !== null && "code" in error) {
    console.error("Database error:", error);
    return res.status(500).json({
      error: "Database error",
      message: "The database could not complete the request. Please try again later.",
    });
  }

  console.error(error);

  return res.status(500).json({
    error: "Internal Server Error",
    message: "Something went wrong. Please try again later.",
  });
};
