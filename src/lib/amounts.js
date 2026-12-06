export function packagesText(packages, sizeLabel) {
  if (!packages || packages <= 1) return sizeLabel ?? "";
  if (!sizeLabel || sizeLabel === "Each") return `${packages} singles`;
  return `${packages} × ${sizeLabel}`;
}

export function matchedNote(line) {
  if (!line.packages || line.packages <= 1) return null;
  const amount = line.matchedAmount ? ` (${line.matchedAmount})` : "";
  const target = line.requestedSize ? ` to match your ${line.requestedSize}` : "";
  return `${packagesText(line.packages, line.sizeLabel)}${amount}${target}`;
}

const WEIGHT_RANGE = /^\d+(?:\.\d+)?\s*[–-]\s*\d+(?:\.\d+)?\s*(?:kg|g)$/i;

export function isWeightRange(sizeLabel) {
  return WEIGHT_RANGE.test((sizeLabel || "").trim());
}

export function weightRangeNote(sizeLabel, retailer) {
  if (!isWeightRange(sizeLabel)) return null;
  return `Weight varies (${sizeLabel.trim()}). ${retailer || "The store"} sells this by weight, so the exact amount and price can differ.`;
}

export function shortWeightRangeNote(sizeLabel) {
  return isWeightRange(sizeLabel) ? "Weight varies, so the price can differ" : null;
}
