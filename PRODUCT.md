# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind, sitio estático, en español de Argentina. Es el mismo stack que la web de Accesorios Vehiculares MdP (`../accesorios-vehiculares/`), que sirve de base. Las imágenes se generan en varios tamaños al compilar (Astro assets).

## Users

Dueños de vehículos en Mar del Plata y la zona que quieren proteger o recuperar su vehículo y buscan un detailer de confianza. Son de tres grupos:

- Dueños de deportivos y alta gama (~35% de los trabajos). Buscan PPF, cerámico y un cuidado de exhibición.
- Dueños de pickups y SUV (~30%), y de motos y cuatris (~15%).
- Dueños de clásicos y de autos de uso diario. Un caso clave: el que acaba de sacar un 0 km y quiere protegerlo desde el primer kilómetro.

Llegan casi siempre desde Instagram (@detailgarage.mdq, 24,8 mil seguidores) o por recomendación. Muchos lo hacen desde el celular. Ya vieron los trabajos en el feed: van a la web para saber qué servicio necesitan, cuánto sale más o menos y cómo pedir turno.

## Product Purpose

Una landing con un solo objetivo: que el visitante llegue a WhatsApp (223 562-8849) con el servicio, el tipo de vehículo y la marca y modelo ya elegidos, para que Nicolás le responda con precio y disponibilidad. No hay formulario. El éxito se mide en consultas de WhatsApp que llegan completas.

## Positioning

Detail Garage es el estudio de detailing de Nicolás Curuchet, detailer desde 2015, en un estudio cerrado propio en Mar del Plata. Se especializa en PPF, tratamientos cerámicos y mantenimiento de alta gama, pero también trabaja pickups, clásicos, motos y cuatris. Lo respaldan trabajos que otro estudio no puede contar como propios:

- Preparó los BYD Yangwang U9 y U8 del stand de BYD en Playa Grande.
- Preparó los autos de la inauguración de BYD Simone en Mar del Plata.
- Trabajó en el stand de VW.
- Trabajó el Mustang Mach 1 del streamer Brunenger.
- Trabaja con GYEON (cerámicos).

Todos estos hechos se pueden nombrar en la web (confirmado). Van sin logos de marcas.

## Operating Context

- Hoy coordina consultas y turnos por WhatsApp. Una agenda online (Cal.com) queda como posible siguiente paso, no para esta versión.
- El precio depende del vehículo y del trabajo. La web muestra un precio "desde" por servicio y tipo de vehículo, y el valor final se confirma por WhatsApp. El PPF y la personalización van siempre "a cotizar".
- Todas las fotos son del mismo estudio: paredes blancas, cielorraso negro con paneles LED y piso gris encastrable con una franja azul. Encuadre frontal o 3/4, formato vertical.

## Capabilities and Constraints

- **Servicios (5):** PPF, tratamiento cerámico, detallado completo, lavado de mantenimiento y personalización. Las descripciones están en `brief/brief-detail-garage.md` §2.
- **0 km:** no es un sexto servicio. Se muestra como un combo recomendado de PPF + cerámico ("proteger tu inversión desde el km cero").
- **Otros trabajos:** pulido, interiores, sacabollo y alfombras y accesorios. No se destacan.
- **Tipos de vehículo:** auto, SUV / pickup, moto y cuatriciclo.
- **Mensaje de WhatsApp:** servicio + tipo de vehículo + marca y modelo. Ejemplo: "Hola Nicolás! Vi la web y quiero consultar por Tratamiento cerámico. Vehículo: SUV / pickup, Toyota Hilux 2024. ¿Me pasás precio y disponibilidad?"
- **Precios:** son ficticios para la demo y viven en un solo archivo de datos, para cambiarlos fácil.
- **Ubicación:** se mantiene la idea de la web de Ramiro: un mapa que marca solo una zona, nunca el domicilio. La dirección se pasa por WhatsApp. La zona del mapa es provisoria y se ajusta después a una cercana a la real (pendiente).
- **Pie:** lleva el crédito del desarrollador, igual que la web de Ramiro, con el mensaje adaptado a Detail Garage.
- **SEO:** por ahora solo título y descripción básicos. Lo demás queda pendiente.

## Brand Commitments

- **Nombre:** Detail Garage. Handle: @detailgarage.mdq. Dueño: Nicolás Curuchet (@nicocuruchet.mdp).
- **Logo:** monograma "DG" en itálica bold estilo motorsport, plateado y acromático (`assets/logo/logo-dg-avatar.webp`). Logotipo "DETAILGARAGE" ploteado en la pared del estudio (`assets/logo/logotipo-pared.webp`).
- **Colores fijados por el cliente:**
  - Tema oscuro.
  - Principal: azul del estudio `#1F3C74`. Se usa solo como fondo con texto blanco.
  - Principal claro: una versión del mismo azul para texto, links e íconos sobre fondo oscuro, con contraste AA. El valor queda a definir en el diseño.
  - Grises del piso: `#55524D` y `#96938D`.
  - No queda ningún rastro del color de acento de la web de Ramiro.
- **Voz:**
  - Escribe en plural ("protegimos", "consultanos"), con un tono técnico y explicativo.
  - Usa sus propias frases: "proteger tu inversión", "atención 100% personalizada", "el garage que eligen los exigentes", "pequeños detalles que hacen la diferencia".
  - Es detailing, no un lavadero.

## Evidence on Hand

- **Fotos:** 30 fotos reales del estudio y de exteriores en `assets/fotos/` (WebP, tamaño original). Los datos de cada una están en `assets/fotos/fotos.json`: vehículo, tipo, servicio, lugar, si va en la home, medidas y link al post de Instagram.
  - Por servicio: detallado 9, PPF 7, cerámico 6, personalización 5, mantenimiento 3.
  - 12 fotos están marcadas para la home.
- **Hero:** la imagen del BMW M240i de la web de Ramiro, que es el mismo auto que `bmw_m240.webp`.
- **Las patentes se ven.** No se difuminan.
- **Datos citables:** detailer desde 2015 ("10 años de experiencia"), 24,8 mil seguidores y los trabajos de respaldo listados en Positioning.
- **No existen:** reseñas, testimonios, garantías, cantidad de clientes ni cifras fuera del brief. No se inventan.

## Product Principles

1. **WhatsApp es el destino.** Cada sección acerca al visitante a una consulta completa: servicio, vehículo y modelo. Nada compite con eso.
2. **Las fotos reales son la prueba.** El trabajo se muestra con fotos del estudio y hechos verificables, nunca con promesas o números inventados.
3. **Precio como referencia, no como lista cerrada.** El "desde" orienta y la cotización final es personal.
4. **Para todos los vehículos, con criterio de alta gama.** El Gol Trend y el Ferrari reciben el mismo cuidado, y la web lo tiene que transmitir.

## Accessibility & Inclusion

Contraste WCAG AA en todo el texto, especialmente el azul sobre fondo oscuro. Navegación completa con teclado. Se respeta `prefers-reduced-motion`. El público llega mayormente desde el celular, así que el diseño es mobile-first.
