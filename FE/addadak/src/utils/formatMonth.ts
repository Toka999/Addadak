type MonthValue = string | number | null | undefined;

interface MonthParts {
  month: number;
  year?: number;
}

export const getIntlLocale = (language: string): string =>
  language.toLowerCase().startsWith("ar") ? "ar-EG" : "en-US";

const parseMonthParts = (value: MonthValue): MonthParts | null => {
  if (value === null || value === undefined) return null;

  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1 && value <= 12
      ? { month: value }
      : null;
  }

  const trimmed = value.trim();
  const billingMonth = trimmed.match(/^(\d{4})-(\d{1,2})$/);

  if (billingMonth) {
    const year = Number(billingMonth[1]);
    const month = Number(billingMonth[2]);
    if (month >= 1 && month <= 12) return { month, year };
  }

  const numericMonth = Number(trimmed);
  if (Number.isInteger(numericMonth) && numericMonth >= 1 && numericMonth <= 12) {
    return { month: numericMonth };
  }

  return null;
};

export const formatMonth = (
  value: MonthValue,
  language: string,
  options: { short?: boolean; withYear?: boolean } = {}
): string => {
  const parts = parseMonthParts(value);
  if (!parts) return typeof value === "string" ? value : "";

  const date = new Date(Date.UTC(parts.year ?? 2026, parts.month - 1, 1));
  const formatOptions: Intl.DateTimeFormatOptions = {
    month: options.short ? "short" : "long",
    timeZone: "UTC",
  };

  if (parts.year !== undefined && options.withYear !== false) {
    formatOptions.year = "numeric";
  }

  return new Intl.DateTimeFormat(getIntlLocale(language), formatOptions).format(date);
};
