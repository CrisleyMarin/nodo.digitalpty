const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'productos.json');

function leer() {
  const contenido = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(contenido);
}

function guardar(productos) {
  fs.writeFileSync(filePath, JSON.stringify(productos, null, 2));
}

async function listar() {
  return leer();
}

async function obtener(id) {
  const productos = leer();
  return productos.find((p) => p.id === Number(id)) || null;
}

async function crear(datos) {
  const productos = leer();
  const id = productos.length ? Math.max(...productos.map((p) => p.id)) + 1 : 1;
  const nuevo = {
    id,
    nombre: datos.nombre || '',
    marca: datos.marca || '',
    precio: Number(datos.precio) || 0,
    stock: Number(datos.stock) || 0,
    descripcion: datos.descripcion || '',
  };
  productos.push(nuevo);
  guardar(productos);
  return nuevo;
}

async function actualizar(id, datos) {
  const productos = leer();
  const idx = productos.findIndex((p) => p.id === Number(id));
  if (idx === -1) return null;
  const actual = productos[idx];
  productos[idx] = {
    ...actual,
    nombre: datos.nombre !== undefined ? datos.nombre : actual.nombre,
    marca: datos.marca !== undefined ? datos.marca : actual.marca,
    precio: datos.precio !== undefined ? Number(datos.precio) : actual.precio,
    stock: datos.stock !== undefined ? Number(datos.stock) : actual.stock,
    descripcion: datos.descripcion !== undefined ? datos.descripcion : actual.descripcion,
  };
  guardar(productos);
  return productos[idx];
}

async function eliminar(id) {
  const productos = leer();
  const idx = productos.findIndex((p) => p.id === Number(id));
  if (idx === -1) return false;
  productos.splice(idx, 1);
  guardar(productos);
  return true;
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
