import { Tarea } from "./tarea.js";
import { TipoTarea } from "./TipoTarea.js";
import { EstadoTarea } from "./EstadoTarea.js";

export class Tareas {
    #tareas = [];

    get tareas() {
        return this.#tareas;
    }

    agregarTarea(titulo, tipo) {
        const nuevaTarea = new Tarea(titulo, tipo);
        this.#tareas.push(nuevaTarea);
        return nuevaTarea;
    }

    eliminarTarea(id) {
        this.#tareas = this.#tareas.filter(tarea => tarea.id !== id);
    }

    toJSON() {
        return this.#tareas.map(tarea => tarea.toJSON());
    }

      static fromJSON(jsonArray) {
        const tareas = new Tareas();
        tareas.#tareas = jsonArray.map(json => Tarea.fromJSON(json));
        return tareas;
    }
}