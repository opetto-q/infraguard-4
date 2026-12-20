import { db } from "../config/db.js";
import { DatabaseError } from "../utils/database-error.js";
import { HttpError } from "../utils/http-error.js";

import type { BaseCategory, Category } from "../types/category.interface.js";

// Read all
export const findCategories = async (): Promise<Category[]> => {
  const result = await db.query<Category>(
    "SELECT * FROM categories ORDER BY id"
  );

  return result.rows;
};

// Read by ID
export const findCategoryById = async (id: number): Promise<Category> => {
  const result = await db.query<Category>(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );

  if (!result.rows[0]) {
    throw new HttpError(404, "Category not found");
  }

  return result.rows[0];
};

// Create
export const createCategory = async (
  input: BaseCategory
): Promise<Category> => {
  try {
    const result = await db.query<Category>(
      `INSERT INTO categories (name)
       VALUES ($1)
       RETURNING *`,
      [input.name]
    );

    const category = result.rows[0];

    if (!category) {
      throw new Error("Failed to create category");
    }

    return category;
  } catch (error: unknown) {
    if (DatabaseError(error, "23505")) {
      throw new HttpError(409, "Category already exists");
    }

    throw error;
  }
};

// Update
export const updateCategory = async (
  id: number,
  input: BaseCategory
): Promise<Category> => {
  try {
    const result = await db.query<Category>(
      `UPDATE categories
       SET name = $1
       WHERE id = $2
       RETURNING *`,
      [input.name, id]
    );

    if (!result.rows[0]) {
      throw new HttpError(404, "Category not found");
    }

    return result.rows[0];
  } catch (error: unknown) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (DatabaseError(error, "23505")) {
      throw new HttpError(409, "Category already exists");
    }

    throw error;
  }
};

// Delete
export const removeCategory = async (id: number): Promise<Category> => {
  try {
    const result = await db.query<Category>(
      `DELETE FROM categories
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    const category = result.rows[0];

    if (!category) {
      throw new HttpError(404, "Category not found");
    }

    return category;
  } catch (error: unknown) {
    if (error instanceof HttpError) {
      throw error;
    }

    if (DatabaseError(error, "23503")) {
      throw new HttpError(409, "Cannot delete category because it has quotes");
    }

    throw error;
  }
};
