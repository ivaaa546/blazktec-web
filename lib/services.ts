export const SERVICE_OPTIONS = [
  { value: 'sistema-web', label: 'Un sistema web a medida' },
  { value: 'automatizacion', label: 'Automatizar tareas' },
  { value: 'sitio-web', label: 'Un sitio web para captar clientes' },
  { value: 'integracion-ia', label: 'Integraciones o inteligencia artificial' },
  { value: 'no-seguro', label: 'No estoy seguro, necesito orientación' },
] as const;

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]['value'];
