require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'perfumeria-demo-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 2 },
  })
);
app.use(express.static(path.join(__dirname, 'public')));

function requireAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  return res.status(401).json({ error: 'No autorizado' });
}

// --- Catálogo público ---
app.get('/api/productos', async (req, res, next) => {
  try {
    const productos = await store.listar();
    res.json(productos);
  } catch (err) {
    next(err);
  }
});

// --- Sesión de administrador ---
app.get('/api/admin/session', (req, res) => {
  res.json({ isAdmin: Boolean(req.session && req.session.isAdmin) });
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  const esperado = process.env.ADMIN_PASSWORD || 'perfume123';
  if (password && password === esperado) {
    req.session.isAdmin = true;
    return res.json({ ok: true });
  }
  res.status(401).json({ error: 'Contraseña incorrecta' });
});

app.post('/api/admin/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// --- Inventario (requiere admin) ---
app.post('/api/productos', requireAdmin, async (req, res, next) => {
  try {
    const nuevo = await store.crear(req.body || {});
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
});

app.put('/api/productos/:id', requireAdmin, async (req, res, next) => {
  try {
    const actualizado = await store.actualizar(req.params.id, req.body || {});
    if (!actualizado) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(actualizado);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/productos/:id', requireAdmin, async (req, res, next) => {
  try {
    const ok = await store.eliminar(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Producto no encontrado' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`Tienda de perfumes escuchando en http://localhost:${PORT} (datos: ${store.modo})`);
});
