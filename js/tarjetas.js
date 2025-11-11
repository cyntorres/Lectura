document.addEventListener("DOMContentLoaded", () => {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  const contenedor = document.getElementById("contenedor-productos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  productos.forEach((producto) => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("col");

    tarjeta.innerHTML = `
      <a href="#" class="text-decoration-none text-dark">
        <div class="card border-0">
          <img src="${producto.imagen || 'img/default.jpg'}" class="webtoon-img">
          <div class="px-2 pt-2">
            <div class="text-muted small">${producto.categoria || 'Sin categoría'}</div>
            <strong class="d-block text-truncate">${producto.nombre || 'Sin nombre'}</strong>
            <div class="text-dark small">$${producto.precio || '0'}</div>
          </div>
        </div>
      </a>
    `;
    contenedor.appendChild(tarjeta);
  });
});