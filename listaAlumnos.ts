// 3. Lista de objetos tipo alumno con 10 registros usando un bucle
import { Alumno } from './alumno.js';
import { AlumnoService } from './alumnoService.js';

export class ListaAlumnos {
    private alumnos: Alumno[] = [];
    private alumnoService: AlumnoService;

    constructor() {
        this.alumnoService = new AlumnoService();
        this.crearListaAlumnos();
    }

    private crearListaAlumnos(): void {
        const nombres = ['Ana', 'Carlos', 'Beatriz', 'David', 'Elena', 'Fernando', 'Gabriela', 'Hugo', 'Isabel', 'Javier'];
        const carreras = ['Ingeniería', 'Medicina', 'Derecho', 'Psicología', 'Arquitectura'];

        for (let i = 0; i < 10; i++) {
            const nombre = nombres[i];
            const edad = 18 + Math.floor(Math.random() * 8); // Edad entre 18 y 25
            const carrera = carreras[i % carreras.length];
            
            const alumno = this.alumnoService.crearAlumno(nombre, edad, carrera);
            this.alumnos.push(alumno);
        }
    }

    getAlumnos(): Alumno[] {
        return this.alumnos;
    }

    setAlumnos(alumnos: Alumno[]): void {
        this.alumnos = alumnos;
    }
}