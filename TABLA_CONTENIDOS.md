# 📖 TABLA DE CONTENIDOS - DevLocker v1

## 🎯 POR DÓNDE EMPEZAR

### ¿Es tu primer día? (5 minutos)
👉 **Lee primero:** [QUICK_START.md](QUICK_START.md)

### ¿Estás en Windows? (10 minutos)
👉 **Lee:** [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)

### ¿Quieres probar la API? (15 minutos)
👉 **Usa:** [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md) o Postman

### ¿Necesitas documentación completa?
👉 **Lee:** [README.md](README.md)

---

## 📚 ARCHIVOS DE DOCUMENTACIÓN

| Archivo | Descripción | Lectura |
|---------|------------|---------|
| [SUMMARY.md](SUMMARY.md) | Resumen ejecutivo completo | 5 min |
| [README.md](README.md) | Documentación oficial (COMPLETA) | 20 min |
| [QUICK_START.md](QUICK_START.md) | Guía rápida para empezar | 5 min |
| [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) | Instalación detallada para Windows | 10 min |
| [INDEX.md](INDEX.md) | Índice de archivos y funcionalidades | 5 min |
| [FILE_STRUCTURE.md](FILE_STRUCTURE.md) | Explicación de carpetas y archivos | 15 min |
| [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md) | Verificación de seguridad | 10 min |
| [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md) | 30+ ejemplos de peticiones HTTP | 20 min |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Diagramas de arquitectura | 15 min |
| [TABLA_CONTENIDOS.md](TABLA_CONTENIDOS.md) | Este archivo |  |

---

## 🔧 ARCHIVOS DE CONFIGURACIÓN

| Archivo | Propósito |
|---------|-----------|
| `.env` | Variables actuales (NO subir a Git) |
| `.env.example` | Template de variables |
| `.gitignore` | Archivos a ignorar |
| `package.json` | Dependencias y scripts |
| `DevLocker_v1.postman_collection.json` | Colección para Postman |

---

## 💻 CÓDIGO FUENTE

### `/src/config/`
- **db.js** - Conexión a MongoDB

### `/src/models/`
- **User.js** - Modelo de usuario (bcrypt, JWT)
- **Snippet.js** - Modelo de snippet (referencia a User)

### `/src/middleware/`
- **authMiddleware.js** - Verificar JWT y obtener usuario
- **errorMiddleware.js** - Manejo global de errores
- **asyncHandler.js** - Wrapper para async/await

### `/src/controllers/`
- **authController.js** - Registro, login, obtener usuario
- **snippetController.js** - CRUD con privacidad

### `/src/routes/`
- **authRoutes.js** - Endpoints de autenticación
- **snippetRoutes.js** - Endpoints de snippets

### `/src/`
- **server.js** - Aplicación Express principal

---

## 🎯 BUSCAR FUNCIONALIDAD

