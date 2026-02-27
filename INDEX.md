# 📚 DevLocker v1 - Índice de Archivos

## 📖 Documentación

| Archivo | Propósito | Para Quién |
|---------|-----------|-----------|
| [README.md](README.md) | Documentación completa de la API | Desarrolladores |
| [QUICK_START.md](QUICK_START.md) | Guía rápida para comenzar | Usuarios nuevos |
| [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md) | Verificación de seguridad | Auditoría |
| [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md) | Ejemplos de todas las peticiones | Testing manual |
| [FILE_STRUCTURE.md](FILE_STRUCTURE.md) | Explicación de estructura | Entendimiento del código |

---

## 🔧 Archivos de Configuración

| Archivo | Propósito |
|---------|-----------|
| `.env.example` | Template de variables de entorno |
| `.env` | Valores actuales (incluir en .gitignore) |
| `.gitignore` | Archivos a ignorar en Git |
| `package.json` | Dependencias y scripts |
| `DevLocker_v1.postman_collection.json` | Colección para Postman |

---

## 💻 Código Fuente

### `/src/config/`
| Archivo | Descripción |
|---------|------------|
| `db.js` | Conexión a MongoDB con Mongoose |

### `/src/models/`
| Archivo | Descripción |
|---------|------------|
| `User.js` | Modelo de usuario con bcrypt |
| `Snippet.js` | Modelo de snippet con referencia a User |

### `/src/middleware/`
| Archivo | Descripción |
|---------|------------|
| `authMiddleware.js` | Verificación de JWT y extracción de usuario |
| `errorMiddleware.js` | Manejo global de errores |
| `asyncHandler.js` | Wrapper para manejo de async/await |

### `/src/controllers/`
| Archivo | Descripción |
|---------|------------|
| `authController.js` | Lógica de registro, login, obtener usuario |
| `snippetController.js` | Lógica CRUD de snippets con privacidad |

### `/src/routes/`
| Archivo | Descripción |
|---------|------------|
| `authRoutes.js` | Rutas de /api/v1/auth |
| `snippetRoutes.js` | Rutas de /api/v1/snippets |

### `/src/`
| Archivo | Descripción |
|---------|------------|
| `server.js` | Aplicación Express principal |

---

## 🎯 Cómo Empezar

### 1️⃣ **Si es tu primer día**
   - Lee [QUICK_START.md](QUICK_START.md) (5 minutos)
   - Instala y ejecuta
   - Prueba con [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)

### 2️⃣ **Si necesitas entender el código**
   - Lee [README.md](README.md) (especialmente "Endpoints")
   - Lee [FILE_STRUCTURE.md](FILE_STRUCTURE.md)
   - Revisa [src/server.js](src/server.js)

### 3️⃣ **Si necesitas verificar seguridad**
   - Lee [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md)
   - Verifica los "Casos de Prueba"
   - Ejecuta la "Prueba de Fuego"

### 4️⃣ **Si necesitas hacer testing**
   - Importa [DevLocker_v1.postman_collection.json](DevLocker_v1.postman_collection.json) en Postman
   - O usa cURL con ejemplos de [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)

---

## 🔍 Localizar Funcionalidades

### Registrar usuario
- Lógica: [authController.js](src/controllers/authController.js) → `register()`
- Ruta: [authRoutes.js](src/routes/authRoutes.js) → `POST /register`

### Crear snippet
- Lógica: [snippetController.js](src/controllers/snippetController.js) → `createSnippet()`
- Ruta: [snippetRoutes.js](src/routes/snippetRoutes.js) → `POST /`
- Modelo: [Snippet.js](src/models/Snippet.js)

### Verificar privacidad
- Lógica: [snippetController.js](src/controllers/snippetController.js) → `updateSnippet()` y `deleteSnippet()`
- Patrón: `if (snippet.user.toString() !== req.user._id.toString()) { throw 403 }`

### Autenticación JWT
- Verificación: [authMiddleware.js](src/middleware/authMiddleware.js)
- Generación: [authController.js](src/controllers/authController.js) → `generateToken()`

### Manejo de errores
- Global: [errorMiddleware.js](src/middleware/errorMiddleware.js)
- Async wrapper: [asyncHandler.js](src/middleware/asyncHandler.js)

---

## 📋 Respuestas del API

### Éxito

```json
{
  "success": true,
  "message": "Descripción de lo que pasó",
  "token": "JWT (si aplica)",
  "user": { /* datos */ },
  "snippet": { /* datos */ },
  "snippets": [ /* array */ ]
}
```

### Error

```json
{
  "success": false,
  "message": "Descripción del error",
  "errors": [ /* si hay validaciones */ ]
}
```

---

## 🧪 Status Codes

| Código | Significado | Cuándo |
|--------|------------|--------|
| 200 | OK | Login, obtener, actualizar |
| 201 | Created | Registrar, crear snippet |
| 400 | Bad Request | Validación fallida |
| 401 | Unauthorized | Token inválido, password incorrecta |
| 403 | Forbidden | Sin permisos para recurso |
| 404 | Not Found | Recurso no existe |
| 500 | Server Error | Error interno |

---

## 🚀 Comandos Rápidos

```bash
# Instalar
npm install

# Desarrollo
npm run dev

# Producción
npm start

# Probar salud de API
curl http://localhost:5000/api/v1/health
```

---

## 📞 Variables de Entorno

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jj
JWT_SECRET=tu_clave_secreta
ENVIRONMENT=development
```

---

## ✅ Verificación

Todo lo siguiente está implementado:

- ✅ Node.js + Express
- ✅ MongoDB + Mongoose
- ✅ JWT autenticación
- ✅ express-validator validaciones
- ✅ asyncHandler manejo de errores
- ✅ errorMiddleware global
- ✅ Privacidad de snippets (MURO)
- ✅ Bcrypt contraseñas
- ✅ Documentación completa
- ✅ Ejemplos de testing

---

## 🎓 Aprender El Código

### Orden recomendado:
1. [server.js](src/server.js) - Punto de entrada
2. [authRoutes.js](src/routes/authRoutes.js) - Rutas públicas
3. [snippetRoutes.js](src/routes/snippetRoutes.js) - Rutas protegidas
4. [authMiddleware.js](src/middleware/authMiddleware.js) - Cómo se protegen rutas
5. [authController.js](src/controllers/authController.js) - Lógica auth
6. [snippetController.js](src/controllers/snippetController.js) - Lógica snippets + privacidad

---

**DevLocker v1 - Sistema Seguro de Snippets** 🔐

¡Todo está listo para comenzar! 🚀
