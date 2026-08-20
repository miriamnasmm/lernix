# Lernix

Cursos de programación explicados desde cero, con ejercicios que se resuelven en el navegador.

**→ [Ver el sitio](https://miriamnasmm.github.io/lernix/)**

## Qué es

Material para aprender a programar que empieza por entender qué pasa por dentro en lugar
de memorizar sintaxis. Cada lección explica un concepto en lenguaje llano y termina en
ejercicios que se escriben y se corrigen en la propia página, sin instalar nada.

## Cursos

| Curso | Estado | Contenido |
|---|---|---|
| [Fundamentos de JavaScript](javascript/) | Semana 1 disponible | 12 lecciones · 22 ejercicios |

## Cómo está hecho

HTML, CSS y JavaScript sin dependencias ni paso de compilación. Se abre `index.html`
en el navegador y funciona.

Los ejercicios se evalúan ejecutando el código de quien aprende dentro de una función
aislada y corriendo después una prueba sobre el resultado — no se compara texto contra
una solución guardada, así que cualquier camino válido se acepta.

```
lernix/
├── index.html            portada
└── javascript/
    ├── index.html        estructura y estilos
    ├── contenido.js      las lecciones
    ├── ejercicios.js     los ejercicios y sus pruebas
    └── app.js            navegación, ejecución y progreso
```

El progreso se guarda en `localStorage`, así que se conserva entre visitas y no necesita
cuenta ni servidor.

## Correr en local

```bash
git clone https://github.com/miriamnasmm/lernix.git
cd lernix
open index.html
```

## Agregar un curso

1. Crear una carpeta nueva con la misma estructura de archivos que `javascript/`.
2. Escribir las lecciones en `contenido.js` y los ejercicios en `ejercicios.js`.
3. Añadir la tarjeta del curso en el `index.html` de la raíz.

## Licencia

MIT — ver [LICENSE](LICENSE).
