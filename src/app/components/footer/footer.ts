import { Component } from '@angular/core';
import { NEGOCIO } from '../../config';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected negocio = NEGOCIO;
}
