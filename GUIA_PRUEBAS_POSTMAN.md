#  Guía Completa de Pruebas - DevLocker v1 API

##  Cambios Realizados

1. **Archivo `.env` verificado** - Contiene `JWT_SECRET` requerido
2. **Rutas de snippets reordenadas** - `/search/:language` AHORA está antes de `/:id` para evitar conflictos
3. **Colección Postman actualizada** - Agregado campo `schema` para mejor compatibilidad

---

## 🚀 Paso 1: Asegurar que MongoDB esté Ejecutándose

Abre una terminal nueva y verifica que el servicio esté levantado. Puedes usar cualquiera de estas opciones dependiendo de cómo lo tengas instalado:

```bash
# versión instalada (si está en el PATH)
mongo --version

# comprobar que hay un proceso escuchando en el puerto 27017 (Linux/macOS)
# en Windows puedes usar netstat o el Administrador de tareas
netstat -ano | findstr 27017

# con Docker:
docker ps | grep mongo
```

Si no está corriendo, inicia MongoDB localmente o arranca el contenedor Docker:

```bash
# MongoDB local (servicio)
# en Windows usa "net start MongoDB" o el Servicio desde el panel de Control
# en Linux/macOS:
mongod --dbpath ./data/db

# o con Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Una vez que el servidor esté activo, vuelve a este documento y sigue al siguiente paso.


##  Paso 2: Iniciar el Servidor

En la raíz del proyecto:

```bash
npm start
```

Deberías ver:

```
 DevLocker v1 API escuchando en puerto 5000
 MongoDB conectado correctamente
```

---

##  Paso 3: Importar la Colección Postman

1. Abre **Postman**
2. Click en **Import** (arriba a la izquierda)
3. Selecciona **File** → `DevLocker_v1.postman_collection.json`
4. Click en **Import**

---

##  Paso 4: Configurar Variables de Entorno (Environment)

En Postman:

1. Click en el icono de **Environments** (a la izquierda)
2. Click en **Create** → nuevo environment llamado `DevLocker Local`
3. Agrega estas variables:

   | Variable   | Initial Value          | Current Value          |
   |------------|------------------------|------------------------|
   | `baseUrl`  | `http://localhost:5000`| `http://localhost:5000`|
   | `token`    |                        |                        |
   | `snippetId`|                        |                        |
   | `userId`   |                        |                        |

4. Click en **Save**
5. Selecciona este environment en el dropdown superior de Postman

---

##  Paso 5: Ejecutar las Pruebas en ORDEN

### **Parte 1: Autenticación**

#### 1️ Registrar Usuario A

**Endpoint:** `POST http://localhost:5000/api/v1/auth/register`

**Body** (raw JSON):
```json
{
  "name": "Usuario A",
  "email": "usuarioa@example.com",
  "password": "password123"
}
```

**Esperado:**
- Status: **201 Created**
- Response contiene `token`
- Copiar el `token` de la respuesta

#### 2️ Login Usuario A

**Endpoint:** `POST http://localhost:5000/api/v1/auth/login`

**Body:**
```json
{
  "email": "usuarioa@example.com",
  "password": "password123"
}
```

**Esperado:**
- Status: **200 OK**
- Recibir nuevo `token`

** IMPORTANTE:** Copia este token haciendo clic en el valor en la respuesta, luego:
1. Click en **Environment** (arriba a la derecha)
2. Editar la variable `token`
3. Pegar el token en **Current Value**
4. Save

#### 3️ Obtener Mi Info

**Endpoint:** `GET http://localhost:5000/api/v1/auth/me`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
(Se rellena automáticamente con `{{token}}`)

**Esperado:**
- Status: **200 OK**
- Devuelve el usuario autenticado

---

### **Parte 2: Snippets (CRUD)**

#### 4️ Crear un Snippet