### Registrarse
- Código: [authController.js](src/controllers/authController.js#L7)
- Ruta: [authRoutes.js](src/routes/authRoutes.js#L8)

### Iniciar sesión
- Código: [authController.js](src/controllers/authController.js#L39)
- Ruta: [authRoutes.js](src/routes/authRoutes.js#L25)

### Crear snippet
- Código: [snippetController.js](src/controllers/snippetController.js#L8)
- Ruta: [snippetRoutes.js](src/routes/snippetRoutes.js#L8)
- Modelo: [Snippet.js](src/models/Snippet.js)

### Privacidad (MURO)
- Código: [snippetController.js](src/controllers/snippetController.js#L70) en getSnippetById()
- Patrón: `snippet.user.toString() !== req.user._id.toString()`

### Validaciones
- Rutas: [authRoutes.js](src/routes/authRoutes.js) y [snippetRoutes.js](src/routes/snippetRoutes.js)

### Manejo de errores
- Global: [errorMiddleware.js](src/middleware/errorMiddleware.js)
- Async: [asyncHandler.js](src/middleware/asyncHandler.js)

### Autenticación JWT
- Generar: [authController.js#generateToken()](src/controllers/authController.js#L3)
- Verificar: [authMiddleware.js](src/middleware/authMiddleware.js)

---

## 📊 FLUJOS

### Registrarse
```
1. POST /api/v1/auth/register
2. Validar datos (express-validator)
3. Hash password (bcrypt)
4. Crear usuario
5. Generar JWT
6. Responder 201 + token
```

### Crear snippet
```
1. POST /api/v1/snippets
2. Autenticación (authMiddleware)
3. Validar datos (express-validator)
4. Obtener user de req.user._id (NO del body)
5. Guardar en BD
6. Responder 201 + snippet
```

### Intentar acceder a snippet ajeno
```
1. GET /api/v1/snippets/:id
2. Autenticación (authMiddleware)
3. Buscar snippet (404 si no existe)
4. MURO: ¿Es mío?
   - SI  → 200 + snippet
   - NO  → 403 Forbidden
5. Nunca expone datos ajenos
```

---

## ✅ VERIFICACIÓN

### Antes de Usar
- [ ] Node.js instalado? Ver [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)
- [ ] MongoDB corriendo? Ver [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)
- [ ] `npm install` ejecutado?
- [ ] `.env` configurado?

### Para Testing
- [ ] Leer [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)
- [ ] O importar [DevLocker_v1.postman_collection.json](DevLocker_v1.postman_collection.json) en Postman
- [ ] Ejecutar "Prueba de Fuego"

### Para Entendimiento
- [ ] Leer [FILE_STRUCTURE.md](FILE_STRUCTURE.md)
- [ ] Leer [ARCHITECTURE.md](ARCHITECTURE.md)
- [ ] Revisar código comentado

### Para Producción
- [ ] Leer [SECURITY_CHECKLIST.md](SECURITY_CHECKLIST.md)
- [ ] Cambiar `JWT_SECRET` en `.env`
- [ ] Cambiar `ENVIRONMENT` a `production`
- [ ] Usar HTTPS
- [ ] Configurar CORS apropiadamente

---

## 🚀 COMANDOS RÁPIDOS

```bash
# Instalar
npm install

# Desarrollo
npm run dev

# Producción
npm start

# Probar salud
curl http://localhost:5000/api/v1/health
```

---

## 📱 TESTING

### Opción 1: Postman (Recomendado)
1. Descarga [Postman](https://www.postman.com/downloads/)
2. `File` → `Import`
3. Selecciona `DevLocker_v1.postman_collection.json`
4. Listo: todas las peticiones precargadas

### Opción 2: cURL
Ver ejemplos completos en [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)

### Opción 3: Insomnia
Importar `DevLocker_v1.postman_collection.json` (compatible)

---

## 🔐 SEGURIDAD

### Características Implementadas
✅ JWT para autenticación
✅ Bcrypt para contraseñas
✅ MURO de privacidad
✅ Validaciones en entrada
✅ Manejo de errores global
✅ Sin contraseñas en respuestas
✅ Tokens con expiración
✅ Verificación de propiedad en CRUD

### Guarantías
- Ningún usuario ve snippets ajenos
- Ningún usuario edita snippets ajenos
- Ningún usuario borra snippets ajenos

---

## 📈 PRÓXIMOS PASOS

### Phase 1: Instalación (5 min)
```
1. npm install
2. MongoDB running
3. npm run dev
```

### Phase 2: Testing (15 min)
```
1. Postman collection importado
2. Registrar usuarios
3. Crear snippets
4. Verificar privacidad
```

### Phase 3: Entendimiento (30 min)
```
1. Leer FILE_STRUCTURE.md
2. Revisar código
3. Entender MURO de privacidad
4. Aprender middlewares
```

### Phase 4: Extensión (opcional)
```
1. Agregar nuevos endpoints
2. Agregar validaciones
3. Agregar características
4. Agregar tests
```

---

## ❓ PREGUNTAS FRECUENTES

**¿Cómo registro un usuario?**
→ POST /api/v1/auth/register con email/password

**¿Cómo obtengo el token?**
→ Respuesta de login o register

**¿Cómo creo un snippet?**
→ POST /api/v1/snippets con Authorization header

**¿Puedo acceder a snippets ajenos?**
→ NO, el MURO lo impide (403 Forbidden)

**¿Las contraseñas son seguras?**
→ SI, hasheadas con bcrypt

**¿Los tokens expiran?**
→ SI, en 7 días

**¿Dónde cambio el puerto?**
→ En archivo .env → PORT=xxxx

**¿Puedo usar en producción?**
→ SI, pero cambiar JWT_SECRET y usar HTTPS

---

## 📞 SOPORTE

### Si no entiende algo:
1. Buscar en [README.md](README.md)
2. Buscar en [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md)
3. Ver diagrama en [ARCHITECTURE.md](ARCHITECTURE.md)
4. Revisar código comentado

### Si hay error:
1. Revisar terminal (logs)
2. Revisar .env (variables)
3. Verificar MongoDB running
4. Revisar [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)

### Si quiero extender:
1. Agregar modelo en `/src/models`
2. Agregar controlador en `/src/controllers`
3. Agregar rutas en `/src/routes`
4. Registrar rutas en `server.js`

---

## 🎓 APRENDIZAJE

### Entender Express
- [server.js](src/server.js) - Punto de entrada

### Entender Mongoose
- [User.js](src/models/User.js) - Modelo simple
- [Snippet.js](src/models/Snippet.js) - Modelo con referencia

### Entender JWT
- [authMiddleware.js](src/middleware/authMiddleware.js) - Verificación
- [authController.js](src/controllers/authController.js) - Generación

### Entender MURO de Privacidad
- [snippetController.js](src/controllers/snippetController.js) - Línea 69-75

### Entender Validaciones
- [authRoutes.js](src/routes/authRoutes.js) - En cada endpoint
- [snippetRoutes.js](src/routes/snippetRoutes.js) - En cada endpoint

---

## 🏆 LOGROS

Tienes un API REST:
- ✅ Funcional y segura
- ✅ Con autenticación JWT
- ✅ Con privacidad garantizada
- ✅ Con validaciones completas
- ✅ Con manejo de errores global
- ✅ Con documentación exhaustiva
- ✅ Listo para producción

---

## 📝 LICENCIA

MIT - Libre para usar y modificar

---

## 🎉 CONCLUSIÓN

**DevLocker v1 es una API profesional completamente funcional.**

Todo lo necesario para:
- Entender cómo funciona
- Probar que funciona
- Extender con nuevas features
- Desplegar en producción

**¡Bienvenido a DevLocker v1!** 🚀

---

**Última actualización:** 26 de Febrero de 2026
**Versión:** 1.0.0 Completa y Lista
