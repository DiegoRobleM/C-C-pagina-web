import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Productos } from './components/productos/productos';
import { Proceso } from './components/proceso/proceso';
import { CajaMensual } from './components/caja-mensual/caja-mensual';
import { Mayoristas } from './components/mayoristas/mayoristas';
import { Faq } from './components/faq/faq';
import { Footer } from './components/footer/footer';
import { Carrito } from './components/carrito/carrito';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Productos, Proceso, CajaMensual, Mayoristas, Faq, Footer, Carrito],
  templateUrl: './app.html',
})
export class App {}
