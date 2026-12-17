import { getCached, setCached } from "../util/cache.js";

// Scryfall requires a User-Agent and an Accept header on every request
const headers = {
  "User-Agent": "MTGCommanderExam/1.0",
  Accept: "application/json",
};

export async function getCardBySlug(slug) {
  const cached = getCached(`card-${slug}`);
  if (cached) {
    return cached;
  }

  const name = slug.replaceAll("-", " ");
  const response = await fetch(
    `https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(name)}`,
    { headers },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Scryfall responded with ${response.status}`);
  }

  const result = await response.json();
  // Double-faced cards keep their image and text on each face
  const front = result.card_faces?.[0] ?? result;

  const card = {
    name: result.name,
    slug,
    imageUrl: result.image_uris?.normal ?? front.image_uris.normal,
    manaCost: front.mana_cost,
    typeLine: front.type_line,
    oracleText: front.oracle_text,
    priceEur: result.prices.eur,
    scryfallUrl: result.scryfall_uri,
  };

  setCached(`card-${slug}`, card, 24 * 60);
  return card;
}
