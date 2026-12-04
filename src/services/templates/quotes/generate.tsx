import { QUOTE_COLLECTION_IDS, QUOTE_COLLECTIONS } from "@/constants/templates/quotes/collections";
import { QUOTES_FIELD_KEYS } from "@/constants/templates/quotes/definition";
import { TEXT_ALIGNS, TEXT_FIELD_KEYS, TEXT_FONTS, TEXT_SIZES } from "@/constants/templates/shared/text";
import { oneOf, type OptionReader } from "@/lib/templates/options";
import { rotationIndex } from "@/lib/templates/rotation";
import { renderTextBlock } from "@/services/templates/shared/views/text-block";
import type {
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";
import type { Quote } from "@/types/templates/quotes";

function pickQuote(options: OptionReader, todayKey: string): Quote | null {
  const collection = options.string(QUOTES_FIELD_KEYS.collection);

  if (collection === "custom") {
    const text = options.string(QUOTES_FIELD_KEYS.customText).trim();
    return text ? { text, author: options.string(QUOTES_FIELD_KEYS.customAuthor).trim() } : null;
  }

  const quotes = QUOTE_COLLECTIONS[oneOf(collection, QUOTE_COLLECTION_IDS, "stoic")];
  const rotation = options.string(QUOTES_FIELD_KEYS.rotation) === "weekly" ? "weekly" : "daily";

  return quotes[rotationIndex(todayKey, quotes.length, rotation, collection)];
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const quote = pickQuote(options, context.todayKey);

  if (!quote) {
    return { ok: false, status: 400, error: "Write the quote you want to see." };
  }

  const showAuthor = options.boolean(QUOTES_FIELD_KEYS.showAuthor) && quote.author;

  return {
    ok: true,
    fileLabel: "quote",
    render: (renderContext) =>
      renderTextBlock(
        {
          body: quote.text,
          attribution: showAuthor ? quote.author : undefined,
          font: oneOf(options.string(TEXT_FIELD_KEYS.font), TEXT_FONTS, "serif"),
          size: oneOf(options.string(TEXT_FIELD_KEYS.size), TEXT_SIZES, "auto"),
          align: oneOf(options.string(TEXT_FIELD_KEYS.align), TEXT_ALIGNS, "left"),
        },
        [],
        renderContext,
      ),
  };
}

export const QUOTES_SERVER_MODULE: TemplateServerModule = { generate };
