import User from "../../models/user.model.js";
import { createCrudController } from "../shared/crud.controller.js";
import { hashPassword } from "../../utils/crypto.utils.js";
import { Response } from "../../utils/response.js";

const crud = createCrudController(User);

export const list = crud.list;
export const detail = crud.detail;
export const remove = crud.remove;

export const create = async (req, res) => {
  try {
    if (req.body.password) {
      req.body.password = await hashPassword(req.body.password);
    }
    const data = await User.create(req.body);
    return Response.success(res, "User created successfully", data, 201);
  } catch (err) {
    return Response.serverError(res, err);
  }
};

export const update = async (req, res) => {
  try {
    if (req.body.password) {
      req.body.password = await hashPassword(req.body.password);
    }
    const data = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!data) return Response.error(res, "User not found", 404);
    return Response.success(res, "User updated successfully", data);
  } catch (err) {
    return Response.serverError(res, err);
  }
};

export const blockUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBlocked: true },
      { new: true }
    );
    return Response.success(res, { user });
  } catch (err) {
    return Response.serverError(res, err);
  }
};

// Deprecated alias for backward compatibility if needed, though route uses 'list'
export const listUsers = list;
