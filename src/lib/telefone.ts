/** Só os dígitos, no máximo 11 (DDD + 9 dígitos). */
export const soDigitos = (valor: string) => valor.replace(/\D/g, '').slice(0, 11);

/** Formata enquanto digita: "(19) 99999-4321". */
export function formatarTelefone(valor: string): string {
  const d = soDigitos(valor);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Celular válido: DDD + 9 dígitos começando com 9. */
export const celularValido = (valor: string) => /^\d{2}9\d{8}$/.test(soDigitos(valor));

/** Esconde o meio do número: "(19) 9••••-4321". */
export function mascararTelefone(valor: string): string {
  const d = soDigitos(valor);
  if (d.length < 11) return formatarTelefone(d);
  return `(${d.slice(0, 2)}) ${d[2]}••••-${d.slice(7)}`;
}
