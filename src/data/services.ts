// Servicios y precios. Todos los precios del sitio viven en este archivo.
// ARS. Son FICTICIOS para la demo: reemplazarlos por los reales antes de publicar.
// `null` = "A cotizar" (el valor depende de las zonas o del trabajo).

export type Vehicle = 'auto' | 'suv' | 'moto' | 'cuatri';
export type Prices = Record<Vehicle, number | null>;

export const vehicles: { id: Vehicle; label: string; short: string }[] = [
  { id: 'auto', label: 'Auto', short: 'Auto' },
  { id: 'suv', label: 'SUV / pickup', short: 'SUV / pickup' },
  { id: 'moto', label: 'Moto', short: 'Moto' },
  { id: 'cuatri', label: 'Cuatriciclo', short: 'Cuatri' },
];

export type ServiceId = 'ppf' | 'ceramico' | 'detallado' | 'mantenimiento' | 'personalizacion';

export interface Service {
  id: ServiceId;
  name: string; // nombre visible y texto del mensaje de WhatsApp
  tag: string; // rótulo corto de las fotos
  description: string;
  note?: string; // aclaración de precio, debajo de la descripción
  price: Prices;
}

export const services: Service[] = [
  {
    id: 'ppf',
    name: 'PPF (Paint Protection Film)',
    tag: 'PPF',
    description:
      'Film transparente que protege la pintura de piedras y rayones sin cambiar la estética. En todo el vehículo o solo en las zonas más expuestas.',
    note: 'Depende de las zonas. Patentes de auto, desde $40.000.',
    price: { auto: null, suv: null, moto: null, cuatri: null },
  },
  {
    id: 'ceramico',
    name: 'Tratamiento cerámico',
    tag: 'Cerámico',
    description:
      'Sellado que realza el brillo y protege contra suciedad, rayos UV y micro rayones. Repele el agua y mantiene el vehículo limpio por más tiempo.',
    price: { auto: 250000, suv: 300000, moto: 120000, cuatri: 140000 },
  },
  {
    id: 'detallado',
    name: 'Detallado completo',
    tag: 'Detallado',
    description:
      'Lavado y encerado premium, exterior e interior, con atención en cada detalle. Para dejarlo como nuevo o prepararlo para una venta.',
    price: { auto: 70000, suv: 85000, moto: 40000, cuatri: 45000 },
  },
  {
    id: 'mantenimiento',
    name: 'Lavado de mantenimiento',
    tag: 'Mantenimiento',
    description:
      'Lavado premium periódico para mantenerlo impecable y cuidar el cerámico o el PPF.',
    price: { auto: 35000, suv: 42000, moto: 20000, cuatri: 25000 },
  },
  {
    id: 'personalizacion',
    name: 'Personalización',
    tag: 'Personalización',
    description:
      'Cambios estéticos reversibles: negro satinado, ploteos, insignias, llantas y faros LED.',
    price: { auto: null, suv: null, moto: null, cuatri: null },
  },
];

// El 0 km no es un servicio: es la combinación recomendada de PPF + cerámico.
export const comboCeroKm = {
  id: 'cero-km',
  name: 'Combo 0 km (PPF + tratamiento cerámico)',
  title: 'Combo 0 km',
  includes: 'PPF + tratamiento cerámico',
  price: { auto: null, suv: null, moto: null, cuatri: null } as Prices,
};

// Todo lo que se puede elegir en la lista: los 5 servicios y el combo.
export const choices = [
  ...services.map((s) => ({ id: s.id as string, name: s.name, price: s.price })),
  { id: comboCeroKm.id, name: comboCeroKm.name, price: comboCeroKm.price },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);

export const formatARS = (n: number) =>
  '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const QUOTE = 'A cotizar';

// Texto del precio de referencia: "desde $70.000" o "A cotizar".
export const priceText = (value: number | null, withFrom = true) =>
  value === null ? QUOTE : `${withFrom ? 'desde ' : ''}${formatARS(value)}`;
