// Esperamos a que todo el contenido de la página esté completamente cargado.
// Esto incluye el formulario, los campos y cualquier elemento visual.
// Así nos aseguramos de que el código no intente acceder a elementos que aún no existen.
document.addEventListener("DOMContentLoaded", () => {

  // Recuperamos la información de la sesión activa desde el navegador.
  // Esto nos permite saber si hay alguien conectado y qué tipo de usuario es.
  const sesion = JSON.parse(localStorage.getItem("sesion"));

  // También recuperamos la lista completa de usuarios registrados.
  // Si no hay usuarios guardados, usamos una lista vacía para evitar errores.
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Verificamos si hay una sesión activa y si el usuario es de tipo "normal".
  // Si no cumple con esas condiciones, lo redirigimos a la página principal.
  if (!sesion || sesion.tipo !== "normal") {
    window.location.href = "index.html";
    return;
  }

  // Buscamos al usuario que está actualmente conectado.
  // Lo hacemos comparando su correo o nombre de usuario con los datos guardados.
  const usuarioLogueado = usuarios.find(
    u => u.email === sesion.usuario || u.usuario === sesion.usuario
  );

  // Si encontramos al usuario, rellenamos el formulario con sus datos actuales.
  // Esto permite que el usuario vea su información y pueda editarla si lo desea.
  if (usuarioLogueado) {
    document.getElementById("nombre").value = usuarioLogueado.nombre || "";
    document.getElementById("usuario").value = usuarioLogueado.usuario || "";
    document.getElementById("email").value = usuarioLogueado.email || "";
    document.getElementById("fechaNacimiento").value = usuarioLogueado.fechaNacimiento || "";
  }

  // Buscamos el formulario de edición de perfil en la página.
  const form = document.getElementById("form-perfil");

  // Escuchamos el momento en que el usuario intenta enviar el formulario.
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Cancelamos el envío automático para validar primero

    // Validamos que los campos obligatorios estén completos y correctos.
    // Estas funciones deben mostrar mensajes si hay errores.
    const nombreValido = validarCampoVacio("nombre");
    const usuarioValido = validarCampoVacio("usuario");
    const fechaValida = validarFechaNacimiento("fechaNacimiento");

    // Si alguna validación falla, detenemos el proceso.
    if (!nombreValido || !usuarioValido || !fechaValida) {
      swal("Datos incompletos", "Por favor, revisa los campos obligatorios antes de continuar.", "warning");
      return;
    }

    // Si todo está correcto, extraemos los nuevos valores que el usuario ingresó.
    const nombre = document.getElementById("nombre").value.trim();
    const usuario = document.getElementById("usuario").value.trim();
    const fechaNacimiento = document.getElementById("fechaNacimiento").value;

    // Buscamos la posición del usuario en la lista para poder actualizar sus datos.
    const index = usuarios.findIndex(u => u.email === usuarioLogueado.email);

    if (index !== -1) {
      // Actualizamos los datos del usuario en la lista.
      usuarios[index].nombre = nombre;
      usuarios[index].usuario = usuario;
      usuarios[index].fechaNacimiento = fechaNacimiento;

      // Guardamos la lista actualizada en el navegador.
      localStorage.setItem("usuarios", JSON.stringify(usuarios));

      // También actualizamos la sesión activa con el nuevo nombre de usuario.
      sesion.usuario = usuario;
      localStorage.setItem("sesion", JSON.stringify(sesion));

      // Mostramos una alerta visual con SweetAlert para confirmar que todo salió bien.
      swal("Perfil actualizado", "Tus datos han sido guardados correctamente.", "success");
    }
  });
});