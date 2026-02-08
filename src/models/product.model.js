import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    slug: { type: String, unique: true },
    description: String,
    price: Number,
    stock: Number,
    productWeight: Number, // default unit: gm
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    images: [String],
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
