import { getCached, setCached } from "../util/cache.js";

// EDHREC uses the same card ids as Scryfall, so the image url can be built from the id
function toCard(card) {
  return {
    name: card.name,
    slug: card.cardId,
    imageUrl: `https://cards.scryfall.io/normal/front/${card.scryfallId[0]}/${card.scryfallId[1]}/${card.scryfallId}.jpg`,
  };
}

// EDHREC has no public API for their front page,
// so the lists are read from the data embedded in the html
async function getFrontPage() {
  const cached = getCached("edhrec-front-page");
  if (cached) {
    return cached;
  }

  const response = await fetch("https://edhrec.com");
  const html = (await response.text()).replaceAll('\\"', '"');

  const dailyRec = JSON.parse(html.match(/"dailyRec":(\{.*?\})/)[1]);
  const weeklyRecs = JSON.parse(html.match(/"weeklyRecs":(\[.*?\])/)[1]);
  const trendingRecs = JSON.parse(html.match(/"trendingRecs":(\[.*?\])/)[1]);

  const frontPage = {
    commanderOfTheDay: dailyRec.cardId,
    topCommanders: weeklyRecs.map(toCard),
    trendingCards: trendingRecs.map(toCard),
  };

  setCached("edhrec-front-page", frontPage, 60);
  return frontPage;
}

export async function getCommanderOfTheDaySlug() {
  const frontPage = await getFrontPage();
  return frontPage.commanderOfTheDay;
}

export async function getTopCommanders() {
  const frontPage = await getFrontPage();
  return frontPage.topCommanders;
}

export async function getTrendingCards() {
  const frontPage = await getFrontPage();
  return frontPage.trendingCards;
}
