import { Component, inject } from '@angular/core';
import { SUSCRIPCION, clp, urlImagen } from '../../models/producto';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-caja-mensual',
  templateUrl: './caja-mensual.html',
  styleUrl: './caja-mensual.css',
})
export class CajaMensual {
  private carrito = inject(CarritoService);
  protected foto = urlImagen(SUSCRIPCION.imagen);
  protected precio = clp(SUSCRIPCION.formatos[0].precio);
  protected incluye = [
    '250 g de jamón ahumado laminado',
    '250 g de tocino ahumado',
    '200 g de panceta curada',
    'Un producto sorpresa de temporada',
  ];

  suscribirse() { this.carrito.agregar(SUSCRIPCION.id, 0); }
  ocultar(e: Event) { (e.target as HTMLElement).parentElement?.remove(); }
}
