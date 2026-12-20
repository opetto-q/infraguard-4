import type { Category, BaseCategory } from "../types/category.interface.js";

const API_URL = "/api/category";

// Read all
export const findCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_URL}/all`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};

// Read by ID
export const findCategoryById = async (id: number): Promise<Category> => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch category");
  }

  return response.json();
};

// Create
export const createCategory = async (
  input: BaseCategory
): Promise<Category> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Failed to create category");
  }

  return response.json();
};

// Update
export const updateCategory = async (
  id: number,
  input: BaseCategory
): Promise<Category> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Failed to update category");
  }

  return response.json();
};

// Delete
export const removeCategory = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete category");
  }
};
