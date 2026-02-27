const jwt = require('jsonwebtoken');
const asyncHandler = require('./asyncHandler');
const User = require('../models/User');

// Middleware de autenticación
const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;

  // Obtener token del header Authorization
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Validar que el token exista
  if (!token) {
    const error = new Error('No autorizado - Token no encontrado');
    error.statusCode = 401;
    throw error;
  }

  try {
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Obtener usuario
    const user = await User.findById(decoded.id);

    if (!user) {
      const error = new Error('Usuario no encontrado');
      error.statusCode = 401;
      throw error;
    }

    // Agregar usuario al objeto req
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      error.message = 'Token inválido';
      error.statusCode = 401;
    }
    throw error;
  }
});

module.exports = authMiddleware;
