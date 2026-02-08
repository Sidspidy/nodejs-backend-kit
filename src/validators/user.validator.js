import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  phone: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid("ADMIN", "USER", "MANAGER", "SUPPORT").required(),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(50),
  phone: Joi.string().pattern(/^[6-9]\d{9}$/),
  password: Joi.string().min(8),
});
