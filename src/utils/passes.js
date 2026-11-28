/**
 * Número de pases de la invitación: viene de la ruta (/sarah/2) o del enlace (?pases=2).
 * Si no hay ninguno válido (1 a 5), usa el valor de la configuración.
 */
export function getPasses(configPasses) {
  const fromPath = window.location.pathname.match(/\/([1-5])\/?$/);
  const fromQuery = Number(new URLSearchParams(window.location.search).get('pases'));
  if (fromPath) return Number(fromPath[1]);
  if (Number.isInteger(fromQuery) && fromQuery >= 1 && fromQuery <= 5) return fromQuery;
  return Number(configPasses) || 1;
}
