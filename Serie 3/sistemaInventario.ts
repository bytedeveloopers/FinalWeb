// Sistema completo de gestion de inventario
import { Inventario } from './inventario.js';
import { Producto } from './producto.js';

export class SistemaInventario {
    private inventario: Inventario;

    constructor() {
        this.inventario = new Inventario();
    }

    ejecutarPruebas(): void {
        console.log("=== SISTEMA DE GESTION DE INVENTARIO ===\n");

        // Crear productos de ejemplo con precios en quetzales
        const productos: Producto[] = [
            { id: 1, nombre: "Laptop Dell", precio: 7500.00, cantidad: 5, categoria: "Electronicos" },
            { id: 2, nombre: "Mouse Logitech", precio: 125.00, cantidad: 50, categoria: "Accesorios" },
            { id: 3, nombre: "Teclado Mecanico", precio: 375.00, cantidad: 20, categoria: "Accesorios" },
            { id: 4, nombre: "Monitor Samsung", precio: 1500.00, cantidad: 10, categoria: "Electronicos" },
            { id: 5, nombre: "Auriculares Sony", precio: 400.00, cantidad: 30 }
        ];

        // Agregar productos al inventario
        console.log("1. AGREGANDO PRODUCTOS AL INVENTARIO:");
        productos.forEach(producto => {
            this.inventario.agregarProducto(producto);
        });

        // Intentar agregar producto duplicado
        console.log("\n2. INTENTANDO AGREGAR PRODUCTO DUPLICADO:");
        this.inventario.agregarProducto({ id: 1, nombre: "Laptop Duplicada", precio: 8000.00, cantidad: 3 });

        // Mostrar inventario actual
        console.log("\n3. INVENTARIO ACTUAL:");
        this.mostrarInventario();

        // Actualizar cantidad de productos
        console.log("\n4. ACTUALIZANDO CANTIDADES:");
        this.inventario.actualizarCantidad(1, 8);
        this.inventario.actualizarCantidad(2, 45);
        this.inventario.actualizarCantidad(99, 10);

        // Eliminar un producto
        console.log("\n5. ELIMINANDO PRODUCTOS:");
        this.inventario.eliminarProducto(3);
        this.inventario.eliminarProducto(99);

        // Mostrar inventario final
        console.log("\n6. INVENTARIO FINAL:");
        this.mostrarInventario();

        // Estadisticas
        console.log("\n7. ESTADISTICAS:");
        console.log(`Total de productos en inventario: ${this.inventario.obtenerTotalProductos()}`);
        
        const valorTotal = this.inventario.calcularValorTotal();
        console.log(`Valor total del inventario: Q${valorTotal.toFixed(2)}`);
    }

    // Metodo para obtener el inventario (para uso externo)
    obtenerInventario(): Inventario {
        return this.inventario;
    }

    // Metodo para cargar datos de prueba
    cargarDatosPrueba(): void {
        const productos: Producto[] = [
            { id: 1, nombre: "Laptop Dell", precio: 7500.00, cantidad: 5, categoria: "Electronicos" },
            { id: 2, nombre: "Mouse Logitech", precio: 125.00, cantidad: 50, categoria: "Accesorios" },
            { id: 3, nombre: "Teclado Mecanico", precio: 375.00, cantidad: 20, categoria: "Accesorios" },
            { id: 4, nombre: "Monitor Samsung", precio: 1500.00, cantidad: 10, categoria: "Electronicos" },
            { id: 5, nombre: "Auriculares Sony", precio: 400.00, cantidad: 30 }
        ];

        productos.forEach(producto => {
            this.inventario.agregarProducto(producto);
        });
    }

    private mostrarInventario(): void {
        const productos = this.inventario.obtenerProductos();
        
        if (productos.length === 0) {
            console.log("Inventario vacio");
            return;
        }

        console.log("ID | Nombre          | Precio (Q) | Cantidad | Categoria");
        console.log("---|-----------------|------------|----------|----------");
        
        productos.forEach(producto => {
            const id = producto.id.toString().padEnd(2);
            const nombre = producto.nombre.padEnd(15);
            const precio = `Q${producto.precio.toFixed(2)}`.padEnd(10);
            const cantidad = producto.cantidad.toString().padEnd(8);
            const categoria = (producto.categoria || "Sin categoria").padEnd(12);
            
            console.log(`${id} | ${nombre} | ${precio} | ${cantidad} | ${categoria}`);
        });
    }
}