const tasques = [];
const completades = [];

const prompt = require("prompt-sync")();

/**
 * Mostra el menú principal i retorna l'opció escollida per l'usuari.
 * @returns {number} Opció seleccionada per l'usuari.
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
 * Afegeix una nova tasca si no està buida ni repetida.
 * @returns {string} Missatge de resultat de l'addició.
 */
function afegirTasca(){
    let novaTasca = prompt('Nova Tasca: ')?.trim() ?? '';
    if (novaTasca === '') return 'La tasca no pot estar buida';

    let duplicada = tasques.find(tasca => tasca.toLowerCase() === novaTasca.toLowerCase());
    if (duplicada) return 'Aquesta tasca ja existeix';

    tasques.push(novaTasca);
    completades.push(false);
    return 'Tasca afegida correctament';
}

/**
 * Retorna una cadena amb totes les tasques i el seu estat de complet.
 * @returns {string} Llista de tasques o missatge si no n'hi ha cap.
 */
function mostrarTasques(){
    if (tasques.length === 0) return 'No hi ha tasques';
    let llistatTasques = '==== LListat de tasques ====\n';

    tasques.forEach((tasca, index) =>{
        let estat = completades[index] ? 'Completada' : 'Pendent';
        let itemLlistat = `${index + 1}. ${tasca} - ${estat}`;
        llistatTasques += itemLlistat + '\n';
    });

    return llistatTasques;
}


/**
 * Sol·licita un número de tasca i calcula un índex vàlid.
 * @returns {number} Índex vàlid de la tasca o -1 si l'entrada no és correcta.
 */
function obtenirIndexValid(){
    let numero = Number(prompt('Número de tasca')?.trim() ?? '');
    if (isNaN(numero) || numero <= 0) return -1;

    let index = numero - 1;

    if (index < 0 || index >= tasques.length){
        return -1;
    }

    return index;
}

/**
 * Modifica l'estat d'una tasca segons l'acció indicada.
 * @param {number} index Índex de la tasca a modificar.
 * @param {string} accio Acció a realitzar: 'completar' o 'esborrar'.
 * @returns {string} Missatge amb el resultat de l'acció.
 */
function modificarTasca(index, accio){
    if (index === -1) return 'Tasca no vàlida';

    if (accio === 'completar'){
        if (completades[index]) return 'La tasca ja estaba completada!';
        completades[index] = true;
        return 'Tasca completada!!';
    }
  
    if (accio === 'esborrar'){
        tasques.splice(index, 1);
        completades.splice(index, 1);
        return 'Tasca eliminada!!';
    }
  
}


/**
 * Calcula i retorna un resum de les estadístiques de les tasques.
 * @returns {string} Cadena amb el total, completades i pendents.
 */
function mostrarEstadistiques(){
    if (tasques.length === 0) return 'No hi han estadístiques!';

    let total = tasques.length;

    let fetes = completades.filter(estat => estat).length;

    let pendents = total - fetes;

    let estadistica = `
        - Total: ${total}
        - Completades: ${fetes}
        - Pendents: ${pendents}
    `;
    return estadistica;
}

/**
 * Retorna una cadena amb les tasques que encara no estan completades.
 * @returns {string} Llista de tasques pendents o missatge si no n'hi ha.
 */
function mostrarTasquesPendents(){
    let tasquesPendents = tasques.filter(
        (_, index) => !completades[index]
    );

    if (tasquesPendents.length === 0){
        return 'No hi ha tasques pendents';
    }

    let resultat = '=== Tasques pendents ===\n';

    tasquesPendents.forEach((tasca, index) => {
        resultat += `${index + 1}. ${tasca}\n`;
    });

    return resultat;
}


/**
 * Executa el bucle principal de l'aplicació i processa les opcions de l'usuari.
 */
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