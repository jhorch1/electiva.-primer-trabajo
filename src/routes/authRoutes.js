const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/v1/auth/register
// @desc    Registrar nuevo usuario
// @access  Public
router.post(
  '/register',
  [
    body('name', 'El nombre es requerido').trim().notEmpty(),
    body('email', 'Por favor proporciona un email válido').isEmail().normalizeEmail(),
    body('password', 'La contraseña debe tener al least 6 caracteres').isLength({ min: 6 }),
  ],
  authController.register
);

// @route   POST /api/v1/auth/login
// @desc    Iniciar sesión
// @access  Public
router.post(
  '/login',
  [
    body('email', 'Por favor proporciona un email válido').isEmail().normalizeEmail(),
    body('password', 'La contraseña es requerida').notEmpty(),
  ],
  authController.login
);

// @route   GET /api/v1/auth/me
// @desc    Obtener información del usuario autenticado
// @access  Private
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;
