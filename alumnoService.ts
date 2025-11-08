// 2. Métodos para crear y obtener alumno
import { Alumno } from './alumno.js';

export class AlumnoService {
    
    // Método para crear un alumno
    crearAlumno(nombre: string, edad: number, carrera: string): Alumno {
        return new Alumno(nombre, edad, carrera);
    }

    // Método para obtener información de un alumno
    obtenerAlumno(alumno: Alumno): string {
        return alumno.toString();
    }
}