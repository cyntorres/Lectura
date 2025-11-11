// Esperamos a que toda la página esté completamente cargada antes de ejecutar el código.
// Esto incluye el formulario, los botones y todos los elementos visuales.
// Así evitamos errores por intentar acceder a algo que aún no se ha dibujado en pantalla.
document.addEventListener("DOMContentLoaded", () => {

  // Buscamos si ya hay usuarios guardados en el navegador.
  // Si no hay ninguno, comenzamos con una lista vacía para poder agregar nuevos.
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Revisamos si ya existe un usuario con el correo del administrador.
  // Esto evita que se creen múltiples administradores por error.
  const existeAdmin = usuarios.some(user => user.email === "admin@lectura.com");

  // Si no encontramos un administrador, lo creamos automáticamente.
  // Esto garantiza que siempre haya al menos un usuario con permisos especiales.
  if (!existeAdmin) {
    const admin = {
      nombre: "Administrador",          // Nombre visible del administrador
      usuario: "admin",                 // Nombre de usuario para iniciar sesión
      email: "admin@lectura.com",       // Correo electrónico asociado
      password: "Admin123",             // Contraseña inicial
      tipo: "admin"                     // Rol que define sus permisos dentro del sistema
    };

    // Agregamos este nuevo administrador a la lista de usuarios.
    usuarios.push(admin);

    // Guardamos la lista actualizada en el navegador para que esté disponible en futuras visitas.
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Mostramos un mensaje en la consola para confirmar que el administrador fue creado.
    console.log("¡Se ha creado el usuario admin por defecto!");
  }
});


// Esta función se encarga de iniciar sesión cuando el usuario ingresa su correo y contraseña.
function login(email, password) {

  // Recuperamos la lista de usuarios guardada en el navegador.
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Buscamos si hay algún usuario que coincida exactamente con el correo y la contraseña ingresados.
  const usuario = usuarios.find(u => u.email === email && u.password === password);

  // Si encontramos una coincidencia...
  if (usuario) {
    // Guardamos en el navegador que el usuario está conectado.
    // También registramos su nombre de usuario y su tipo (normal o administrador).
    localStorage.setItem("sesion", JSON.stringify({
      logueado: true,
      usuario: usuario.usuario,
      tipo: usuario.tipo
    }));

    // Verificamos si el sistema había guardado una página de destino para redirigir después del login.
    const destino = localStorage.getItem("redirigirDespues") || "index.html";
    localStorage.removeItem("redirigirDespues"); // Eliminamos ese dato para no usarlo más tarde

    // Mostramos una alerta visual de bienvenida con SweetAlert.
    // El usuario verá un mensaje claro y estético antes de ser redirigido.
    swal("Bienvenido", `Has iniciado sesión como ${usuario.usuario}`, "success")
      .then(() => {
        window.location.href = destino; // Redirigimos al usuario
      });

  } else {
    // Si no se encuentra ningún usuario con esos datos, mostramos una alerta visual.
    // Esto ayuda al usuario a entender que debe revisar sus credenciales.
    swal("Error de acceso", "Correo o contraseña incorrectos.", "error");
  }
}


// Esperamos nuevamente a que la página esté lista antes de trabajar con el formulario de login.
document.addEventListener("DOMContentLoaded", () => {

  // Buscamos el formulario de inicio de sesión por su ID.
  const formLogin = document.getElementById("form-login");

  // Si el formulario existe en la página actual, seguimos con la lógica.
  if (formLogin) {

    // Escuchamos el momento en que el usuario intenta enviar el formulario.
    formLogin.addEventListener("submit", function (e) {
      e.preventDefault(); // Cancelamos el envío automático para poder validar primero

      // Extraemos los valores que el usuario escribió en los campos de correo y contraseña.
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      // Si ambos campos están completos, intentamos iniciar sesión.
      if (email && password) {
        login(email, password);
      } else {
        // Si falta alguno, mostramos una advertencia visual con SweetAlert.
        // Esto le indica al usuario que debe completar todos los campos antes de continuar.
        swal("Campos incompletos", "Por favor, completa todos los campos antes de continuar.", "warning");
      }
    });
  }
});