import { Router } from "express";
import * as HealthController from "../controllers/health.controller.js";

const router: Router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Health check endpoint
 *     responses:
 *       200:
 *         description: API is running
 */
router.get("/", HealthController.check);

export default router;
