import mongoose from "mongoose";
import { Product } from "../models/product.model.js";
import { Category } from "../models/category.model.js";
import { handleError } from "./helpers.js";
// checks the category id sent in the body
// returns an error message, or null if everything is OK
async function checkCategory(categoryId) {
  if (!mongoose.isValidObjectId(categoryId)) return "Invalid category id";
  const category = await Category.findById(categoryId);
  if (!category) return "Category not found";
  return null;
}
// GET /products
export async function getAll(req, res) {
  try {
    const products = await Product.find().populate("category", "name type");
    res.status(200).json(products);
  } catch (err) {
    handleError(err, res);
  }
}
// GET /products/:id
export async function getOne(req, res) {
  try {
    const product = await Product.findById(req.params.id).populate(
      "category",
      "name type"
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    handleError(err, res);
  }
}

// POST /products
export async function create(req, res) {
  try {
    const { name, price, stock, status, category } = req.body;
    if (category !== undefined) {
      const problem = await checkCategory(category);
      if (problem === "Invalid category id")
        return res.status(400).json({ message: problem });
      if (problem) return res.status(404).json({ message: problem });
    }
    const product = await Product.create({
      name,
      price,
      stock,
      status,
      category,
    });
    res.status(201).json(product);
  } catch (err) {
    handleError(err, res);
  }
}
// PUT /products/:id
export async function update(req, res) {
  try {
    // take ONLY the allowed fields that were actually sent
    const updates = {};
    ["name", "price", "stock", "status", "category"].forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    if (updates.category !== undefined) {
      const problem = await checkCategory(updates.category);
      if (problem === "Invalid category id")
        return res.status(400).json({ message: problem });
      if (problem) return res.status(404).json({ message: problem });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    handleError(err, res);
  }
}
// DELETE /products/:id
export async function remove(req, res) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted", data: product });
  } catch (err) {
    handleError(err, res);
  }
}
