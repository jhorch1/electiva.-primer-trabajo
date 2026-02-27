# 📡 DevLocker v1 - Ejemplos de Peticiones HTTP

> Archivo para importar en Postman, Insomnia o similares

## Variables Global (Configurar primero)

```
{{baseUrl}} = http://localhost:5000
{{tokenA}} = [Token de Usuario A]
{{tokenB}} = [Token de Usuario B]
{{snippetId}} = [ID de snippet]
```

---

## 🔐 AUTENTICACIÓN

### 1. Registrar Usuario A

```http
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "Usuario A",
  "email": "usuarioa@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario registrado correctamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Usuario A",
    "email": "usuarioa@example.com"
  }
}
```

➡️ **Guardar token como `{{tokenA}}`**

---

### 2. Registrar Usuario B

```http
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "Usuario B",
  "email": "usuariob@example.com",
  "password": "password456"
}
```

➡️ **Guardar token como `{{tokenB}}`**

---

### 3. Login Usuario A

```http
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "usuarioa@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 4. Obtener Mi Información

```http
GET http://localhost:5000/api/v1/auth/me
Authorization: Bearer {{tokenA}}
```

**Respuesta:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Usuario A",
    "email": "usuarioa@example.com"
  }
}
```

---

## 📝 SNIPPETS - CREAR Y OBTENER

### 5. Crear Snippet (Usuario A)

```http
POST http://localhost:5000/api/v1/snippets
Authorization: Bearer {{tokenA}}
Content-Type: application/json

{
  "title": "Función para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n};",
  "tags": ["validation", "email", "javascript"],
  "description": "Validar un email con expresión regular"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Snippet creado correctamente",
  "snippet": {
    "_id": "507f1f77bcf86cd799439012",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Usuario A",
      "email": "usuarioa@example.com"
    },
    "title": "Función para validar email",
    "language": "javascript",
    "code": "const validateEmail = (email) => { ... }",
    "tags": ["validation", "email", "javascript"],
    "description": "Validar un email con expresión regular",
    "createdAt": "2024-02-26T10:30:00.000Z",
    "updatedAt": "2024-02-26T10:30:00.000Z"
  }
}
```

➡️ **Guardar ID como `{{snippetId}}`**

---

### 6. Crear Otro Snippet

```http
POST http://localhost:5000/api/v1/snippets
Authorization: Bearer {{tokenA}}
Content-Type: application/json

{
  "title": "Función recursiva para Fibonacci",
  "language": "python",
  "code": "def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)",
  "tags": ["recursion", "fibonacci", "python"],
  "description": "Cálculo recursivo de números de Fibonacci"
}
```

---

### 7. Obtener Todos Mis Snippets

```http
GET http://localhost:5000/api/v1/snippets
Authorization: Bearer {{tokenA}}
```

**Respuesta:**
```json
{
  "success": true,
  "count": 2,
  "snippets": [
    { /* snippet 1 */ },
    { /* snippet 2 */ }
  ]
}
```

---

### 8. Obtener Un Snippet Específico

```http
GET http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenA}}
```

---

### 9. Buscar Snippets por Lenguaje

```http
GET http://localhost:5000/api/v1/snippets/search/javascript
Authorization: Bearer {{tokenA}}
```

**Respuesta:**
```json
{
  "success": true,
  "count": 1,
  "snippets": [
    { "title": "Función para validar email", "language": "javascript", ... }
  ]
}
```

---

## ✏️ EDITAR SNIPPET

### 10. Actualizar Snippet (Usuario A - Propio)

```http
PUT http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenA}}
Content-Type: application/json

{
  "title": "Función mejorada para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => {\n  const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  return regex.test(email) && email.length <= 254;\n};",
  "tags": ["validation", "email", "javascript", "improved"]
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Snippet actualizado correctamente",
  "snippet": { /* datos actualizados */ }
}
```

---

## ❌ PRUEBA DE PRIVACIDAD

