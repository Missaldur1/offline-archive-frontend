# (Off)line Archive — Frontend

## 1. Descripción
Aplicación React universitaria con catálogo, colecciones, carrito, checkout con pagos simulados, cuenta, contacto y administración según el rol. Consume una API Spring Boot independiente.

## 2. Tecnologías
JavaScript; React y React DOM 19.3.0; Vite 8.4.0; Bootstrap 5.3.8; React Router DOM 7.18.7; Vitest 5.0.5 (versiones del lockfile). Jasmine 7.0.2 y Karma 6.4.4 y su configuración se conservan; `npm test` ejecuta Vitest.

## 3. Requisitos
Windows, Git, Node.js, npm y, como editor recomendado, Visual Studio Code. El equipo original usa Node 24.16.0 y npm 11.13.0. El lockfile contiene dependencias con requisitos recientes: jsdom exige `^22.22.2 || ^24.15.0 || >=26.0.0`. En el equipo de referencia, la copia independiente se instaló con `npm ci` y Node 24.16.0; no se ha validado en otro computador. El backend debe estar disponible para las funciones conectadas.

## 4. Descarga
El repositorio independiente aún no está publicado; sustituye el marcador cuando tenga URL:

```powershell
git clone "<URL_DEL_REPOSITORIO_FRONTEND_PENDIENTE>"
Set-Location offline-archive-frontend
```

## 5. Instalación
```powershell
npm ci
```
Instala las versiones definidas en `package-lock.json`. Si PowerShell bloquea `npm.ps1`, usa `npm.cmd ci` sin cambiar la política global.

## 6. API
La URL predeterminada es `http://localhost:8080/api/v1`. Para personalizarla:
```powershell
Copy-Item .env.example .env.local
notepad .env.local
```
Configura `VITE_API_URL=http://localhost:8080/api/v1`. Vite carga `.env.local`; reinicia el servidor tras editarlo. No incluyas secretos: las variables `VITE_` se entregan al navegador. Alternativa temporal:
```powershell
$env:VITE_API_URL = "http://localhost:8080/api/v1"
```

## 7. Ejecución
```powershell
npm run dev
```
Abre la dirección mostrada por Vite, habitualmente http://localhost:5173. Las funciones que consumen la API necesitan el backend.

Para una futura instancia auxiliar:
```powershell
$env:VITE_API_URL = "http://localhost:18081/api/v1"
npm.cmd run dev -- --host localhost --port 5175 --strictPort
```
El backend debe permitir el origen `http://localhost:5175`. La base `offline_archive_separacion_test` se creó en el equipo de referencia; en otro equipo debe crearse antes de utilizarla.

## 8. Compilación y pruebas
```powershell
npm run build
npm test
npm run test:coverage
```
La compilación se genera en `dist/` y la cobertura en `coverage/`. Validación de la copia independiente: 70 pruebas aprobadas en 15 archivos; compilación correcta. Cobertura: 41,17 % sentencias, 33,30 % ramas, 39,76 % funciones y 42,02 % líneas. Estos resultados corresponden al equipo de referencia, no a otro computador.

## 9. Errores frecuentes
- Comprueba `node --version` y `npm --version` si hay incompatibilidades.
- Ejecuta `npm ci` si faltan dependencias.
- Si el puerto está ocupado, elige otro y configura su origen en CORS.
- Si la API no responde, verifica backend y `VITE_API_URL`, incluida la terminación `/api/v1`.
- Ante errores CORS, compara el origen exacto del navegador con `CORS_ALLOWED_ORIGINS`.
- Si expira la sesión, vuelve a ingresar; la renovación depende del backend y la cookie.

Limitación aceptada: login y registro del frontend limitan la contraseña a 10 caracteres, aunque el backend admite claves más largas.

## 10. Datos académicos
El README original identifica a Misael Rojas y Jeannette Figueroa como integrantes. DSY1104 — Desarrollo Fullstack II; sección Fullstack-003; profesor Freddy Campos; Duoc UC; Evaluación Parcial N.º 3. El historial incluye otros autores y alias; los créditos y aportes individuales deben confirmarse con el grupo.
