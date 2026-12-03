# Essence · Demo Tienda de Perfumes

Demo simple de una tienda de perfumes con:

- **Catálogo público** (`/`): lista de perfumes con marca, descripción, precio y disponibilidad.
- **Panel de administración** (`/admin.html`): login por contraseña, para agregar, editar y eliminar productos del inventario.
- **Backend** en Node.js + Express, con una capa de datos que usa un archivo local (`data/productos.json`) por defecto, o **Google Sheets** si se configura.

## Instalación y arranque

```powershell
cd tienda-perfumes
npm install
copy .env.example .env
npm start
```

Abre `http://localhost:3000` para el catálogo y `http://localhost:3000/admin.html` para el panel de administración (contraseña por defecto: `perfume123`, cámbiala en `.env`).

## Usar Google Sheets como base de datos

Por defecto la app guarda el inventario en `data/productos.json`. Para usar una hoja de Google Sheets real:

1. Crea una hoja de cálculo en Google Sheets.
2. Renombra la primera pestaña a `Productos` (o el nombre que pongas en `GOOGLE_SHEET_TAB`).
3. En la fila 1 pon los encabezados: `id | nombre | marca | precio | stock | descripcion`.
4. Agrega tus productos a partir de la fila 2 (puedes copiar los datos de `data/productos.json`).
5. En [Google Cloud Console](https://console.cloud.google.com/):
   - Crea o usa un proyecto.
   - Habilita la **Google Sheets API**.
   - Crea una **cuenta de servicio** y descarga su clave JSON.
6. Comparte la hoja de cálculo con el **email de la cuenta de servicio** (el que termina en `...iam.gserviceaccount.com`), con permiso de **Editor**.
7. En `.env` completa:
   ```
   GOOGLE_SHEET_ID=<el ID de la hoja, está en la URL>
   GOOGLE_SERVICE_ACCOUNT_EMAIL=<email de la cuenta de servicio>
   GOOGLE_PRIVATE_KEY=<private_key del JSON, entre comillas, con \n literales>
   ```
8. Reinicia el servidor (`npm start`). En la consola verás `datos: google-sheets` si la conexión fue exitosa.

Si cualquiera de esas tres variables falta, la app sigue funcionando normalmente con el archivo JSON local.

## Estructura

```
tienda-perfumes/
├── server.js            # servidor Express y rutas API
├── lib/
│   ├── store.js          # elige JSON local o Google Sheets
│   ├── jsonStore.js       # almacenamiento en data/productos.json
│   └── sheetsStore.js     # almacenamiento en Google Sheets
├── data/productos.json   # datos de ejemplo
└── public/
    ├── index.html         # catálogo público
    ├── admin.html          # panel de administración
    ├── css/styles.css
    └── js/catalog.js, admin.js
```

## Notas

- La autenticación de admin es intencionalmente simple (una sola contraseña compartida) porque es un demo. Para producción se recomienda un sistema de usuarios real.
- El inventario eliminado en Google Sheets borra la fila completa; en el archivo local simplemente se quita del arreglo.
