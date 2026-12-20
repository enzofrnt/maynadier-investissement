const euroFormat = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});
const percentFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

export const formatEuros = (amount: number) => euroFormat.format(amount);

/** Un pourcentage déjà exprimé sur 100 : 12.34 donne « 12,3 % ». */
export const formatPercent = (value: number) => `${percentFormat.format(value)} %`;

export const formatNumber = (value: number, decimals = 0) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: decimals }).format(value);

/** Lit un nombre tapé à la française. Renvoie NaN si le texte n'en est pas un. */
export const parseNumber = (text: string) =>
  Number.parseFloat(text.replace(/[\s€%]/g, '').replace(',', '.'));
