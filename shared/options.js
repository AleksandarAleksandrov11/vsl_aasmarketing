// Opciones del formulario. Las usan el navegador (src/js/form.js) y el
// servidor (lib/lead.js), así que las etiquetas solo se cambian aquí.

export const SERVICIOS = [
  // `short`: el texto del botón en el formulario; `label`/`long`, el del Sheet y WhatsApp.
  { id: 'redes', label: 'Gestión de redes sociales', short: 'Redes sociales' },
  { id: 'ads', label: 'Meta Ads' },
  { id: 'ambas', label: 'Las dos', long: 'Las dos (redes y Meta Ads)' },
  { id: 'nose', label: 'Aún no lo sé' },
];

export const SECTORES = [
  { id: 'salud', label: 'Salud y bienestar' },
  { id: 'entrenamiento', label: 'Entrenamiento y deporte' },
  { id: 'belleza', label: 'Belleza y estética' },
  { id: 'restauracion', label: 'Restauración' },
  { id: 'motor', label: 'Motor y talleres' },
  { id: 'tienda', label: 'Tienda o e-commerce' },
  { id: 'profesionales', label: 'Servicios profesionales' },
  { id: 'otro', label: 'Otro' },
];

// Inversión mensual orientativa (paso 3). Sin orden de "mejor" a "peor": todas
// valen igual y se usan solo para preparar un plan que encaje.
export const PRESUPUESTOS = [
  { id: 'menos300', label: 'Menos de 300 €' },
  { id: '300a600', label: 'Entre 300 y 600 €' },
  { id: '600a1500', label: 'Entre 600 y 1.500 €' },
  { id: 'mas1500', label: 'Más de 1.500 €' },
  { id: 'nose', label: 'Aún no lo sé' },
];

/** Texto de "Inversión al mes" para el Sheet, el correo y WhatsApp. */
// Meta solo cuenta como Lead (píxel y API de conversiones) a quien invierte 300 € o
// más al mes. Con "Menos de 300 €", "Aún no lo sé" o sin respuesta, el evento es
// LeadSinPresupuesto. El lead se guarda y se avisa igual en todos los casos.
const CON_PRESUPUESTO = new Set(['300a600', '600a1500', 'mas1500']);
export const conPresupuesto = (id) => CON_PRESUPUESTO.has(id);

export function presupuestoLabel(id) {
  return PRESUPUESTOS.find((x) => x.id === id)?.label || '';
}

/** Texto de "Necesita" para el Sheet, el correo y WhatsApp. */
export function servicioLabel(id) {
  const s = SERVICIOS.find((x) => x.id === id);
  return s ? s.long || s.label : '';
}

/** Texto de "Negocio": el sector elegido o lo que escribió en "Otro". */
export function negocioLabel(sectorId, otro) {
  if (sectorId === 'otro') return clean(otro, 80);
  const s = SECTORES.find((x) => x.id === sectorId);
  return s ? s.label : '';
}

/** Recorta espacios, quita caracteres de control y limita la longitud. */
export function clean(value, max = 120) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}
