// 4. Ordenamiento de registros por nombre
import { Alumno } from './alumno.js';

export class OrdenadorAlumnos {
    
    // Método para ordenar alumnos por nombre
    ordenarPorNombre(alumnos: Alumno[]): Alumno[] {
        return alumnos.sort((a, b) => a.getNombre().localeCompare(b.getNombre()));
    }

    // Método para mostrar lista ordenada
    mostrarAlumnosOrdenados(alumnos: Alumno[]): void {
        console.log("=== ALUMNOS ORDENADOS POR NOMBRE ===");
        const alumnosOrdenados = this.ordenarPorNombre([...alumnos]); // Copia del array para no modificar el original
        
        alumnosOrdenados.forEach((alumno, index) => {
            console.log(`${index + 1}. ${alumno.toString()}`);
        });
    }
}