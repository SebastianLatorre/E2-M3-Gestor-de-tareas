// Inicialización
let listaDeTareas = [];

let agregar = true;

// Añadir tareas usando prompt y confirm
while (agregar) {
    const tarea = prompt('Ingresa una nueva tarea:');

    // Validar que la tarea no esté vacía
    if (tarea && tarea.trim() !== '') {
        listaDeTareas.push(tarea.trim());
        console.log(`✓ Tarea agregada: "${tarea.trim()}"`);
    } else if (tarea !== null) {
        console.log('⚠️ La tarea no puede estar vacía. Intenta de nuevo.');
    }

    // Preguntar si desea agregar otra tarea
    if (tarea !== null) {
        agregar = confirm('¿Deseas agregar otra tarea?');
    } else {
        agregar = false; // El usuario canceló el prompt
    }
}

// Mostrar lista final en consola
console.log('\n--- Lista de Tareas Pendientes ---\n');

if (listaDeTareas.length === 0) {
    console.log('📋 No hay tareas pendientes.');
} else {
    listaDeTareas.forEach((tarea, i) => {
        console.log(`${i + 1}. ${tarea}`);
    });
    console.log(`\n📊 Total de tareas: ${listaDeTareas.length}`);
}
