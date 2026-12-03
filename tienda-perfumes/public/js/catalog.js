const PALETA = ['#c9a66b', '#a8763e', '#8c6239', '#d8c3a5', '#b98b4e', '#9b6b43', '#e0b989', '#7a5429'];

function formatearPrecio(valor) {
  return `$${Number(valor).toFixed(2)}`;
}

function crearTarjeta(producto, indice) {
  const color = PALETA[indice % PALETA.length];
  const agotado = producto.stock <= 0;
  return `
    <div class="tarjeta-producto">
      <span class="badge ${agotado ? 'agotado' : ''}">${agotado ? 'Agotado' : `${producto.stock} en stock`}</span>
      <div class="frasco" style="background:${color}"></div>
      <p class="marca">${producto.marca}</p>
      <h3>${producto.nombre}</h3>
      <p class="descripcion">${producto.descripcion || ''}</p>
      <div class="precio">${formatearPrecio(producto.precio)}</div>
    </div>
  `;
}

async function cargarCatalogo() {
  const grid = document.getElementById('grid');
  try {
    const res = await fetch('/api/productos');
    if (!res.ok) throw new Error('Error al cargar productos');
    const productos = await res.json();
    if (!productos.length) {
      grid.innerHTML = '<p>No hay productos disponibles por el momento.</p>';
      return;
    }
    grid.innerHTML = productos.map((p, i) => crearTarjeta(p, i)).join('');
  } catch (err) {
    grid.innerHTML = '<p>No se pudo cargar el catálogo. Intenta de nuevo más tarde.</p>';
    console.error(err);
  }
}

cargarCatalogo();
