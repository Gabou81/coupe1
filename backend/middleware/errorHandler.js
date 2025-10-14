const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Prisma unique constraint error
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: 'A record with this information already exists',
      field: err.meta?.target
    });
  }

  // Prisma foreign key constraint error
  if (err.code === 'P2003') {
    return res.status(400).json({
      error: 'Invalid reference - related record not found'
    });
  }

  // Prisma record not found error
  if (err.code === 'P2025') {
    return res.status(404).json({
      error: 'Record not found'
    });
  }

  // Validation error
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors
    });
  }

  // Default error
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
};

module.exports = errorHandler;