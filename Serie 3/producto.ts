// Interfaz Producto con campos requeridos y opcionales
export interface Producto {
    id: number;
    nombre: string;
    precio: number;
    cantidad: number;
    categoria?: string;
}