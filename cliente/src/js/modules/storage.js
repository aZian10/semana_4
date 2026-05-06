const storageKey = "tareas";

// Lee las tareas guardadas en el navegador.
export function cargarDesdeLocalStorage() {
  const datosGuardados = localStorage.getItem(storageKey);

  if (!datosGuardados) {
    return [];
  }

  try {
    return JSON.parse(datosGuardados);
  } catch (error) {
    console.error("Error al leer Local Storage:", error);
    return [];
  }
}

// Guarda las tareas para que no se pierdan al recargar.
export function guardarEnLocalStorage(tareas) {
  localStorage.setItem(storageKey, JSON.stringify(tareas));
  console.log("Local Storage actualizado:", tareas);
}
