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
