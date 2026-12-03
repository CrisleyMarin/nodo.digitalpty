const { google } = require('googleapis');

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_NAME = process.env.GOOGLE_SHEET_TAB || 'Productos';
const RANGE = `${SHEET_NAME}!A2:F`;

function getAuth() {
  return new google.auth.JWT(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    null,
    (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    ['https://www.googleapis.com/auth/spreadsheets']
  );
}

async function getSheets() {
  const auth = getAuth();
  await auth.authorize();
  return google.sheets({ version: 'v4', auth });
}

function filaAProducto(fila, indice) {
  return {
    id: Number(fila[0]) || indice + 1,
    nombre: fila[1] || '',
    marca: fila[2] || '',
    precio: Number(fila[3]) || 0,
    stock: Number(fila[4]) || 0,
    descripcion: fila[5] || '',
  };
}

async function listar() {
  const sheets = await getSheets();
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: RANGE,
  });
  const filas = data.values || [];
  return filas.map(filaAProducto);
}

async function obtener(id) {
  const productos = await listar();
  return productos.find((p) => p.id === Number(id)) || null;
}

async function crear(datos) {
  const sheets = await getSheets();
  const productos = await listar();
  const id = productos.length ? Math.max(...productos.map((p) => p.id)) + 1 : 1;
  const nuevo = {
    id,
    nombre: datos.nombre || '',
    marca: datos.marca || '',
    precio: Number(datos.precio) || 0,
    stock: Number(datos.stock) || 0,
    descripcion: datos.descripcion || '',
  };
  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: RANGE,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[nuevo.id, nuevo.nombre, nuevo.marca, nuevo.precio, nuevo.stock, nuevo.descripcion]],
    },
  });
  return nuevo;
}

async function actualizar(id, datos) {
  const sheets = await getSheets();
  const productos = await listar();
  const idx = productos.findIndex((p) => p.id === Number(id));
  if (idx === -1) return null;
  const actual = productos[idx];
  const actualizado = {
    ...actual,
    nombre: datos.nombre !== undefined ? datos.nombre : actual.nombre,
    marca: datos.marca !== undefined ? datos.marca : actual.marca,
    precio: datos.precio !== undefined ? Number(datos.precio) : actual.precio,
    stock: datos.stock !== undefined ? Number(datos.stock) : actual.stock,
    descripcion: datos.descripcion !== undefined ? datos.descripcion : actual.descripcion,
  };
  const numeroFila = idx + 2;
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAME}!A${numeroFila}:F${numeroFila}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        actualizado.id,
        actualizado.nombre,
        actualizado.marca,
        actualizado.precio,
        actualizado.stock,
        actualizado.descripcion,
      ]],
    },
  });
  return actualizado;
}

async function obtenerGidHoja(sheets) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
  const hoja = meta.data.sheets.find((s) => s.properties.title === SHEET_NAME);
  return hoja ? hoja.properties.sheetId : 0;
}

async function eliminar(id) {
  const sheets = await getSheets();
  const productos = await listar();
  const idx = productos.findIndex((p) => p.id === Number(id));
  if (idx === -1) return false;
  const numeroFila = idx + 2;
  const sheetId = await obtenerGidHoja(sheets);
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: { sheetId, dimension: 'ROWS', startIndex: numeroFila - 1, endIndex: numeroFila },
          },
        },
      ],
    },
  });
  return true;
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
