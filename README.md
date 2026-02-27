# DevLocker v1 API

Proyecto de ejemplo: una API para guardar snippets de código de forma privada.

## Cómo levantar el proyecto (explicación humana)

1. **Instalar Node y MongoDB.**
   - Node.js se descarga desde nodejs.org.
   - MongoDB puede ser local (servicio o Docker) o usar Atlas en la nube.

2. **Clonar este repositorio en tu máquina** y navega a la carpeta creada.

3. **Instalar dependencias:**
   ```bash
   npm install
   ```
   Esto descarga todo lo que la API necesita (Express, Mongoose, etc.).

4. **Configurar el entorno:**
   Crea un archivo `.env` en la raíz con al menos estas variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/devlocker_v1
   JWT_SECRET=una_clave_secreta_cualquiera
   ```
   Ajusta la URI y el puerto a lo que uses.

5. **Arrancar el servidor:**
   En desarrollo ejecuta
   ```bash
   npm run dev
   ```
   (usa nodemon para reiniciar al guardar cambios). En producción con
   ```bash
   npm start
   ```

6. **Comprobar que funciona** abriendo el navegador o Postman en
   `http://localhost:5000/api/v1/health` y debería responder con un JSON de
   «API está funcionando». Si MongoDB no se conecta revisa la variable
   `MONGODB_URI`.

Eso es todo: con esos pasos tendrás el backend activo y listo para recibir
peticiones. Para probarlo puedes usar la colección de Postman incluida o
llamar manualmente a los endpoints de autenticación y snippets.

#### Iniciar Sesión
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "secreto123"
}
```

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

#### Obtener Mi Información
```http
GET /api/v1/auth/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Respuesta (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

---

### 📝 Snippets (Protegidos - Requieren Autenticación)

#### Crear Snippet
```http
POST /api/v1/snippets
Authorization: Bearer token_aqui
Content-Type: application/json

{
  "title": "Función para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email); }",
  "tags": ["validation", "email", "javascript"],
  "description": "Validar un email con expresión regular"
}
```

**Respuesta (201):**
```json
{
  "success": true,
  "message": "Snippet creado correctamente",
  "snippet": {
    "_id": "507f1f77bcf86cd799439012",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Juan Pérez",
      "email": "juan@example.com"
    },
    "title": "Función para validar email",
    "language": "javascript",
    "code": "const validateEmail = (email) => { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email); }",
    "tags": ["validation", "email", "javascript"],
    "description": "Validar un email con expresión regular",
    "createdAt": "2024-02-26T10:30:00.000Z",
    "updatedAt": "2024-02-26T10:30:00.000Z"
  }
}
```

#### Obtener Todos Mis Snippets
```http
GET /api/v1/snippets
Authorization: Bearer token_aqui
```

**Respuesta (200):**
```json
{
  "success": true,
  "count": 1,
  "snippets": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "user": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Juan Pérez",
        "email": "juan@example.com"
      },
      "title": "Función para validar email",
      "language": "javascript",
      "code": "...",
      "tags": ["validation", "email", "javascript"],
      "description": "Validar un email con expresión regular",
      "createdAt": "2024-02-26T10:30:00.000Z",
      "updatedAt": "2024-02-26T10:30:00.000Z"
    }
  ]
}
```

#### Obtener Un Snippet Específico
```http
GET /api/v1/snippets/507f1f77bcf86cd799439012
Authorization: Bearer token_aqui
```

**Respuesta (200):** [Mismo formato que arriba]

**Si el snippet no te pertenece (403):**
```json
{
  "success": false,
  "message": "No autorizado para acceder a este snippet"
}
```

#### Actualizar Snippet
```http
PUT /api/v1/snippets/507f1f77bcf86cd799439012
Authorization: Bearer token_aqui
Content-Type: application/json

{
  "title": "Función mejorada para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email); }",
  "tags": ["validation", "email", "javascript", "improved"],
  "description": "Versión mejorada de validación"
}
```

**Respuesta (200):** Snippet actualizado

**Si no te pertenece (403):**
```json
{
  "success": false,
  "message": "No autorizado para editar este snippet"
}
```

#### Eliminar Snippet
```http
DELETE /api/v1/snippets/507f1f77bcf86cd799439012
Authorization: Bearer token_aqui
```

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Snippet eliminado correctamente"
}
```

**Si no te pertenece (403):**
```json
{
  "success": false,
  "message": "No autorizado para eliminar este snippet"
}
```

#### Buscar Snippets por Lenguaje
```http
GET /api/v1/snippets/search/javascript
Authorization: Bearer token_aqui
```

**Respuesta (200):** Array de snippets que coinciden

---

## 🛡️ Sistema de Seguridad

### Muro de Privacidad
1. **Usuario A** crea un snippet
2. **Usuario B** intenta acceder, editar o borrar
3. Sistema responde: **403 Forbidden**
4. Snippet **NUNCA** es modificado

### Validaciones
- Email válido
- Password mínimo 6 caracteres
- Title mínimo 3 caracteres
- Language requerido
- Code no puede estar vacío

### Hash de Contraseñas
Las contraseñas se hashean con bcrypt antes de guardarse. Nunca se almacenan en texto plano.

### JWT
- Expira en 7 días
- Se debe enviar en header: `Authorization: Bearer token`
- Se verifica en cada petición protegida

---

## 📝 Lenguajes Soportados

- javascript
- python
- java
- cpp (C++)
- csharp (C#)
- ruby
- go
- rust
- php
- sql
- html
- css
- typescript
- kotlin
- swift
- other

---

## 🧪 Ejemplo Completo de Testing

### 1️⃣ Registrar Usuario A
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Usuario A",
    "email": "usuarioa@example.com",
    "password": "password123"
  }'
```

