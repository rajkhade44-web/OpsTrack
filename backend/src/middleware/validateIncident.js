import { errorResponse } from "../utils/apiResponse.js";

const allowedFields = [
  "title",
  "description",
  "status",
  "severity",
  "category",
  "assignedTo",
  "environment",
];

const requiredFields = ["title", "description", "category"];

const validStatuses = ["OPEN", "IN_PROGRESS", "RESOLVED"];

const validSeverities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

export const validateIncident = (mode = "create") => {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return errorResponse(res, {
        statusCode: 400,
        message: "Request body must be a JSON object",
      });
    }

    const errors = [];

    const unknownFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field),
    );

    if (unknownFields.length > 0) {
      errors.push({
        fields: unknownFields,
        message: "Unknown or unsupported fields",
      });
    }

    if (mode === "create") {
      requiredFields.forEach((field) => {
        if (typeof body[field] !== "string" || !body[field].trim()) {
          errors.push({
            field,
            message: `${field} is required`,
          });
        }
      });
    }

    if (mode === "update" && Object.keys(body).length === 0) {
      errors.push({
        message: "At least one field is required for update",
      });
    }

    for (const field of allowedFields) {
      if (body[field] === undefined) continue;

      if (typeof body[field] !== "string") {
        errors.push({
          field,
          message: `${field} must be a string`,
        });
        continue;
      }

      body[field] = body[field].trim();

      if (!body[field]) {
        errors.push({
          field,
          message: `${field} cannot be empty`,
        });
      }
    }

    if (
      body.status !== undefined &&
      !validStatuses.includes(body.status.toUpperCase())
    ) {
      errors.push({
        field: "status",
        message: `Status must be one of: ${validStatuses.join(", ")}`,
      });
    }

    if (
      body.severity !== undefined &&
      !validSeverities.includes(body.severity.toUpperCase())
    ) {
      errors.push({
        field: "severity",
        message: `Severity must be one of: ${validSeverities.join(", ")}`,
      });
    }

    if (errors.length > 0) {
      return errorResponse(res, {
        statusCode: 400,
        message: "Incident validation failed",
        errors,
      });
    }

    if (body.status) {
      body.status = body.status.toUpperCase();
    }

    if (body.severity) {
      body.severity = body.severity.toUpperCase();
    }

    next();
  };
};
