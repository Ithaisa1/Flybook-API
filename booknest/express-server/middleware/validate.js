/**
 * Middleware de validación (equivalente a NestJS Pipes + DTOs)
 * Comprueba que los campos obligatorios existen y tienen el tipo correcto.
 */

function validateFields(requiredFields) {
  return (req, res, next) => {
    for (const field of requiredFields) {
      const val = req.body[field.name];
      if (val === undefined || val === null || val === '') {
        return res.status(400).json({
          statusCode: 400,
          message: `El campo '${field.name}' es obligatorio`,
          error: 'Bad Request',
        });
      }
      if (field.type === 'number' && isNaN(Number(val))) {
        return res.status(400).json({
          statusCode: 400,
          message: `El campo '${field.name}' debe ser un número`,
          error: 'Bad Request',
        });
      }
    }
    next();
  };
}

function parseParam(paramName) {
  return (req, res, next) => {
    const parsed = Number(req.params[paramName]);
    if (isNaN(parsed)) {
      return res.status(400).json({
        statusCode: 400,
        message: `Parámetro '${paramName}' inválido`,
        error: 'Bad Request',
      });
    }
    req.params[paramName] = parsed;
    next();
  };
}

module.exports = { validateFields, parseParam };
