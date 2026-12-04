export const CONTRIBUTION_LEVEL_BY_NAME: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export const CONTRIBUTION_LEVEL_UPPER_BOUNDS = [3, 6, 10] as const;

export const MAX_CONTRIBUTION_LEVEL = 4;

export const CONTRIBUTIONS_QUERY = `
  query ($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount contributionLevel } }
        }
      }
    }
  }
`;

export const CONTRIBUTION_TOOLTIP_LOOKAHEAD = 1600;
