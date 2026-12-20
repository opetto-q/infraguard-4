import { Router } from "express";
import * as QuoteController from "../controllers/quote.controller.js";

const router: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Quote
 *   description: Create, browse, and manage quotes
 */

/** @swagger
 * /quote:
 *   get:
 *     tags: [Quote]
 *     summary: Get a random quote
 *     responses:
 *       200:
 *         description: A quote
 */
router.get("/", QuoteController.findRandomQuote);

/** @swagger
 * /quote/all:
 *   get:
 *     tags: [Quote]
 *     summary: Get all quotes
 *     responses:
 *       200:
 *         description: List of quotes
 */
router.get("/all", QuoteController.findQuotes);

/** @swagger
 * /quote/{id}:
 *   get:
 *     tags: [Quote]
 *     summary: Get a quote by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: The requested quote
 *       404:
 *         description: Quote not found
 */
router.get("/:id", QuoteController.findQuoteById);

/** @swagger
 * /quote/category/{categoryId}:
 *   get:
 *     tags: [Quote]
 *     summary: Get quotes in a category
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Quotes in the requested category
 */
router.get("/category/:categoryId", QuoteController.findQuotesByCategory);

/** @swagger
 * /quote:
 *   post:
 *     tags: [Quote]
 *     summary: Create a quote
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [quote, author, categoryId]
 *             properties:
 *               quote: { type: string, example: Make today count. }
 *               author: { type: string, example: Anonymous }
 *               categoryId: { type: integer, example: 1 }
 *     responses:
 *       201:
 *         description: Quote created
 */

router.post("/", QuoteController.createQuote);

/** @swagger
 * /quote/{id}:
 *   put:
 *     tags: [Quote]
 *     summary: Update a quote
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
 *             required: [quote, author, categoryId]
 *             properties:
 *               quote: { type: string }
 *               author: { type: string }
 *               categoryId: { type: integer }
 *     responses:
 *       200:
 *         description: Quote updated
 */
router.put("/:id", QuoteController.updateQuote);

/** @swagger
 * /quote/{id}:
 *   delete:
 *     tags: [Quote]
 *     summary: Delete a quote
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Deleted quote
 */
router.delete("/:id", QuoteController.removeQuote);

export default router;
