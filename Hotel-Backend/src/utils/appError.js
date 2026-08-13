class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // Indicates an expected error, not a programming bug

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
