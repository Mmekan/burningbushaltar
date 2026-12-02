export function toE164(raw: string, country = "234"): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) return `+${country}${digits.slice(1)}`;
  if (digits.length === 10) return `+${country}${digits}`;
  if (digits.length === 13 && digits.startsWith(country)) return `+${digits}`;
  if (raw.trim().startsWith("+") && digits.length >= 10) return `+${digits}`;
  return null;
}
