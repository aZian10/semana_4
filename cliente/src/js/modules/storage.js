const storageKey = "tareas";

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

export function guardarEnLocalStorage(tareas) {
  localStorage.setItem(storageKey, JSON.stringify(tareas));
  console.log("Local Storage actualizado:", tareas);
}
