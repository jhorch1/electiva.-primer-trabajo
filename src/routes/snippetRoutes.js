const express = require('express');
const { body, param } = require('express-validator');
const snippetController = require('../controllers/snippetController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Aplicar autenticación a todas las rutas de snippets
router.use(authMiddleware);

// @route   POST /api/v1/snippets
// @desc    Crear un nuevo snippet
// @access  Private
router.post(
  '/',
  [
    body('title', 'El título es requerido y debe tener al menos 3 caracteres')
      .trim()
      .isLength({ min: 3 }),
    body('language', 'El lenguaje es requerido').notEmpty(),
    body('code', 'El código es requerido y no puede estar vacío').trim().notEmpty(),
    body('tags', 'Los tags deben ser un array').optional().isArray(),
    body('description', 'La descripción no debe exceder 500 caracteres')
      .optional()
      .isLength({ max: 500 }),
  ],
  snippetController.createSnippet
);

// @route   GET /api/v1/snippets
// @desc    Obtener todos los snippets del usuario autenticado
// @access  Private
router.get('/', snippetController.getSnippets);

// @route   GET /api/v1/snippets/search/:language
// @desc    Buscar snippets por lenguaje
// @access  Private
router.get('/search/:language', snippetController.searchByLanguage);

// @route   GET /api/v1/snippets/:id
// @desc    Obtener un snippet por ID
// @access  Private
router.get(
  '/:id',
  [param('id', 'ID inválido').isMongoId()],
  snippetController.getSnippetById
);

// @route   PUT /api/v1/snippets/:id
// @desc    Actualizar un snippet
// @access  Private
router.put(
  '/:id',
  [
    param('id', 'ID inválido').isMongoId(),
    body('title', 'El título debe tener al menos 3 caracteres')
      .optional()
      .trim()
      .isLength({ min: 3 }),
    body('language', 'Lenguaje inválido').optional().notEmpty(),
    body('code', 'El código no puede estar vacío').optional().trim().notEmpty(),
    body('tags', 'Los tags deben ser un array').optional().isArray(),
    body('description', 'La descripción no debe exceder 500 caracteres')
      .optional()
      .isLength({ max: 500 }),
  ],
  snippetController.updateSnippet
);

// @route   DELETE /api/v1/snippets/:id
// @desc    Eliminar un snippet
// @access  Private
router.delete(
  '/:id',
  [param('id', 'ID inválido').isMongoId()],
  snippetController.deleteSnippet
);

module.exports = router;
