export const formatCurrency = (amount, lang = "es") => {
  const numeric = Number(amount) || 0;
  const locale = lang === "en" ? "en-US" : "es-CO";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(numeric);
};
