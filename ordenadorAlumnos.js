export class OrdenadorAlumnos {
    // Método para ordenar alumnos por nombre
    ordenarPorNombre(alumnos) {
        return alumnos.sort((a, b) => a.getNombre().localeCompare(b.getNombre()));
    }
    // Método para mostrar lista ordenada
    mostrarAlumnosOrdenados(alumnos) {
        console.log("=== ALUMNOS ORDENADOS POR NOMBRE ===");
        const alumnosOrdenados = this.ordenarPorNombre([...alumnos]); // Copia del array para no modificar el original
        alumnosOrdenados.forEach((alumno, index) => {
            console.log(`${index + 1}. ${alumno.toString()}`);
        });
    }
}
