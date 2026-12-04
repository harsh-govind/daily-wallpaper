import {
  GEOMAGNETIC_POLE,
  HORIZON_VIEW_OFFSET_DEGREES,
  KP_VIEWLINE_MAGNETIC_LATITUDE,
} from "@/constants/templates/aurora/viewline";
import { DEG } from "@/lib/astronomy/julian";

export function geomagneticLatitude(latitude: number, longitude: number) {
  const phi = latitude * DEG;
  const pole = GEOMAGNETIC_POLE.latitude * DEG;
  const lambda = (longitude - GEOMAGNETIC_POLE.longitude) * DEG;
  const sine = Math.sin(phi) * Math.sin(pole) + Math.cos(phi) * Math.cos(pole) * Math.cos(lambda);

  return Math.asin(Math.max(-1, Math.min(1, sine))) / DEG;
}

export function kpNeeded(magneticLatitude: number) {
  const absolute = Math.abs(magneticLatitude) + HORIZON_VIEW_OFFSET_DEGREES;
  const index = KP_VIEWLINE_MAGNETIC_LATITUDE.findIndex((viewline) => absolute >= viewline);
  return index === -1 ? null : index;
}
