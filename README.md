# EGC Pythons — Catálogo Interactivo de Python regius

Demostración estática de catálogo y escaparate genético para **EGC Pythons**, centrada exclusivamente en la reproducción selectiva y venta de *Python regius* con estética visual inspirada en hábitat *coco chip*, sin dependencias externas en tiempo de ejecución.

## Características principales

- **Carrusel interactivo con estética Coco Chip:** seis morfologías de *Python regius* pre-decodificadas con arrastre físico (`GSAP Observer`), parallax multicapa, sombra de contacto calibrada por postura y selector de iluminación (`2900K` cálida vs `5200K` estudio).
- **Catálogo con filtrado físico (`GSAP Flip`):** filtrado en vivo por búsqueda, sexo (`0.1 Hembra` / `1.0 Macho`), disponibilidad y locus genético (`Clown`, `Ultramel`, `Hypo`, `Mojave`, `Fire`, `Yellow Belly`, `Spotnose`).
- **Vista rápida y fichas compartibles:** panel deslizable nativo `<dialog>` con cierre por gesto de velocidad y páginas individuales en `/ejemplares/?codigo=EGC-001` a `EGC-006`.
- **Atención sobre nacimientos y proyectos:** cierre orientado a resolver dudas sobre nuevas camadas, puestas en incubación y proyectos genéticos en camino vía WhatsApp e Instagram (`@egcpythons`).

## Ejecución local

Desde la raíz del proyecto:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Abre `http://localhost:3000` en el navegador. Toda la tipografía variable (`Bricolage Grotesque`, `Onest`, `JetBrains Mono`), los módulos de `GSAP` y los activos `.webp` se sirven localmente desde `/assets/`.
