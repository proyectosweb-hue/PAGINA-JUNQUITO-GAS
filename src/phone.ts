// Teléfono dominicano: se va formateando como (809) 000-0000 mientras se escribe
export function formatPhone(value: string): string {
  let d = value.replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('1')) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length === 0) return '';
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export const PHONE_PATTERN = '\\(8[024]9\\) [0-9]{3}-[0-9]{4}';
export const PHONE_TITLE = 'Escribe un número de 10 dígitos que empiece por 809, 829 o 849. Ej.: (809) 555-1234';
