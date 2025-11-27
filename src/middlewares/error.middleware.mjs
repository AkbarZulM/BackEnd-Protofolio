export const notFound = (req, res, next) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.originalUrl} tidak ditemukan`,
  });
};

export const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err);

  const statusCode = err.statusCode || 500;

  const isDev = process.env.NODE_ENV !== "production";

  res.status(statusCode).json({
    status: "error",
    message: err.message || "Terjadi kesalahan pada server",
    ...(isDev && {
      stack: err.stack,
    }),
  });
};
