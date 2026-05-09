export function validateCNPJ(cnpj: string): boolean {
  const cleaned = cnpj.replace(/\D/g, '');
  if (cleaned.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(cleaned)) return false;

  const calc = (digits: string, weights: number[]) =>
    digits.split('').reduce((sum, d, i) => sum + parseInt(d) * weights[i], 0);

  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  let r = calc(cleaned.slice(0, 12), w1) % 11;
  const d1 = r < 2 ? 0 : 11 - r;
  if (parseInt(cleaned[12]) !== d1) return false;

  r = calc(cleaned.slice(0, 13), w2) % 11;
  const d2 = r < 2 ? 0 : 11 - r;
  if (parseInt(cleaned[13]) !== d2) return false;

  return true;
}

export function maskCNPJ(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 14);
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2}\.\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{2}\.\d{3}\.\d{3})(\d)/, '$1/$2')
    .replace(/^(\d{2}\.\d{3}\.\d{3}\/\d{4})(\d)/, '$1-$2');
}

export function formatCNPJ(cnpj: string): string {
  return maskCNPJ(cnpj.replace(/\D/g, ''));
}
