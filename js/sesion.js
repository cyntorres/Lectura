// Esperamos a que todo el contenido de la página esté completamente cargado.
// Esto incluye los botones, el menú de navegación y cualquier otro elemento visual.
document.addEventListener("DOMContentLoaded", () => {

  // Recuperamos los datos de la sesión activa desde el navegador.
  // Esto nos permite saber si hay alguien conectado y qué tipo de usuario es.
  const sesion = JSON.parse(localStorage.getItem("sesion"));

  // Buscamos el contenedor del menú de navegación principal.
  const nav = document.querySelector(".navbar-nav");

  // Si no encontramos el menú, detenemos el script para evitar errores.
  if (!nav) return;

  // Definimos los enlaces comunes que se mostrarán a todos los usuarios.
  let linksBase = `
    <li class="nav-item"><a class="nav-link" href="categoria-comics.html">CÓMICS</a></li>
    <li class="nav-item"><a class="nav-link" href="categoria-mangas.html">MANGAS</a></li>
    <li class="nav-item"><a class="nav-link" href="categoria-libros.html">LIBROS</a></li>
    <li class="nav-item"><a class="nav-link" href="categoria-novelas.html">NOVELAS</a></li>
  `;

  // Si el usuario hace clic en el botón "Iniciar sesión", lo llevamos al login.
  document.getElementById("btn-login")?.addEventListener("click", () => {
    window.location.href = "login.html";
  });

  // Si hace clic en "Registrarse", lo llevamos al formulario de registro.
  document.getElementById("btn-registro")?.addEventListener("click", () => {
    window.location.href = "registro.html";
  });

  // Si hay una sesión activa (usuario conectado)
  if (sesion?.logueado) {

    // Ocultamos los botones de login y registro, ya que el usuario ya está conectado.
    const botonInicio = document.getElementById("btn-login");
    botonInicio.style.display = "none";

    const botonRegistro = document.getElementById("btn-registro");
    botonRegistro.style.display = "none";

    // Si el usuario es administrador
    if (sesion.tipo === "admin") {

      // Mostramos el botón que lleva al panel de administración
      const botonAdmin = document.getElementById("btn-admin");
      botonAdmin.style.display = "flex";

      if (botonAdmin) {
        botonAdmin.addEventListener("click", (e) => {
          e.preventDefault();
          window.location.href = "admin.html";
        });
      }

      // Mostramos el botón para cerrar sesión
      const botonCerrar = document.getElementById("btn-cerrar");
      botonCerrar.style.display = "flex";

      if (botonCerrar) {
        botonCerrar.addEventListener("click", (e) => {
          e.preventDefault();

          // Confirmación visual antes de cerrar sesión
          swal({
            title: "¿Cerrar sesión?",
            text: "Tu sesión se cerrará y volverás al inicio.",
            icon: "warning",
            buttons: ["Cancelar", "Cerrar sesión"],
            dangerMode: true,
          }).then((confirmado) => {
            if (confirmado) {
              localStorage.removeItem("sesion");
              window.location.href = "index.html";
            }
          });
        });
      }

      // Ocultamos los botones de perfil y carrito, ya que no aplican para administradores
      const botonPerfil = document.getElementById("btn-perfil");
      const botonCarrito = document.getElementById("btn-carrito");

      botonPerfil.style.display = "none";
      botonCarrito.style.display = "none";

      // Si ya estamos en el panel admin, ocultamos el botón para evitar redundancia
      if (botonAdmin && window.location.pathname.includes("admin.html")) {
        botonAdmin.style.display = "none";
      }

    } else {
      // Si el usuario es normal (no administrador)

      // Mostramos el botón de perfil
      const botonPerfil = document.getElementById("btn-perfil");
      botonPerfil.style.display = "flex";

      if (botonPerfil) {
        botonPerfil.addEventListener("click", (e) => {
          e.preventDefault();
          window.location.href = "perfil.html";
        });
      }

      // Mostramos el botón para cerrar sesión
      const botonCerrar = document.getElementById("btn-cerrar");
      botonCerrar.style.display = "flex";

      if (botonCerrar) {
        botonCerrar.addEventListener("click", (e) => {
          e.preventDefault();

          // Confirmación visual antes de cerrar sesión
          swal({
            title: "¿Cerrar sesión?",
            text: "Tu sesión se cerrará y volverás al inicio.",
            icon: "warning",
            buttons: ["Cancelar", "Cerrar sesión"],
            dangerMode: true,
          }).then((confirmado) => {
            if (confirmado) {
              localStorage.removeItem("sesion");
              window.location.href = "index.html";
            }
          });
        });
      }

      // Ocultamos el botón del panel admin, ya que no aplica para usuarios normales
      const botonPanel = document.getElementById("btn-admin");
      botonPanel.style.display = "none";
    }

  } else {
    // Si no hay sesión activa, ocultamos todos los botones que requieren estar conectado
    const botonPanel = document.getElementById("btn-admin");
    const botonPerfil = document.getElementById("btn-perfil");
    const botonCarrito = document.getElementById("btn-carrito");
    const botonCerrar = document.getElementById("btn-cerrar");

    botonPanel.style.display = "none";
    botonPerfil.style.display = "none";
    botonCarrito.style.display = "none";
    botonCerrar.style.display = "none";
  }

  // Finalmente, insertamos los enlaces base en el menú de navegación
  nav.innerHTML = linksBase;
});