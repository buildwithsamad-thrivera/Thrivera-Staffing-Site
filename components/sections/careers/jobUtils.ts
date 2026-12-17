import type { JobOpeningSummary, JobSalary } from "@/lib/frappe";

export interface SelectedJobOpening {
  id: string;
  title: string;
  location?: string | null;
  department?: string | null;
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function formatCurrencyAmount(amount: number, currency?: string | null): string {
  const code = (currency || "INR").toUpperCase();
  if (code === "INR" || code === "₹") {
    return `₹${inrFormatter.format(amount)}`;
  }
  return `${code} ${inrFormatter.format(amount)}`;
}

export function formatSalaryRange(salary: JobOpeningSummary["salary"]): string | null {
  if (!salary) return null;

  if (typeof salary === "string") {
    const trimmed = salary.trim();
    return trimmed || null;
  }

  const obj: JobSalary = salary;
  if (obj.display && obj.display.trim()) return obj.display.trim();
  if (obj.formatted && obj.formatted.trim()) return obj.formatted.trim();

  const min = obj.min ?? obj.lower_range ?? null;
  const max = obj.max ?? obj.upper_range ?? null;
  const currency = obj.currency || "INR";
  const period = obj.period ?? obj.salary_per ?? null;

  if (min === null && max === null) return null;

  let rangeText = "";
  if (min !== null && max !== null && min !== max) {
    rangeText = `${formatCurrencyAmount(min, currency)} – ${formatCurrencyAmount(max, currency)}`;
  } else {
    const single = (min ?? max) as number;
    rangeText = formatCurrencyAmount(single, currency);
  }

  if (period && period.trim()) {
    return `${rangeText} / ${period.trim()}`;
  }

  return rangeText;
}

export function formatOpeningDate(dateStr?: string | null): string | null {
  if (!dateStr || !dateStr.trim()) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr.trim();
  }
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function sanitizeJobHtml(html?: string | null): string {
  if (!html) return "";
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}
