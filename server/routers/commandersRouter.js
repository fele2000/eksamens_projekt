import { Router } from "express";
import {
  getCommanderOfTheDaySlug,
  getTopCommanders,
} from "../services/edhrecService.js";
import { getCardBySlug } from "../services/scryfallService.js";

const router = Router();

router.get("/api/commanders", async (req, res) => {
  try {
    res.send({ data: await getTopCommanders() });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: "Could not fetch top commanders" });
  }
});

router.get("/api/commanders/today", async (req, res) => {
  try {
    const slug = await getCommanderOfTheDaySlug();
    res.send({ data: await getCardBySlug(slug) });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .send({ errorMessage: "Could not fetch commander of the day" });
  }
});

export default router;
