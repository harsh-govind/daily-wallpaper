import type { FaqItem, TemplateSeo } from "@/types/seo/content";

/**
 * Search-facing copy for each template page. Every entry targets the phrase people type
 * ("life calendar wallpaper", "moon phase wallpaper iphone") and answers the questions
 * that show up around it. Keep facts in line with what the template actually renders.
 */
export const TEMPLATE_SEO: Record<string, TemplateSeo> = {
  "life-calendar": {
    heading: "Life calendar wallpaper for iPhone",
    title: "Life Calendar Wallpaper for iPhone: Your Life in Weeks",
    description:
      "A free life in weeks wallpaper for your iPhone lock screen. Every week of a 90-year life as a dot, filled in automatically each day. No app, no subscription.",
    intro: [
      "A life calendar draws every week of a full life as one small dot. The weeks you've already lived are filled in, the rest are empty, and the whole thing fits on your lock screen. A 90-year life is about 4,700 weeks. Seeing them all at once is a quiet, memento mori reminder that time is finite and today counts.",
      "This one updates itself. Enter your birthday once, and a daily iPhone Shortcut fetches a fresh image every morning, so a new dot fills in every week without you doing anything. Switch to months or years, color the eras of your life (school, work, retirement) and choose the line underneath: percent lived, weeks left, summers left or weekends left.",
    ],
    uses: [
      "A memento mori lock screen you see every time you pick up your phone",
      "Seeing your life in weeks, months or years, with your own life eras colored in",
      "Counting the summers or weekends you probably have left",
    ],
    faq: [
      {
        question: "How many weeks are in a 90-year life?",
        answer: "About 4,700. 90 years is 4,696 weeks once leap years are counted, which is why life-in-weeks posters show a grid of roughly 52 columns by 90 rows.",
      },
      {
        question: "Where does the life in weeks idea come from?",
        answer: "It was popularized by Tim Urban's 2014 Wait But Why post \"Your Life in Weeks\", and it echoes the Stoic practice of memento mori: remembering that life is short so you spend it well.",
      },
      {
        question: "Can I change the lifespan?",
        answer: "Yes. Pick any lifespan from 40 to 120 years. The default is 90.",
      },
    ],
  },
  "year-progress": {
    heading: "Year progress wallpaper for iPhone",
    title: "Year Progress Wallpaper: The Year in Dots, Updated Daily",
    description:
      "A free year in dots wallpaper for iPhone. One dot per day of the year, filled in every morning, with days left, percent done and public holidays marked.",
    intro: [
      "The year in dots: 365 small dots, one per day, with the days that have passed filled in. Glance at your lock screen and you know exactly how much of the year is gone and how much is left, without opening an app.",
      "It doesn't stop at the year. Watch a quarter, month, week or season fill instead, shade weekends, mark your country's public holidays and choose the stat underneath: days left, percent complete, day X of Y, week number or the next holiday. A daily Shortcut swaps in the new image every morning.",
    ],
    uses: [
      "Keeping the year's pace in view while you work toward yearly goals",
      "A minimal 2027 year-in-dots lock screen that never needs a manual update",
      "Tracking a quarter or a season instead of the whole year",
    ],
    faq: [
      {
        question: "Does it start over on January 1?",
        answer: "Yes. The image is drawn fresh every day from today's date, so on New Year's Day you get an empty new year with no setup.",
      },
      {
        question: "Can it show the current season or quarter instead of the year?",
        answer: "Yes. Set the period to Season, Quarter, Month or Week. Seasons follow your hemisphere.",
      },
      {
        question: "Can it mark public holidays?",
        answer: "Yes. Pick your country and its public holidays are marked on the grid, with the next one available as the stat underneath.",
      },
    ],
  },
  github: {
    heading: "GitHub contribution graph wallpaper",
    title: "GitHub Contribution Graph Wallpaper for iPhone",
    description:
      "Put your GitHub contribution graph on your iPhone lock screen. Updates every day from your public profile. Free, open source, no token needed.",
    intro: [
      "Your GitHub contribution graph, rebuilt for a phone screen. Every day's commits become a dot, shaded like the green squares on your profile, so your streak is the first thing you see when you pick up your phone.",
      "Type your GitHub username and pick a period and a layout: flowing dots, weekday-aligned weeks like the profile graph, or month calendars. A daily Shortcut fetches the new image each morning, so yesterday's commits show up without opening anything. It reads your public contributions, so no access token is needed.",
    ],
    uses: [
      "Keeping a coding streak alive by seeing it every time you unlock",
      "A developer lock screen that reflects what you actually shipped",
      "Showing off a full year of green squares",
    ],
    faq: [
      {
        question: "Do I need a GitHub token?",
        answer: "No. Your username is enough. It uses your public contribution data, the same calendar anyone can see on your profile.",
      },
      {
        question: "Are private contributions included?",
        answer: "Only if your GitHub profile is set to show private contributions. It counts what your public profile counts.",
      },
      {
        question: "Can I combine GitHub with GitLab or LeetCode?",
        answer: "Yes. The Dev Activity template merges GitHub, GitLab, LeetCode and Codeforces into one heatmap.",
      },
    ],
  },
  quotes: {
    heading: "Daily quote wallpaper for iPhone",
    title: "Daily Quote Wallpaper: A New Stoic Quote Every Day",
    description:
      "A lock screen quote that changes every day. Stoic, memento mori, focus and builder quotes, or your own words, set in clean type for iPhone.",
    intro: [
      "A short line worth reading, on the screen you see most. The quote changes every day (or every week, if you'd like to sit with one longer), so your lock screen never turns into wallpaper you stop seeing.",
      "Choose a collection: Stoic lines from Marcus Aurelius, Seneca and Epictetus, memento mori, focus, or builders and makers. Or write your own words, like a goal, a mantra or a reminder. The type is sized to fit the screen, in serif or sans.",
    ],
    uses: [
      "A daily Stoic quote on your lock screen",
      "Pinning your own mantra, goal or reminder where you'll see it",
      "A minimal text wallpaper that still changes every day",
    ],
    faq: [
      {
        question: "Can I use my own quote?",
        answer: "Yes. Choose My own words and type it in, with an optional attribution.",
      },
      {
        question: "How often does the quote change?",
        answer: "Daily or weekly, your choice. The same quote shows all day, so it doesn't jump around between unlocks.",
      },
      {
        question: "Which Stoic writers are included?",
        answer: "The Stoic collection draws on Marcus Aurelius, Seneca and Epictetus, among others.",
      },
    ],
  },
  countdown: {
    heading: "Countdown wallpaper for iPhone",
    title: "Countdown Wallpaper for iPhone: Days Until Your Date",
    description:
      "A free countdown wallpaper for iPhone. Days until a trip, exam, launch or wedding as dots, a progress bar or one big number, updated every morning.",
    intro: [
      "Days until the thing that matters, on your lock screen. Enter a target date and the wallpaper counts down every morning as a field of dots, a progress bar or one huge number. Each passing day fills in, so you can see the time running out as well as read it.",
      "Add more dates and the next few events are listed underneath. It suits exams, product launches, a wedding, a trip, a due date or the end of a challenge. Unlike a lock screen widget, it takes the whole screen and needs no app running in the background.",
    ],
    uses: [
      "An exam countdown wallpaper that keeps revision honest",
      "Counting down to a wedding, a trip or a launch",
      "A 30, 60 or 90-day challenge with visible progress",
    ],
    faq: [
      {
        question: "What happens after the date passes?",
        answer: "The countdown finishes at zero. Edit the wallpaper to set a new date, and your iPhone picks up the change the next morning without reinstalling anything.",
      },
      {
        question: "Can I count down to several dates?",
        answer: "Yes. One date is the main countdown and the others are listed underneath as what's coming next.",
      },
      {
        question: "Can it count up from a date instead?",
        answer: "Yes, use the Streak template to count the days since something started.",
      },
    ],
  },
  "day-progress": {
    heading: "Day progress wallpaper",
    title: "Day Progress Wallpaper: Watch Today's Hours Fill Up",
    description:
      "See today's waking hours as dots on your iPhone lock screen. Hours, half hours or quarter hours, with sleep hidden. Free and auto-updating.",
    intro: [
      "Your day as a grid of hours, half hours or quarter hours, with the time already gone filled in. Set your wake-up and bedtime and the sleeping hours are dimmed or hidden, so the grid shows only the hours you actually have.",
      "Pair it with an hourly Shortcuts automation instead of a daily one and you can watch the day fill as it goes, which is a gentle nudge to do the important thing before the afternoon disappears.",
    ],
    uses: [
      "Time blocking and deep work: seeing how much of the day is left",
      "A focus lock screen that fills as the day goes",
      "Showing waking hours only, with sleep left out",
    ],
    faq: [
      {
        question: "Can it update every hour?",
        answer: "Yes. Create the Shortcuts automation with several times of day (or every hour) instead of once in the morning.",
      },
      {
        question: "Does it know my time zone?",
        answer: "Yes. Saved wallpapers render in your time zone, which you can set in Settings.",
      },
      {
        question: "Can I hide the hours I'm asleep?",
        answer: "Yes. Set your bedtime and wake-up, then choose to dim, hide or show the sleeping hours.",
      },
    ],
  },
  "month-calendar": {
    heading: "Calendar wallpaper for iPhone",
    title: "Calendar Wallpaper for iPhone That Updates Every Month",
    description:
      "A lock screen calendar wallpaper for iPhone that rolls over by itself. This month with today marked, your own dates, public holidays and what's next.",
    intro: [
      "A calm month calendar on your lock screen, with today marked and past days faded or filled. Add your own dates (birthdays, deadlines, trips) and turn on your country's public holidays, and the next thing coming up is written underneath.",
      "Because it's rendered fresh every day, it moves to the next month on the 1st by itself. Show one month, this month plus next, or three months, start the week on Monday or Sunday, and shade the weekends.",
    ],
    uses: [
      "A lock screen calendar that never needs a new image each month",
      "Seeing public holidays and your own key dates at a glance",
      "Planning ahead with two or three months on screen",
    ],
    faq: [
      {
        question: "Does it show events from my iPhone Calendar app?",
        answer: "No. It shows dates you add to the template and public holidays, so nothing from your phone leaves it.",
      },
      {
        question: "Which countries' holidays are supported?",
        answer: "Pick your country from the list in the template to mark its public holidays.",
      },
      {
        question: "Can the week start on Monday?",
        answer: "Yes. Choose Monday or Sunday.",
      },
    ],
  },
  "dev-activity": {
    heading: "Coding activity heatmap wallpaper",
    title: "Dev Activity Wallpaper: GitHub, GitLab & LeetCode Heatmap",
    description:
      "One coding heatmap for your lock screen: GitHub, GitLab, LeetCode and Codeforces merged into a single grid that updates every day.",
    intro: [
      "If you ship code in more than one place, a single GitHub graph undersells you. Dev Activity merges GitHub, GitLab, LeetCode and Codeforces into one activity heatmap, so every commit and every solved problem counts toward the same streak.",
      "Add any mix of accounts and choose the period: the last 365 days, this year, the last 90 or 30 days, or this month. A per-platform breakdown shows where the work came from. The image redraws every morning through a daily Shortcut.",
    ],
    uses: [
      "A LeetCode streak and a GitHub streak in one place",
      "Interview prep you can see on your lock screen",
      "Developers who work across GitHub and GitLab",
    ],
    faq: [
      {
        question: "Which platforms are supported?",
        answer: "GitHub, GitLab, LeetCode and Codeforces. Add as many accounts as you like.",
      },
      {
        question: "Do I need API keys?",
        answer: "No. It reads public profile activity using your usernames.",
      },
      {
        question: "Can I see which platform each day came from?",
        answer: "Yes. Turn on the per-platform breakdown.",
      },
    ],
  },
  moon: {
    heading: "Moon phase wallpaper for iPhone",
    title: "Moon Phase Wallpaper for iPhone: Tonight's Moon Daily",
    description:
      "A lunar calendar wallpaper for iPhone: every night's moon phase for the month or year, today's illumination and days to the next full moon. Free.",
    intro: [
      "Every night's moon for the month or the year, drawn as it will actually look from your hemisphere, with today's moon highlighted. Underneath: today's illumination and how many days until the next full moon.",
      "The phases are computed astronomically, not looked up from a table, so they're right for any date. Lay them out as a calendar grid or a flowing line, pick the north or south hemisphere, and the image updates every morning.",
    ],
    uses: [
      "A lunar calendar lock screen for gardening, fishing or photography",
      "Knowing when the next full moon is at a glance",
      "A quiet, dark astronomy wallpaper",
    ],
    faq: [
      {
        question: "Why does the hemisphere matter?",
        answer: "The moon looks mirrored from the southern hemisphere. A waxing crescent lit on the right in London is lit on the left in Sydney, and the wallpaper draws it the way you'll see it.",
      },
      {
        question: "Can it show the whole year?",
        answer: "Yes. Choose Month, the next 60 days or the full year.",
      },
      {
        question: "Does it show full moon names or meteor showers?",
        answer: "The Sky Calendar template lists the next full and new moons with their traditional names, plus meteor showers, equinoxes and solstices.",
      },
    ],
  },
  "daily-pattern": {
    heading: "Generative art wallpaper that changes daily",
    title: "Generative Art Wallpaper: A New Pattern Every Day",
    description:
      "A new generative art lock screen for iPhone every day, grown from the date. Arcs, mazes, petals, weaves and rings in your colors. Free.",
    intro: [
      "A pattern grown from today's date, so your lock screen is new every morning but stays the same all day. Arcs, mazes, petals, weaves, rings, moons and more, tiled across the screen in your colors.",
      "It's the easiest way to stop getting bored of your wallpaper without scrolling through wallpaper apps: set it once and the daily Shortcut brings a new piece of art each day.",
    ],
    uses: [
      "An aesthetic iPhone wallpaper that's different every day",
      "Minimal geometric patterns that match your lock screen clock",
      "Showing today's date in the art itself",
    ],
    faq: [
      {
        question: "Is the pattern random?",
        answer: "It's seeded by the date, so everyone using the same settings sees the same pattern on the same day, and it doesn't change between unlocks.",
      },
      {
        question: "Can I pick the colors?",
        answer: "Yes. Choose a palette, the pattern style and how many tiles go across.",
      },
      {
        question: "Does it work as a home screen wallpaper?",
        answer: "The automation sets the lock screen. You can set the downloaded image as your home screen too.",
      },
    ],
  },
  streak: {
    heading: "Days since counter wallpaper",
    title: "Streak Wallpaper: Days Sober & Days Since You Quit",
    description:
      "Count days since you started (sobriety, quitting smoking, a habit) on your iPhone lock screen, with the next milestone in view. Free, private, auto-updating.",
    intro: [
      "Count the days since you began, whether that's sobriety, quitting smoking, a no-spend challenge or a daily habit, and watch them fill toward the next milestone: 7, 30, 90, 180 days, a year, 1,000 days and beyond.",
      "Every morning the count goes up by itself, with no check-in and no app to open. Show it as dots that fill toward the milestone or as one big number. Choose automatic milestones, or every 30, 100 or 365 days.",
    ],
    uses: [
      "A sobriety counter on your lock screen",
      "Days since quitting smoking, vaping or sugar",
      "A no-spend, no-alcohol or habit streak",
    ],
    faq: [
      {
        question: "Is it private?",
        answer: "The wallpaper shows only what you type as its label, so you can call it anything. Your saved settings are never shown publicly.",
      },
      {
        question: "What if I slip?",
        answer: "Edit the start date. The next morning's wallpaper starts counting from the new date.",
      },
      {
        question: "Can I count down instead of up?",
        answer: "Yes, use the Countdown template for days until a date.",
      },
    ],
  },
  "goal-pace": {
    heading: "Goal tracker wallpaper",
    title: "Goal Tracker Wallpaper: Ahead or Behind Your Goal?",
    description:
      "Track a reading, running or savings goal on your lock screen. One dot per unit, a marker for where you should be today, and the pace you need from here.",
    intro: [
      "Books this year, kilometres this month, chapters by the deadline: one dot per unit of your goal, filled for what you've done, with a marker showing where you should be today if you kept a steady pace.",
      "Ahead of the marker means you're ahead. Behind it, and the wallpaper tells you the pace you need from here to still make it. Update the number done whenever you like, and the pace recalculates the next morning.",
    ],
    uses: [
      "A yearly reading goal (\"52 books in 2027\")",
      "Running, cycling or step goals by month",
      "Writing, study or savings goals with a deadline",
    ],
    faq: [
      {
        question: "How is \"where I should be\" calculated?",
        answer: "It spreads your target evenly between the start and end dates and marks where an even pace would put you today.",
      },
      {
        question: "Do I have to update my progress every day?",
        answer: "No. Update the done count whenever it changes. The expected-pace marker moves by itself every day.",
      },
      {
        question: "Can I track any unit?",
        answer: "Yes. Name the goal and the unit yourself, like books, km, chapters or dollars.",
      },
    ],
  },
  "time-together": {
    heading: "Time left with your parents, as a wallpaper",
    title: "Time Together: Visits Left With the People You Love",
    description:
      "If you see your parents a few times a year, the visits left are countable. A gentle lock screen reminder of time together, updated automatically.",
    intro: [
      "If you see someone a few times a year, the number of visits you have left together is countable, and usually smaller than it feels. Each dot is one more time together, worked out from their age, how often you meet and a life expectancy you choose.",
      "It's the same idea as the life calendar, pointed at a relationship. Count visits, dinners, calls or trips. Seeing it on your lock screen is a gentle nudge to call your mum.",
    ],
    uses: [
      "Making time for parents and grandparents",
      "Counting the visits, calls or trips left with a friend who lives far away",
      "A gentler alternative to a life-in-weeks grid",
    ],
    faq: [
      {
        question: "How is the number of visits calculated?",
        answer: "It takes the years they have left at the life expectancy you choose, times how often you meet each year.",
      },
      {
        question: "Isn't that a bit morbid?",
        answer: "It's meant as encouragement, not a countdown. Most people find it makes them call more, not worry more.",
      },
      {
        question: "Can I use it for calls instead of visits?",
        answer: "Yes. Count visits, dinners, calls or trips.",
      },
    ],
  },
  birthdays: {
    heading: "Birthday reminder wallpaper",
    title: "Birthday Reminder Wallpaper: Never Miss the Next One",
    description:
      "Your people's upcoming birthdays on your iPhone lock screen, soonest first, with days to go and the age they're turning. Updates every day.",
    intro: [
      "The next birthdays coming up, soonest first, with how many days away each one is and the age they're turning when you know the year. On the day itself, the wallpaper says so.",
      "It's more visible than a calendar notification you swipe away: every unlock, you see who's next, early enough to send a card or plan something.",
    ],
    uses: [
      "Remembering family and friends' birthdays without a separate app",
      "Seeing the next 3, 5 or 8 birthdays at once",
      "Knowing which milestone birthday is coming",
    ],
    faq: [
      {
        question: "Does it read my Contacts?",
        answer: "No. You type the names and dates into the template, so your contacts stay on your phone.",
      },
      {
        question: "What if I don't know the birth year?",
        answer: "Leave it out. The wallpaper shows days to go without an age.",
      },
      {
        question: "How many birthdays can it show?",
        answer: "The next 3, 5 or 8.",
      },
    ],
  },
  "life-numbers": {
    heading: "Days lived counter wallpaper",
    title: "Days Lived Wallpaper: Your Life in Numbers",
    description:
      "Your life so far as big numbers on your lock screen: days lived, sunrises, full moons, distance around the sun and your next round-number day.",
    intro: [
      "Your life so far, as big quiet numbers that tick up every day: days lived, sunrises seen, full moons, the distance you've travelled around the sun and your heartbeats, plus the next round-number day worth celebrating, like your 10,000th.",
      "Enter your birthday once and pick which numbers to show, from time, cosmic and body sets. It updates every morning.",
    ],
    uses: [
      "Knowing when your 10,000th or 15,000th day is",
      "A more optimistic take on the life calendar",
      "A conversation-starter lock screen",
    ],
    faq: [
      {
        question: "When is my 10,000th day?",
        answer: "About 27 years and 4 months after you were born. Enter your birthday and the wallpaper shows the next round-number day and how far away it is.",
      },
      {
        question: "How far have I travelled around the sun?",
        answer: "Earth covers about 940 million km per orbit, so a 30-year-old has travelled roughly 28 billion km. The wallpaper works yours out to the day.",
      },
      {
        question: "Which numbers can I show?",
        answer: "Pick from the time, cosmic and body sets in the template.",
      },
    ],
  },
  "week-ahead": {
    heading: "Weather forecast wallpaper",
    title: "Weather Forecast Wallpaper: The Week Ahead at a Glance",
    description:
      "A weather forecast wallpaper for iPhone: the next 5, 7 or 10 days of highs, lows and rain chance for your city, redrawn every morning.",
    intro: [
      "The days ahead for your city on one screen: highs and lows as range bars on a shared scale, the chance of rain and a one-word sky for each day. Because every day uses the same scale, warm and cold spells stand out at a glance.",
      "Choose 5, 7 or 10 days, Celsius or Fahrenheit, and your colors. The forecast is fetched fresh every morning when the Shortcut runs.",
    ],
    uses: [
      "Planning runs, laundry and weekends from your lock screen",
      "A weather lock screen without a widget",
      "A 10-day forecast for your commute",
    ],
    faq: [
      {
        question: "Where does the forecast come from?",
        answer: "From a public weather forecast for the city you choose, fetched when the image is rendered each morning.",
      },
      {
        question: "Does it update during the day?",
        answer: "It redraws whenever the Shortcut runs. Add more times to the automation if you'd like fresher forecasts.",
      },
      {
        question: "Can I see temperatures in Fahrenheit?",
        answer: "Yes. Choose °C or °F.",
      },
    ],
  },
  pregnancy: {
    heading: "Pregnancy week by week wallpaper",
    title: "Pregnancy Tracker Wallpaper: 40 Weeks, One Dot at a Time",
    description:
      "A pregnancy week tracker for your lock screen: every week to your due date, shaded by trimester, with this week's number and the baby's size.",
    intro: [
      "Every week of your pregnancy as a dot, counted from your due date and shaded by trimester. This week's number sits underneath, along with how big the baby is right now, from a poppy seed to a watermelon.",
      "Prefer more detail? Switch to one dot per day. Add the baby's nickname if you like. It updates every morning, so there's nothing to log.",
    ],
    uses: [
      "Following the pregnancy week by week",
      "A pregnancy countdown to the due date",
      "Seeing the trimesters fill in",
    ],
    faq: [
      {
        question: "How is the week calculated?",
        answer: "From your due date, counting back 40 weeks, the same way clinics count gestational age.",
      },
      {
        question: "Can I show one dot per day?",
        answer: "Yes. Switch from weeks to days.",
      },
      {
        question: "Is my due date shared?",
        answer: "No. It's only stored with the wallpaper you save, and deleted with it.",
      },
    ],
  },
  "on-this-day": {
    heading: "On this day in history wallpaper",
    title: "On This Day in History Wallpaper, From Wikipedia",
    description:
      "Something that happened on today's date, fresh from Wikipedia on your iPhone lock screen every morning. Events or famous birthdays.",
    intro: [
      "Something that happened on today's date, pulled fresh from Wikipedia every morning and set in clean type on your lock screen. A small piece of history every time you unlock.",
      "Pick highlights, events or births, and how far back to look: any time, since 1900 or before 1900.",
    ],
    uses: [
      "Learning something new every day",
      "History buffs and trivia fans",
      "A text lock screen that's different every day",
    ],
    faq: [
      {
        question: "Where do the events come from?",
        answer: "Wikipedia's \"On this day\" feed for today's date.",
      },
      {
        question: "Can I show famous birthdays instead?",
        answer: "Yes. Choose Births.",
      },
      {
        question: "Does it change during the day?",
        answer: "No. It's one moment per day, picked when the Shortcut runs in the morning.",
      },
    ],
  },
  "sky-calendar": {
    heading: "Full moon and meteor shower calendar wallpaper",
    title: "Sky Calendar Wallpaper: Full Moons & Meteor Showers",
    description:
      "The next full moon, new moon, meteor shower peak, equinox and solstice on your lock screen, with days to go. Computed, not guessed. Free.",
    intro: [
      "The next things worth looking up for: full and new moons computed to the minute, blue moons, equinoxes and solstices, and the peaks of the major meteor showers such as the Perseids and Geminids, each with how many days away.",
      "Turn on traditional full moon names (Wolf Moon, Harvest Moon and the rest) and pick your hemisphere. The list moves forward by itself every morning.",
    ],
    uses: [
      "Never missing a meteor shower peak",
      "Planning astrophotography around new moons",
      "Following full moon names through the year",
    ],
    faq: [
      {
        question: "When is the next full moon?",
        answer: "The wallpaper shows the exact date and days to go. It's computed astronomically for any year, so it's always current.",
      },
      {
        question: "Which meteor showers are included?",
        answer: "The major annual showers, including the Quadrantids, Lyrids, Perseids, Orionids and Geminids.",
      },
      {
        question: "Does the hemisphere change the seasons?",
        answer: "Yes. The June solstice is the start of summer in the north and winter in the south.",
      },
    ],
  },
  daylight: {
    heading: "Sunrise and sunset wallpaper",
    title: "Daylight Wallpaper: Sunrise & Sunset All Year",
    description:
      "A year of daylight for your city on your lock screen: every day from sunrise to sunset, with today's times and minutes gained or lost since yesterday.",
    intro: [
      "A whole year of daylight for your city: each day a thin sliver from sunrise to sunset, so you can see the days stretch toward summer and shrink toward winter. Today's sunrise, sunset and the minutes gained or lost since yesterday are underneath.",
      "Turn on twilight to see civil dawn and dusk too. Especially good in winter, when watching the light come back by a minute or two a day really helps.",
    ],
    uses: [
      "Getting through dark winters by watching the days lengthen",
      "Knowing today's sunrise and sunset time at a glance",
      "Photographers planning around light",
    ],
    faq: [
      {
        question: "Is it accurate for my city?",
        answer: "Yes. Sunrise and sunset are computed from your city's coordinates for every day of the year.",
      },
      {
        question: "Does it handle daylight saving time?",
        answer: "Times are shown in your city's local time, including daylight saving shifts.",
      },
      {
        question: "Can I see golden hour?",
        answer: "The Sun Dial template shows golden hour, twilight and daylight as a 24-hour ring.",
      },
    ],
  },
  "sun-dial": {
    heading: "Golden hour and sunrise clock wallpaper",
    title: "Sun Dial Wallpaper: Golden Hour, Sunrise & Sunset",
    description:
      "Today's light as a 24-hour dial on your lock screen: night, twilight, golden hour and daylight for your city, with sunrise, sunset and day length.",
    intro: [
      "Today in your city as a 24-hour ring: night, twilight, golden hour and daylight drawn as arcs, with sunrise, sunset and the length of the day. Midnight sits at the bottom and noon at the top, like a traditional sun dial.",
      "Photographers use it to catch golden hour, early risers to see how much light the morning has. It's redrawn every day as the seasons move.",
    ],
    uses: [
      "Knowing when golden hour starts today",
      "A circular 24-hour clock wallpaper",
      "Watching day length change through the year",
    ],
    faq: [
      {
        question: "What is golden hour?",
        answer: "The time just after sunrise and before sunset when the sun is low and the light is warm and soft. Its exact time changes every day and with your latitude.",
      },
      {
        question: "Can I hide golden hour?",
        answer: "Yes, it's a toggle. You can also choose hour marks every hour, at the quarters or none.",
      },
      {
        question: "Does it work in the far north?",
        answer: "Yes. Polar day and night are drawn as they happen.",
      },
    ],
  },
  aurora: {
    heading: "Northern lights forecast wallpaper",
    title: "Aurora Forecast Wallpaper: Northern Lights Kp Alert",
    description:
      "NOAA's 3-day aurora Kp forecast on your lock screen, with a line at the Kp your city needs to see the northern lights. Free and auto-updating.",
    intro: [
      "Will the northern lights reach you this week? NOAA's three-day geomagnetic forecast, drawn as a bar every three hours, with a line at the Kp index your city needs to see the aurora.",
      "That threshold comes from your city's magnetic latitude, not just its latitude on the map, which is why the aurora reaches further south over North America than over Asia at the same latitude. When a bar crosses the line, it's worth looking north.",
    ],
    uses: [
      "Aurora chasers in Canada, Scandinavia, Scotland and the northern US",
      "Knowing when a geomagnetic storm might bring the aurora south",
      "A quiet space-weather lock screen",
    ],
    faq: [
      {
        question: "What Kp index do I need to see the aurora?",
        answer: "It depends on your magnetic latitude. Northern Scandinavia often sees it at Kp 2 to 3, while the northern US usually needs 5 to 7. The wallpaper works out the threshold for your city.",
      },
      {
        question: "Where does the forecast come from?",
        answer: "NOAA's Space Weather Prediction Center three-day Kp forecast.",
      },
      {
        question: "Does it work in the southern hemisphere?",
        answer: "Yes. The aurora australis follows the same Kp index, and the threshold uses your magnetic latitude either way.",
      },
    ],
  },
  "team-hours": {
    heading: "World clock and time zone wallpaper",
    title: "Time Zone Wallpaper: Your Team's Overlapping Hours",
    description:
      "See when your remote team is awake: one row per city, working hours filled in and the hours you all share highlighted. Daylight saving handled.",
    intro: [
      "For remote teams and families spread around the world: one row per city, laid out in your own hours, with everyone's working day filled in and the hours you all share highlighted.",
      "Daylight saving shifts are handled day by day, so the overlap stays right when the clocks change in one country but not another. Set your working day and add cities or time zones.",
    ],
    uses: [
      "Distributed teams finding the overlap for meetings",
      "Keeping track of family in other time zones",
      "A world clock lock screen",
    ],
    faq: [
      {
        question: "Does it handle daylight saving time?",
        answer: "Yes. Every city is computed for today, so DST changes in different countries are handled automatically.",
      },
      {
        question: "How many cities can I add?",
        answer: "Add the cities or time zones of your team. Each gets its own row.",
      },
      {
        question: "Can I use a 24-hour clock?",
        answer: "Yes. Choose 12h or 24h.",
      },
    ],
  },
  "solar-terms": {
    heading: "24 solar terms calendar wallpaper",
    title: "24 Solar Terms Wallpaper: The Seasons of the Old Calendar",
    description:
      "The 24 solar terms of the East Asian calendar on your lock screen, with today's term marked. In English, Japanese (sekki) or Chinese (jieqi).",
    intro: [
      "The traditional East Asian calendar splits the year into 24 solar terms of about 15 days each, set by the sun's position: Start of Spring, Grain Rain, Summer Solstice, White Dew and the rest. Each row is one term, and today sits in the current one.",
      "Names can be shown in English, Japanese (the 24 sekki) or Chinese (the 24 jieqi). It's a slower, more seasonal way to feel the year moving.",
    ],
    uses: [
      "Following the 24 jieqi or sekki through the year",
      "Seasonal living, gardening and cooking",
      "A calm, traditional calendar lock screen",
    ],
    faq: [
      {
        question: "What are the 24 solar terms?",
        answer: "Divisions of the year every 15° of the sun's path, used in China, Japan, Korea and Vietnam for farming and seasonal life. They include the equinoxes and solstices.",
      },
      {
        question: "Are the dates the same every year?",
        answer: "Almost. They follow the sun, so they shift by a day or so between years. The wallpaper computes them for the current year.",
      },
      {
        question: "Can I show the names in Chinese or Japanese?",
        answer: "Yes. Choose English, Japanese or Chinese.",
      },
    ],
  },
  "air-quality": {
    heading: "Air quality forecast wallpaper",
    title: "Air Quality Wallpaper: Hourly AQI Forecast for Your City",
    description:
      "Today and tomorrow's air quality forecast on your lock screen, hour by hour in US AQI or European AQI colors, with the cleanest time to go outside.",
    intro: [
      "Today and tomorrow's air quality forecast for your city, one bar per hour in the official index colors, with the cleanest window to run, walk or open the windows.",
      "Choose the US AQI or the European AQI. Useful for anyone with asthma or allergies, runners, parents, and during wildfire smoke season.",
    ],
    uses: [
      "Choosing the best hour for an outdoor run",
      "Wildfire smoke and pollution days",
      "Asthma and allergy sufferers",
    ],
    faq: [
      {
        question: "Which air quality index does it use?",
        answer: "Your choice of the US AQI or the European AQI, each drawn in its official colors.",
      },
      {
        question: "How is the best time to go out chosen?",
        answer: "It finds the stretch of hours with the lowest forecast AQI.",
      },
      {
        question: "Does it update during the day?",
        answer: "It redraws whenever the Shortcut runs. Add more times to the automation for fresher readings.",
      },
    ],
  },
  temperature: {
    heading: "Warming stripes temperature wallpaper",
    title: "Temperature Year Wallpaper: Your City's Warming Stripes",
    description:
      "Every day this year colored by your city's average temperature, from cold blue to hot red, plus a 14-day forecast. Warming stripes for your lock screen.",
    intro: [
      "Every day of the year so far colored by your city's average temperature, from coldest blue to hottest red, in the style of Ed Hawkins' warming stripes, plus the next two weeks of forecast at the end.",
      "Watch the year build up day by day as dots or months. Choose Celsius or Fahrenheit and a color scale.",
    ],
    uses: [
      "Seeing your city's year in weather at a glance",
      "Climate-minded data visualization fans",
      "A colorful data wallpaper that changes every day",
    ],
    faq: [
      {
        question: "What are warming stripes?",
        answer: "A climate visualization by Ed Hawkins where each year (here, each day) is a stripe colored by its temperature, blue for cold and red for hot.",
      },
      {
        question: "Where does the temperature data come from?",
        answer: "Daily averages for your city from a public weather archive, plus a public 14-day forecast.",
      },
      {
        question: "Can I hide the forecast?",
        answer: "Yes. The 14-day forecast is a toggle.",
      },
    ],
  },
};