**Endpoint:** `POST http://localhost:5000/api/v1/snippets`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "title": "Función para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => { return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email); }",
  "tags": ["validation", "email"],
  "description": "Validación de email con regex"
}
```

**Esperado:**
- Status: **201 Created**
- Response contiene un `_id` (MongoDB ID del snippet)
- **Copiar el `_id` y guardarlo en la variable `snippetId`**

#### 5️⃣ Obtener Todos los Snippets

**Endpoint:** `GET http://localhost:5000/api/v1/snippets`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Esperado:**
- Status: **200 OK**
- Array de snippets creados por el usuario
- Campo `count` muestra cuántos snippets hay

#### 6️ Obtener un Snippet por ID

**Endpoint:** `GET http://localhost:5000/api/v1/snippets/{{snippetId}}`

(Usa la variable `{{snippetId}}` que copiaste en el paso 4)

**Headers:**
```
Authorization: Bearer {{token}}
```

**Esperado:**
- Status: **200 OK**
- Devuelve el snippet específico

#### 7️ Actualizar un Snippet

**Endpoint:** `PUT http://localhost:5000/api/v1/snippets/{{snippetId}}`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer {{token}}
```

**Body:**
```json
{
  "title": "Función MEJORADA para validar email",
  "language": "javascript",
  "code": "const validateEmail = (email) => { const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/; return regex.test(email); }",
  "tags": ["validation", "email", "improved"]
}
```

**Esperado:**
- Status: **200 OK**
- El snippet está actualizado

#### 8️ Buscar Snippets por Lenguaje

**Endpoint:** `GET http://localhost:5000/api/v1/snippets/search/javascript`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Esperado:**
- Status: **200 OK**
- Devuelve solo snippets en JavaScript

#### 9️ Eliminar un Snippet

**Endpoint:** `DELETE http://localhost:5000/api/v1/snippets/{{snippetId}}`

**Headers:**
```
Authorization: Bearer {{token}}
```

**Esperado:**
- Status: **200 OK**
- Mensaje: `"Snippet eliminado correctamente"`
- El snippet ha sido removido de la BD

---

##  Errores Comunes y Soluciones

### **Error: "MongoDB conectado correctamente" NO aparece**
- Asegurate que MongoDB está corriendo
- En `.env`, verifica que `MONGODB_URI` es correcto
- Reinicia el servidor

### **Error: 401 "No autorizado - Token no encontrado"**
- Falta el token en la variable `{{token}}`
- El token expiró (tiene duración de 7 días)
- Haz login nuevamente

### **Error: 403 "No autorizado para acceder a este snippet"**
- Intentas acceder a un snippet de otro usuario
- Cada usuario solo puede ver sus propios snippets

### **Error: 404 "Snippet no encontrado"**
- El `_id` en `{{snippetId}}` es incorrecto
- El snippet fue eliminado
- El usuario no es el propietario

### **Error: Ruta `/search/javascript` retorna 404**
- Esto fue **SOLUCIONADO** reordenando las rutas
- Asegúrate de que los cambios en `snippetRoutes.js` estén aplicados

---

## 📊 Flujo Completo Recomendado

```
1. Registrar Usuario A ✅
2. Login Usuario A ✅
3. Obtener Mi Info ✅
4. Crear Snippet 1 ✅
5. Crear Snippet 2 ✅
6. Obtener Todos ✅
7. Obtener por ID ✅
8. Actualizar ✅
9. Buscar por Lenguaje ✅
10. Eliminar ✅
```

---

## 🎯 Verificación Final

Cuando hayas completado todos los pasos, deberías tener:

- ✅ 2+ snippets creados
- ✅ 1+ snippet actualizado
- ✅ Búsqueda por lenguaje funcionando
- ✅ Eliminación funcionando
- ✅ Autenticación con JWT activa

Si todo funciona, **tu API está lista para producción** (solo agrega JWT_SECRET más seguro).

---

**¿Preguntas?** Revisa los archivos:
- [authController.js](src/controllers/authController.js)
- [snippetController.js](src/controllers/snippetController.js)
- [authRoutes.js](src/routes/authRoutes.js)
- [snippetRoutes.js](src/routes/snippetRoutes.js)
