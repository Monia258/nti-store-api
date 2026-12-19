import express from "express";
import {
  getAll,
  getOne,
  create,
  update,
  remove,
} from "../controllers/product.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";
const router = express.Router();
router.get("/", getAll);
router.get("/:id", validateId, getOne);
router.post("/", create);
router.put("/:id", validateId, update);
router.delete("/:id", validateId, remove);
export default router;
