export const Response = {
  success: (res, data = {}, message = "Success", code = 200) => {
    return res.status(code).json({
      success: true,
      message,
      data,
    });
  },

  error: (res, message = "Bad Request", code = 400) => {
    return res.status(code).json({
      success: false,
      message,
    });
  },

  serverError: (res, error) => {
    console.error("❌ Internal Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error?.message || error,
    });
  },
};
