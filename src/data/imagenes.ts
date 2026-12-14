import { getImage } from 'astro:assets';
import heroDesktopSrc from '../assets/hero/hero-bmw-m240i-desktop.webp';
import heroMobileSrc from '../assets/hero/hero-bmw-m240i-mobile.webp';
import cierreNuevoSrc from '../assets/cierre/cierre-dodge-garage.webp';
import { foto } from './fotos';

// Imágenes de portada y cierre: Astro genera varios anchos en WebP al compilar.
// Hero: el mismo BMW M240i de la web de Ramiro (es el auto de bmw_m240.webp).
// Cierre: una foto real del estudio que no está en la grilla de la home.
const make = (src: ImageMetadata, widths: number[]) =>
	getImage({ src, widths, format: 'webp', quality: 80 });

export const hero = {
	desktop: await make(heroDesktopSrc, [1280, 1920, 2560]),
	mobile: await make(heroMobileSrc, [640, 900, 1200]),
	desktopSizes: '(min-width: 800px) 74vw',
	mobileSizes: '100vw',
};

const cierreFoto = foto('dodge_challenger.webp');
export const cierre = {
	img: await make(cierreFoto.src, [480, 768, 1080, 1440]),
	width: cierreFoto.ancho,
	height: cierreFoto.alto,
};

// Cierre nuevo: la misma foto retocada y ampliada a horizontal (3:2). Hay que compararlo con el actual.
export const cierreNuevo = {
	img: await make(cierreNuevoSrc, [768, 1080, 1536]),
	width: cierreNuevoSrc.width,
	height: cierreNuevoSrc.height,
};
