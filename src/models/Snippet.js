const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'El snippet debe estar asociado a un usuario'],
    },
    title: {
      type: String,
      required: [true, 'Por favor proporciona un título'],
      minlength: [3, 'El título debe tener al menos 3 caracteres'],
      maxlength: [100, 'El título no puede exceder 100 caracteres'],
    },
    language: {
      type: String,
      required: [true, 'Por favor especifica el lenguaje de programación'],
      enum: [
        'javascript',
        'python',
        'java',
        'cpp',
        'csharp',
        'ruby',
        'go',
        'rust',
        'php',
        'sql',
        'html',
        'css',
        'typescript',
        'kotlin',
        'swift',
        'other',
      ],
    },
    code: {
      type: String,
      required: [true, 'Por favor proporciona el código'],
      minlength: [1, 'El código no puede estar vacío'],
    },
    tags: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      default: '',
      maxlength: [500, 'La descripción no puede exceder 500 caracteres'],
    },
  },
  { timestamps: true }
);

// Índice para búsquedas rápidas por usuario
snippetSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Snippet', snippetSchema);
