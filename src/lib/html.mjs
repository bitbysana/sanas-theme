const flat = (value) => {
  if (Array.isArray(value)) return value.map(flat).join("");
  if (value === false || value === null || value === undefined) return "";
  return String(value);
};

export const html = (parts, ...values) =>
  parts.reduce((out, part, i) => out + part + (i < values.length ? flat(values[i]) : ""), "");

export const cx = (...names) => names.filter(Boolean).join(" ");

export const json = (value) => JSON.stringify(value).replaceAll("&", "&amp;").replaceAll("'", "&#39;");

export const money = (value, digits = 2) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;

export const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
