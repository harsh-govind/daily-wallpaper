export type BirthdayEntry = {
  name: string;
  month: number;
  day: number;
  year: number | null;
};

export type UpcomingBirthday = BirthdayEntry & {
  date: string;
  age: number | null;
};
