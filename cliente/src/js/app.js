import {
  actualizarTareaEnApi,
  crearTareaEnApi,
  eliminarTareaEnApi,
  obtenerTareasDesdeApi
} from "./modules/api.js";
import {
  obtenerElementos,
  mostrarMensaje,
  renderizarTareas
} from "./modules/dom.js";
import {
  cargarDesdeLocalStorage,
  guardarEnLocalStorage
} from "./modules/storage.js";

const elementos = obtenerElementos();
let tareas = cargarDesdeLocalStorage();

console.log("Formulario:", elementos.formularioTarea);
console.log("Lista:", elementos.listaTareas);
console.log("Boton sincronizar:", elementos.sincronizarBtn);

function actualizarPantalla() {
  renderizarTareas(elementos.listaTareas, tareas, editarTarea, eliminarTarea);
}

async function agregarTarea(evento) {
  evento.preventDefault();

  const nombre = elementos.nombreInput.value.trim();
  const descripcion = elementos.descripcionInput.value.trim();

  if (nombre === "" || descripcion === "") {
    mostrarMensaje(elementos.mensaje, "Completa todos los campos.", true);
    return;
  }

  const nombresRepetidos = new Set(tareas.map(function (tarea) {
    return tarea.nombre.toLowerCase();
  }));

  if (nombresRepetidos.has(nombre.toLowerCase())) {
    mostrarMensaje(elementos.mensaje, "Esa tarea ya existe.", true);
    return;
  }

  const nuevaTarea = {
    id: Date.now(),
    nombre: nombre,
    descripcion: descripcion,
    apiId: null
  };

  tareas.push(nuevaTarea);
  guardarEnLocalStorage(tareas);
  actualizarPantalla();
  mostrarMensaje(elementos.mensaje, "Tarea agregada correctamente.");

  elementos.nombreInput.value = "";
  elementos.descripcionInput.value = "";
  elementos.nombreInput.focus();

  const respuestaApi = await crearTareaEnApi(nuevaTarea);

  if (respuestaApi) {
    nuevaTarea.apiId = respuestaApi.id;
    guardarEnLocalStorage(tareas);
    mostrarMensaje(elementos.mensaje, "Tarea enviada a la API.");
    console.log("POST:", respuestaApi);
  }
}

async function editarTarea(id) {
  const tarea = tareas.find(function (item) {
    return item.id === id;
  });

  const nuevoNombre = prompt("Nuevo nombre:", tarea.nombre);
  const nuevaDescripcion = prompt("Nueva descripcion:", tarea.descripcion);

  if (nuevoNombre === null || nuevaDescripcion === null) {
    return;
  }

  if (nuevoNombre.trim() === "" || nuevaDescripcion.trim() === "") {
    mostrarMensaje(elementos.mensaje, "La edicion no puede quedar vacia.", true);
    return;
  }

  tarea.nombre = nuevoNombre.trim();
  tarea.descripcion = nuevaDescripcion.trim();

  guardarEnLocalStorage(tareas);
  actualizarPantalla();

  const respuestaApi = await actualizarTareaEnApi(tarea);
  const texto = respuestaApi ? "Tarea actualizada en la API." : "Tarea editada solo en local.";

  mostrarMensaje(elementos.mensaje, texto);
  console.log("PUT:", respuestaApi);
}

async function eliminarTarea(id, li) {
  const tarea = tareas.find(function (item) {
    return item.id === id;
  });

  elementos.listaTareas.removeChild(li);
  tareas = tareas.filter(function (item) {
    return item.id !== id;
  });

  guardarEnLocalStorage(tareas);

  const respuestaApi = await eliminarTareaEnApi(tarea);
  const texto = respuestaApi ? "Tarea eliminada en la API." : "Tarea eliminada solo en local.";

  mostrarMensaje(elementos.mensaje, texto);
  console.log("DELETE:", respuestaApi);
}

async function sincronizarConApi() {
  const datosApi = await obtenerTareasDesdeApi();

  if (!datosApi) {
    mostrarMensaje(elementos.mensaje, "Error al cargar datos de la API.", true);
    return;
  }

  tareas = datosApi.map(function (item) {
    return {
      id: Date.now() + item.id,
      nombre: item.title,
      descripcion: item.completed ? "Completada" : "Pendiente",
      apiId: item.id
    };
  });

  guardarEnLocalStorage(tareas);
  actualizarPantalla();
  mostrarMensaje(elementos.mensaje, "Datos cargados desde la API.");
  console.log("GET:", datosApi);
}

elementos.formularioTarea.addEventListener("submit", agregarTarea);
elementos.sincronizarBtn.addEventListener("click", sincronizarConApi);

actualizarPantalla();
console.log("Tareas cargadas:", tareas.length);
