import { Category, Data, Header, Product } from "./types.ts";

/**
 * Parse to Markdown table
 *
 * @param headers headers
 * @param products products
 * @returns Markdown table
 */
export function parse(data: Data): string {
  const products = data.content.products;
  const categoryMaps = products.map((product) =>
    new Map(product.categories.map((c) => [c.categoryIdentifier, c]))
  );
  const headerRow = [
    "",
    ...products.map((product) => escapeMd(product.providerName ?? "")),
  ];
  const sepRow = headerRow.map(() => "---");

  const rows = data.headers.map((header) => {
    const cells = products.map((product, index) => {
      const cell = formatCell(
        header,
        product,
        categoryMaps[index].get(header.identifier),
      );
      return escapeMd(cell);
    });
    return [escapeMd(header.label), ...cells];
  });

  return [
    `| ${headerRow.join(" | ")} |`,
    `| ${sepRow.join(" | ")} |`,
    ...rows.map((row) => `| ${row.join(" | ")} |`),
  ].join("\n");
}

function escapeMd(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function formatBoolean(value: unknown): string {
  if (value === true) return "Ja";
  if (value === false) return "Nein";
  return "";
}

function formatNumber(
  detail: Record<string, unknown> | null | undefined,
): string {
  if (!detail) return "";
  const value = detail.value as number | string | undefined;
  const suffix = detail.suffix as string | undefined;
  if (value === undefined || value === null) return "";
  const text = String(value);
  return suffix ? `${text} ${suffix}` : text;
}

function formatRating(
  detail: Record<string, unknown> | null | undefined,
): string {
  if (!detail) return "";
  const value = detail.value as number | string | undefined;
  const max = detail.max as number | string | undefined;
  if (value === undefined || value === null) return "";
  if (max === undefined || max === null) return String(value);
  return `${value}/${max}`;
}

function formatMobilePayment(
  detail: Record<string, unknown> | null | undefined,
): string {
  if (!detail) return "";
  const parts: string[] = [];
  if (detail.applePay === true) parts.push("Apple Pay");
  if (detail.googlePay === true) parts.push("Google Pay");
  return parts.length ? parts.join(", ") : "Nein";
}

function formatCustomerSupport(
  detail: Record<string, unknown> | null | undefined,
): string {
  if (!detail) return "";
  const mapping: Array<[keyof typeof detail, string]> = [
    ["web", "Web"],
    ["email", "E-Mail"],
    ["phone", "Telefon"],
    ["chat", "Chat"],
    ["branch", "Filiale"],
  ];
  const parts = mapping
    .filter(([key]) => detail[key] === true)
    .map(([, label]) => label);
  return parts.length ? parts.join(", ") : "";
}

function formatLink(text: string | undefined, url: string | undefined): string {
  if (!text && !url) return "";
  const safeText = escapeMd(text ?? url ?? "");
  if (!url) return safeText;
  return `[${safeText}](${url})`;
}

function formatCell(
  header: Header,
  product: Product,
  cat: Category | undefined,
): string {
  const detail = cat?.detail ?? null;

  switch (header.type) {
    case "provider":
      return product.providerName ?? "";
    case "product":
      return formatLink(
        (detail?.text as string | undefined) ?? product.name,
        detail?.url as string | undefined,
      );
    case "affiliate_button":
      return formatLink(
        detail?.text as string | undefined,
        detail?.url as string | undefined,
      );
    case "recommendation":
      return formatBoolean(detail?.value);
    case "overall_rating":
    case "price_rating":
      return formatRating(detail);
    case "number":
      return formatNumber(detail);
    case "boolean":
      return formatBoolean(detail?.value);
    case "mobile_payment":
      return formatMobilePayment(detail);
    case "customer_support":
      return formatCustomerSupport(detail);
    case "text":
    default: {
      const value = detail?.value as string | number | undefined;
      return value === undefined || value === null ? "" : String(value);
    }
  }
}
