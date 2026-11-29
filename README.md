### DecastroSport

# Introducción

Pagina web, que contiene la una mini-tienda de deportes, calculadoras de IMC, FMC y edad y
una pagina para poder contactar contactar con la empresa

Web DeCastro 

# Estructura del proyecto

El proyecto está desarrollado siguiendo el patrón de arquitectura MVC
(Modelo-Vista-Controlador).

- **Modelo:** gestiona los datos y la lógica de negocio.
- **Vista:** muestra la información e interactúa con el usuario.
- **Controlador:** gestiona las operaciones y coordina la lógica.
- **Utils:** contiene funciones auxiliares reutilizables.

```
practica/
├── css/
│   ├── calculadoras.css
│   ├── carrito.css
│   ├── contactos.css
│   ├── general.css
│   └── index.css
├── html/
│   ├── aviso_legal.html
│   ├── calculadoras.html
│   ├── carrito.html
│   ├── contactos.html
│   └── index.html
├── scripts/
│   ├── controlador/
│   │   ├── calculadoraController.js
│   │   ├── carritoController.js
│   │   ├── catalogoControlador.js
│   │   ├── controlador.js
│   │   └── formularioController.js
│   ├── modelo/
│   │   ├── datos.js
│   │   └── modelo.js
│   ├── utils/
│   │   ├── consola.js
│   │   ├── dom.js
│   │   └── numeros.js
│   ├── vista/
│   │   ├── calculadoraVista.js
│   │   ├── calendarioVista.js
│   │   ├── carritoVista.js
│   │   ├── catalogoVista.js
│   │   ├── footer.js
│   │   ├── formularioVista.js
│   │   ├── header.js
│   │   ├── horarioVista.js
│   │   └── vista.js
│   ├── demo.js
│   └── main.js
├── GUIA_ALUMNO.md
├── package.json
├── pruebas.js
└── README.md
```

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Git y GitHub