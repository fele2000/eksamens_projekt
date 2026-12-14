# My MTG Favorites

En fullstack-webapp til Magic: The Gathering's Commander-format. Man kan se ugens trending kort og mest populære commanders, dagens commander med en live chat, og gemme sine yndlingskort som favoritter.

## Funktioner

- **Top Cards:** ugens 10 trending kort fra EDHREC
- **Top Commanders:** ugens 10 mest populære commanders fra EDHREC
- **Commander of the Day:** dagens commander fra EDHREC med en live chat (Socket.IO), hvor man kan skrive, når man er logget ind
- **Kortdetaljer:** billede, regeltekst og pris fra Scryfall
- **Favoritter:** gem og fjern kort, gemt i databasen pr. bruger
- **Signup og login** med hashet password (bcrypt), sessions (express-session) og velkomstmail (Nodemailer + Ethereal)
- **Authorization:**
  - Backend: `isAuthenticated` beskytter favorit- og konto-endpoints, og chatten tjekker sessionen, før en besked sendes videre.
  - Frontend: `PrivateRoute` sender brugere, der ikke er logget ind, til `/login`.
- **GDPR:** privatlivspolitik, accept af politikken ved signup og mulighed for at slette sin konto og alle sine data

## Tech stack

- **Client:** Svelte 5, Vite, svelte-routing, socket.io-client, svelte-sonner, Water.css
- **Server:** Node.js, Express 5, Socket.IO, express-session, bcrypt, Nodemailer, SQLite (`node:sqlite`)
- **Eksterne data:** [EDHREC](https://edhrec.com) (lister) og [Scryfall](https://scryfall.com) (kortdetaljer og billeder)

## Struktur

```
client/   # Svelte + Vite frontend (pages, components, stores, util)
server/   # Express API (routers, services, middleware, database, util)
```

## Kom i gang

### 1. Server

```bash
cd server
npm install
```

Kopiér `.env.example` til `.env` og udfyld værdierne:

```
PORT=9090
SESSION_SECRET=<lang tilfældig streng>
```

En tilfældig `SESSION_SECRET` kan genereres med:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Opret databasen og start serveren:

```bash
npm run create-tables   # opretter server/database/mtg.db med tabellerne users og favorites
npm run start-dev       # udvikling med nodemon
```

### 2. Client

```bash
cd client
npm install
npm run dev             # starter Vite dev-server på http://localhost:5173
```

Vite proxyer `/api` og `/socket.io` videre til serveren på port 9090. Frontend og backend deler derfor origin, så session-cookien virker for både fetch og sockets uden CORS.

## Database

Databasen er SQLite, fordi dataene er relationelle (brugere har favoritter), og fordi den ikke kræver en separat databaseserver. Den kan åbnes fra terminalen:

```bash
cd server
sqlite3 database/mtg.db
```

```sql
SELECT id, email FROM users;
SELECT * FROM favorites WHERE user_id = 1;
```

## Eksterne data

- **EDHREC** har ikke et offentligt API til forsiden. Top Cards, Top Commanders og Commander of the Day læses derfor fra de data, der ligger indlejret i HTML'en på edhrec.com.
- **Scryfall** bruges til kortdetaljer. Deres API kræver en `User-Agent`- og en `Accept`-header.
- Svarene caches i hukommelsen (1 time for lister, 1 døgn for kort), så siderne ikke spørger de eksterne sider ved hver forespørgsel.

## Email

Velkomstmailen sendes via [Ethereal](https://ethereal.email/), en test-SMTP-server, så mailen ikke når en rigtig indbakke. Efter signup logger serveren et preview-link i terminalen:

```
Welcome email preview: https://ethereal.email/message/...
```

Åbn linket for at se mailen.

## Forfatter

Felix Llambias
