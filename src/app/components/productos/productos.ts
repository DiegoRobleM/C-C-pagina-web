import { Component, computed, inject, signal } from '@angular/core';
import { CATEGORIAS, Categoria, PRODUCTOS, clp, urlImagen } from '../../models/producto';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  private carrito = inject(CarritoService);

  protected categorias = CATEGORIAS;
  protected filtro = signal<Categoria | 'todos'>('todos');
  protected lista = computed(() =>
    PRODUCTOS.filter(p => this.filtro() === 'todos' || p.categoria === this.filtro()));

  /** Formato elegido en cada tarjeta: { idProducto: índice }. */
  protected elegido = signal<Record<string, number>>({});

  protected clp = clp;
  protected urlImagen = urlImagen;

  formatoDe(id: string): number {
    return this.elegido()[id] ?? 0;
  }

  elegir(id: string, valor: string): void {
    this.elegido.update(e => ({ ...e, [id]: Number(valor) }));
  }

  agregar(id: string): void {
    this.carrito.agregar(id, this.formatoDe(id));
  }

  ocultar(evento: Event): void {
    (evento.target as HTMLElement).remove(); // si la foto no carga, no mostrar ícono roto
  }
}
