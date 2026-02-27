# 📁 Estructura de Proyecto DevLocker v1

## Árbol Completo

```
devlocker-v1/
├── src/                          ← Código fuente
│   ├── config/
│   │   └── db.js                ← Conexión MongoDB
│   │
│   ├── models/
│   │   ├── User.js              ← Modelo User + bcrypt
│   │   └── Snippet.js           ← Modelo Snippet + referencia
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js    ← JWT verification + req.user
│   │   ├── errorMiddleware.js   ← Global error handling
│   │   └── asyncHandler.js      ← Async/await wrapper
│   │
│   ├── controllers/
│   │   ├── authController.js    ← Register, Login, GetMe
│   │   └── snippetController.js ← CRUD + Privacy
│   │
│   ├── routes/
│   │   ├── authRoutes.js        ← Auth endpoints
│   │   └── snippetRoutes.js     ← Snippet endpoints
│   │
│   └── server.js                ← Express app principal
│
├── .env                          ← Variables de entorno (NO subir a Git)
├── .env.example                  ← Template de .env
├── .gitignore                    ← Archivos a ignorar
├── package.json                  ← Dependencias
├── package-lock.json             ← Lock de dependencias
│
├── README.md                     ← Documentación completa
├── QUICK_START.md               ← Guía rápida
├── SECURITY_CHECKLIST.md        ← Verificación de seguridad
├── HTTP_EXAMPLES.md             ← Ejemplos de peticiones
├── FILE_STRUCTURE.md            ← Este archivo
├── INDEX.md                     ← Índice de archivos
│
└── DevLocker_v1.postman_collection.json  ← Colección Postman
```

---

## 📝 Descripción Por Carpeta

### `/src/config/`

**Responsabilidad:** Configuración de conexiones externas

#### `db.js`
```javascript
// Conecta a MongoDB usando Mongoose
// Exporta función connectDB()
// Manejable en server.js
```

**Qué contiene:**
- Conexión a MongoDB
- Configuración de Mongoose
- Manejo de errores de conexión

---

### `/src/models/`

**Responsabilidad:** Definición de esquemas de datos

#### `User.js`
```javascript
// Define estructura de usuario en BD
// - name: String
// - email: String (unique)
// - password: String (hasheado)
//
// Métodos:
// - Pre-save: Hash password con bcrypt
// - matchPassword(): Comparar contraseñas
```

**Características:**
- Email único
- Password hasheado automáticamente
- timestamps (createdAt, updatedAt)
- select: false en password

#### `Snippet.js`
```javascript
// Define estructura de snippet
// - user: ObjectId → User (REFERENCIA)
// - title: String (min 3 caracteres)
// - language: String (enum)
// - code: String
// - tags: [String]
// - description: String
//
// Índices:
// - { user: 1, createdAt: -1 } para búsquedas rápidas
```

**Características:**
- Referencia a User por ObjectId
- Validaciones en modelo
- Lenguajes limitados (enum)
- Campos opcionales: tags, description

---

### `/src/middleware/`

**Responsabilidad:** Lógica que se ejecuta en cada petición

#### `authMiddleware.js`
```javascript
// Middleware de autenticación JWT
// 
// Qué hace:
// 1. Busca token en header Authorization
// 2. Verifica token con JWT
// 3. Obtiene usuario de BD
// 4. Agrega req.user al objeto request
// 5. Pasa al siguiente middleware (next)
//
// Si falla:
// - Sin token → 401
// - Token inválido → 401
// - Usuario no existe → 401
```

**Uso:**
```javascript
router.get('/snippets', authMiddleware, snippetController.getSnippets)
```

#### `errorMiddleware.js`
```javascript
// Middleware global de manejo de errores
//
// Maneja:
// - Errores de validación (express-validator)
// - Errores de Mongoose (ValidationError, CastError, Duplicate)
// - Errores de JWT (JsonWebTokenError, TokenExpiredError)
// - Errores personalizados
//
// Responde siempre:
// { success: false, message: "..." }
```

