import type { Quote, QuoteCollectionId } from "@/types/templates/quotes";

export const QUOTE_COLLECTIONS: Record<QuoteCollectionId, Quote[]> = {
  stoic: [
    { text: "The happiness of your life depends upon the quality of your thoughts.", author: "Marcus Aurelius" },
    { text: "Waste no more time arguing about what a good man should be. Be one.", author: "Marcus Aurelius" },
    { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius" },
    { text: "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.", author: "Marcus Aurelius" },
    { text: "We suffer more often in imagination than in reality.", author: "Seneca" },
    { text: "It is not that we have a short time to live, but that we waste a lot of it.", author: "Seneca" },
    { text: "While we are postponing, life speeds by.", author: "Seneca" },
    { text: "First say to yourself what you would be; and then do what you have to do.", author: "Epictetus" },
    { text: "No man is free who is not master of himself.", author: "Epictetus" },
    { text: "Wealth consists not in having great possessions, but in having few wants.", author: "Epictetus" },
  ],
  memento: [
    { text: "You could leave life right now. Let that determine what you do and say and think.", author: "Marcus Aurelius" },
    { text: "Do not act as if you were going to live ten thousand years.", author: "Marcus Aurelius" },
    { text: "Begin at once to live, and count each separate day as a separate life.", author: "Seneca" },
    { text: "Let us prepare our minds as if we had come to the very end of life.", author: "Seneca" },
    { text: "How we spend our days is, of course, how we spend our lives.", author: "Annie Dillard" },
    { text: "Dost thou love life? Then do not squander time, for that is the stuff life is made of.", author: "Benjamin Franklin" },
    { text: "Remember that you must die.", author: "Memento mori" },
  ],
  builders: [
    { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
    { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
    { text: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
    { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
    { text: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.", author: "Antoine de Saint-Exupéry" },
    { text: "Stay hungry. Stay foolish.", author: "Stewart Brand" },
  ],
  focus: [
    { text: "Well done is better than well said.", author: "Benjamin Franklin" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Nothing will work unless you do.", author: "Maya Angelou" },
  ],
};

export const QUOTE_COLLECTION_IDS = ["stoic", "memento", "builders", "focus"] as const satisfies readonly QuoteCollectionId[];
