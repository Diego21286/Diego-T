// Ejecuta el código cuando el DOM está listo
document.addEventListener("DOMContentLoaded", () => {
  // Captura del botón por ID
  const btnContacto = document.getElementById("btn-contacto");

  // Validación simple: si no existe el botón, no hacemos nada
  if (!btnContacto) return;

  // Evento click: más adelante lo conectamos con un formulario real
  btnContacto.addEventListener("click", () => {
    alert("Próximo paso: agregar formulario de contacto 👇");
  });
});
