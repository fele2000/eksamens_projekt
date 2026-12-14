import { Router } from "express";
import { getTrendingCards } from "../services/edhrecService.js";
import { getCardBySlug } from "../services/scryfallService.js";

const router = Router();

router.get("/api/cards", async (req, res) => {
  try {
    res.send({ data: await getTrendingCards() });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: "Could not fetch trending cards" });
  }
});

router.get("/api/cards/:slug", async (req, res) => {
  try {
    const card = await getCardBySlug(req.params.slug);

    if (!card) {
      return res.status(404).send({ errorMessage: "Card not found" });
    }

    res.send({ data: card });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: "Could not fetch the card" });
  }
});

export default router;
