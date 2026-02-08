import { createCrudController } from "../shared/crud.controller.js";
import ProductModel from "../../models/product.model.js";

export const productController = createCrudController(ProductModel, {
  populateFields: ["category"],
  searchKeys: ["name", "description", "tags"],
  lookupStages: [
    {
      from: "categories",
      localField: "categoryId",
      foreignField: "_id",
      as: "category",
    },
  ],
  addFieldsStages: [
    { $addFields: { categoryName: { $arrayElemAt: ["$category.name", 0] } } },
  ],
  projectStages: [{ $project: { name: 1, categoryName: 1, price: 1 } }],
  type: "PRODUCT",
});
