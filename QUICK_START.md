# ⚡ Inicio Rápido - DevLocker v1

## Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar MongoDB (en otra terminal)
mongod

# 3. Iniciar servidor
npm run dev
```

API estará en: `http://localhost:5000`

---

## 🔧 Probar con cURL

### 1️⃣ Registrar Usuario

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@local.com",
    "password": "password123"
  }'
```

Copiar el `token` de la respuesta.

### 2️⃣ Crear un Snippet

```bash
curl -X POST http://localhost:5000/api/v1/snippets \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Hola Mundo en JS",
    "language": "javascript",
    "code": "console.log(\"Hola Mundo\");",
    "tags": ["basico", "javascript"]
  }'
```

### 3️⃣ Obtener Mis Snippets

```bash
curl -X GET http://localhost:5000/api/v1/snippets \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### 4️⃣ Verificar Privacidad

```bash
# Con otro token, intenta acceder a un snippet ajeno
# Deberías recibir 403 Forbidden ✅
curl -X GET http://localhost:5000/api/v1/snippets/ID_AJENO \
  -H "Authorization: Bearer TOKEN_DIFERENTE"
```

---

## 🎯 Puntos Clave de Seguridad

✅ **No envíes userId en el body** - Se toma de `req.user._id`

✅ **Cada usuario solo ve SUS snippets** - Validación en cada endpoint

✅ **Contraseñas hasheadas** - Bcrypt automático

✅ **JWT con expiración** - 7 días

✅ **Errores consistentes** - Middleware global

---

## 📝 Comandos Útiles

```bash
# Desarrollo con hot reload
npm run dev

# Producción
npm start

# Reinstalar dependencias
rm -rf node_modules package-lock.json && npm install
```

---

## 🐛 Solucionar Problemas

**Puerto ocupado:**
```bash
# Cambiar en .env
PORT=5001
```

**MongoDB sin conexión:**
```bash
# Verificar que MongoDB está corriendo
mongod --version

# Iniciarlo en Windows
# Buscar "MongoDB" en aplicaciones
```

**Token inválido:**
```
Error: "Token inválido o expirado"
→ Regenerar el token haciendo login nuevamente
```

---

¡Listo para usar! 🚀
