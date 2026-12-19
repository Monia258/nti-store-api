import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use(notFound);
app.use(errorHandler);
async function startServer() {
  try {
    await connectDB(); // 1) connect to MongoDB first
    app.listen(PORT, () => {
      // 2) then start the server
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Could not start:", err.message);
    process.exit(1);
  }
}
startServer();