### 11. Usuario B Intenta Acceder a Snippet de A (DEBE FALLAR ❌)

```http
GET http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenB}}
```

**Respuesta (403 Forbidden):**
```json
{
  "success": false,
  "message": "No autorizado para acceder a este snippet"
}
```

✅ **SEGURIDAD VERIFICADA**

---

### 12. Usuario B Intenta Editar Snippet de A (DEBE FALLAR ❌)

```http
PUT http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenB}}
Content-Type: application/json

{
  "title": "HACKER INTENTANDO EDITAR"
}
```

**Respuesta (403 Forbidden):**
```json
{
  "success": false,
  "message": "No autorizado para editar este snippet"
}
```

✅ **SEGURIDAD VERIFICADA**

---

### 13. Usuario B Intenta Borrar Snippet de A (DEBE FALLAR ❌)

```http
DELETE http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenB}}
```

**Respuesta (403 Forbidden):**
```json
{
  "success": false,
  "message": "No autorizado para eliminar este snippet"
}
```

✅ **SEGURIDAD VERIFICADA**

---

### 14. Usuario A Borra Su Propio Snippet (DEBE FUNCIONAR ✅)

```http
DELETE http://localhost:5000/api/v1/snippets/{{snippetId}}
Authorization: Bearer {{tokenA}}
```

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Snippet eliminado correctamente"
}
```

✅ **FUNCIONAMIENTO CORRECTO**

---

## 🚨 ERRORES ESPERADOS

### 15. Crear Snippet sin Title

```http
POST http://localhost:5000/api/v1/snippets
Authorization: Bearer {{tokenA}}
Content-Type: application/json

{
  "language": "javascript",
  "code": "console.log('Hola');"
}
```

**Respuesta (400):**
```json
{
  "success": false,
  "message": "Errores de validación",
  "errors": [
    {
      "field": "title",
      "message": "El título es requerido y debe tener al menos 3 caracteres"
    }
  ]
}
```

---

### 16. Login con Contraseña Incorrecta

```http
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "usuarioa@example.com",
  "password": "passwordIncorrecto"
}
```

**Respuesta (401):**
```json
{
  "success": false,
  "message": "Email o contraseña incorrectos"
}
```

---

### 17. Acceder Sin Token

```http
GET http://localhost:5000/api/v1/snippets
```

**Respuesta (401):**
```json
{
  "success": false,
  "message": "No autorizado - Token no encontrado"
}
```

---

### 18. Token Expirado o Inválido

```http
GET http://localhost:5000/api/v1/snippets
Authorization: Bearer token_invalido_o_expirado
```

**Respuesta (401):**
```json
{
  "success": false,
  "message": "Token inválido"
}
```

---

### 19. Snippet No Existe

```http
GET http://localhost:5000/api/v1/snippets/000000000000000000000000
Authorization: Bearer {{tokenA}}
```

**Respuesta (404):**
```json
{
  "success": false,
  "message": "Snippet no encontrado"
}
```

---

## ✨ Lenguajes Disponibles

Al crear/actualizar snippet, usar uno de estos:

```
"javascript"
"python"
"java"
"cpp"
"csharp"
"ruby"
"go"
"rust"
"php"
"sql"
"html"
"css"
"typescript"
"kotlin"
"swift"
"other"
```

---

## 🎯 Flujo Completo de Testing

1. Ejecutar #1, #2 (registrar 2 usuarios)
2. Ejecutar #5 (crear snippet con Usuario A)
3. Ejecutar #7 (obtener mis snippets - debe aparecer)
4. Ejecutar #11 (Usuario B accede - 403 ✅)
5. Ejecutar #12 (Usuario B edita - 403 ✅)
6. Ejecutar #13 (Usuario B borra - 403 ✅)
7. Ejecutar #14 (Usuario A borra - 200 ✅)

**Resultado esperado: TODOS LOS TESTS PASAN**

---

¡Listo para testing! 🧪
