// 1. Clase Alumno con 3 atributos
export class Alumno {
    private nombre: string;
    private edad: number;
    private carrera: string;

    constructor(nombre: string, edad: number, carrera: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
    }

    // Getters para acceder a los atributos
    getNombre(): string {
        return this.nombre;
    }

    getEdad(): number {
        return this.edad;
    }

    getCarrera(): string {
        return this.carrera;
    }

    // Método para mostrar información del alumno
    toString(): string {
        return `Alumno: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`;
    }
}