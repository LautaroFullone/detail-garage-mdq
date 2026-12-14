---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home (/)

**Modo:** Persuade. **Construcción:** directo en código (no hay generador de imágenes en la sesión).

## Alcance
Landing de Detail Garage. Visitante: dueño de un vehículo en Mar del Plata, que suele llegar desde Instagram y en celular. Única acción: llegar a WhatsApp con el servicio, el tipo de vehículo y la marca y modelo ya elegidos. Prueba: las fotos reales del estudio (`fotos.json`) y los trabajos citables de PRODUCT.md. Restricciones: los precios "desde" son ficticios y viven en `src/data/services.ts`; no se inventan reseñas ni cifras.

## Direction contract
THESIS: La web de Ramiro, la misma arquitectura y el mismo tema oscuro, pasada al mundo de Detail Garage. Rechaza la landing genérica de detailing (hero con un render, fila de tarjetas de servicio y testimonios): acá el servicio se elige en una lista con precio por vehículo, y la consulta sale armada.
OWN-WORLD: Fondo negro y grafito del logo DG, con grano fino. Un solo azul, el de la franja del piso (#1F3C74), como fondo de botones y de la fila elegida, con texto blanco. El azul claro #7295D9 se usa para el texto de acento y el foco. Los grises del piso (#96938D, #55524D) van en el texto secundario y las líneas. Archivo condensada, bold e itálica en mayúsculas para los títulos (eco del lettering DG), Archivo light para el titular del hero. Esquinas a 0, líneas de 1px y precios con flaps.
STORY: El visitante ve el BMW y entiende que es un estudio cerrado para gente exigente. Elige el servicio y el vehículo, ve el precio "desde", escribe marca y modelo y manda el WhatsApp. Si tiene un 0 km, ve el combo recomendado. Las 12 fotos del mosaico le confirman que trabajan de todo.
FIRST VIEWPORT: El BMW M240i ocupa el 74% derecho, fundido al negro. A la izquierda, el titular light "El garage que eligen los exigentes.", el subtítulo y el botón azul "Armá tu consulta", que baja a Servicios. Arriba, la barra con el logo DG, las 5 secciones y el ícono de Instagram.
FORM: Pinned por el usuario: base de Accesorios Vehiculares MdP. No hubo ronda de dirección. seed: none (pinned by user, no roll)
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Momento memorable
Elegir el vehículo hace girar todos los precios a la vez (flaps), y la fila elegida se pinta del azul del piso del estudio.

## Pendiente
- Página /trabajos (las 30 fotos con filtro por servicio).
- Zona real del mapa.
- SEO.
- Revisión final, auditoría, crítica y DESIGN.md al terminar /trabajos.
