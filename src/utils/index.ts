export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export function toBoolean(STR: string) {
  return STR.toLowerCase() === "true";
}
