import type { ImageMetadata } from 'astro';
import data from '../../assets/fotos/fotos.json';
import { serviceById, type ServiceId } from './services';

// Las fotos viven en assets/fotos/ (originales en WebP) junto con fotos.json, que es la fuente de datos.
// Astro genera versiones livianas en varios anchos al compilar. Las patentes no se difuminan.
const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/fotos/*.webp', { eager: true });

export interface Foto {
	archivo: string;
	vehiculo: string;
	tipo: 'auto' | 'suv-pickup' | 'moto' | 'cuatri';
	servicio: ServiceId;
	lugar: 'garage' | 'exterior';
	home: boolean;
	ancho: number;
	alto: number;
	post: string;
	src: ImageMetadata;
	servicioTag: string;
	alt: string;
}

const lugar = (l: string) => (l === 'garage' ? 'en el estudio de Detail Garage' : 'al aire libre');

export const fotos: Foto[] = data.map((f) => {
	const found = files[`../../assets/fotos/${f.archivo}`];
	if (!found) throw new Error(`Falta la foto assets/fotos/${f.archivo}`);
	const servicio = serviceById(f.servicio);
	if (!servicio) throw new Error(`Servicio desconocido en fotos.json: ${f.servicio}`);
	return {
		...(f as Omit<Foto, 'src' | 'servicioTag' | 'alt'>),
		src: found.default,
		servicioTag: servicio.tag,
		alt: `${f.vehiculo}, trabajo de ${servicio.tag.toLowerCase()}, ${lugar(f.lugar)}.`,
	};
});

export const foto = (archivo: string): Foto => {
	const f = fotos.find((x) => x.archivo === archivo);
	if (!f) throw new Error(`No está en fotos.json: ${archivo}`);
	return f;
};
