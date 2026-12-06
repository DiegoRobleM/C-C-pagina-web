import { Component } from '@angular/core';
import { urlImagen } from '../../models/producto';

@Component({
  selector: 'app-proceso',
  templateUrl: './proceso.html',
  styleUrl: './proceso.css',
})
export class Proceso {
  protected foto = urlImagen('1780082514459-50021fa9c908', 1400);

  protected pasos = [
    { cuando: 'Día 1', titulo: 'Salado', texto: 'Cada pieza se frota a mano con sal de mar, azúcar rubia y especias.' },
    { cuando: 'Días 2 a 21', titulo: 'Curado', texto: 'Reposa en cámara fría y se voltea a diario para que la sal entre pareja.' },
    { cuando: 'Día 22', titulo: 'Ahumado', texto: 'Humo frío de leña de manzano durante 10 a 12 horas.' },
    { cuando: 'Día 23', titulo: 'Corte y envasado', texto: 'Se lamina al momento del pedido y se envasa al vacío.' },
  ];

  ocultar(e: Event) { (e.target as HTMLElement).parentElement?.remove(); }
}
