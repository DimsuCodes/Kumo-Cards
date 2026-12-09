![Kumo Cards](docs/kumo-intro.gif)

# ☁️ Kumo Cards

**Kumo Cards** is a cozy flashcard app for studying. You make **decks** (like "Spanish Words"), add **cards** with a front and a back, and mark each card as **New**, **Learning**, or **Mastered** while you study. Kumo, a sleepy little cloud, keeps you company along the way.

*Kumo* (雲) means "cloud" in Japanese.

🌐 **Live site:** https://kumo-cards.onrender.com
🖥️ **Live API:** https://kumo-cards-api.onrender.com/api/health

> 💤 The app runs on Render's free plan. The first visit can take about 50 seconds while the server wakes up.

---

## ✨ Features

- **Accounts:** sign up and log in with email + password (passwords are hashed with bcrypt, and logins use JWT tokens)
- **Private decks:** you only see and change *your own* decks and cards. Anyone else gets a `403`.
- **Decks:** create, rename, add a description, and delete (deleting a deck also deletes its cards)
- **Cards:** add, edit, and delete cards, and set each one to New / Learning / Mastered
- **Progress:** each deck shows "X of Y cards mastered"
- **Protected pages:** if you're not logged in, the app sends you to the login page
- **Friendly states:** a floating Kumo while loading, a "hmm" Kumo for errors, and a sleeping Kumo when a list is empty
- **Little extras:** click Kumo on the login page and she jumps, boops, and talks. Inputs make a soft click sound.
- **Responsive:** works on phones and computers

---

## 🛠️ Tech Stack

| Part | Tools |
|---|---|
| Frontend | React 19, Vite, React Router, Context API, custom hooks, plain CSS |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB Atlas |
| Auth | bcrypt + JSON Web Tokens (JWT) |
| Deploy | Render (static site + web service) |

---

## 📁 Project Structure

```
Kumo-Cards/
├── backend/
│   ├── config/        # MongoDB connection
│   ├── models/        # User, Deck, Card
│   ├── routes/        # userRoutes, deckRoutes, cardRoutes
│   ├── utils/         # JWT helpers + auth middleware
│   └── server.js
└── frontend/
    ├── public/kumo-ui # Kumo art and icons
    └── src/
        ├── context/   # AuthContext (login state)
        ├── hooks/     # useDecks, useDeck
        ├── components/# Navbar, DeckCard, CardItem, ProtectedRoute, ...
        ├── pages/     # Login, Register, Dashboard, DeckPage
        └── api.js     # all fetch calls to the backend
```

---

## 🔌 API Endpoints

All deck and card routes need a token in the header: `Authorization: Bearer <token>`

### Users
| Method | Route | What it does |
|---|---|---|
| POST | `/api/users/register` | Make an account, get a token back |
| POST | `/api/users/login` | Log in, get a token back |

### Decks
| Method | Route | What it does |
|---|---|---|
| GET | `/api/decks` | Get all **my** decks |
| POST | `/api/decks` | Make a new deck (`title`, `description`) |
| GET | `/api/decks/:id` | Get one deck |
| PUT | `/api/decks/:id` | Update a deck's title or description |
| DELETE | `/api/decks/:id` | Delete a deck **and** its cards |

### Cards
| Method | Route | What it does |
|---|---|---|
| GET | `/api/decks/:deckId/cards` | Get all cards in a deck |
| POST | `/api/decks/:deckId/cards` | Add a card (`front`, `back`) |
| PUT | `/api/cards/:id` | Update a card (`front`, `back`, `status`) |
| DELETE | `/api/cards/:id` | Delete a card |

### Other
| Method | Route | What it does |
|---|---|---|
| GET | `/api/health` | Check that the server is running |

---

## 💻 Run It on Your Computer

You need **Node.js** and a **MongoDB Atlas** connection string.

**1. Clone the repo**
```bash
git clone https://github.com/DimsuCodes/Kumo-Cards.git
cd Kumo-Cards
```

**2. Start the backend**
```bash
cd backend
npm install
```
Make a `backend/.env` file:
```
MONGO_URI=your-mongodb-atlas-connection-string
JWT_SECRET=any-long-random-secret
CLIENT_URL=http://localhost:5173
```
Then:
```bash
npm run dev
```
The API runs at `http://localhost:3001`.

**3. Start the frontend** (in a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` 🎉

> The frontend talks to `http://localhost:3001/api` by default. To point it somewhere else, set `VITE_API_URL` in `frontend/.env`.

---

## 🚀 Deployment (Render)

- **Backend:** Web Service, root `backend`, build `npm install`, start `npm start`, with env vars `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
- **Frontend:** Static Site, root `frontend`, build `npm install && npm run build`, publish `dist`, env var `VITE_API_URL=https://kumo-cards-api.onrender.com/api`, plus a rewrite rule `/*` → `/index.html` so page refreshes work

---

## 🌱 What I'd Add Next

- A **Study mode** with flip cards, one card at a time
- A **Progress page** with charts
- **Forgot password** and Google login
- A friendly "Hi, *name*!" greeting

---

## 🤖 A Note on AI Help

I designed Kumo Cards, built the backend, and wrote the auth pages (AuthContext, ProtectedRoute, Login, Register). Near the deadline my keyboard broke, so I used Claude (an AI assistant) for two things:

1. **Finishing the frontend pages:** the Dashboard and Deck pages and their custom hooks
2. **Polish and deployment:** styling touches and setting up Render

I reviewed every change and can explain how it works kinda. The Kumo artwork was made with ChatGPT image generation from my own prompts.

---

Made with 💙 by **DimsuCodes** for the Per Scholas SE 422 MERN capstone.
