// Modelo de datos de la tienda.
// Productos y precios son de ejemplo: reemplázalos por los reales de C&C.

export type Categoria = 'jamon' | 'tocino' | 'packs';

export interface Formato {
  etiqueta: string; // ej: "250 g"
  precio: number;   // en pesos chilenos, IVA incluido
}

export interface Producto {
  id: string;
  categoria: Categoria | 'suscripcion';
  nombre: string;
  descripcion: string;
  etiqueta?: string; // ej: "Más vendido"
  imagen: string;    // id de la foto en Unsplash
  formatos: Formato[];
}

export interface LineaCarrito {
  productoId: string;
  formato: number; // índice dentro de producto.formatos
  cantidad: number;
}

export const CATEGORIAS: { valor: Categoria | 'todos'; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'jamon', texto: 'Jamón' },
  { valor: 'tocino', texto: 'Tocino' },
  { valor: 'packs', texto: 'Packs' },
];

export const PRODUCTOS: Producto[] = [
  { id: 'jc', categoria: 'jamon', nombre: 'Jamón cocido artesanal', etiqueta: 'Más vendido',
    descripcion: 'Pierna entera cocida lento y laminada fina. Para sándwich y desayuno.',
    imagen: '1614874044863-95c6cc6b6cf3',
    formatos: [{ etiqueta: '200 g', precio: 4990 }, { etiqueta: '500 g', precio: 11490 }, { etiqueta: '1 kg', precio: 21990 }] },
  { id: 'ja', categoria: 'jamon', nombre: 'Jamón ahumado',
    descripcion: 'Curado 21 días y ahumado en frío con manzano. Sabor intenso.',
    imagen: '1604443402123-0bf4dd913f05',
    formatos: [{ etiqueta: '200 g', precio: 5990 }, { etiqueta: '500 g', precio: 13990 }] },
  { id: 'jcr', categoria: 'jamon', nombre: 'Jamón curado reserva', etiqueta: 'Edición limitada',
    descripcion: 'Curado largo, textura firme. Para tabla con queso y vino.',
    imagen: '1606874013830-f17803abc01a',
    formatos: [{ etiqueta: '100 g', precio: 5490 }, { etiqueta: '250 g', precio: 12990 }] },
  { id: 'ta', categoria: 'tocino', nombre: 'Tocino ahumado en láminas', etiqueta: 'Más vendido',
    descripcion: 'Lonjas parejas de 3 mm, listas para el sartén.',
    imagen: '1694983361629-0363ab0d1b49',
    formatos: [{ etiqueta: '250 g', precio: 4990 }, { etiqueta: '500 g', precio: 9490 }] },
  { id: 'tp', categoria: 'tocino', nombre: 'Tocino en pieza',
    descripcion: 'Trozo entero para cortar grueso, hornear o hacer lardones.',
    imagen: '1766406838572-915da0343519',
    formatos: [{ etiqueta: '500 g', precio: 8490 }, { etiqueta: '1 kg', precio: 15990 }] },
  { id: 'pc', categoria: 'tocino', nombre: 'Panceta curada',
    descripcion: 'Sin ahumar, curada con pimienta y laurel. Ideal para pastas.',
    imagen: '1768203635745-80a591558549',
    formatos: [{ etiqueta: '250 g', precio: 5490 }] },
  { id: 'pk', categoria: 'packs', nombre: 'Pack parrillero', etiqueta: 'Ahorra 10 %',
    descripcion: 'Tocino en pieza, jamón ahumado y panceta. Para compartir.',
    imagen: '1592086326871-f7cf2f1801ae',
    formatos: [{ etiqueta: '1 pack', precio: 19990 }] },
  { id: 'pr', categoria: 'packs', nombre: 'Pack regalo C&C',
    descripcion: 'Caja de madera con jamón reserva, tocino y una tabla.',
    imagen: '1767510533461-d221a41d5fe4',
    formatos: [{ etiqueta: '1 pack', precio: 34990 }] },
];

export const SUSCRIPCION: Producto = {
  id: 'sub', categoria: 'suscripcion', nombre: 'Caja C&C mensual',
  descripcion: 'Suscripción mensual con despacho incluido.',
  imagen: '1779649577828-a0dc5f7bb095',
  formatos: [{ etiqueta: 'Suscripción', precio: 24990 }],
};

/** Arma la URL de una foto de Unsplash con el ancho pedido. */
export function urlImagen(id: string, ancho = 800): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${ancho}&q=70`;
}

/** Formatea un número como peso chileno: 12990 -> "$12.990". */
export function clp(n: number): string {
  return '$' + n.toLocaleString('es-CL');
}
