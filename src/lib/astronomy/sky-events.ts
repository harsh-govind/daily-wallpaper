import { FULL_MOON_NAMES, METEOR_SHOWERS, SEASON_MARKERS } from "@/constants/astronomy/phases";
import { moonPhaseInstants, solarLongitudeInstant } from "@/lib/astronomy/phases";
import { dateKeyInTimeZone, monthOfDateKey } from "@/lib/utils/date";
import type { SkyEvent } from "@/types/templates/sky";

function localTime(date: Date, timeZone: string) {
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone });
}

export function seasonEvents(year: number, timeZone: string, hemisphere: "north" | "south"): (SkyEvent & { instant: Date })[] {
  return SEASON_MARKERS.map((marker) => {
    const instant = solarLongitudeInstant(new Date(Date.UTC(year, marker.month - 1, marker.day)), marker.longitude);
    return {
      date: dateKeyInTimeZone(instant, timeZone),
      title: marker.name,
      detail: `${hemisphere === "north" ? marker.north : marker.south} · ${localTime(instant, timeZone)}`,
      instant,
    };
  });
}

export function moonEvents(from: Date, timeZone: string, named: boolean, hemisphere: "north" | "south"): SkyEvent[] {
  const instants = moonPhaseInstants(new Date(from.getTime() - 40 * 86_400_000), 34);
  const year = from.getUTCFullYear();
  const autumnEquinoxes = [year - 1, year, year + 1].map(
    (candidate) => seasonEvents(candidate, timeZone, hemisphere).find((event) => event.title === "September equinox")?.instant,
  );
  const fullMoons = instants.filter((instant) => instant.kind === "full");
  const harvest = new Set(
    autumnEquinoxes.flatMap((equinox) => {
      if (!equinox || hemisphere === "south") return [];
      const closest = [...fullMoons].sort(
        (a, b) => Math.abs(a.date.getTime() - equinox.getTime()) - Math.abs(b.date.getTime() - equinox.getTime()),
      )[0];
      return closest ? [closest.date.getTime()] : [];
    }),
  );
  const monthCounts = new Map<string, number>();

  return instants.map((instant) => {
    const date = dateKeyInTimeZone(instant.date, timeZone);
    const time = localTime(instant.date, timeZone);

    if (instant.kind === "new") {
      return { date, title: "New moon", detail: `Darkest skies · ${time}` };
    }

    const month = date.slice(0, 7);
    const nth = (monthCounts.get(month) ?? 0) + 1;
    monthCounts.set(month, nth);
    const traditional = harvest.has(instant.date.getTime()) ? "Harvest Moon" : FULL_MOON_NAMES[monthOfDateKey(date)];
    const title = nth === 2 ? "Blue Moon" : named && hemisphere === "north" ? traditional : "Full moon";

    return { date, title, detail: title === "Full moon" ? time : `Full moon · ${time}` };
  });
}

export function meteorEvents(year: number): SkyEvent[] {
  return [year, year + 1].flatMap((candidate) =>
    METEOR_SHOWERS.map((shower) => ({
      date: `${candidate}-${String(shower.month).padStart(2, "0")}-${String(shower.day).padStart(2, "0")}`,
      title: shower.name,
      detail: "Meteor shower peak · best after midnight",
    })),
  );
}
