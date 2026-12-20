import { Router } from "express";
import * as CategoryController from "../controllers/category.controller.js";

const router: Router = Router();

/** @swagger
 * tags:
 *   name: Category
 *   description: Browse and manage quote categories
 */

/** @swagger
 * /category/all:
 *   get:
 *     tags: [Category]
 *     summary: Get all categories
 *     responses:
 *       200:
 *         description: List of categories
 */
router.get("/all", CategoryController.findCategories);

/** @swagger
 * /category/{id}:
 *   get:
 *     tags: [Category]
 *     summary: Get a category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: The requested category
 *       404:
 *         description: Category not found
 */
router.get("/:id", CategoryController.findCategoryById);

/** @swagger
 * /category:
 *   post:
 *     tags: [Category]
 *     summary: Create a category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: Inspiration }
 *     responses:
 *       201:
 *         description: Category created
 *       409:
 *         description: Category already exists
 */
router.post("/", CategoryController.createCategory);

/** @swagger
 * /category/{id}:
 *   put:
 *     tags: [Category]
 *     summary: Update a category
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string }
 *     responses:
 *       200:
 *         description: Category updated
 */
router.put("/:id", CategoryController.updateCategory);

/** @swagger
 * /category/{id}:
 *   delete:
 *     tags: [Category]
 *     summary: Delete a category
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Deleted category
 *       409:
 *         description: Category still has quotes
 */
router.delete("/:id", CategoryController.removeCategory);

export default router;