/** Questions every template page answers, after its own. */
export const SHARED_TEMPLATE_FAQ: FaqItem[] = [
  {
    question: "How does the wallpaper update by itself?",
    answer:
      "On iPhone, a daily Shortcuts automation fetches today's image and sets it as your lock screen. On a Mac or PC, a small updater does the same every few hours. You set it up once.",
  },
  {
    question: "Is it free?",
    answer: "Yes. Every template is free, with no watermark and no subscription. Daily Wallpaper is open source under the MIT license.",
  },
  {
    question: "Do I need to install an app?",
    answer: "No. On iPhone it uses the Shortcuts app that comes with iOS, and on a Mac or PC you paste one command. Saving a wallpaper needs a Google sign-in.",
  },
  {
    question: "Can I use it as my Mac or PC wallpaper?",
    answer:
      "Yes. Switch the preview to Computer, pick your display and save it. Then run one command in Terminal or PowerShell, and your desktop refreshes every few hours by itself.",
  },
];

export const TEMPLATE_SEO_COPY = {
  label: "About this wallpaper",
  usesTitle: "Good for",
  setupTitle: "Set it up once",
  setupSteps: [
    "Customize the wallpaper above and save it.",
    "On iPhone, press Set up on iPhone and scan the code to add the free Daily Wallpaper shortcut. On a Mac or PC, press Set up on computer and paste one command.",
    "On iPhone, turn on the 6:00 daily automation. A fresh wallpaper is then waiting every morning.",
  ],
  setupLink: "Read the full setup guide",
  faqTitle: "Questions",
  relatedTitle: "More wallpapers like this",
  guidesTitle: "Guides",
  sampleAlt: (name: string) => `${name} lock screen wallpaper on an iPhone, sample`,
  breadcrumbHome: "Home",
  breadcrumbTemplates: "Templates",
} as const;

export const RELATED_TEMPLATE_COUNT = 6;