Guardar el `token` devuelto como `TOKEN_A`

### 2️⃣ Registrar Usuario B
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Usuario B",
    "email": "usuariob@example.com",
    "password": "password456"
  }'
```

Guardar el `token` devuelto como `TOKEN_B`

### 3️⃣ Usuario A Crea un Snippet
```bash
curl -X POST http://localhost:5000/api/v1/snippets \
  -H "Authorization: Bearer TOKEN_A" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi Snippet Privado",
    "language": "javascript",
    "code": "console.log(\"Hola Mundo\");",
    "tags": ["privado"]
  }'
```

Guardar el `_id` del snippet como `SNIPPET_ID`

### 4️⃣ Usuario B Intenta Borrar el Snippet de A (DEBE FALLAR ❌)
```bash
curl -X DELETE http://localhost:5000/api/v1/snippets/SNIPPET_ID \
  -H "Authorization: Bearer TOKEN_B"
```

**Respuesta esperada (403):**
```json
{
  "success": false,
  "message": "No autorizado para eliminar este snippet"
}
```

✅ **SEGURIDAD VERIFICADA**: El snippet de Usuario A **NO fue eliminado**

---

## 📚 Estructura del Proyecto

```
src/
 ├── config/
 │     └── db.js                 ← Conexión a MongoDB
 ├── models/
 │     ├── User.js              ← Modelo de usuario con bcrypt
 │     └── Snippet.js           ← Modelo de snippet con referencia a User
 ├── controllers/
 │     ├── authController.js    ← Lógica de registro/login/JWT
 │     └── snippetController.js ← Lógica de CRUD con privacidad
 ├── routes/
 │     ├── authRoutes.js        ← /api/v1/auth/...
 │     └── snippetRoutes.js     ← /api/v1/snippets/...
 ├── middleware/
 │     ├── authMiddleware.js    ← Verificación de JWT
 │     ├── errorMiddleware.js   ← Manejo global de errores
 │     └── asyncHandler.js      ← Wrapper para async/await
 └── server.js                   ← Aplicación principal
```

---

## 🐛 Debugging

Si algo no funciona:

1. Verifica que MongoDB está corriendo
2. Verifica las variables de entorno en `.env`
3. Revisa los logs en la consola
4. Asegúrate de incluir el token en el header `Authorization`

---

## 📄 Licencia

MIT

---

**DevLocker v1 - Tu código, Tu privacidad, Tu seguridad** 🔐
