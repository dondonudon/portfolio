/** Locale-aware-ish formatters. Kept dependency-free and unit-testable. */

/** 3180 -> "3,180" */
export function formatInt(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 52000 -> "Rp 52.000" (Indonesian thousands separator) */
export function formatRupiah(value: number): string {
  return (
    'Rp ' +
    Math.round(value)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  );
}
