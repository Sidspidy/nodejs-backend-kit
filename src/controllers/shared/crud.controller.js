import mongoose from "mongoose";
import { Response } from "../../utils/response.js";
import { HTTP_STATUS } from "../../constants/httpStatus.js";
import { MESSAGES } from "../../constants/messages.js";
import { APIFeatures } from "../../helpers/apiFeatures.js";

// Convert lookup definitions to $lookup stages
const buildLookupStages = (lookups = []) =>
  lookups.map((lk) => ({
    $lookup: {
      from: lk.from,
      localField: lk.localField,
      foreignField: lk.foreignField,
      as: lk.as,
    },
  }));

export const createCrudController = (Model, options = {}) => {
  const {
    populateFields = [],
    lookupStages = [],
    addFieldsStages = [],
    projectStages = [],
    searchKeys = [],
    type = "GENERAL",
  } = options;

  const msg = MESSAGES[type] || MESSAGES.GENERAL;

  return {
    create: async (req, res) => {
      try {
        const data = await Model.create(req.body);
        return Response.success(res, data, msg.CREATED, HTTP_STATUS.CREATED);
      } catch (err) {
        return Response.serverError(res, err);
      }
    },

    list: async (req, res) => {
      try {
        const usePagination = req.query.paginate !== "false";

        if (
          lookupStages.length ||
          addFieldsStages.length ||
          projectStages.length
        ) {
          const features = new APIFeatures({}, req.query).filter();
          const match = features.query;

          const pipeline = [
            { $match: match },
            ...buildLookupStages(lookupStages),
            ...addFieldsStages,
            ...projectStages,
            { $sort: { createdAt: -1 } },
          ];

          if (usePagination) {
            const page = parseInt(req.query.page || "1");
            const limit = parseInt(req.query.limit || "10");
            const skip = (page - 1) * limit;
            pipeline.push({ $skip: skip }, { $limit: limit });
          }

          const data = await Model.aggregate(pipeline);
          return Response.success(res, data, msg.SUCCESS, HTTP_STATUS.OK);
        } else {
          const features = new APIFeatures(Model.find(), req.query)
            .filter()
            .sort()
            .limitFields();

          if (searchKeys.length) {
            features.searchByKeys(searchKeys); // <-- added below
          }

          if (usePagination) features.paginate();

          if (populateFields.length) {
            populateFields.forEach((field) => {
              features.query = features.query.populate(field);
            });
          }

          const data = await features.query;
          return Response.success(res, data, msg.SUCCESS, HTTP_STATUS.OK);
        }
      } catch (err) {
        return Response.serverError(res, err);
      }
    },

    detail: async (req, res) => {
      try {
        const id = new mongoose.Types.ObjectId(req.params.id);

        const pipeline = [
          { $match: { _id: id } },
          ...buildLookupStages(lookupStages),
          ...addFieldsStages,
          ...projectStages,
        ];

        const data = await Model.aggregate(pipeline);
        if (!data.length)
          return Response.error(res, msg.NOT_FOUND, HTTP_STATUS.NOT_FOUND);

        return Response.success(res, data[0], msg.SUCCESS, HTTP_STATUS.OK);
      } catch (err) {
        return Response.serverError(res, err);
      }
    },

    update: async (req, res) => {
      try {
        const data = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
        });

        if (!data)
          return Response.error(res, msg.NOT_FOUND, HTTP_STATUS.NOT_FOUND);

        return Response.success(res, data, msg.UPDATED, HTTP_STATUS.OK);
      } catch (err) {
        return Response.serverError(res, err);
      }
    },

    remove: async (req, res) => {
      try {
        const data = await Model.findByIdAndDelete(req.params.id);
        if (!data)
          return Response.error(res, msg.NOT_FOUND, HTTP_STATUS.NOT_FOUND);

        return Response.success(res, data, msg.DELETED, HTTP_STATUS.OK);
      } catch (err) {
        return Response.serverError(res, err);
      }
    },
  };
};
