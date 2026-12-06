# C&C Carnicería Artesanal

MVP del sitio web de C&C, carnicería artesanal de jamón y tocino. Hecho con **Angular 20**.

**Sitio publicado:** https://diegoroblem.github.io/C-C-pagina-web/

## Qué incluye

- Catálogo de jamones, tocinos y packs con filtro por categoría y precio según formato.
- Carrito (guardado en el navegador) con retiro o despacho y pedido por WhatsApp.
- Suscripción "Caja C&C mensual".
- Formulario para mayoristas (restaurantes y almacenes).
- Proceso artesanal, preguntas frecuentes y datos de contacto.

> Productos, precios, dirección y teléfono son de ejemplo. Fotos de Unsplash.

## Estructura

```
src/app/
├── config.ts                    # datos del negocio (WhatsApp, dirección, despacho)
├── models/producto.ts           # interfaces y lista de productos
├── services/carrito.service.ts  # estado del carrito con signals
└── components/                  # una carpeta por sección de la página
    ├── header/  hero/  productos/  proceso/
    ├── caja-mensual/  mayoristas/  faq/  footer/
    └── carrito/
```

## Comandos

```bash
npm install      # instalar dependencias
npm start        # servidor local en http://localhost:4200
npm run deploy   # compilar y publicar en GitHub Pages (rama gh-pages)
```

Para cambiar productos o precios edita `src/app/models/producto.ts`; para el número de WhatsApp y la dirección, `src/app/config.ts`.
