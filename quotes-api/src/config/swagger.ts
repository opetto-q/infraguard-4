import swaggerJsdoc from "swagger-jsdoc";
import path from "node:path";
import { fileURLToPath } from "node:url";

const routesDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../routes"
);
const routeExtension = import.meta.url.endsWith(".ts") ? "ts" : "js";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Quotes API",
      version: "1.0.0",
      description: "REST API for managing quotes and categories.",
    },
    servers: [{ url: "http://localhost:5000", description: "Local API" }],
    tags: [
      { name: "Health", description: "API health check" },
      { name: "Quote", description: "Quote management" },
      { name: "Category", description: "Category management" },
    ],
    components: {
      schemas: {
        Quote: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            quote: { type: "string", example: "Keep moving forward." },
            author: { type: "string", example: "Walt Disney" },
            categoryId: { type: "integer", example: 1 },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Hope" },
          },
        },
      },
    },
  },
  apis: [
    path.join(routesDirectory, `*.${routeExtension}`).replaceAll("\\", "/"),
  ],
};

export const swaggerSpec = swaggerJsdoc(options);
