// Esperamos a que todo el contenido de la página esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {

  // Recuperamos la sesión activa desde el navegador
  const sesion = JSON.parse(localStorage.getItem("sesion"));

  // Verificamos si hay una sesión activa y si el usuario es administrador
  // Si no lo es, mostramos una alerta y redirigimos a la página principal
  if (!sesion || sesion.tipo !== "admin") {
    swal("Acceso denegado", "Esta sección es solo para administradores.", "error")
      .then(() => {
        window.location.href = "index.html";
      });
    return;
  }

  // Si el usuario es admin, cargamos los productos en la tabla
  cargarProductos();

  // Obtenemos el formulario de registro de productos
  const form = document.getElementById("form-producto");

  // Si el formulario existe, escuchamos el evento de envío
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevenimos el envío tradicional

      // Creamos un nuevo objeto con los datos del formulario
      const nuevoProducto = {
        nombre: document.getElementById("nombre").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        precio: parseFloat(document.getElementById("precio").value),
        stock: parseInt(document.getElementById("stock").value),
        imagen: document.getElementById("imagen").value.trim()
      };

      // Recuperamos la lista de productos actual o creamos una nueva
      const productos = JSON.parse(localStorage.getItem("productos")) || [];

      // Agregamos el nuevo producto a la lista
      productos.push(nuevoProducto);

      // Guardamos la lista actualizada en el navegador
      localStorage.setItem("productos", JSON.stringify(productos));

      // Limpiamos el formulario y recargamos la tabla
      form.reset();
      cargarProductos();

      // Mostramos una alerta de confirmación
      swal("Producto agregado", "El producto fue registrado correctamente.", "success");
    });
  }
});


// Función que carga todos los productos en la tabla
function cargarProductos() {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  const tabla = document.getElementById("tabla-productos");

  if (!tabla) return;

  // Limpiamos la tabla antes de volver a llenarla
  tabla.innerHTML = "";

  // Recorremos cada producto y lo insertamos como fila en la tabla
  productos.forEach((producto, index) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${index + 1}</td>
      <td>${producto.nombre}</td>
      <td>${producto.categoria}</td>
      <td>$${producto.precio}</td>
      <td>${producto.stock}</td>
      <td><img src="${producto.imagen}" alt="${producto.nombre}" style="height: 40px; border-radius: 4px;"></td>
      <td class="text-end">
        <button class="btn btn-outline-secondary btn-sm me-1" onclick="moverFila(${index}, 'arriba')">↑</button>
        <button class="btn btn-outline-secondary btn-sm me-1" onclick="moverFila(${index}, 'abajo')">↓</button>
        <button class="btn btn-warning btn-sm me-1" onclick="editarProducto(${index})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarProducto(${index})">Eliminar</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}


// Función para mover un producto hacia arriba o abajo en la tabla
function moverFila(index, direccion) {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  // Intercambiamos posiciones según la dirección
  if (direccion === "arriba" && index > 0) {
    [productos[index - 1], productos[index]] = [productos[index], productos[index - 1]];
  }

  if (direccion === "abajo" && index < productos.length - 1) {
    [productos[index], productos[index + 1]] = [productos[index + 1], productos[index]];
  }

  // Guardamos el nuevo orden y recargamos la tabla
  localStorage.setItem("productos", JSON.stringify(productos));
  cargarProductos();
}


// Función para editar un producto directamente en la tabla
function editarProducto(index) {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];
  const tabla = document.getElementById("tabla-productos");
  if (!tabla) return;

  const producto = productos[index];

  // Reemplazamos la fila por campos editables
  const fila = tabla.rows[index];
  fila.innerHTML = `
    <td>${index + 1}</td>
    <td><input type="text" class="form-control" id="edit-nombre" value="${producto.nombre}"></td>
    <td><input type="text" class="form-control" id="edit-categoria" value="${producto.categoria}"></td>
    <td><input type="number" class="form-control" id="edit-precio" value="${producto.precio}"></td>
    <td><input type="number" class="form-control" id="edit-stock" value="${producto.stock}"></td>
    <td><input type="text" class="form-control" id="edit-imagen" value="${producto.imagen}"></td>
    <td>
      <button class="btn btn-success btn-sm me-2" onclick="guardarEdicion(${index})">Guardar</button>
      <button class="btn btn-secondary btn-sm" onclick="cargarProductos()">Cancelar</button>
    </td>
  `;
}


// Función que guarda los cambios realizados en un producto editado
function guardarEdicion(index) {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  // Actualizamos los datos del producto con los nuevos valores
  productos[index] = {
    ...productos[index],
    nombre: document.getElementById("edit-nombre").value.trim(),
    categoria: document.getElementById("edit-categoria").value.trim(),
    precio: parseFloat(document.getElementById("edit-precio").value),
    stock: parseInt(document.getElementById("edit-stock").value),
    imagen: document.getElementById("edit-imagen").value.trim()
  };

  // Guardamos los cambios y recargamos la tabla
  localStorage.setItem("productos", JSON.stringify(productos));
  cargarProductos();

  // Confirmación visual
  swal("Producto actualizado", "Los cambios se han guardado correctamente.", "success");
}


// Función para eliminar un producto de la lista
function eliminarProducto(index) {
  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  // Confirmación antes de eliminar
  swal({
    title: "¿Estás segura?",
    text: "Este producto será eliminado permanentemente.",
    icon: "warning",
    buttons: ["Cancelar", "Eliminar"],
    dangerMode: true,
  }).then((confirmado) => {
    if (confirmado) {
      productos.splice(index, 1); // Eliminamos el producto
      localStorage.setItem("productos", JSON.stringify(productos));
      cargarProductos(); // Recargamos la tabla
      mostrarTarjetas(); // Si hay tarjetas visuales, también se actualizan
      swal("Eliminado", "El producto ha sido eliminado.", "success");
    }
  });
}