// 1. Clase Alumno con 3 atributos
export class Alumno {
    constructor(nombre, edad, carrera) {
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
    }
    // Getters para acceder a los atributos
    getNombre() {
        return this.nombre;
    }
    getEdad() {
        return this.edad;
    }
    getCarrera() {
        return this.carrera;
    }
    // Método para mostrar información del alumno
    toString() {
        return `Alumno: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`;
    }
}