**Características:**
- Debe ser el ÚLTIMO middleware
- Captura todos los errores
- Respuestas JSON consistentes
- Status codes apropiados

#### `asyncHandler.js`
```javascript
// Wrapper para funciones async
//
// Evita escribir try/catch en cada controlador
// 
// Uso:
// const miControlador = asyncHandler(async (req, res) => {
//   // Código async aquí
//   // Los errores se capturan automáticamente
// })
```

**Ventaja:**
- Código más limpio
- Throw errors automáticamente al errorMiddleware

---

### `/src/controllers/`

**Responsabilidad:** Lógica de negocio

#### `authController.js`

```javascript
// register(req, res)
// - Valida datos
// - Crea usuario
// - Genera JWT
// - Responde 201

// login(req, res)
// - Busca usuario
// - Compara contraseña
// - Genera JWT
// - Responde 200

// getMe(req, res)
// - Usa req.user (del authMiddleware)
// - Responde con datos del usuario
// - Responde 200

// generateToken(id)
// - Crea JWT con id de usuario
// - Expira en 7 días
// - Usa JWT_SECRET del .env
```

**Seguridad:**
- Contraseñas hasheadas
- Nunca retorna password en respuesta
- JWT con expiración
- Login requiere email único

#### `snippetController.js`

```javascript
// createSnippet(req, res)
// - Valida datos
// - IMPORTANTE: user = req.user._id (NO del body)
// - Crea snippet
// - Responde 201

// getSnippets(req, res)
// - MURO: Busca solo donde user === req.user._id
// - Responde array de snippets
// - Responde 200

// getSnippetById(req, res)
// - Busca por ID
// - MURO: Verifica que pertenece al usuario
// - Si no pertenece: 403 Forbidden
// - Responde 200 si OK

// updateSnippet(req, res)
// - Valida ID
// - Busca snippet
// - MURO: Verifica propiedad
// - Actualiza
// - Responde 200

// deleteSnippet(req, res)
// - Busca snippet
// - MURO: Verifica propiedad
// - Borra
// - Responde 200

// searchByLanguage(req, res)
// - MURO: Busca solo user === req.user._id
// - Filtra por language
// - Responde array
```

**Patrón de Privacidad:**
```javascript
if (snippet.user.toString() !== req.user._id.toString()) {
  const error = new Error('No autorizado');
  error.statusCode = 403;
  throw error;
}
```

---

### `/src/routes/`

**Responsabilidad:** Definición de endpoints

#### `authRoutes.js`
```javascript
router.post('/register', [validaciones], authController.register);
router.post('/login', [validaciones], authController.login);
router.get('/me', authMiddleware, authController.getMe);
```

**Validaciones:**
- name: requerido
- email: formato válido
- password: mínimo 6 caracteres

#### `snippetRoutes.js`
```javascript
// Todas requieren authMiddleware

router.post('/', [validaciones], createSnippet);
router.get('/', getSnippets);
router.get('/:id', [param validations], getSnippetById);
router.put('/:id', [validaciones], updateSnippet);
router.delete('/:id', [param validations], deleteSnippet);
router.get('/search/:language', searchByLanguage);
```

**Validaciones:**
- title: mínimo 3 caracteres
- language: requerido
- code: no vacío
- tags: array (opcional)
- ID: MongoDB ObjectId válido

---

### `/src/server.js`

**Responsabilidad:** Punto de entrada de la aplicación

```javascript
// 1. Cargar .env con dotenv
// 2. Conectar MongoDB
// 3. Crear aplicación Express
// 4. Middlewares globales
//    - express.json()
//    - cors()
//    - Logging
// 5. Rutas
//    - /api/v1/auth
//    - /api/v1/snippets
// 6. Ruta de salud (/health)
// 7. Ruta 404
// 8. errorMiddleware (ÚLTIMO)
// 9. Iniciar servidor
// 10. Manejo de unhandledRejection
```

---

## 🔄 Flujo de Petición

### 1️⃣ Petición Llega
```
POST /api/v1/snippets
Authorization: Bearer token
{ title: "Mi snippet", ... }
```

