import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  protected preguntas = [
    { p: '¿Cuánto dura el producto?', r: 'Envasado al vacío y refrigerado, el jamón dura unas 3 semanas y el tocino unas 4. Una vez abierto, consúmelo en 5 días.' },
    { p: '¿Hacen despacho?', r: 'Sí, martes y viernes en Santiago. Gratis sobre $30.000; bajo ese monto cuesta $3.500. También puedes retirar en el local sin costo.' },
    { p: '¿Cómo pago?', r: 'Por transferencia al confirmar el pedido por WhatsApp, o con tarjeta al retirar en el local.' },
    { p: '¿El tocino viene cortado?', r: 'Puedes elegirlo en láminas o en pieza entera para cortarlo a tu gusto.' },
  ];
}
