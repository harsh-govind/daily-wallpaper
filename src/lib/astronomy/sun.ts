import { J2000, OBLIQUITY_DEGREES, SUN_ALTITUDE } from "@/constants/astronomy/constants";
import { DEG, julianDayAtNoon, normalizeDegrees } from "@/lib/astronomy/julian";
import type { SunTimes } from "@/types/astronomy/sun";

function solarCoordinates(dateKey: string) {
  return solarCoordinatesAt(julianDayAtNoon(dateKey));
}

function solarCoordinatesAt(julian: number) {
  const n = julian - J2000;
  const meanLongitude = normalizeDegrees(280.46 + 0.9856474 * n);
  const meanAnomaly = normalizeDegrees(357.528 + 0.9856003 * n) * DEG;
  const eclipticLongitude = normalizeDegrees(
    meanLongitude + 1.915 * Math.sin(meanAnomaly) + 0.02 * Math.sin(2 * meanAnomaly),
  );
  const lambda = eclipticLongitude * DEG;
  const epsilon = OBLIQUITY_DEGREES * DEG;
  const declination = Math.asin(Math.sin(epsilon) * Math.sin(lambda));
  const rightAscension = normalizeDegrees(
    Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda)) / DEG,
  );
  let equationOfTime = 4 * (meanLongitude - rightAscension);

  if (equationOfTime > 20) equationOfTime -= 1440;
  if (equationOfTime < -20) equationOfTime += 1440;

  return { eclipticLongitude, declination, equationOfTime };
}

export function solarLongitudeAt(julian: number) {
  return solarCoordinatesAt(julian).eclipticLongitude;
}

export function solarLongitude(dateKey: string) {
  return solarCoordinates(dateKey).eclipticLongitude;
}

export function sunTimes(
  dateKey: string,
  latitude: number,
  longitude: number,
  utcOffsetMinutes: number,
  altitude: number = SUN_ALTITUDE.sunrise,
): SunTimes {
  const { declination, equationOfTime } = solarCoordinates(dateKey);
  const phi = latitude * DEG;
  const cosH =
    (Math.sin(altitude * DEG) - Math.sin(phi) * Math.sin(declination)) /
    (Math.cos(phi) * Math.cos(declination));

  if (cosH > 1) {
    return { kind: "polar-night", daylightMinutes: 0 };
  }

  if (cosH < -1) {
    return { kind: "polar-day", daylightMinutes: 1440 };
  }

  const hourAngle = Math.acos(cosH) / DEG;
  const solarNoon = 720 - 4 * longitude - equationOfTime + utcOffsetMinutes;

  return {
    kind: "normal",
    sunriseMinutes: solarNoon - 4 * hourAngle,
    sunsetMinutes: solarNoon + 4 * hourAngle,
    daylightMinutes: 8 * hourAngle,
  };
}
