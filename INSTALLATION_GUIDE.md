# 🚀 Guía de Instalación DevLocker v1 (Windows)

## ✅ Requisitos Previos

Verifica que tienes instalado:

### 1️⃣ Node.js

Abre PowerShell y verifica:

```powershell
node --version
npm --version
```

**Si no aparece nada:**
- Descarga desde [nodejs.org](https://nodejs.org)
- Instala versión LTS (Long Term Support)
- Reinicia PowerShell después de instalar

### 2️⃣ MongoDB

Dos opciones:

#### Opción A: MongoDB Local (Recomendado para desarrollo)

1. Descarga desde [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Ejecuta el instalador
3. En PowerShell verifica:
   ```powershell
   mongod --version
   ```

#### Opción B: MongoDB Atlas (Cloud - Gratis)

1. Ve a [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Crea cuenta gratuita
3. Crea un cluster
4. Obtén la conexión string
5. Copia en `.env` → `MONGODB_URI`

---

## 📦 Instalación del Proyecto

### 1️⃣ Navigate to Folder

```powershell
cd "C:\Users\JORGE\OneDrive\Desktop\electiva. primer trabajo"
```

### 2️⃣ Instalar Dependencias

```powershell
npm install
```

**Esto instalará:**
- express
- mongoose
- bcryptjs
- jsonwebtoken
- express-validator
- dotenv
- cors
- nodemon (desarrollo)

### 3️⃣ Verificar Instalación

```powershell
npm --version
```

Deberías ver algo como: `6.x.x` o `7.x.x`

---

## 🔧 Configuración de Variables de Entorno

### Opción A: Usar el archivo .env existente (RÁPIDO)

El archivo `.env` ya está configurado con valores por defecto:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jj
JWT_SECRET=tu_clave_super_secreta_change_in_production_12345678
ENVIRONMENT=development
```

**⚠️ IMPORTANTE PARA PRODUCCIÓN:**
- Cambiar `JWT_SECRET` a algo muy seguro
- Cambiar `ENVIRONMENT` a `production`
- No compartir `.env` públicamente

### Opción B: Crear archivo .env personalizado

1. Copia `-.env.example` a `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```

2. Edita `.env` usando Notepad o VS Code

---

## 🗄️ Iniciar MongoDB

### Opción A: MongoDB Local

Abre una **NUEVA terminal PowerShell** y ejecuta:

```powershell
mongod
```

Deberías ver:
```
Waiting for connections on port 27017
```

**⚠️ IMPORTANTE:** Mantén esta terminal abierta mientras usas la API

### Opción B: MongoDB Atlas (Cloud)

Si usas Atlas, solo necesitas:
1. Tener la `MONGODB_URI` correcta en `.env`
2. Tener conexión a Internet

---

## ▶️ Iniciar el Servidor

Abre una **nueva terminal PowerShell** y ejecuta:

```powershell
npm run dev
```

Deberías ver:
```
✅ MongoDB conectado correctamente
✅ DevLocker v1 API escuchando en puerto 5000
🌐 http://localhost:5000/api/v1/health
```

---

## 🧪 Probar Que Funciona

Abre una **tercera terminal** o navegador:

### 1️⃣ Test de Salud

```powershell
curl http://localhost:5000/api/v1/health
```

Deberías ver:
```json
{
  "success": true,
  "message": "DevLocker v1 API está funcionando"
}
```

### 2️⃣ Registrar Usuario

```powershell
$body = @{
  name = "Test User"
  email = "test@example.com"
  password = "password123"
} | ConvertTo-Json

curl -X POST http://localhost:5000/api/v1/auth/register `
  -Headers @{"Content-Type" = "application/json"} `
  -Body $body
```

Si funciona, verás un token JWT en la respuesta ✅

---

## 🎯 Estructura de Carpetas

```
tu-proyecto/
├── src/                    ← Código fuente
│   ├── config/            ← MongoDB
│   ├── models/            ← User, Snippet
│   ├── middleware/        ← Auth, Error, AsyncHandler
│   ├── controllers/       ← Lógica
│   ├── routes/            ← Endpoints
│   └── server.js          ← App principal
├── .env                   ← Variables (NO subir a Git)
├── package.json           ← Dependencias
├── README.md              ← Documentación
└── ...más archivos
```

---

## 🔧 Otros Comandos Útiles

### Detener el Servidor

En la terminal de dev:
```powershell
Ctrl + C
```

### Limpiar e Reinstalar Dependencias

```powershell
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json
npm install
```

### Iniciar en Producción

```powershell
npm start
```

### Ver Logs en Tiempo Real

```powershell
npm run dev
```

---

## 🐛 Solucionar Problemas

### ❌ Error: "MongoDB connection refused"

**Solución:**
```powershell
# Terminal 1: Inicia MongoDB
mongod

# Terminal 2: Inicia servidor
npm run dev
```

### ❌ Error: "Port 5000 already in use"

**Solución A: Cambiar puerto**
- Edita `.env` → `PORT=5001`
- Reinicia servidor

**Solución B: Matar proceso**
```powershell
Get-Process node | Stop-Process -Force
```

### ❌ Error: "Cannot find module"

**Solución:**
```powershell
npm install
```

### ❌ Error: "JWT signature invalid"

**Solución:**
- Cambiar `JWT_SECRET` en `.env` a algo más largo
- Regenerar token

### ❌ CORS Error en requests

**Solución:**
- Verificar que `Authorization: Bearer token` está en headers
- Usar `Content-Type: application/json`

---

## 🎓 Próximos Pasos

Después de instalar:

1. **Lee** [QUICK_START.md](QUICK_START.md)
2. **Prueba** con cURL o Postman
3. **Lee** [README.md](README.md) para entender endpoints
4. **Revisa** [HTTP_EXAMPLES.md](HTTP_EXAMPLES.md) para ejemplos
5. **Estudia** [FILE_STRUCTURE.md](FILE_STRUCTURE.md) para entender código

---

## 📱 Postman Setup (Recomendado)

1. Descarga [Postman](https://www.postman.com/downloads/)
2. Abre Postman
3. `File` → `Import`
4. Selecciona `DevLocker_v1.postman_collection.json`
5. Automático: Tendrás todas las peticiones configuradas

---

## ✅ Checklist de Instalación

- [ ] Node.js instalado
- [ ] MongoDB corriendo (o Atlas configurado)
- [ ] `npm install` ejecutado
- [ ] `.env` configurado
- [ ] `npm run dev` funciona
- [ ] GET `/health` responde con 200
- [ ] Puedes registrar usuario

---

## 🆘 Necesitas Ayuda?

### Revisar logs:
```powershell
# En la terminal de npm run dev
# Los errores aparecen con ❌
```

### Comprobar conexión MongoDB:
```powershell
# En otra terminal
mongosh  # o mongo en versiones antiguas
> show dbs
```

### Validar .env:
```powershell
# Abre .env en VS Code
# Verifica que está bien con formato:
# KEY=value
# (sin comillas)
```

---

## 🚀 ¡Listo!

Tu API DevLocker v1 está instalada y corriendo.

Ahora puedes:
- ✅ Crear usuarios
- ✅ Authenticar con JWT
- ✅ Crear snippets privados
- ✅ Acceder solo a tus snippets

**¡Que disfrutes la API!** 🎉
