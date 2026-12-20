import type { Request, Response } from "express";
import * as CategoryService from "../services/category.service.js";

// GET /category
export const findCategories = async (req: Request, res: Response) => {
  const categories = await CategoryService.findCategories();

  return res.status(200).json(categories);
};

// GET /category/:id
export const findCategoryById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.findCategoryById(id);

  return res.status(200).json(category);
};

// POST /category
export const createCategory = async (req: Request, res: Response) => {
  const category = await CategoryService.createCategory(req.body);

  return res.status(201).json(category);
};

// PUT /category/:id
export const updateCategory = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.updateCategory(id, req.body);

  return res.status(200).json(category);
};

// DELETE /category/:id
export const removeCategory = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const category = await CategoryService.removeCategory(id);

  return res.status(200).json(category);
};
