export function eventLink(value) {
  if (typeof value !== "string") return undefined;
  const link = value.trim();
  if (!link || link === "#") return undefined;
  if (/^#[a-z][\w-]*$/i.test(link) || /^\/(?!\/)[^\s]*$/.test(link)) return link;
  try { const url = new URL(link); return ["https:", "http:"].includes(url.protocol) ? link : undefined; } catch { return undefined; }
}

