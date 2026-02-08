import { Customer } from "../../models/customer.model.js";
import { createCrudController } from "../shared/crud.controller.js";

const lookupStages = [
  {
    from: "addresses",
    localField: "_id",
    foreignField: "customerId",
    as: "addresses",
  },
];

export const adminCustomerController = createCrudController(Customer, {
  lookupStages,
});
