const { validationResult } = require('express-validator');
const asyncHandler = require('../middleware/asyncHandler');
const Snippet = require('../models/Snippet');
const User = require('../models/User');

// @route   POST /api/v1/snippets
// @desc    Crear un nuevo snippet
// @access  Private
exports.createSnippet = asyncHandler(async (req, res) => {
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

  const { title, language, code, tags, description } = req.body;

  // IMPORTANTE: El usuario siempre viene de req.user._id
  // NUNCA se toma del body para proteger la privacidad
  const snippet = await Snippet.create({
    user: req.user._id,
    title,
    language,
    code,
    tags: tags || [],
    description: description || '',
  });

  await snippet.populate('user', 'name email');

  res.status(201).json({
    success: true,
    message: 'Snippet creado correctamente',
    snippet,
  });
});

// @route   GET /api/v1/snippets
// @desc    Obtener todos los snippets del usuario autenticado
// @access  Private
exports.getSnippets = asyncHandler(async (req, res) => {
  // MURO DE PRIVACIDAD: Solo obtener snippets del usuario autenticado
  const snippets = await Snippet.find({ user: req.user._id })
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: snippets.length,
    snippets,
  });
});

// @route   GET /api/v1/snippets/:id
// @desc    Obtener un snippet por ID
// @access  Private
exports.getSnippetById = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id).populate('user', 'name email');

  if (!snippet) {
    const error = new Error('Snippet no encontrado');
    error.statusCode = 404;
    throw error;
  }

  // MURO DE PRIVACIDAD: Verificar que el snippet pertenece al usuario autenticado
  if (snippet.user._id.toString() !== req.user._id.toString()) {
    const error = new Error('No autorizado para acceder a este snippet');
    error.statusCode = 403;
    throw error;
  }

  res.status(200).json({
    success: true,
    snippet,
  });
});

// @route   PUT /api/v1/snippets/:id
// @desc    Actualizar un snippet
// @access  Private
exports.updateSnippet = asyncHandler(async (req, res) => {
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

  // Paso 1: Buscar snippet
  let snippet = await Snippet.findById(req.params.id);

  if (!snippet) {
    const error = new Error('Snippet no encontrado');
    error.statusCode = 404;
    throw error;
  }

  // Paso 2 & 3: MURO DE PRIVACIDAD - Verificar propiedad
  if (snippet.user.toString() !== req.user._id.toString()) {
    const error = new Error('No autorizado para editar este snippet');
    error.statusCode = 403;
    throw error;
  }

  // Actualizar solo si pertenece al usuario
  const { title, language, code, tags, description } = req.body;

  if (title) snippet.title = title;
  if (language) snippet.language = language;
  if (code) snippet.code = code;
  if (tags) snippet.tags = tags;
  if (description !== undefined) snippet.description = description;

  await snippet.save();
  await snippet.populate('user', 'name email');

  res.status(200).json({
    success: true,
    message: 'Snippet actualizado correctamente',
    snippet,
  });
});

// @route   DELETE /api/v1/snippets/:id
// @desc    Eliminar un snippet
// @access  Private
exports.deleteSnippet = asyncHandler(async (req, res) => {
  // Paso 1: Buscar snippet
  const snippet = await Snippet.findById(req.params.id);

  if (!snippet) {
    const error = new Error('Snippet no encontrado');
    error.statusCode = 404;
    throw error;
  }

  // Paso 2 & 3: MURO DE PRIVACIDAD - Verificar propiedad
  if (snippet.user.toString() !== req.user._id.toString()) {
    const error = new Error('No autorizado para eliminar este snippet');
    error.statusCode = 403;
    throw error;
  }

  // Eliminar solo si pertenece al usuario
  await Snippet.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Snippet eliminado correctamente',
  });
});

// @route   GET /api/v1/snippets/search/:language
// @desc    Buscar snippets por lenguaje
// @access  Private
exports.searchByLanguage = asyncHandler(async (req, res) => {
  const { language } = req.params;

  // MURO DE PRIVACIDAD: Solo buscar en snippets del usuario autenticado
  const snippets = await Snippet.find({
    user: req.user._id,
    language: language.toLowerCase(),
  })
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: snippets.length,
    snippets,
  });
});
