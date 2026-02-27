# 🚀 EMPIEZA AQUÍ - API REST DevLocker v1

> Si es tu primer día aquí, **EMPIEZA POR AQUÍ** ⬇️

---

## 🎯 ¿Qué es DevLocker v1?

Una **API REST profesional y segura** para guardar tus snippets de código de manera privada.

### Características Principales

✅ **Segura** - Contraseñas hasheadas, JWT, privacidad garantizada
✅ **Rápida** - Node.js + Express + MongoDB
✅ **Lista para Copiar** - Código completo y funcional
✅ **Bien Documentada** - 10+ archivos de documentación
✅ **Fácil de Entender** - Código limpio y comentado
✅ **Escalable** - Arquitectura modular

---

## ⏱️ Tienes 2 opciones

### Opción A: Si Tienes 5 Minutos

1. Lee [QUICK_START.md](QUICK_START.md)
2. Ejecuta:
   ```bash
   npm install
   npm run dev
   ```
3. Abre [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md) y copia un ejemplo

✅ **Listo en 5 minutos**

---

### Opción B: Si Tienes 30 Minutos

1. Lee este archivo (START_HERE.md)
2. Lee [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)
3. Instala y prueba
4. Lee [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)
5. Prueba con Postman

✅ **Entendimiento completo en 30 minutos**

---

## 🔧 Instalación Súper Rápida

### Paso 1: Requisitos

Verifica que tienes:

```bash
node --version      # Debe mostrar algo
npm --version       # Debe mostrar algo
```

