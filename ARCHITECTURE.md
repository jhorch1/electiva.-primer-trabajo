# 🏗️ Arquitectura de DevLocker v1

## Diagrama de Flujo de Petición

```
┌─────────────────────────────────────────────────────────────┐
│                   CLIENTE (Browser/Postman/cURL)            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼ HTTP Request
        ┌──────────────────────────────┐
        │   Express Router             │
        │ ┌──────────────────────────┐ │
        │ │ authRoutes (público)     │ │
        │ │ snippetRoutes (privado)  │ │
        │ └──────────────────────────┘ │
        └──────────────────┬───────────┘
                           │
                ┌──────────┴──────────┐
                │                     │
                ▼                     ▼
        ┌──────────────────┐  ┌──────────────────┐
        │   Validaciones   │  │   Middleware     │
        │                  │  │ ┌────────────────┤
        │ express-validator│  │ │ authMiddleware │
        │                  │  │ │  (si protegido)│
        │ • Email válido?  │  │ ├────────────────┤
        │ • Password min?  │  │ │ • Verifica JWT │
        │ • Title min?     │  │ │ • Obtiene user │
        │ • Code no vacio? │  │ └────────────────┘
        └────────┬─────────┘  └────────┬─────────┘
                 │                     │
                 └──────────┬──────────┘
                            ▼
        ┌────────────────────────────────┐
        │   Controller                    │
        │                                │
        │ authController:                │
        │  • register()                 │
        │  • login()                    │
        │  • getMe()                    │
        │                                │
        │ snippetController:            │
        │  • createSnippet()            │
        │  • getSnippets()              │
        │  • getSnippetById() + MURO    │
        │  • updateSnippet() + MURO     │
        │  • deleteSnippet() + MURO     │
        └────────┬─────────────────────┘
                 │
                 ▼
        ┌────────────────────────────────┐
        │      MongoDB + Mongoose        │
        │                                │
        │ Collections:                   │
        │  • users                       │
        │  • snippets                    │
        │                                │
        │ Validaciones de Schema         │
        │ Índices para búsquedas         │
        └────────┬─────────────────────┘
                 │
                 ▼
        ┌────────────────────────────────┐
        │   Respuesta JSON               │
        │ {                              │
        │   "success": boolean,          │
        │   "message": "...",            │
        │   "data": {...}                │
        │ }                              │
        └────────┬─────────────────────┘
                 │
                 ▼ HTTP Response
        ┌──────────────────────────────┐
        │   Cliente recibe respuesta    │
        └──────────────────────────────┘
```

---

## Muro de Privacidad

```
Snippet de Usuario A:
┌─────────────────────────────────────────────────┐
│ _id: 123                                         │
│ user: 111 (Usuario A)  ◄── REF                 │
│ title: "Mi código"                               │
│ code: "console.log('test')"                     │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ Usuario A                                        │
│ _id: 111                                         │
│ token: valido_para_111                          │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ Usuario B                                        │
│ _id: 222                                         │
│ token: valido_para_222                          │
└─────────────────────────────────────────────────┘

INTENTO DE USUARIO B:
PUT /snippets/123

MURO PROTECTOR:
┌────────────────────────────────────┐
│ ¿snippet.user === req.user._id ?   │
│ ¿111 === 222 ?                     │
│ ❌ FALSE                            │
└────────────────────────────────────┘

RESPUESTA:
403 Forbidden
"No autorizado para editar este snippet"
```

---

## Flujo de Autenticación

```
1. REGISTRO
   ┌─────────────┐
   │ POST Register
   │ {email, password}
   └────┬────────┘
        │
        ▼
   ┌─────────────────────┐
   │ Buscar email única? │
   │ (validation)        │
   └────┬────────────────┘
        │
        ▼
   ┌──────────────────────┐
   │ Hash password        │
   │ bcrypt.hash()        │
   └────┬─────────────────┘
        │
        ▼
   ┌─────────────────────┐
   │ Crear User en BD    │
   └────┬────────────────┘
        │
        ▼
   ┌──────────────────────┐
   │ Generar JWT          │
   │ jwt.sign({id}, SEC)  │ ◄── 7 días
   └────┬─────────────────┘
        │
        ▼
   ┌────────────────────┐
   │ 201 + Token        │
   └────────────────────┘


2. LOGIN
   ┌──────────────┐
   │ POST Login   │
   │ {email, pwd} │
   └────┬─────────┘
        │
        ▼
   ┌────────────────────┐
   │ Buscar user        │
   │ por email          │
   └────┬───────────────┘
        │
        ▼
   ┌────────────────────────────┐
   │ Comparar password           │
   │ bcrypt.compare(pwd, hashed) │
   └────┬───────────────────────┘
        │
        ▼
   ┌──────────────────────┐
   │ Generar JWT          │
   │ jwt.sign({id}, SEC)  │
   └────┬─────────────────┘
        │
        ▼
   ┌────────────────────┐
   │ 200 + Token        │
   └────────────────────┘


3. USAR TOKEN
   Headers:
   Authorization: Bearer eyJhbGc...

   ┌─────────────────────────┐
   │ authMiddleware          │
   │ • Parse token           │
   │ • Verify jwt.verify()   │
   │ • Obtener usuario       │
   │ • req.user = usuario    │
   └────┬────────────────────┘
        │
        ▼
   ┌─────────────────────────┐
   │ Controller puede        │
   │ acceder a req.user      │
   │ SIN token en body       │
   └─────────────────────────┘
```

