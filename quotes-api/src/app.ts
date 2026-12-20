// Required External Modules

import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";

import healthRouter from "./routes/health.route.js";
import quoteRouter from "./routes/quote.route.js";
import categoryRouter from "./routes/category.route.js";

import { errorHandler } from "./middlewares/error.middleware.js";

// App Configuration

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Swagger

app.use("/documentation", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes

app.use("/health", healthRouter);
app.use("/quote", quoteRouter);
app.use("/category", categoryRouter);

// Error Handler

app.use(errorHandler);

export default app;
