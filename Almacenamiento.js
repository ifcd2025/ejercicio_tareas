import { Tareas } from "./tareas.js";
export class Almacenamiento {
    static guardarTareas(tareas) {
        localStorage.setItem('tareas', 
            JSON.stringify(tareas.toJSON()));
    }
    static cargarTareas() {
        const tareasJSON = localStorage.getItem('tareas');  
        if (tareasJSON) {
            const jsonArray = JSON.parse(tareasJSON);
            return Tareas.fromJSON(jsonArray);
        }
        return new Tareas();
    }  
}
