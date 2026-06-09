const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || '服务器内部错误';

  console.error(`[Error] ${status}: ${message}`);

  res.status(status).json({
    success: false,
    status,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
