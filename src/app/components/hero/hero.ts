import { Component } from '@angular/core';
import { urlImagen } from '../../models/producto';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected fondo = `url("${urlImagen('1744743128425-e312c105bdec', 1600)}")`;

  protected datos = [
    { titulo: '21 días', texto: 'de curado mínimo en el jamón' },
    { titulo: 'Leña de manzano', texto: 'para el ahumado en frío' },
    { titulo: 'Sin nitritos añadidos', texto: 'en la línea natural' },
    { titulo: 'Lotes chicos', texto: 'se produce cada semana' },
  ];
}
