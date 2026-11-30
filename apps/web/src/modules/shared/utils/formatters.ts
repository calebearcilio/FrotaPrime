const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const utcDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
});

export const formatCurrency = (value: number): string =>
  currencyFormatter.format(value);

export const formatDateUTC = (isoDate: string | null): string => {
  if (!isoDate) return "—";
  return utcDateFormatter.format(new Date(isoDate));
};
