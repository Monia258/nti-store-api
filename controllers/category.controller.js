import { Category } from
"../models/category.model.js";
import { handleError } from "./helpers.js";
// GET /categories
export async function getAllCategories(req, res) {
try {
const categories = await Category.find();
res.status(200).json(categories);
} catch (err) {
handleError(err, res);
}
}
// GET /categories/:id
export async function getOneCategory(req, res) {
try {
const category = await
Category.findById(req.params.id);
if (!category) {
return res.status(404).json({ message:
"Category not found" });
}
res.status(200).json(category);
} catch (err) {
handleError(err, res);
}
}
// POST /categories
export async function createCategory(req, res) {
try {
const { name, type, description } = req.body;
const category = await Category.create({ name,
type, description });
res.status(201).json(category);
} catch (err) {
handleError(err, res);
}
}
