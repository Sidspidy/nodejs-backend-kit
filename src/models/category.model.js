import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  description: String,
});

const Category = mongoose.model("Category", categorySchema);
export default Category;
