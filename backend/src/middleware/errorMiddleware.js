import { errorResponse } from "../utils/apiResponse.js";

const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));

    return errorResponse(res, {
      statusCode: 400,
      message: "Database validation failed",
      errors,
    });
  }

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    return errorResponse(res, {
      statusCode: 400,
      message: "Invalid resource identifier",
    });
  }

  // Duplicate MongoDB key
  if (err.code === 11000) {
    return errorResponse(res, {
      statusCode: 409,
      message: "Duplicate value already exists",
    });
  }

  // Invalid JSON
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return errorResponse(res, {
      statusCode: 400,
      message: "Invalid JSON request body",
    });
  }

  return errorResponse(res, {
    statusCode: err.statusCode || 500,
    message:
      err.statusCode && err.statusCode < 500
        ? err.message
        : "Internal server error",
  });
};

export default errorMiddleware;
