import mongoose from "mongoose";
const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name isrequired"],
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Category type isrequired"],
      enum: {
        values: ["electronics", "fashion", "home", "books"],
        message: "Type must be electronics, fashion, home or books",
      },
    },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);
export const Category = mongoose.model("Category", categorySchema);
