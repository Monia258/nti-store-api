import express from "express";
import {
getAllCategories,
getOneCategory,
createCategory,
} from "../controllers/category.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";
const router = express.Router();
router.get("/", getAllCategories);
router.get("/:id", validateId, getOneCategory);
router.post("/", createCategory);
export default router;