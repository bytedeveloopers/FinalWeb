// Clase Inventario para gestionar productos
import { Producto } from './producto.js';

export class Inventario {
    private productos: Producto[] = [];

    // Metodo para agregar un producto
    agregarProducto(producto: Producto): void {
        const existeProducto = this.productos.find(p => p.id === producto.id);
        if (existeProducto) {
            console.log(`Error: Ya existe un producto con ID ${producto.id}`);
            return;
        }
        
        this.productos.push(producto);
        console.log(`Producto agregado: ${producto.nombre}`);
    }

    // Metodo para eliminar producto por ID
    eliminarProducto(id: number): boolean {
        const indice = this.productos.findIndex(p => p.id === id);
        if (indice === -1) {
            console.log(`Error: No se encontro producto con ID ${id}`);
            return false;
        }
        
        const productoEliminado = this.productos.splice(indice, 1)[0];
        console.log(`Producto eliminado: ${productoEliminado.nombre}`);
        return true;
    }

    // Metodo para actualizar la cantidad de un producto por ID
    actualizarCantidad(id: number, nuevaCantidad: number): boolean {
        const producto = this.productos.find(p => p.id === id);
        if (!producto) {
            console.log(`Error: No se encontro producto con ID ${id}`);
            return false;
        }

        const cantidadAnterior = producto.cantidad;
        producto.cantidad = nuevaCantidad;
        console.log(`Cantidad actualizada para ${producto.nombre}: ${cantidadAnterior} -> ${nuevaCantidad}`);
        return true;
    }

    // Metodo para obtener todos los productos
    obtenerProductos(): Producto[] {
        return [...this.productos];
    }

    // Metodo para buscar producto por ID
    buscarProducto(id: number): Producto | undefined {
        return this.productos.find(p => p.id === id);
    }

    // Metodo para obtener total de productos
    obtenerTotalProductos(): number {
        return this.productos.length;
    }

    // Metodo para calcular valor total del inventario
    calcularValorTotal(): number {
        return this.productos.reduce((total, producto) => 
            total + (producto.precio * producto.cantidad), 0
        );
    }
}