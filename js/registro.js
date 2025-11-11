// Este evento se asegura de que todo el contenido de la página (HTML, CSS, etc.) esté completamente cargado antes de ejecutar cualquier código JavaScript.
document.addEventListener("DOMContentLoaded", () => {

  // Buscamos el formulario de registro en la página usando su ID.
  const formulario = document.getElementById("formulario-registro");

  // Verificamos que el formulario exista en la página actual.
  if (formulario) {

    // Escuchamos el evento "submit", que ocurre cuando el usuario intenta enviar el formulario.
    formulario.addEventListener("submit", function (e) {
      e.preventDefault(); // Cancelamos el envío automático para tener control total sobre lo que ocurre.

      // Llamamos a una función externa que valida los datos ingresados por el usuario.
      // Esta función debe verificar que todos los campos estén completos y que los datos sean coherentes.
      if (validarFormulario()) {

        // Si la validación es exitosa, extraemos los valores ingresados por el usuario en cada campo del formulario.
        // Usamos .trim() para eliminar espacios innecesarios al principio y al final de los textos.
        const nombre = document.getElementById("nombre").value.trim();
        const usuario = document.getElementById("usuario").value.trim();
        const email = document.getElementById("email").value.trim();
        const fechaNacimiento = document.getElementById("fechaNacimiento").value;
        const password = document.getElementById("password").value;

        // Intentamos recuperar el listado de usuarios previamente guardado en el navegador.
        // Si no existe ninguno, se crea un array.
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verificamos si ya existe un usuario registrado con el mismo correo electrónico.
        const existe = usuarios.some(u => u.email === email);

        if (existe) {
          // Si encontramos un correo repetido, mostramos una alerta.
          swal("Correo duplicado", "Ya existe una cuenta registrada con ese correo electrónico.", "error");
          return; // Detenemos el proceso de registro para que el usuario corrija el dato.
        }

        // Si el correo es único, creamos un nuevo objeto que representa al usuario.
        // Este objeto contiene toda la información necesaria para identificarlo y gestionarlo.
        const nuevoUsuario = {
          nombre,
          usuario,
          email,
          fechaNacimiento,
          password,
          tipo: "normal" // Indicamos que este usuario es de tipo estándar (no administrador).
        };

        // Agregamos el nuevo usuario al listado existente.
        usuarios.push(nuevoUsuario);

        // Guardamos el listado actualizado en el navegador usando localStorage.
        // Esto permite que los datos persistan incluso si se cierra el navegador.
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        // Mostramos una alerta de éxito con SweetAlert para informar que el registro fue exitoso.
        // Luego, esperamos a que el usuario cierre la alerta para redirigirlo a la página de login.
        swal("¡Registro exitoso!", "Tu cuenta ha sido creada correctamente.", "success")
          .then(() => {
            formulario.reset(); // Limpiamos el formulario para dejarlo listo para otro uso.
            window.location.href = "login.html"; // Redirigimos al usuario para que pueda iniciar sesión.
          });
      }
    });
  }
});