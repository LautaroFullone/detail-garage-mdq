// Datos del negocio y copys editables. Cambiar acá no requiere tocar la página.

export const business = {
	name: 'Detail Garage',
	city: 'Mar del Plata',
	since: 2015,
	instagram: {
		handle: '@detailgarage.mdq',
		display: 'detailgarage.mdq',
		url: 'https://www.instagram.com/detailgarage.mdq/',
	},
	whatsapp: {
		display: '223 562-8849',
		number: '5492235628849',
	},
	// Datos de contacto del pie. Texto plano, sin íconos.
	contact: {
		name: 'Nicolás Curuchet',
		// TODO: cargar el mail real. Mientras sea null, el pie no muestra esa línea.
		email: null as string | null,
		phone: '+54 9 223 562-8849',
		phoneHref: 'tel:+5492235628849',
		place: 'Mar del Plata, Argentina',
	},
	logo: { alt: 'Detail Garage' },
	// Se atiende con turno y la dirección exacta se pasa por WhatsApp: el mapa marca solo una zona,
	// nunca el domicilio. No cargar acá la dirección: este archivo viaja dentro del JavaScript público.
	location: {
		// TODO: zona PROVISORIA (centro de Mar del Plata). Reemplazar por una zona cercana a la real.
		zone: { lat: -38.0005, lng: -57.5445 },
		zoom: 14,
		// En escritorio la zona se corre hacia la izquierda para que la tarjeta quede sobre el mar.
		shiftPx: 340,
	},
} as const

// Sin marcador: el mapa se centra en `shiftPx` píxeles al este de la zona, así la zona queda
// corrida hacia la izquierda. La escala horizontal de Mercator es lineal: 360° = 256 * 2^zoom px.
export const mapEmbedUrl = (
	zone: { lat: number; lng: number },
	zoom: number,
	shiftPx = 0,
) => {
	const lng = zone.lng + (shiftPx * 360) / (256 * 2 ** zoom)
	return `https://maps.google.com/maps?ll=${zone.lat},${lng.toFixed(5)}&z=${zoom}&t=m&output=embed&hl=es`
}

export const copy = {
	title: 'Detail Garage | PPF, cerámico y detailing en Mar del Plata',
	description:
		'Estudio de detailing en Mar del Plata: PPF, tratamientos cerámicos, detallado, mantenimiento y personalización. Elegí el servicio y tu vehículo, y consultanos por WhatsApp.',
	hero: {
		headline: 'El garage que eligen los exigentes',
		subtitle:
			'Cada vehículo es algo distinto. Elegí lo que necesita el tuyo y reservá un turno con nosotros.',
		cta: 'Armá tu turno',
		image: {
			alt: 'Dodge Challenger negro visto de frente, con los faros encendidos, en el estudio de Detail Garage.',
		},
	},
	booking: {
		title: 'Cómo se reserva',
		steps: [
			'Elegís el servicio y tu vehículo.',
			'Nos mandás un mensaje por WhatsApp.',
			'Te confirmamos tu turno.',
		],
	},
	configurator: {
		title: 'Elegí tu servicio',
		intro: 'Elegí tu tipo de vehículo, seleccioná un servicio, escribí la marca, modelo y consultanos. Los precios son de referencia.',
		servicesLabel: 'Servicio',
		vehicleLabel: 'Tu vehículo',
		summaryTitle: 'Tu consulta',
		noService: 'Elegí un servicio de la lista.',
		modelLabel: 'Marca y modelo',
		modelPlaceholder: 'Ej.: Toyota Hilux 2024',
		priceLabel: 'Precio de referencia',
		send: 'Consultar por WhatsApp',
		note: 'Te respondemos con precio y disponibilidad.',
	},
	combo: {
		tag: 'Recomendado para 0 km',
		pitch: 'Proteger tu inversión desde el km cero: PPF y tratamiento cerámico apenas sale de la concesionaria.',
	},
	works: {
		title: 'Tu vehículo merece brillar así',
		more: 'Ver más trabajos',
		post: 'Ver publicación en Instagram',
		instagram: 'Más trabajos en Instagram',
		viewer: {
			label: 'Visor de fotos',
			close: 'Cerrar',
			prev: 'Foto anterior',
			next: 'Foto siguiente',
		},
	},
	gallery: {
		title: 'Detail Garage | Trabajos',
		description:
			'Una selección de trabajos de Detail Garage en Mar del Plata: PPF, cerámico, detallado, mantenimiento y personalización. Filtrá por servicio.',
		heading: 'Algunos de nuestros trabajos',
		filterLabel: 'Filtrar por servicio',
		all: 'Todos',
	},
	close: {
		title: 'Tu turno a un mensaje de distancia',
		cta: 'Escribinos',
		image: {
			alt: 'BYD Yangwang U9 rojo visto de frente, con las puertas verticales abiertas y la patente DG, en un garage oscuro.',
		},
	},
	nav: {
		label: 'Secciones',
		links: [
			{ href: '#reservas', label: 'Cómo se reserva' },
			{ href: '#servicios', label: 'Servicios' },
			{ href: '#trabajos', label: 'Trabajos' },
			{ href: '#ubicacion', label: 'Ubicación' },
		],
	},
	location: {
		title: 'Ubicación',
		notice: 'Atendemos con turno previo.',
		lede: 'Trabajamos en un estudio cerrado en Mar del Plata. La dirección exacta te la pasamos por WhatsApp al confirmar el turno.',
		mapTitle: 'Mapa de la zona del estudio',
		zoneLabel: 'Zona del estudio',
	},
	footer: {
		rights: 'Todos los derechos reservados',
		siteTitle: 'Este sitio',
		servicesTitle: 'Servicios',
		contactTitle: 'Escribinos',
	},
} as const

export const messages = {
	general: 'Hola Nicolás, me contacto desde la web y quiero hacer una consulta.',
	// Hola Nicolás, me contacto desde la web, quiero un trabajo para mi vehículo:
	// 🚗 Vehículo: SUV / pickup, Toyota Hilux 2024
	// 🧼 Servicio: Tratamiento cerámico
	consulta: (servicio: string | null, vehiculo: string, modelo = '') => {
		const m = modelo.trim()
		return [
			'Hola Nicolás, me contacto desde la web, quiero un trabajo para mi vehículo:',
			`🚗 Vehículo: ${vehiculo}${m ? `, ${m}` : ''}`,
			`🧼 Servicio: ${servicio ?? 'a definir'}`,
		].join('\n')
	},
}

export const waLink = (text: string) =>
	`https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(text)}`
