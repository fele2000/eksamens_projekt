import db from "../database/connection.js";
import bcrypt from "bcrypt";
import { Router } from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { sendWelcomeEmail } from "../util/mailer.js";

const router = Router();

router.get("/api/auth/me", (req, res) => {
  res.send({ data: req.session.user ?? null });
});

router.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res
      .status(400)
      .send({ errorMessage: "Email and password are required" });
  }

  try {
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).send({ errorMessage: "Wrong email or password" });
    }

    req.session.user = { id: user.id, email: user.email };

    res.send({ data: req.session.user });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: "Unexpected Error" });
  }
});

router.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.send({ data: "Logged out" });
  });
});

router.post("/api/auth/signup", async (req, res) => {
  const { email, password, acceptedPrivacy } = req.body || {};

  if (!email || !password) {
    return res
      .status(400)
      .send({ errorMessage: "Email and password are required" });
  }

  if (password.length < 8) {
    return res
      .status(400)
      .send({ errorMessage: "Password must be at least 8 characters" });
  }

  if (!acceptedPrivacy) {
    return res
      .status(400)
      .send({ errorMessage: "You must accept the privacy policy" });
  }

  // Requires email to have XX@XX.XX
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).send({ errorMessage: "Invalid email" });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)").run(
      email,
      passwordHash,
    );
    sendWelcomeEmail(email);

    res.status(201).send({ data: "User created" });
  } catch (error) {
    if (error.message.includes("UNIQUE")) {
      return res.status(409).send({ errorMessage: "Email is already in use" });
    }
    console.error(error);
    res.status(500).send({ errorMessage: "Error in creating a new user" });
  }
});

// GDPR: the user can delete their account and all their data
router.delete("/api/auth/me", isAuthenticated, (req, res) => {
  const userId = req.session.user.id;

  db.prepare("DELETE FROM favorites WHERE user_id = ?").run(userId);
  db.prepare("DELETE FROM users WHERE id = ?").run(userId);

  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.send({ data: "Your account has been deleted" });
  });
});

export default router;
