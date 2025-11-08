// 5. Eliminación del primer y último registro y mostrar resultado
import { ListaAlumnos } from './listaAlumnos.js';
import { OrdenadorAlumnos } from './ordenadorAlumnos.js';

export class ProcesadorAlumnos {
    private listaAlumnos: ListaAlumnos;
    private ordenador: OrdenadorAlumnos;

    constructor() {
        this.listaAlumnos = new ListaAlumnos();
        this.ordenador = new OrdenadorAlumnos();
    }

    ejecutarProceso(): void {
        console.log("=== PROYECTO TYPESCRIPT - GESTIÓN DE ALUMNOS ===\n");

        // Obtener lista inicial
        const alumnos = this.listaAlumnos.getAlumnos();
        
        console.log("1. LISTA INICIAL DE ALUMNOS:");
        alumnos.forEach((alumno, index) => {
            console.log(`${index + 1}. ${alumno.toString()}`);
        });
        console.log("\n");

        // Mostrar ordenados por nombre
        console.log("2. LISTA ORDENADA POR NOMBRE:");
        this.ordenador.mostrarAlumnosOrdenados(alumnos);
        console.log("\n");

        // Eliminar primer y último registro
        console.log("3. ELIMINANDO PRIMER Y ÚLTIMO REGISTRO...");
        const alumnosModificados = [...alumnos]; // Crear copia
        const primerEliminado = alumnosModificados.shift(); // Elimina el primero
        const ultimoEliminado = alumnosModificados.pop();   // Elimina el último

        console.log(`✓ Eliminado primer registro: ${primerEliminado?.toString()}`);
        console.log(`✓ Eliminado último registro: ${ultimoEliminado?.toString()}`);
        console.log("\n");

        // Mostrar resultado final
        console.log("4. LISTA FINAL (Sin primer y último registro):");
        alumnosModificados.forEach((alumno, index) => {
            console.log(`${index + 1}. ${alumno.toString()}`);
        });

        console.log(`\n=== RESUMEN ===`);
        console.log(`Registros iniciales: ${alumnos.length}`);
        console.log(`Registros finales: ${alumnosModificados.length}`);
        console.log(`Registros eliminados: 2`);
    }
}