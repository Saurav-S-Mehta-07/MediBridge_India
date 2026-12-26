import { AppError } from '../utils/AppError.js'

export function notFound(req, res, next) {
  next(new AppError(404, 'Route not found', 'ROUTE_NOT_FOUND'))
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  let status = error.status || 500
  let code = error.code || 'INTERNAL_ERROR'
  let message = status < 500 ? error.message : 'An unexpected server error occurred'
  let details = error.details

  if (error.name === 'ValidationError') {
    status = 400
    code = 'VALIDATION_ERROR'
    message = 'Record validation failed'
    details = Object.values(error.errors).map((item) => ({ field: item.path, message: item.message }))
  } else if (error.name === 'CastError') {
    status = 400
    code = 'INVALID_IDENTIFIER'
    message = 'A request identifier is invalid'
  } else if (error.code === 11000) {
    status = 409
    code = 'DUPLICATE_RECORD'
    message = 'A record with that value already exists'
  } else if (error.name === 'MulterError') {
    status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400
    code = error.code || 'UPLOAD_INVALID'
    message = error.code === 'LIMIT_FILE_SIZE' ? 'Uploaded file exceeds the size limit' : 'File upload was rejected'
  } else if (error instanceof SyntaxError && 'body' in error) {
    status = 400
    code = 'INVALID_JSON'
    message = 'Request body must be valid JSON'
  }

  if (status >= 500) {
    console.error('Unhandled API error', {
      requestId: req.id,
      name: error.name,
      message: error.message,
    })
  }

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
      ...(req.id ? { requestId: req.id } : {}),
    },
  })
}
