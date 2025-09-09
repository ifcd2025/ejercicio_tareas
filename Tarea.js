import { EstadoTarea } from "./EstadoTarea.js";
import { TipoTarea } from "./TipoTarea.js";

export class Tarea {
    #titulo;
    #tipo;
    #estado;
    #id;    

    constructor(titulo, tipo) {
        this.#id = crypto.randomUUID();
        this.#titulo = titulo;
        this.#tipo = tipo;
        this.#estado = EstadoTarea.PENDIENTE;
    }

    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get tipo() {
        return this.#tipo;
    }   

    get estado() {
        return this.#estado;
    }  
    marcarComoCompletada() {
        this.#estado = EstadoTarea.COMPLETADA;
    } 
    marcarComoNoCompletada() {
        this.#estado = EstadoTarea.PENDIENTE;
    }
    toJSON() {
        return {
            id: this.#id,
            titulo: this.#titulo,
            tipo: this.#tipo,
            estado: this.#estado
        };
    }
    static fromJSON(json) {
        const tarea = new Tarea(json.titulo, json.tipo);
        tarea.#id = json.id;
        tarea.#estado = json.estado;
        return tarea;
    }
 
}