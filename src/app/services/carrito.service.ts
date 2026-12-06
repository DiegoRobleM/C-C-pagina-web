import { Injectable, computed, effect, signal } from '@angular/core';
import { LineaCarrito, PRODUCTOS, Producto, SUSCRIPCION } from '../models/producto';
import { NEGOCIO } from '../config';

const CLAVE = 'cyc-carrito';

/**
 * Estado del carrito compartido por toda la app.
 * Usa signals: cuando cambian, las vistas que los leen se actualizan solas.
 */
@Injectable({ providedIn: 'root' })
export class CarritoService {
  readonly lineas = signal<LineaCarrito[]>(this.cargar());
  readonly abierto = signal(false);
  readonly despacho = signal(false); // false = retiro en local

  readonly cantidadTotal = computed(() =>
    this.lineas().reduce((suma, l) => suma + l.cantidad, 0));

  readonly subtotal = computed(() =>
    this.lineas().reduce((suma, l) => suma + this.precio(l) * l.cantidad, 0));

  readonly costoEnvio = computed(() => {
    const soloSuscripcion = this.lineas().length > 0 && this.lineas().every(l => l.productoId === 'sub');
    if (!this.despacho() || soloSuscripcion || this.subtotal() >= NEGOCIO.despachoGratisDesde) return 0;
    return NEGOCIO.costoDespacho;
  });

  readonly total = computed(() => this.subtotal() + this.costoEnvio());

  constructor() {
    // Guarda el carrito en el navegador cada vez que cambia.
    effect(() => {
      try { localStorage.setItem(CLAVE, JSON.stringify(this.lineas())); } catch { /* sin almacenamiento */ }
    });
  }

  buscar(id: string): Producto {
    return id === SUSCRIPCION.id ? SUSCRIPCION : PRODUCTOS.find(p => p.id === id)!;
  }

  precio(l: LineaCarrito): number {
    return this.buscar(l.productoId).formatos[l.formato].precio;
  }

  agregar(productoId: string, formato: number): void {
    this.lineas.update(lineas => {
      const existe = lineas.find(l => l.productoId === productoId && l.formato === formato);
      if (existe) {
        return lineas.map(l => l === existe ? { ...l, cantidad: l.cantidad + 1 } : l);
      }
      return [...lineas, { productoId, formato, cantidad: 1 }];
    });
    this.abierto.set(true);
  }

  cambiarCantidad(indice: number, delta: number): void {
    this.lineas.update(lineas => lineas
      .map((l, i) => i === indice ? { ...l, cantidad: l.cantidad + delta } : l)
      .filter(l => l.cantidad > 0));
  }

  vaciar(): void {
    this.lineas.set([]);
  }

  /** Texto del pedido listo para mandar por WhatsApp. */
  mensaje(nombre: string, direccion: string, fecha: string): string {
    const filas = this.lineas().map(l => {
      const p = this.buscar(l.productoId);
      const f = p.formatos[l.formato];
      return `• ${l.cantidad} x ${p.nombre} (${f.etiqueta}) = $${(f.precio * l.cantidad).toLocaleString('es-CL')}`;
    });
    return [
      'Hola C&C, quiero hacer este pedido:',
      ...filas,
      `Total: $${this.total().toLocaleString('es-CL')}${this.costoEnvio() ? ' (incluye despacho)' : ''}`,
      `Nombre: ${nombre}`,
      this.despacho() ? `Despacho a: ${direccion}` : 'Retiro en local',
      fecha ? `Fecha: ${fecha.split('-').reverse().join('-')}` : '',
    ].filter(Boolean).join('\n');
  }

  private cargar(): LineaCarrito[] {
    try { return JSON.parse(localStorage.getItem(CLAVE) ?? '[]'); } catch { return []; }
  }
}
