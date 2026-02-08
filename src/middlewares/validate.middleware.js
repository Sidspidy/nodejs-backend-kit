import { HTTP_STATUS } from "../constants/httpStatus.js";

export const validate = (schema, property = "body") => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property]);
    if (error) {
      return res
        .status(HTTP_STATUS.BAD_REQUEST)
        .json({ message: error.details[0].message });
    }
    next();
  };
};
