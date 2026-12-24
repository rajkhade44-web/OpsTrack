export const successResponse = (
  res,
  { statusCode = 200, message = "Success", data = null, extra = {} },
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    ...extra,
  });
};

export const errorResponse = (
  res,
  { statusCode = 500, message = "Internal server error", errors = null },
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};
