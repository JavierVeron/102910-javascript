// Array de Tareas
const arrayTareas = [];
const divTareas = document.getElementById("tareas");

const limpiarTareas = () => {
    divTareas.innerHTML = "";
}

const vaciarCampoTarea = () => {
    const nuevaTarea = document.getElementById("tarea");
    nuevaTarea.value = "";
}

const agregarItem = () => { 
    const nuevaTarea = document.getElementById("tarea");
    arrayTareas.push(nuevaTarea.value); // Agregar la nueva tarea ingresada en el campo de texto en el array arrayTareas
}

const renderizarElementos = () => {
    let contenido = "";
    
    for (const item of arrayTareas) {
        contenido += `<div class="alert theme-primary my-5" role="alert"><p>${item}</p></div>`;   
    }

    divTareas.innerHTML = contenido;
}

const agregarTarea = () => {
    agregarItem();
    renderizarElementos();
    vaciarCampoTarea();
}