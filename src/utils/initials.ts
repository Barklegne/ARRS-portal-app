/**
 * "Dr. Alana Whitfield" → "AW". Honorifics are skipped, not initialed.
 * Shared by every speaker-avatar fallback so a missing headshot always
 * renders the same typographic mark.
 */
export function initialsFor(name: string): string {
  const parts = name
    .split(/\s+/)
    .filter((part) => !/^(dr|prof|md|phd)\.?$/i.test(part));
  const first = parts[0]?.charAt(0) ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return `${first}${last}`.toUpperCase();
}
