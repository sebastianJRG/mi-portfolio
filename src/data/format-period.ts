/**
 * Convierte los períodos tal como figuran en los CV a su forma legible:
 * "2C 2026" -> "2.º cuatrimestre 2026", "04/2026 – 11/2026" -> "04/2026 a 11/2026".
 */
export function formatPeriod(raw: string): string {
  const value = raw.trim();
  const term = /^([12])C\s+(\d{4})$/i.exec(value);
  if (term) {
    return `${term[1]}.º cuatrimestre ${term[2]}`;
  }
  const range = /^(\d{2}\/\d{4})\s*[–-]\s*(\d{2}\/\d{4})$/.exec(value);
  if (range) {
    return `${range[1]} a ${range[2]}`;
  }
  return value;
}
