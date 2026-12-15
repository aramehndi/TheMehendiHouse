function errorHandler(err, _req, res, _next) {
  console.error(err.stack || err);
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : err.message,
  });
}

module.exports = errorHandler;
