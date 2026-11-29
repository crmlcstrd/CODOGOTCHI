// Mirrors the backend's sleep rule (backend/worker.mjs) so the UI can show whether the robot is asleep right now.

export const HOURS = Array.from({ length: 24 }, (_, h) => h);

export const formatHour = (h: number): string => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? "AM" : "PM"}`;

export function isValidTimezone(tz: string): boolean {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** start === end means quiet hours are off. A window can wrap past midnight (e.g. 23 -> 7). */
export function isQuietNow(tz: string, start: number, end: number, now: Date = new Date()): boolean {
  if (start === end || !isValidTimezone(tz)) return false;
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hourCycle: "h23" }).format(now));
  return start > end ? h >= start || h < end : h >= start && h < end;
}