---

## Estructura de Base de Datos

```
MongoDB: jj
│
├── Collections: users
│   ├── _id: ObjectId
│   ├── name: String
│   ├── email: String (unique) ◄── Índice
│   ├── password: String (hashed)
│   ├── createdAt: Date
│   └── updatedAt: Date
│
└── Collections: snippets
    ├── _id: ObjectId
    ├── user: ObjectId ───┐ ◄── Referencia
    │                     │
    │                    └─► ref: 'User'
    ├── title: String
    ├── language: String (enum)
    ├── code: String
    ├── tags: [String]
    ├── description: String
    ├── createdAt: Date
    └── updatedAt: Date
        
    Índices:
    ├── { user: 1, createdAt: -1 }
    └── { user: 1 }

Relación:
User (1) ───── (N) Snippet
├─ User A puede tener muchos snippets
├─ User B puede tener muchos snippets
└─ Cada snippet pertenece a un usuario
```

---

## Ciclo de Vida de un Snippet

```
CREAR
├─ POST /snippets
├─ authMiddleware: req.user = Usuario A
├─ Controller: snippet.user = req.user._id ◄─ AUTOMÁTICO
├─ Mongoose: Valida schema
├─ MongoDB: Inserta documento
└─ 201 Created

LEER
├─ GET /snippets/:id
├─ authMiddleware: req.user = Usuario A
├─ Controller: 
│  ├─ Busca por ID
│  ├─ Si no existe: 404
│  └─ MURO: ¿snippet.user === req.user._id?
│     ├─ SI: 200 + datos
│     └─ NO: 403 Forbidden
└─ Nunca expone datos ajenos

ACTUALIZAR
├─ PUT /snippets/:id
├─ authMiddleware: req.user = Usuario A
├─ Controller:
│  ├─ Busca por ID
│  ├─ Si no existe: 404
│  ├─ MURO: ¿snippet.user === req.user._id?
│  │  ├─ SI: Actualiza
│  │  └─ NO: 403 Forbidden
│  └─ Mongoose: Valida cambios
└─ 200 OK

BORRAR
├─ DELETE /snippets/:id
├─ authMiddleware: req.user = Usuario A
├─ Controller:
│  ├─ Busca por ID
│  ├─ Si no existe: 404
│  ├─ MURO: ¿snippet.user === req.user._id?
│  │  ├─ SI: Borra documento
│  │  └─ NO: 403 Forbidden
│  └─ MongoDB: Elimina
└─ 200 OK
```

---

## Manejo de Errores

```
Error ocurre
    │
    ▼
¿En middleware de validación?
├─ SI → express-validator atrapado
├─       errorMiddleware formatea
└─       Responde 400 + validation errors
    
NO → ¿En middleware de auth?
├─ SI → JWT error atrapado
├─       errorMiddleware formatea
└─       Responde 401
    
NO → ¿En controller?
├─ SI → asyncHandler captura
├─       Pasa a errorMiddleware
├─       errorMiddleware formatea
└─       Responde 4xx o 5xx

NO → ¿En middleware?
├─ SI → Pasa a errorMiddleware
├─       errorMiddleware formatea
└─       Responde

Todas las respuestas:
{
  "success": false,
  "message": "Texto del error"
}
```

---

## Stack Tecnológico

