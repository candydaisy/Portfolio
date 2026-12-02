import type { Lang } from "@/lib/types";

/** Parses DD/MM/YYYY or YYYY-MM-DD as a local date; null if invalid. */
export function parseDate(value: string): Date | null {
  const dmy = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const ymd = value.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const [y, m, d] = dmy ? [dmy[3], dmy[2], dmy[1]] : ymd ? [ymd[1], ymd[2], ymd[3]] : [];
  if (!y) return null;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  // Reject overflow like 31/02, which Date silently rolls into March.
  return date.getDate() === Number(d) && date.getMonth() === Number(m) - 1 ? date : null;
}

/** Age in full years from DD/MM/YYYY or YYYY-MM-DD. */
export function calculateAge(dateOfBirth: string, now: Date = new Date()): number {
  const dob = parseDate(dateOfBirth);
  if (!dob) return 0;

  let age = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  const dayDiff = now.getDate() - dob.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  return Math.max(0, age);
}

/** "14 November 2008" / "14 พฤศจิกายน 2551"; falls back to the raw string. */
export function formatDate(value: string, lang: Lang): string {
  const date = parseDate(value);
  if (!date) return value;
  return date.toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
