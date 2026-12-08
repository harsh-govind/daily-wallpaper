import { NAGER_HOLIDAYS_URL, SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT } from "@/constants/templates/sources/api";
import type { Holiday } from "@/types/templates/sources";

type NagerHoliday = {
  date: string;
  localName: string;
  name: string;
  global: boolean;
};

export async function fetchPublicHolidays(countryCode: string, years: number[]): Promise<Holiday[]> {
  const results = await Promise.all(
    years.map(async (year) => {
      const response = await fetch(`${NAGER_HOLIDAYS_URL}/${year}/${countryCode}`, {
        headers: { "User-Agent": SOURCE_USER_AGENT },
        next: { revalidate: 86_400 },
        signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
      }).catch(() => null);

      if (!response?.ok || response.status === 204) {
        return [];
      }

      const payload: NagerHoliday[] | null = await response.json().catch(() => null);
      return (payload ?? [])
        .filter((holiday) => holiday.global)
        .map((holiday) => ({ date: holiday.date, name: holiday.name }));
    }),
  );

  return results.flat();
}
