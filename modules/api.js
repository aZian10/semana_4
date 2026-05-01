const apiUrl = "https://jsonplaceholder.typicode.com/todos";

async function manejarRespuesta(respuesta) {
  if (!respuesta.ok) {
    throw new Error("Error en la API");
  }

  if (respuesta.status === 204) {
    return true;
  }

  return respuesta.json();
}

export async function obtenerTareasDesdeApi() {
  try {
    const respuesta = await fetch(`${apiUrl}?_limit=5`);
    return await manejarRespuesta(respuesta);
  } catch (error) {
    console.error("Error GET:", error);
    return null;
  }
}

export async function crearTareaEnApi(tarea) {
  try {
    const respuesta = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: tarea.nombre,
        completed: false
      })
    });

    return await manejarRespuesta(respuesta);
  } catch (error) {
    console.error("Error POST:", error);
    return null;
  }
}

export async function actualizarTareaEnApi(tarea) {
  if (!tarea.apiId) {
    return null;
  }

  try {
    const respuesta = await fetch(`${apiUrl}/${tarea.apiId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: tarea.apiId,
        title: tarea.nombre,
        completed: false
      })
    });

    return await manejarRespuesta(respuesta);
  } catch (error) {
    console.error("Error PUT:", error);
    return null;
  }
}

export async function eliminarTareaEnApi(tarea) {
  if (!tarea.apiId) {
    return null;
  }

  try {
    const respuesta = await fetch(`${apiUrl}/${tarea.apiId}`, {
      method: "DELETE"
    });

    await manejarRespuesta(respuesta);
    return true;
  } catch (error) {
    console.error("Error DELETE:", error);
    return null;
  }
}
