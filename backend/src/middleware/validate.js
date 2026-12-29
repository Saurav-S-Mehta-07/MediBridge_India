import { AppError } from '../utils/AppError.js'

export function validate(schemas) {
  return (req, res, next) => {
    for (const [source, schema] of Object.entries(schemas)) {
      const result = schema.safeParse(req[source])
      if (!result.success) {
        const details = result.error.issues.map(({ path, message }) => ({ path, message }))
        return next(new AppError(400, 'Request validation failed', 'VALIDATION_ERROR', details))
      }
      if (source === 'query') req.validatedQuery = result.data
      else req[source] = result.data
    }
    next()
  }
}
