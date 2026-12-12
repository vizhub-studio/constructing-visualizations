export interface Activity {
  tier_code: string;
  tier_label: string;
  minute_of_day: number;
  diary_minute: number;
  weighted_minutes: number;
  share: number;
}

export function parseActivity(row: Record<string, string>): Activity {
  return {
    tier_code: row.tier_code,
    tier_label: row.tier_label,
    minute_of_day: row.minute_of_day?.trim() ? Number(row.minute_of_day) : NaN,
    diary_minute: row.diary_minute?.trim() ? Number(row.diary_minute) : NaN,
    weighted_minutes: row.weighted_minutes?.trim()
      ? Number(row.weighted_minutes)
      : NaN,
    share: row.share?.trim() ? Number(row.share) : NaN,
  };
}
