# Mini app con DOM, Local Storage y Fetch API

Aplicacion web simple para practicar JavaScript del modulo 3.

## Que hace

- Agrega tareas desde un formulario.
- Valida campos vacios y tareas repetidas.
- Muestra las tareas en el DOM.
- Permite editar y eliminar tareas.
- Guarda los datos en Local Storage.
- Consume una API publica con `GET`, `POST`, `PUT` y `DELETE`.

## Archivos

- `index.html`: estructura visual de la app.
- `styles.css`: estilos de la app.
- `app.js`: archivo principal que conecta todo.
- `modules/api.js`: funciones de Fetch API.
- `modules/dom.js`: funciones para crear y mostrar elementos.
- `modules/storage.js`: funciones de Local Storage.
- `package.json`: indica que el proyecto usa modulos ES.
- `LICENSE`: licencia MIT.

## Como usar

1. Abre `index.html` en el navegador.
2. Escribe una tarea y una descripcion.
3. Haz clic en `Agregar`.
4. Usa `Editar`, `Eliminar` o `Sincronizar con API`.

## Evidencias sugeridas

- Captura del DOM antes y despues de agregar una tarea.
- Consola mostrando `GET`, `POST`, `PUT` y `DELETE`.
- Local Storage mostrando la clave `tareas`.

## Nota

La API usada es JSONPlaceholder. Simula guardar, editar y eliminar datos, pero no cambia el servidor real.
