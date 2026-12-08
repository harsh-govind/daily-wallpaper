export function supportedTimeZones() {
  return Intl.supportedValuesOf("timeZone");
}

export function timeZoneLabel(timeZone: string) {
  const offset = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortOffset" })
    .formatToParts(new Date())
    .find((part) => part.type === "timeZoneName")?.value;

  return `${timeZone.replaceAll("_", " ")}${offset ? ` (${offset})` : ""}`;
}
