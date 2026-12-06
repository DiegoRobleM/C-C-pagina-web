import { Component, HostListener, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito.service';
import { clp } from '../../models/producto';
import { NEGOCIO } from '../../config';

@Component({
  selector: 'app-carrito',
  imports: [FormsModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  protected carrito = inject(CarritoService);
  protected clp = clp;
  protected negocio = NEGOCIO;

  nombre = '';
  direccion = '';
  fecha = '';
  error = '';
  aviso = '';

  /** Fecha mínima: mañana, en formato yyyy-mm-dd (hora local). */
  protected manana = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();

  @HostListener('document:keydown.escape')
  cerrar() { this.carrito.abierto.set(false); }

  private valido(): boolean {
    const faltan: string[] = [];
    if (!this.nombre.trim()) faltan.push('tu nombre');
    if (this.carrito.despacho() && !this.direccion.trim()) faltan.push('la dirección de despacho');
    this.error = faltan.length ? `Falta ${faltan.join(' y ')}.` : '';
    return faltan.length === 0;
  }

  private texto() {
    return this.carrito.mensaje(this.nombre.trim(), this.direccion.trim(), this.fecha);
  }

  enviar(): void {
    if (!this.valido()) return;
    window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(this.texto())}`, '_blank');
    this.aviso = `Se abrió WhatsApp con tu pedido. Si no se abrió, usa "Copiar pedido" y envíalo al ${NEGOCIO.whatsappTexto}.`;
  }

  async copiar(): Promise<void> {
    if (!this.valido()) return;
    try {
      await navigator.clipboard.writeText(this.texto());
      this.aviso = `Pedido copiado. Pégalo en WhatsApp al ${NEGOCIO.whatsappTexto}.`;
    } catch {
      this.aviso = 'No se pudo copiar automáticamente.';
    }
  }
}
