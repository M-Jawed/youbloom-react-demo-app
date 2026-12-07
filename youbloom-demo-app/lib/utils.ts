export { cn } from "cn";

export function formatPhoneNumber(phone?: string | null): string {
  if (!phone) return "000-954-869";

  const withoutExtension = phone.replace(/\s*(?:x|ext\.?)\s*\d+$/i, "").trim();
  const digits = withoutExtension.replace(/\D/g, "");

  if (digits.length === 11 && digits.startsWith("1")) {
    const local = digits.slice(1);
    return `(${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`;
  }

  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }

  return withoutExtension.replace(/\./g, "-");
}

export const isValidPhone = (phone: string) => {
  if (!phone) return false;

  return /^\+\d{10,15}$/.test(phone.trim());
};
