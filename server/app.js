import "dotenv/config";
import express from "express";
import http from "http";
import session from "express-session";
import { Server } from "socket.io";
import authRouter from "./routers/authRouter.js";
import cardsRouter from "./routers/cardsRouter.js";
import commandersRouter from "./routers/commandersRouter.js";
import favoritesRouter from "./routers/favoritesRouter.js";

const app = express();

app.use(express.json());

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false },
});

app.use(sessionMiddleware);

// Routers
app.use(authRouter);
app.use(cardsRouter);
app.use(commandersRouter);
app.use(favoritesRouter);

// Sockets
const server = http.createServer(app);
const io = new Server(server);

// Gives the sockets access to the session, so we know who is logged in
io.engine.use(sessionMiddleware);

io.on("connection", (socket) => {
  socket.on("client-sent-message", (data) => {
    const user = socket.request.session.user;
    const message = data?.message;

    // The data comes from the browser, so it can be missing or have the wrong type
    if (!user || typeof message !== "string" || !message.trim()) {
      return;
    }

    // Only the part before @ is shown, so the full email is not shared with other users
    io.emit("server-sent-message", {
      username: user.email.split("@")[0],
      message: message.trim(),
    });
  });
});

const PORT = process.env.PORT ?? 9090;

server.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
