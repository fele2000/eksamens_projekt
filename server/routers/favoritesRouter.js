import { Router } from "express";
import db from "../database/connection.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { getCardBySlug } from "../services/scryfallService.js";

const router = Router();

router.get("/api/favorites", isAuthenticated, async (req, res) => {
  try {
    const favorites = db
      .prepare("SELECT card_id FROM favorites WHERE user_id = ?")
      .all(req.session.user.id);

    const cards = await Promise.all(
      favorites.map((favorite) => getCardBySlug(favorite.card_id)),
    );

    // Cards that Scryfall no longer knows are null and are left out
    res.send({ data: cards.filter((card) => card !== null) });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: "Could not fetch favorites" });
  }
});

router.get("/api/favorites/:slug", isAuthenticated, (req, res) => {
  const favorite = db
    .prepare("SELECT id FROM favorites WHERE user_id = ? AND card_id = ?")
    .get(req.session.user.id, req.params.slug);

  res.send({ data: Boolean(favorite) });
});

router.post("/api/favorites", isAuthenticated, async (req, res) => {
  const { slug } = req.body || {};

  if (!slug) {
    return res.status(400).send({ errorMessage: "Slug is required" });
  }

  try {
    if (!(await getCardBySlug(slug))) {
      return res.status(404).send({ errorMessage: "Card not found" });
    }

    db.prepare("INSERT INTO favorites (user_id, card_id) VALUES (?, ?)").run(
      req.session.user.id,
      slug,
    );

    res.status(201).send({ data: "Added to favorites" });
  } catch (error) {
    if (error.message.includes("UNIQUE")) {
      return res
        .status(409)
        .send({ errorMessage: "Card is already a favorite" });
    }
    console.error(error);
    res.status(500).send({ errorMessage: "Could not add favorite" });
  }
});

router.delete("/api/favorites/:slug", isAuthenticated, (req, res) => {
  db.prepare("DELETE FROM favorites WHERE user_id = ? AND card_id = ?").run(
    req.session.user.id,
    req.params.slug,
  );

  res.send({ data: "Removed from favorites" });
});

export default router;
