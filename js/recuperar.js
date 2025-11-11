// Esperamos a que todo el contenido de la página esté completamente cargado.
// Esto incluye el formulario y todos los elementos visuales necesarios para interactuar.
document.addEventListener("DOMContentLoaded", () => {

  // Buscamos el formulario de recuperación de contraseña por su ID.
  // Esto nos permite trabajar directamente con él si está presente en la página.
  const form = document.getElementById("form-recuperar");

  // Escuchamos el evento de "submit", que ocurre cuando el usuario intenta enviar el formulario.
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Cancelamos el envío automático para validar los datos primero.

    // Extraemos los valores ingresados por el usuario en cada campo del formulario.
    // Usamos .trim() para eliminar espacios innecesarios al principio y al final.
    const email = document.getElementById("email").value.trim();
    const nueva = document.getElementById("nuevaPassword").value.trim();
    const confirmar = document.getElementById("confirmarPassword").value.trim();

    // Validamos el formato del correo y que las contraseñas sean válidas y coincidan.
    // Estas funciones deben estar definidas en otro archivo JS (por ejemplo, `validaciones.js`).
    if (!validarEmail("email") || !validarPassword("nuevaPassword", "confirmarPassword")) {
      // Si alguna validación falla, detenemos el proceso sin continuar.
      swal("Datos inválidos", "Por favor revisa el correo y las contraseñas ingresadas.", "warning");
      return;
    }

    // Recuperamos la lista de usuarios guardada en el navegador.
    // Si no hay usuarios, usamos una lista vacía para evitar errores.
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscamos si hay algún usuario que coincida exactamente con el correo ingresado.
    const index = usuarios.findIndex(u => u.email === email);

    // Si no encontramos ningún usuario con ese correo...
    if (index === -1) {
      // Mostramos una alerta visual con SweetAlert para informar al usuario.
      swal("Correo no encontrado", "No se encontró ningún usuario registrado con ese correo electrónico.", "error");
      return;
    }

    // Si encontramos al usuario, actualizamos su contraseña con la nueva ingresada.
    usuarios[index].password = nueva;

    // Guardamos la lista actualizada en el navegador.
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Mostramos una alerta visual de éxito con SweetAlert.
    // Luego, esperamos a que el usuario cierre la alerta para redirigirlo al login.
    swal("¡Contraseña actualizada!", "Tu nueva contraseña ha sido guardada correctamente.", "success")
      .then(() => {
        window.location.href = "login.html"; // Redirigimos al usuario para que pueda iniciar sesión.
      });
  });
});