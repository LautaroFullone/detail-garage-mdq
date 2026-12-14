import { getImage } from 'astro:assets';
import heroSrc from '../assets/hero/hero-dodge-garage.webp';
import cierreSrc from '../assets/cierre/cierre-byd-u9.webp';

// Imágenes de portada y cierre: Astro genera varios anchos en WebP al compilar.
// Hero: Dodge Challenger (horizontal 3:2). El auto queda a la izquierda y el texto a la derecha.
// Cierre: BYD Yangwang U9 (horizontal 3:2). El auto queda a la derecha y el texto a la izquierda.
const make = (src: ImageMetadata, widths: number[]) =>
	getImage({ src, widths, format: 'webp', quality: 80 });

export const hero = {
	img: await make(heroSrc, [768, 1080, 1536]),
	width: heroSrc.width,
	height: heroSrc.height,
	sizes: '100vw',
};

export const cierre = {
	img: await make(cierreSrc, [768, 1080, 1536]),
	width: cierreSrc.width,
	height: cierreSrc.height,
};
