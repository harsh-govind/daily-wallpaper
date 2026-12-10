import { SITE_URL } from "@/constants/app/site";

export const SOURCE_USER_AGENT = `daily-wallpaper/1.0 (+${SITE_URL})`;

export const SOURCE_REVALIDATE_SECONDS = 900;

export const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

export const LEETCODE_CALENDAR_QUERY =
  "query($username:String!,$year:Int){matchedUser(username:$username){userCalendar(year:$year){submissionCalendar}}}";

export const OPEN_METEO_GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export const OPEN_METEO_ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive";

export const OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export const NAGER_HOLIDAYS_URL = "https://date.nager.at/api/v3/PublicHolidays";

export const WIKIPEDIA_ON_THIS_DAY_URL = "https://en.wikipedia.org/api/rest_v1/feed/onthisday";

export const OPEN_METEO_AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";

export const SWPC_KP_FORECAST_URL = "https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json";

export const SOURCE_TIMEOUT_MS = 6_000;
