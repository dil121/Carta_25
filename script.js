const envoltura = document.querySelector(".envoltura_sobre");
const carta = document.querySelector(".carta");

document.addEventListener("click", (e) => {
  if (
    e.target.matches(".sobre") ||
    e.target.matches(".solapa_derecha") ||
    e.target.matches(".solapa_izquierda") ||
    e.target.matches(".corazon")
  ) {
    envoltura.classList.toggle("abierto");
  } else if (e.target.matches(".sobre *")) {
    if (!carta.classList.contains("abierta")) {
      carta.classList.add("mostrar_carta");

      setTimeout(() => {
        carta.classList.remove("mostrar_carta");
        carta.classList.add("abierta");
      }, 500);

      envoltura.classList.add("desactivar_sobre");
    } else {
      carta.classList.add("cerrando_carta");
      envoltura.classList.remove("desactivar_sobre");

      setTimeout(() => {
        carta.classList.remove("cerrando_carta");
        carta.classList.remove("abierta");
      }, 500);
    }
  }
});