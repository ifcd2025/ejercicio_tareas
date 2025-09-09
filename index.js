import { Almacenamiento } from "./Almacenamiento.js";
import { EstadoTarea } from "./EstadoTarea.js";
import { Tareas } from "./Tareas.js";
import { TipoTarea } from "./TipoTarea.js";

const tareas = Almacenamiento.cargarTareas();
mostrarTareas();

function mostrarTareas() {
    for (const tarea of tareas.tareas) {
        crearElementoTarea(tarea);
    }
}

function crearElementoTarea(tarea) {
    const div = document.createElement("div");
    document.getElementById("tareas").appendChild(div);
    div.classList.add("d-flex", "justify-content-between", "m-auto",
        "my-2", "bg-light", "p-2", "rounded", "w-50", "shadow-sm");
    div.dataset.id = tarea.id;
    const span = document.createElement("span");
    span.classList.add("flex-grow-1");
    span.textContent = `${tarea.titulo} [${tarea.tipo}]`;
    div.appendChild(span);
    let input = document.createElement("input");
    input.setAttribute("type", "checkbox");
    input.classList.add("form-check-input", "me-2");
    div.appendChild(input);
    const boton = document.createElement("button");
    boton.classList.add("btn", "btn-sm", "btn-outline-danger", "ms-2");
    boton.innerHTML = '<i class="bi bi-trash"></i>';
    div.appendChild(boton);
    if(tarea.estado === EstadoTarea.COMPLETADA) {
        input.checked = true;
        div.classList.add("text-decoration-line-through");
    }
}


document.getElementById("nuevaTarea")
    .addEventListener("click", mostrarNuevaTarea);
document.getElementById("guardar")
    .addEventListener("click", agregarTarea);
document.getElementById("cancelar")
    .addEventListener("click", 
        () => document.getElementById("dialogoNuevaTarea").close() );
document.getElementById("tareas")
    .addEventListener("click", gestionarTarea);

function gestionarTarea(event) {
    const target = event.target;
    if(target.tagName === "BUTTON" || target.tagName === "I" || target.tagName === "INPUT") {
        const div = target.closest("div");
        const id = div.dataset.id;
        if(target.tagName === "BUTTON" || target.tagName === "I") {
            Swal.fire({
                title: "¿Estás seguro?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Sí",
                cancelButtonText: "No",
                }).then((result) => {
                    if (result.isConfirmed) {
                        tareas.eliminarTarea(id);
                        div.remove();
                        Almacenamiento.guardarTareas(tareas);
                    }
            });
        } else if(target.tagName === "INPUT") {
            const tarea = tareas.tareas.find(t => t.id === id);
            if(target.checked) {
                tarea.marcarComoCompletada();
                div.classList.add("text-decoration-line-through");
            } else {
                tarea.marcarComoNoCompletada();
                div.classList.remove("text-decoration-line-through");
            }
            Almacenamiento.guardarTareas(tareas);
        }
    }   
}

function mostrarNuevaTarea() {
    document.getElementById("titulo").value = "";
    document.getElementById("tipo").selectedIndex = 0;
    document.getElementById("dialogoNuevaTarea").showModal();
}

function agregarTarea() {
    const errores= [];
    const titulo = document.getElementById("titulo").value;
    const tipo = document.getElementById("tipo").value;
    if (titulo.trim() === "") {
        errores.push("El título no puede estar vacío.");
    }
    if (!Object.values(TipoTarea).includes(tipo)) {
        errores.push("El tipo de tarea no es válido.");
    }
    if(errores.length > 0) {
        Swal.fire({
            title: "Error",
            text: errores.join("\n"),
            icon: "error",
            topLayer: true // Para que no quede por debajo del dialog
        })
        // Al estar el cuadro de diálogo abierto, el Swal no se
        // cierra solo al pulsar el botón, por eso lo cerramos
        .then(() => Swal.close());
        return;
    }
    const tarea = tareas.agregarTarea(titulo, tipo);
    Almacenamiento.guardarTareas(tareas);
    crearElementoTarea(tarea);
    document.getElementById("dialogoNuevaTarea").close();
}


