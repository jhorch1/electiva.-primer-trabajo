const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const asyncHandler = require('../middleware/asyncHandler');
const User = require('../models/User');

// Generar JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// @route   POST /api/v1/auth/register
// @desc    Registrar nuevo usuario
// @access  Public
exports.register = asyncHandler(async (req, res) => {
  // Validar errores de express-validator
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Errores de validación',
      errors: errors.array().map((e) => ({
        field: e.param,
        message: e.msg,
      })),
    });
  }

  const { name, email, password } = req.body;

  // Verificar si el usuario ya existe
  const userExists = await User.findOne({ email });
  if (userExists) {
    const error = new Error('El email ya está registrado');
    error.statusCode = 400;
    throw error;
  }

  // Crear nuevo usuario
  const user = await User.create({
    name,
    email,
    password,
  });

  // Seleccionar campos para la respuesta
  const userResponse = {
    _id: user._id,
    name: user.name,
    email: user.email,
  };

  // Generar token
  const token = generateToken(user._id);

  res.status(201).json({
    success: true,
    message: 'Usuario registrado correctamente',
    token,
    user: userResponse,
  });
});

// @route   POST /api/v1/auth/login
// @desc    Iniciar sesión
// @access  Public
exports.login = asyncHandler(async (req, res) => {
  // Validar errores de express-validator
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Errores de validación',
      errors: errors.array().map((e) => ({
        field: e.param,
        message: e.msg,
      })),
    });
  }

  const { email, password } = req.body;

  // Buscar usuario e incluir password (select: false por defecto)
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    const error = new Error('Email o contraseña incorrectos');
    error.statusCode = 401;
    throw error;
  }

  // Verificar contraseña
  const isPasswordCorrect = await user.matchPassword(password);

  if (!isPasswordCorrect) {
    const error = new Error('Email o contraseña incorrectos');
    error.statusCode = 401;
    throw error;
  }

  // Seleccionar campos para la respuesta
  const userResponse = {
    _id: user._id,
    name: user.name,
    email: user.email,
  };

  // Generar token
  const token = generateToken(user._id);

  res.status(200).json({
    success: true,
    message: 'Login exitoso',
    token,
    user: userResponse,
  });
});

// @route   GET /api/v1/auth/me
// @desc    Obtener información del usuario autenticado
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  const user = {
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  };

  res.status(200).json({
    success: true,
    user,
  });
});