**Si no tienes Node.js, descárgalo [aquí](https://nodejs.org)**

### Paso 2: MongoDB

**Opción A (Local):** [Descargar MongoDB](https://www.mongodb.com/try/download/community)

**Opción B (Cloud):** [MongoDB Atlas Gratis](https://www.mongodb.com/cloud/atlas)

### Paso 3: Instalar API

```bash
# Terminal
cd "C:\Users\JORGE\OneDrive\Desktop\electiva. primer trabajo"
npm install
```

### Paso 4: Iniciar

**Terminal 1 - MongoDB** (si lo usas local)
```bash
mongod
```

**Terminal 2 - API**
```bash
npm run dev
```

### Paso 5: Probar

Abre navegador:
```
http://localhost:5000/api/v1/health
```

Deberías ver:
```json
{
  "success": true,
  "message": "DevLocker v1 API está funcionando"
}
```

✅ **¡Funciona!**

---

## 🎓 Entender lo Básico

### Usuarios
```bash
POST /api/v1/auth/register
{
  "name": "Tu Nombre",
  "email": "tu@email.com",
  "password": "password123"
}
```

Recibes un `token` JWT

### Snippets
```bash
POST /api/v1/snippets
Authorization: Bearer token_aqui
{
  "title": "Mi función",
  "language": "javascript",
  "code": "console.log('hola');"
}
```

Solo TÚ ves tus snippets

### Privacidad Garantizada
```bash
Usuario A trata de ver snippet de Usuario B
→ API responde 403 Forbidden
→ NUNCA expone datos ajenos
```

---

## 📁 ¿Qué Archivos Tengo?

### 📝 Documentación (Lee estos)
```
TABLA_CONTENIDOS.md      ← Índice de archivos
QUICK_START.md           ← 5 minutos
INSTALLATION_GUIDE.md    ← Instalación Windows
README.md                ← Documentación completa
FILE_STRUCTURE.md        ← Estructura de carpetas
ARCHITECTURE.md          ← Diagramas
SECURITY_CHECKLIST.md    ← Verificación
HTTP_EXAMPLES.md         ← 30+ ejemplos
SUMMARY.md               ← Resumen ejecutivo
```

### 💻 Código (Usa estos)
```
src/
├── config/db.js          ← Conexión MongoDB
├── models/User.js        ← Modelo usuario
├── models/Snippet.js     ← Modelo snippet
├── middleware/           ← Auth, Error, AsyncHandler
├── controllers/          ← Lógica
├── routes/              ← Endpoints
└── server.js            ← App principal
```

### 🔧 Configuración (Setup)
```
.env                     ← Variables (listo para usar)
package.json             ← Dependencias
DevLocker_v1.postman_collection.json ← Postman
```

---

## 📚 Flujo de Lectura Recomendado

**Día 1:** Setup + Testing
1. Este archivo (START_HERE.md) ← Estás aquí
2. [QUICK_START.md](QUICK_START.md)
3. [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)

**Día 2:** Entendimiento
1. [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)
2. [FILE_STRUCTURE.md](FILE_STRUCTURE.md)
3. [ARCHITECTURE.md](ARCHITECTURE.md)

**Día 3:** Seguridad
1. [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md)
2. Revisar código en `/src`
3. Ejecutar "Prueba de Fuego"

---

## 🧪 Prueba Rápida

### Con cURL (Windows PowerShell)

```powershell
# 1. Registrar
curl -X POST http://localhost:5000/api/v1/auth/register `
  -H "Content-Type: application/json" `
  -d '{
    "name": "Test",
    "email": "test@test.com",
    "password": "test123"
  }'

# Copiar el "token" de la respuesta

# 2. Crear snippet
$token = "tu_token_aqui"
curl -X POST http://localhost:5000/api/v1/snippets `
  -H "Authorization: Bearer $token" `
  -H "Content-Type: application/json" `
  -d '{
    "title": "Hola",
    "language": "javascript",
    "code": "console.log(\"test\");"
  }'
```

### Con Postman (Recomendado)

1. Descargar [Postman](https://www.postman.com/downloads/)
2. `File` → `Import`
3. Seleccionar `DevLocker_v1.postman_collection.json`
4. Automático: todas las peticiones precargadas ✅

---

## 🔐 Lo Más Importante: PRIVACIDAD

### Usuario A crea snippet
```json
{
  "_id": "123",
  "user": "111",     ← ID de Usuario A
  "title": "Mi código",
  "code": "..."
}
```

### Usuario B intenta acceder
```
GET /snippets/123
Authorization: Bearer token_de_B
```

### API lo bloquea
```json
{
  "success": false,
  "message": "No autorizado para acceder a este snippet"
}
```

### Resultado
```
Status: 403 Forbidden
Snippet: NUNCA se expone
Privacidad: GARANTIZADA ✅
```

---

## ⚡ 10 Cosas Que Necesitas Saber

1. **Token JWT** - Se obtiene al registrar o loguear
2. **Clic Authorization** - Agregalo en header de peticiones protegidas
3. **req.user._id** - Se asigna automáticamente (NO enviarlo en body)
4. **MURO** - Te protege de acceder snippets ajenos
5. **express-validator** - Valida todos los inputs
6. **bcryptjs** - Hashea las contraseñas automáticamente
7. **asyncHandler** - Sin try/catch en controladores
8. **errorMiddleware** - Respuestas JSON consistentes
9. **MongoDB** - Guarda todo en la nube (o local)
10. **Código Limpio** - Fácil de leer, entender y extender

---

## ✅ Checklist: ¿Estoy Listo?

- [ ] Node.js instalado
- [ ] MongoDB corriendo
- [ ] `npm install` ejecutado
- [ ] `.env` configurado
- [ ] `npm run dev` funciona
- [ ] GET `/health` responde
- [ ] Puedo registrar usuario
- [ ] Puedo crear snippet
- [ ] Puedo obtener mis snippets
- [ ] Entiendo el MURO de privacidad

---

## 🚀 Tus Próximos Pasos

### Paso 1: Ahora (5 min)
```bash
npm install
npm run dev
```

### Paso 2: Próximo (10 min)
Lee [QUICK_START.md](QUICK_START.md)

### Paso 3: Después (20 min)
Prueba ejemplos de [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)

### Paso 4: Mañana (30 min)
Lee [FILE_STRUCTURE.md](FILE_STRUCTURE.md) para entender el código

---

## 💡 Tips

✨ **Usa Postman** - Más fácil que cURL

✨ **MongoDB Atlas** - Si no quieres instalar MongoDB local

✨ **Guarda los tokens** - Para usar en peticiones siguientes

✨ **Lee los errores** - Son descriptivos y útiles

✨ **Revisa el código** - Es simple y bien comentado

✨ **Prueba todo** - No hay nada que romper

---

## 🆘 Algo No Funciona?

### Error: "MongoDB connection refused"
→ ¿MongoDB está corriendo? Ver [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)

### Error: "Port 5000 already in use"
→ Cambiar `PORT` en `.env` a `5001`

### Error: "Cannot find module"
→ Ejecutar `npm install` nuevamente

### Error: "Token inválido"
→ Registrar de nuevo, regenerar token

### Más ayuda
→ Ver [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) sección "Solucionar Problemas"

---

## 📖 Links Importantes

- **Documentación Completa:** [README.md](README.md)
- **Ejemplos HTTP:** [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)
- **Estructura de Carpetas:** [FILE_STRUCTURE.md](FILE_STRUCTURE.md)
- **Arquitectura:** [ARCHITECTURE.md](ARCHITECTURE.md)
- **Seguridad:** [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md)
- **Tabla de Contenidos:** [TABLA_CONTENIDOS.md](TABLA_CONTENIDOS.md)

---

## 🎉 ¿Listo?

### Entonces:

1. Abre terminal
2. Navega a la carpeta
3. Ejecuta:
   ```bash
   npm install
   npm run dev
   ```
4. Abre navegador:
   ```
   http://localhost:5000/api/v1/health
   ```
5. ¡Felicidades! Tu API está funcionando 🚀

---

## 📝 Notas Finales

- **Código Funcional**: Listo para copiar y usar
- **Bien Estructurado**: Fácil de mantener y extender
- **Seguro**: Privacidad garantizada
- **Documentado**: 10+ archivos de ayuda
- **Moderno**: Tecnologías actuales
- **Escalable**: Arquitectura profesional

---

**¡Bienvenido a DevLocker v1!**

Ahora ve a [QUICK_START.md](QUICK_START.md) 👉

---

**Última actualización:** 26 de Febrero de 2026
**Versión:** 1.0.0 Completa
**Estado:** ✅ Listo para usar
