const panelLogin = document.getElementById('panelLogin');
const panelAdmin = document.getElementById('panelAdmin');
const passwordInput = document.getElementById('passwordInput');
const errorLogin = document.getElementById('errorLogin');
const errorInventario = document.getElementById('errorInventario');
const tablaInventario = document.getElementById('tablaInventario');
const formNuevo = document.getElementById('formNuevo');

async function mostrarPanelCorrespondiente() {
  const res = await fetch('/api/admin/session', { credentials: 'same-origin' });
  const { isAdmin } = await res.json();
  if (isAdmin) {
    panelLogin.classList.add('oculto');
    panelAdmin.classList.add('activo');
    cargarInventario();
  } else {
    panelLogin.classList.remove('oculto');
    panelAdmin.classList.remove('activo');
  }
}

document.getElementById('btnLogin').addEventListener('click', async () => {
  errorLogin.textContent = '';
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ password: passwordInput.value }),
  });
  if (res.ok) {
    passwordInput.value = '';
    mostrarPanelCorrespondiente();
  } else {
    const data = await res.json().catch(() => ({}));
    errorLogin.textContent = data.error || 'No se pudo iniciar sesión';
  }
});

passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('btnLogin').click();
});

document.getElementById('btnLogout').addEventListener('click', async () => {
  await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
  mostrarPanelCorrespondiente();
});

function filaInventario(producto) {
  const tr = document.createElement('tr');
  tr.dataset.id = producto.id;
  tr.innerHTML = `
    <td><input value="${producto.nombre}" data-campo="nombre" /></td>
    <td><input value="${producto.marca}" data-campo="marca" /></td>
    <td><input type="number" step="0.01" min="0" value="${producto.precio}" data-campo="precio" /></td>
    <td><input type="number" min="0" value="${producto.stock}" data-campo="stock" /></td>
    <td><input value="${producto.descripcion || ''}" data-campo="descripcion" /></td>
    <td class="acciones">
      <button class="guardar">Guardar</button>
      <button class="peligro eliminar">Eliminar</button>
    </td>
  `;

  tr.querySelector('.guardar').addEventListener('click', async () => {
    errorInventario.textContent = '';
    const datos = {};
    tr.querySelectorAll('input').forEach((input) => {
      datos[input.dataset.campo] = input.value;
    });
    const res = await fetch(`/api/productos/${producto.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(datos),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      errorInventario.textContent = data.error || 'No se pudo guardar';
    }
  });

  tr.querySelector('.eliminar').addEventListener('click', async () => {
    if (!confirm(`¿Eliminar "${producto.nombre}" del inventario?`)) return;
    const res = await fetch(`/api/productos/${producto.id}`, {
      method: 'DELETE',
      credentials: 'same-origin',
    });
    if (res.ok) {
      tr.remove();
    } else {
      errorInventario.textContent = 'No se pudo eliminar';
    }
  });

  return tr;
}

async function cargarInventario() {
  const res = await fetch('/api/productos', { credentials: 'same-origin' });
  const productos = await res.json();
  tablaInventario.innerHTML = '';
  productos.forEach((p) => tablaInventario.appendChild(filaInventario(p)));
}

formNuevo.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorInventario.textContent = '';
  const datos = Object.fromEntries(new FormData(formNuevo).entries());
  const res = await fetch('/api/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(datos),
  });
  if (res.ok) {
    formNuevo.reset();
    cargarInventario();
  } else {
    const data = await res.json().catch(() => ({}));
    errorInventario.textContent = data.error || 'No se pudo agregar el producto';
  }
});

mostrarPanelCorrespondiente();
