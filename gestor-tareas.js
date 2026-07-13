
const tareas = [];
const completadas = [];

/**
 * Muestra el menú principal y solicita una opción al usuario.
 * @returns {string} Opción seleccionada por el usuario.
 */
function mostrarMenu() {

    let menu = '--- GESTOR DE TAREAS ---\n' +
               '1. Añadir tarea\n' +
               '2. Mostrar tareas\n' +
               '3. Marcar como completada\n' +
               '4. Eliminar tarea\n' +
               '5. Mostrar estadísticas\n' +
               '6. Mostrar tareas pendientes\n' +
               '7. Salir\n' +
               '------------------------\n' +
               'Selecciona una opción (1-7):';
    
    return prompt(menu);
}


/**
 * Construye una cadena con todas las tareas y su estado.
 * @returns {string} Cadena formateada con el listado de tareas.
 */
function listadoTareas() {

    let listaTareas = '--- LISTA DE TAREAS ---\n';
    tareas.forEach((tarea, index) => {
        let estado = completadas[index] ? 'Completada.' : 'Pendiente.';
        listaTareas += `${index + 1}. ${tarea} - ${estado}\n`;
        });
    return listaTareas;
}


/**
 * Añade una nueva tarea si no está vacía ni duplicada.
 * Actualiza el array de tareas y su estado de completado.
 */
function agregarTarea() {

    let nuevaTarea = prompt('Introduzca el nombre de la nueva tarea:')?.trim();

    if (nuevaTarea) {
        if (tareas.includes(nuevaTarea)) {
            alert(`Error: La tarea "${nuevaTarea}" ya existe.`);
        } else {
            tareas.push(nuevaTarea);
            completadas.push(false);
            alert(`La tarea "${nuevaTarea}" ha sido añadida correctamente.`);
        }
    } else {
        alert('Error: El nombre de la tarea no puede estar vacío.');
    }
}


/**
 * Muestra todas las tareas junto a su estado de completado.
 * Si no hay tareas, muestra un mensaje adecuado.
 */
function mostrarTareas() {
    if (tareas.length === 0) {
        alert('No hay tareas que mostrar.');
    } else {
        alert(listadoTareas());
    }
}


/**
 * Marca una tarea como completada según el número introducido por el usuario.
 */
function marcarCompletada() {
    if (tareas.length === 0) {
        alert('Error: No hay tareas que  marcar.');
    } else {
        let mensajePrompt = listadoTareas() + '\nIntroduzca el número de la tarea a marcar como completada:';
        let index = parseInt(prompt(mensajePrompt)) - 1;

        if (isNaN(index) || index < 0 || index >= tareas.length) {
            alert('Error: Número de tarea inválido.');
        } else {
            completadas[index] = true;
            alert(`La tarea "${tareas[index]}" se ha marcado como completada.`);
        }
    }
}


/**
 * Elimina una tarea y su estado asociado según la posición indicada.
 */
function eliminarTarea() {
    if (tareas.length === 0) {
        alert('Error: No hay tareas para eliminar.');
    } else {
        let mensajePrompt = listadoTareas() + '\nIntroduzca el número de la tarea que desea eliminar:';
        let index = parseInt(prompt(mensajePrompt)) - 1;

        if (isNaN(index) || index < 0 || index >= tareas.length) {
            alert('Error: Número de tarea inválido.');
        } else {
            let tareaEliminada = tareas[index];
            tareas.splice(index, 1);
            completadas.splice(index, 1);

            alert(`La tarea "${tareaEliminada}" se ha eliminada correctamente.`);
        }
    }
}


/**
 * Calcula y muestra el total de tareas, cuántas están completadas y cuántas pendientes.
 */
function mostrarEstadisticas() {
    let total = tareas.length;
    let totalCompletadas = completadas.filter(estado => estado === true).length;
    let totalPendientes = total - totalCompletadas;

    let estadisticas = '--- ESTADÍSTICAS ---\n' +
                       'Total: ' + total + '\n' +
                       'Completadas: ' + totalCompletadas + '\n' +
                       'Pendientes: ' + totalPendientes;

    alert (estadisticas);
}


/**
 * Muestra únicamente las tareas que aún no se han completado.
 */
function mostrarPendientes() {
    if (tareas.length === 0) {
        alert('No hay tareas que mostrar.');
        return;
    }

    const indicesPendientes = completadas
        .map((estado, index) => ({ estado, index }))
        .filter(item => item.estado === false)
        .map(item => item.index);

    if (indicesPendientes.length === 0) {
        alert('No hay tareas pendientes.');
        return;
    }

    let listaPendientes = '--- TAREAS PENDIENTES ---\n';
    indicesPendientes.forEach((index, posicion) => {
        listaPendientes += `${posicion + 1}. ${tareas[index]}\n`;
    });

    alert(listaPendientes);
}


/**
 * Ejecuta el bucle principal del gestor de tareas hasta que el usuario decide salir.
 */
function iniciar() {
    let salir = false;

    while (!salir) {
        let opcion = mostrarMenu();

        switch (opcion) {
            case '1':
                agregarTarea();
                break;
            case '2':
                mostrarTareas();
                break;
            case '3':
                marcarCompletada();
                break;
            case '4':
                eliminarTarea();
                break;
            case '5':
                mostrarEstadisticas();
                break;
            case '6':
                mostrarPendientes();
                break;
            case '7':
                alert('Saliendo del programa...');
                salir = true;
                break;
            default:
                alert('Opción no válida. Por favor, elija una opción del 1 al 7.');
                break;
        }
    }
}

iniciar();
