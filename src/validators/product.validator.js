import Joi from "joi";

export const createProductSchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
  description: Joi.string().allow("", null),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0).required(),
  productWeight: Joi.number().positive().required(),
  category: Joi.string().required(),
  images: Joi.array().items(Joi.string()).default([]),
});

export const updateProductSchema = Joi.object({
  name: Joi.string(),
  slug: Joi.string(),
  description: Joi.string().allow("", null),
  price: Joi.number().positive(),
  stock: Joi.number().integer().min(0),
  productWeight: Joi.number().positive(),
  category: Joi.string(),
  images: Joi.array().items(Joi.string()),
});