```
┌──────────────────────────────────────────────┐
│              FRONTEND (Cliente)              │
│                                              │
│  Browser / Postman / cURL / Mobile App       │
└─────────────────────┬───────────────────────┘
                      │ HTTP/HTTPS
┌─────────────────────▼───────────────────────┐
│           BACKEND (Node.js + Express)       │
│                                              │
│  ├── Express Router                          │
│  ├── Middleware (Auth, Error, Validator)    │
│  ├── Controllers (lógica de negocio)        │
│  └── Models (Mongoose)                      │
└─────────────────────┬───────────────────────┘
                      │ Driver Mongoose
┌─────────────────────▼───────────────────────┐
│         BASE DE DATOS (MongoDB)             │
│                                              │
│  ├── users (colección)                      │
│  ├── snippets (colección)                   │
│  └── índices (búsquedas rápidas)           │
└──────────────────────────────────────────────┘
```

---

## Dependencias y Sus Roles

```
express              ← Framework HTTP
    ↓
mongoose             ← ODM para MongoDB
    ↓
bcryptjs             ← Hash seguro de passwords
    ↓
jsonwebtoken         ← Generar y verificar JWT
    ↓
express-validator    ← Validar inputs
    ↓
dotenv               ← Variables de entorno
    ↓
cors                 ← Permitir requests cross-origin
    ↓
nodemon (dev)        ← Auto-reiniciar en cambios
```

---

## MURO DE PRIVACIDAD - Pseudocódigo

```javascript
// En cada operación de lectura/escritura

function protegerSnippet(snippetId, usuarioActual) {
  // Paso 1: Buscar
  snippet = findSnippet(snippetId);
  
  if (!snippet) {
    throw 404("No encontrado");
  }
  
  // Paso 2: Verificar propiedad
  if (snippet.user.toString() !== usuarioActual._id.toString()) {
    throw 403("No autorizado");
  }
  
  // Paso 3: Operación segura
  // ... actualizar/borrar/acceder ...
  
  return resultado;
}
```

---

## Seguridad en Capas

```
Capa 1: Red
├─ HTTPS (producción)
├─ CORS configurado
└─ Validación de método HTTP

Capa 2: Rutas
├─ authMiddleware obligatorio en snippets
├─ express-validator en inputs
└─ Parámetros validados (ID es ObjectId)

Capa 3: Middleware
├─ JWT verificado
├─ Usuario obtenido y validado
├─ req.user inyectado
└─ Errores capturados

Capa 4: Controlador
├─ Validaciones adicionales
├─ MURO de privacidad
├─ Búsqueda + Verificación
└─ Operación guardada

Capa 5: Modelo
├─ Validaciones de esquema
├─ Tipos de datos forzados
├─ Índices para velocidad
└─ Relaciones definidas

Capa 6: Base de Datos
├─ Email único en users
├─ Password hasheado
├─ Transacciones (si necesario)
└─ Backups y seguridad
```

---

## Flujo Completo: Usuario B Intenta Acceder a Snippet de Usuario A

```
Usuario B
Token: "eyJid=222"
    │
    ├─ GET /snippets/123
    │  (ID del snippet de A)
    │
    ▼
Express Router
    │
    ├─ /snippets/:id
    │
    ▼
Validaciones
    │
    ├─ ¿ID es ObjectId válido?
    ├─ YES → Continuar
    │
    ▼
authMiddleware
    │
    ├─ ¿Token en Authorization?
    ├─ YES → Parsear
    ├─ ¿JWT válido?
    ├─ YES → Decodificar: id = 222
    ├─ ¿Usuario 222 existe?
    ├─ YES → req.user = Usuario B
    │
    ▼
snippetController.getSnippetById()
    │
    ├─ snippet = DB.findById(123)
    ├─ ¿snippet existe?
    ├─ YES → {user: 111, ...}
    │
    ├─ MURO:
    ├─ ¿snippet.user.toString() === req.user._id.toString()?
    ├─ ¿111 === 222?
    ├─ NO → BLOQUEAR
    │
    ▼
errorMiddleware
    │
    ├─ Error: statusCode = 403
    ├─ Formatear JSON
    │
    ▼
Respuesta al Cliente
    │
    ├─ 403 Forbidden
    ├─ { success: false,
    │    message: "No autorizado..." }
    │
    ▼
Usuario B
    │
    └─ ❌ Acceso DENEGADO
       Snippet de A NO EXPUESTO
```

---

## Conclusión

**DevLocker v1 es un sistema de 3 capas:**

1. **Presentación** (Express Routes)
2. **Lógica** (Controllers con MURO)
3. **Datos** (MongoDB + Mongoose)

**Con protecciones en cada capa** para garantizar privacidad total.

🔐 **Seguridad garantizada**
