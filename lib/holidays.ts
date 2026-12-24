/**
 * Holiday themes. Each entry swaps the Circa logo for a holiday version on
 * that puzzle date (YYYY-MM-DD, US Central, matching `todayDate()`).
 *
 * Full dates rather than MM-DD because holidays like Thanksgiving and Easter
 * move each year. To add one: put the PNG in `public/logos/` (same 320x320
 * transparent canvas as `public/circalogo_transparent.png`), add an entry
 * here, and theme that date's events (see "Holiday themes" in CLAUDE.md).
 */
export interface Holiday {
  name: string;
  /** Logo shown in light mode, and in dark mode when no `logoDark` is given. */
  logo: string;
  /** Optional dark-mode version. Holiday logos are never auto-inverted. */
  logoDark?: string;
}

export const HOLIDAYS: Record<string, Holiday> = {
  "2026-12-25": { name: "Christmas", logo: "/logos/christmas.png", logoDark: "/logos/christmas-dark.png" },
};

export function holidayFor(date: string): Holiday | null {
  return HOLIDAYS[date] ?? null;
}
