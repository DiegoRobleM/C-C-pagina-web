import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { urlImagen } from '../../models/producto';
import { NEGOCIO } from '../../config';

@Component({
  selector: 'app-mayoristas',
  imports: [FormsModule],
  templateUrl: './mayoristas.html',
  styleUrl: './mayoristas.css',
})
export class Mayoristas {
  protected foto = urlImagen('1775343962994-0e3d7c373cc2');

  // Campos del formulario (enlazados con [(ngModel)])
  negocio = '';
  contacto = '';
  kilos = 10;
  detalle = '';
  aviso = '';

  enviar(): void {
    if (!this.negocio.trim() || !this.contacto.trim()) {
      this.aviso = 'Completa el nombre del negocio y un contacto.';
      return;
    }
    const texto = `Hola C&C, somos ${this.negocio.trim()}. Nos interesa comprar al por mayor (~${this.kilos || 5} kg/semana). ${this.detalle.trim()} Contacto: ${this.contacto.trim()}`;
    window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank');
    this.aviso = 'Listo, se abrió WhatsApp con tu solicitud. Te respondemos en el día hábil.';
  }

  ocultar(e: Event) { (e.target as HTMLElement).parentElement?.remove(); }
}