### 2️⃣ Express la Enruta
```
→ snippetRoutes.js
→ Valida datos con express-validator
```

### 3️⃣ Middleware de Auth
```
→ authMiddleware
→ Verifica JWT
→ Obtiene usuario
→ Agrega req.user
```

### 4️⃣ Controlador
```
→ snippetController.createSnippet()
→ Usa req.user._id (SIEMPRE)
→ Valida más
→ Crea documento
```

### 5️⃣ Respuesta
```
{ success: true, snippet: {...} }
```

### 6️⃣ Si hay Error
```
→ errorMiddleware captura
→ Formatea respuesta
→ Responde 4xx o 5xx
```

---

## 🛡️ Dónde Está la Privacidad

### En modelo:
- `Snippet.js`: Tiene referencia a `User`

### En middlware:
- `authMiddleware.js`: Obtiene usuario autenticado

### En controladores:
- `snippetController.js`: **MURO**
  ```javascript
  if (snippet.user.toString() !== req.user._id.toString()) {
    throw 403;
  }
  ```

### En rutas:
- `snippetRoutes.js`: Todos requieren `authMiddleware`

---

## 🔐 Protecciones en Capas

```
Capa 1: Rutas
   - snippetRoutes: Todas requieren authMiddleware

Capa 2: Middleware
   - authMiddleware: Verifica token, obtiene usuario

Capa 3: Controlador
   - Valida datos nuevamente
   - Verifica propiedad del recurso (MURO)

Capa 4: Modelo
   - Validaciones de esquema
```

---

## 📊 Base de Datos

### Colección: users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Colección: snippets
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),  // ← REFERENCIA
  title: String,
  language: String,
  code: String,
  tags: [String],
  description: String,
  createdAt: Date,
  updatedAt: Date
}

// Índices:
// - { user: 1, createdAt: -1 }
```

---

## 🔄 Relaciones

```
User ─── 1:N ──→ Snippet
  │
  └─ Cada User puede tener muchos Snippets
  └─ Cada Snippet pertenece a un User
  └─ Se usa ObjectId para referencia
```

---

## 🎯 Responsabilidades

| Componente | Responsabilidad |
|-----------|-----------------|
| `config/db.js` | Conectar a BD |
| `models/User.js` | Estructura de usuario |
| `models/Snippet.js` | Estructura de snippet |
| `middleware/auth.js` | Verificar JWT, obtener usuario |
| `middleware/error.js` | Formatear errores |
| `middleware/asyncHandler.js` | Capturar excepciones async |
| `controllers/auth.js` | Lógica de registro/login |
| `controllers/snippet.js` | Lógica CRUD + privacidad |
| `routes/auth.js` | Endpoints de /auth |
| `routes/snippet.js` | Endpoints de /snippets |
| `server.js` | Iniciar todo |

---

## ✨ Características Especiales

### asyncHandler
- Evita try/catch repetidos
- Pasa errores a errorMiddleware automáticamente

### errorMiddleware
- Último middleware (order matters)
- Captura TODOS los errores
- Respuestas JSON consistentes

### authMiddleware
- Se aplica selectivamente (solo en rutas protegidas)
- Agrega req.user (tiene email, name, _id)

### MURO de Privacidad
- En cada operación PUT/DELETE
- También en GET específico
- Verifica: `snippet.user.toString() === req.user._id.toString()`

---

## 🚀 Para Extender

Si quieres agregar funcionalidad:

### Nuevo Endpoint
1. Crear función en `snippetController.js`
2. Crear ruta en `snippetRoutes.js`
3. Agregar validaciones si es necesario

### Nuevo Modelo
1. Crear archivo en `/models`
2. Definir schema con mongoose
3. Exportar modelo

### Nuevo Middleware
1. Crear archivo en `/middleware`
2. Exportar función middleware
3. Aplicar en rutas donde corresponda

---

**Estructura limpia, modular y segura** 🔐

Cada componente tiene una responsabilidad clara y el código es fácil de mantener.
