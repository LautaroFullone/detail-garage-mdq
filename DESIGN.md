---
name: Detail Garage
description: Landing de un estudio de detailing en Mar del Plata. Oscura, de taller, con un solo azul de marca y fotos reales como protagonistas.
colors:
  bg: "#070708"
  panel: "#111111"
  panel-2: "#1d1d1d"
  line: "rgb(247 247 247 / 0.14)"
  fg: "#ededea"
  fg-soft: "#c9c7c2"
  mute: "#96938d"
  outline: "#55524d"
  scroll: "#2a2927"
  blue: "#1f3c74"
  blue-hover: "#274b91"
  blue-press: "#183060"
  blue-edge: "#305eb5"
  on-blue: "#ffffff"
  accent: "#7295d9"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  gutter: "1.25rem"
  section: "7rem"
  nav-h: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.blue-hover}"
  button-primary-active:
    backgroundColor: "{colors.blue-press}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.none}"
    height: "44px"
  chip-active:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
---

# Design System: Detail Garage

## 1. Overview

**Creative North Star: "El taller a oscuras"**

Un estudio cerrado, de noche, con una sola luz sobre el auto. La página es negra y casi no tiene decoración propia: las fotos reales del estudio hacen el trabajo y la interfaz se retira. Todo lo que no es una foto es tipografía condensada en cursiva, líneas finas y un azul de marca.

El visitante viene de Instagram, ya vio los trabajos y quiere resolver una cosa: llegar a WhatsApp con el servicio, el tipo de vehículo y el modelo elegidos. Cada decisión de diseño sirve a ese camino.

**Key Characteristics:**
- Oscuro por escena de uso (estudio, poca luz), no por categoría.
- Un solo color de marca, el azul del estudio, usado como fondo de botones y estados activos. Nunca como texto.
- Tipografía condensada, en mayúsculas y cursiva, para todos los títulos; Archivo normal para el resto.
- Esquinas rectas. Sin radios, sin tarjetas anidadas.
- Fotos reales a pantalla completa, fundidas con el fondo por degradés largos.

## 2. Colors

Paleta de piso de taller: negros, grises cálidos y un azul.

### Primary
- **Azul del estudio** (`#1f3c74`): fondo de botones y de filtros activos, con texto blanco. Hover `#274b91`, presionado `#183060`, borde `#305eb5`.
- **Azul de texto** (`#7295d9`): el azul claro para texto, íconos y marcas pequeñas sobre fondo oscuro (6,7:1 sobre el fondo).

### Neutral
- **Negro de taller** (`#070708`): fondo de página, con grano fino.
- **Panel** (`#111111`) y **Panel 2** (`#1d1d1d`): superficies elevadas (tarjeta de consulta, card de Instagram).
- **Hueso** (`#ededea`): texto principal. **Hueso suave** (`#c9c7c2`): texto secundario. **Gris cálido** (`#96938d`): texto de apoyo.
- **Línea** (`rgb(247 247 247 / 0.14)`): bordes y separadores.

**The Blue-Is-Surface Rule.** El azul `#1f3c74` solo va de fondo con texto blanco encima. Para texto azul se usa `#7295d9`.

**The No-Warm-Accent Rule.** No hay rojo ni naranja de marca. Los colores cálidos aparecen solo en las fotos de los autos.

## 3. Typography

**Display y cuerpo:** Archivo Variable (autoalojada).

**Carácter:** títulos en peso 800, ancho condensado (62%), cursiva y mayúsculas; cuerpo en Archivo normal, legible y neutro.

### Hierarchy
- **Display** (800, hasta 6rem, interlineado 0,95): título de portada, a ancho escritorio.
- **Headline** (800, 2,5 a 4,75rem): títulos de sección.
- **Title** (800, 1,75rem): "Tu consulta" y subtítulos.
- **Body** (400, 1,0625rem, interlineado 1,45): descripciones, 65 a 75 caracteres por línea.
- **Label** (600, 0,8125rem, 0,1em, mayúsculas): navegación, filtros, etiquetas de fotos.

**The Same-Title Rule.** Todos los títulos, incluido el de la portada, usan la misma tipografía y el mismo estilo. Ningún título lleva punto final.

## 4. Layout

Contenedor centrado de ancho máximo, con margen lateral de 1,25rem en celular. Secciones separadas por un espacio generoso (4 a 7rem), sin cajas.

- **Escritorio**: la foto es el fondo de la sección y el texto flota sobre la parte oscura (portada: texto a la derecha; cierre: texto a la izquierda).
- **Celular**: texto arriba y la foto sube desde abajo con fundido.
- **Mosaico de trabajos**: 2 columnas en celular, 4 en escritorio, con piezas grandes (2×2), altas (1×2) y chicas (1×1), y una card de Instagram.
- **Navegación**: barra fija; en celular, menú hamburguesa.

## 5. Elevation & Depth

Casi plano. La profundidad viene de la foto, no de sombras.

- **Menú de celular abierto**: el contenido de atrás se oscurece y se desenfoca (velo), y el panel proyecta una sombra larga hacia abajo.
- **Botón primario en hover**: sube 2px y proyecta un resplandor azul suave.
- **Visor de fotos**: pantalla completa sobre fondo oscuro.

**The Flat-By-Default Rule.** Las superficies están planas en reposo. La sombra aparece solo como respuesta a una acción.

## 6. Shapes

Esquinas rectas, sin radio, en botones, filtros, campos, paneles y fotos. Bordes de 1px en color línea. Los filtros y las opciones de servicio son rectángulos alineados, no píldoras.

## 7. Components

### Buttons
- **Primario** (azul, texto blanco, mayúsculas, 700): 52px de alto. Hover: sube 2px, azul más claro, resplandor. Presionado: vuelve a su lugar, azul oscuro. La flecha se desplaza 3px.
- **Fantasma** (borde hueso, sin relleno): 44px de alto. Hover: se invierte a hueso con texto negro.

### Filtros (chips)
Rectangulares, 44px de alto, borde fino. Activo: fondo azul, borde azul claro, texto blanco. En celular van en una fila que se desliza.

### Servicios
Filas con selector, nombre, descripción corta y precio de referencia con efecto de dígitos que giran. El combo 0 km va separado al final.

### Foto del mosaico
Borde fino, etiqueta de servicio arriba a la izquierda y modelo debajo. En hover la imagen se aclara y crece apenas. Al hacer clic se abre el visor, con enlace a la publicación de Instagram.

### Navegación
Barra fija con logo, enlaces en mayúsculas y la sección actual subrayada en azul. En celular: hamburguesa que abre un panel con velo.

## 8. Do's and Don'ts

### Do
- **Sí** usá fotos reales y dejá que ocupen la pantalla, con degradés largos hacia el fondo.
- **Sí** poné el azul `#1f3c74` solo como fondo, con texto blanco.
- **Sí** usá un solo movimiento destacado (la entrada de la portada) y transiciones cortas de 200 a 400 ms con salida exponencial.
- **Sí** respetá `prefers-reduced-motion`.
- **Sí** mantené todos los títulos con el mismo estilo y sin punto final.

### Don't
- **No** uses rojo ni naranja como color de marca.
- **No** pongas radios, tarjetas anidadas ni sombras en reposo.
- **No** inventes reseñas, garantías ni cifras.
- **No** difumines las patentes de las fotos.
- **No** pongas texto largo sobre la parte clara de una foto: siempre sobre el fondo oscuro.
- **No** agregues más de un acento de movimiento por sección.
