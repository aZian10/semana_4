// Busca una sola vez los elementos que usamos del HTML.
export function obtenerElementos() {
  return {
    formularioTarea: document.getElementById("formularioTarea"),
    nombreInput: document.querySelector("#nombreInput"),
    descripcionInput: document.querySelector("#descripcionInput"),
    sincronizarBtn: document.getElementById("sincronizarBtn"),
    listaTareas: document.getElementById("listaTareas"),
    mensaje: document.getElementById("mensaje")
  };
}

// Muestra mensajes verdes o rojos según el resultado.
export function mostrarMensaje(elementoMensaje, texto, esError = false) {
  elementoMensaje.textContent = texto;
  elementoMensaje.style.color = esError ? "#dc2626" : "#16a34a";
  console.log(texto);
}

// Crea el HTML de una tarea con sus botones.
function crearElementoTarea(tarea, editarTarea, eliminarTarea) {
  const li = document.createElement("li");
  const contenido = document.createElement("span");
  const acciones = document.createElement("div");
  const editarBtn = document.createElement("button");
  const eliminarBtn = document.createElement("button");

  contenido.textContent = `${tarea.nombre} - ${tarea.descripcion}`;
  editarBtn.textContent = "Editar";
  eliminarBtn.textContent = "Eliminar";

  editarBtn.classList.add("editar");
  eliminarBtn.classList.add("eliminar");
  acciones.classList.add("acciones");

  editarBtn.addEventListener("click", function () {
    editarTarea(tarea.id);
  });

  eliminarBtn.addEventListener("click", function () {
    eliminarTarea(tarea.id, li);
  });

  acciones.appendChild(editarBtn);
  acciones.appendChild(eliminarBtn);
  li.appendChild(contenido);
  li.appendChild(acciones);

  return li;
}

// Limpia la lista y vuelve a mostrar todas las tareas.
export function renderizarTareas(listaTareas, tareas, editarTarea, eliminarTarea) {
  listaTareas.textContent = "";

  tareas.forEach(function (tarea) {
    const li = crearElementoTarea(tarea, editarTarea, eliminarTarea);
    listaTareas.appendChild(li);
  });
}
