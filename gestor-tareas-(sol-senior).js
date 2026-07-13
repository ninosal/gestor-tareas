const tasques = [];

const prompt = require("prompt-sync")();

/**
 * Muestra el menú principal y pide al usuario una opción.
 * @returns {number} Opción seleccionada por el usuario.
 */
function mostrarMenu() {

    console.log("\n===== Gestor de tasques =====");
    console.log("1. Afegir tasca");
    console.log("2. Mostrar tasques");
    console.log("3. Marcar completada");
    console.log("4. Eliminar tasca");
    console.log("5. Estadístiques");
    console.log("6. Mostrar tasques pendents");
    console.log("7. Sortir");

    return Number(prompt("Opció: "));
}

/**
 * Añade una nueva tarea si no existe y no está vacía.
 * @returns {string} Mensaje con el resultado de la operación.
 */
function afegirTasca(){
    let novaTascaNom = prompt('Nova Tasca: ')?.trim() ?? '';
    if (novaTascaNom === '') return 'La tasca no pot estar buida';

    let duplicada = tasques.find(tasca => tasca.nom.toLowerCase() === novaTascaNom.toLowerCase());
    if (duplicada) return 'Aquesta tasca ja existeix';

    const novaTasca = {
        nom: novaTascaNom,
        completada: false
    }
    tasques.push(novaTasca);
    return 'Tasca afegida correctament';
}

/**
 * Devuelve la lista de tareas formateada.
 * @returns {string} Lista de tareas o mensaje si no hay tareas.
 */
function mostrarTasques(){
    if (tasques.length === 0) return 'No hi ha tasques';
    
    const llistatTasques = tasques
        .map((tasca, index) => `${index + 1}. ${tasca.nom} - ${tasca.completada ? 'Completada' : 'Pendent'}`)
        .join('\n');

    return `==== Llistat de tasques ====\n${llistatTasques}`;
}

/**
 * Solicita un número de tarea y devuelve un índice válido.
 * @returns {number} Índice de la tarea o -1 si no es válido.
 */
function obtenirIndexValid(){
    let numero = Number(prompt('Número de tasca')?.trim() ?? '');
    if (isNaN(numero) || numero <= 0) return -1;

    let index = numero - 1;

    if (index < 0 || index >= tasques.length){
        return -1; // sentinel value
    }

    return index;
}

/**
 * Modifica una tarea: marcarla completada o eliminarla.
 * @param {number} index Índice de la tarea.
 * @param {'completar'|'esborrar'} accio Acción a realizar.
 * @returns {string} Mensaje con el resultado de la operación.
 */
function modificarTasca(index, accio){
    if (index === -1) return 'Tasca no vàlida';

    if (accio === 'completar'){
        if (tasques[index].completada) return 'La tasca ja estaba completada!';
        tasques[index].completada = true;
        return 'Tasca completada!!';
    }
  
    if (accio === 'esborrar'){
        tasques.splice(index, 1);
        return 'Tasca eliminada!!';
    }
}

/**
 * Calcula y devuelve estadísticas de las tareas.
 * @returns {string} Estadísticas de tareas o mensaje si no hay tareas.
 */
function mostrarEstadistiques(){
    if (tasques.length === 0) return 'No hi han estadístiques!';

    let total = tasques.length;

    let fetes = tasques.filter(tasca => tasca.completada).length;

    let pendents = total - fetes;

    let estadistica = `
        - Total: ${total}
        - Completades: ${fetes}
        - Pendents: ${pendents}
    `;
    return estadistica;
}

/**
 * Devuelve la lista de tareas pendientes.
 * @returns {string} Lista de tareas pendientes o mensaje si no hay ninguna.
 */
function mostrarTasquesPendents(){
    const tasquesPendents = tasques
        .filter(tasca => !tasca.completada)
        .map((tasca, index) => `${index + 1}. ${tasca.nom}`)
        .join(`\n`);
    if (!tasquesPendents) return 'No hi ha tasques pendents'
    
    return `==== Tasques pendents ====\n${tasquesPendents}`;
}


// Funció principal
function main(){
    let opcio;

    while(true){
        opcio = mostrarMenu();
        switch (opcio) {
            case 1:
                console.log(afegirTasca());
                break;
            case 2:
                console.log(mostrarTasques());
                break;
            case 3:
                console.log(mostrarTasques());
                if (tasques.length > 0) console.log(modificarTasca(obtenirIndexValid(),'completar'));
                break;
            case 4:
                console.log(mostrarTasques());
                if (tasques.length > 0) console.log(modificarTasca(obtenirIndexValid(),'esborrar'));
                break;
            case 5:
                console.log(mostrarEstadistiques());
                break;
            case 6:
                console.log(mostrarTasquesPendents());
                break;
            case 7:
                console.log("Fins aviat");
                return false;
            default:
                console.log("Opció no vàlida");
        }
        prompt('Pulse cualquier tecla para continuar...');
        console.clear();
    }
}

main();