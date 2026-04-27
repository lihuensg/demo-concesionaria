const { ZodError } = require('zod');

function errorMiddleware(error, req, res, next) {
  console.error(error);

  if (error instanceof ZodError) {
    const errors = error.errors.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    return res.status(400).json({
      message: 'Validation error',
      errors,
    });
  }

  const statusCode = error.statusCode || 500;

  return res.status(statusCode).json({
    message: error.message || 'Internal server error',
  });
}

module.exports = errorMiddleware;