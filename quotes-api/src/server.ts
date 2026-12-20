// Required External Modules

import app from "./app.js";
import { env } from "./config/env.js";
import { db } from "./config/db.js";

// Server Activation

const startServer = async () => {
  try {
    await db.query("SELECT 1");

    console.log("Database connected successfully");

    app.listen(env.PORT, () => {
      console.log(`Server running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
