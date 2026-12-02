# Alpha Trades

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=DM+Sans&weight=700&size=28&pause=1100&color=1E88E5&center=true&vCenter=true&width=620&lines=Trade+with+clarity.;Track+your+portfolio.;Set+up+your+funds+in+seconds." alt="Alpha Trades animated introduction" />
</p>

<p align="center">
  A full-stack trading dashboard for following holdings, positions, orders, and available funds.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Authentication-JWT-4B5563" alt="JWT authentication" />
</p>

## What it does

- Creates user accounts and authenticates users with JWT.
- Presents a public marketing site, a protected trading dashboard, and an Express API.
- Lets a user view orders, holdings, positions, market data, and funds.
- Creates one funds account per user, with balances and margin details available in the dashboard.

## First thing to do after login

> **Create your funds account before placing an order.** Each user must create their own funds record once.

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=DM+Sans&weight=700&size=22&pause=1500&color=16A34A&center=true&vCenter=true&width=700&lines=Login+%E2%86%92+Open+Funds+%E2%86%92+Create+funds+account+%E2%86%92+Start+trading" alt="Login, open Funds, create funds account, start trading" />
</p>

1. Sign in from the main Alpha Trades site.
2. Open the **Funds** item in the dashboard navigation.
3. On the "Set up your funds" screen, select **Create funds account**.
4. The dashboard saves your funds record and displays your available funds, opening balance, margins, and collateral.

The action can only be completed once per user. If an account already exists, the API returns an informative message instead of creating a duplicate.

## Project structure

```text
Alpha-Trades/
|-- frontend/   # Public landing site, sign-up, and login
|-- dashboard/  # Authenticated trading dashboard
`-- backend/    # Express API, MongoDB models, and authentication
```

## Run locally

### 1. Configure the API

Create `backend/.env` locally. Never commit this file.

```env
PORT=3002
MONGO_URL=mongodb+srv://<username>:<url-encoded-password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=<long-random-secret>
CLIENT_ORIGINS=http://localhost:5173,http://localhost:5174
```

If your MongoDB password uses characters such as `@`, `#`, `/`, or `:`, URL-encode it in `MONGO_URL`.

### 2. Start each service

Open three terminals from the project root:

```bash
# Terminal 1 - API
cd backend
npm install
npm start
```

```bash
# Terminal 2 - public site
cd frontend
npm install
npm run dev
```

```bash
# Terminal 3 - trading dashboard
cd dashboard
npm install
npm run dev
```

Both frontend applications expect the API at `http://localhost:3002` by default. To use another API endpoint, set `VITE_API_URL` in the respective frontend application's local environment file.

## Available scripts

| App | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run dev` | Start the public site | 
| `frontend` | `npm run build` | Create a production build |
| `frontend` | `npm test` | Run frontend tests |
| `dashboard` | `npm run dev` | Start the protected dashboard |
| `dashboard` | `npm run build` | Create a production build |
| `backend` | `npm start` | Start the Express API |

## Tech stack

| Area | Tools |
| --- | --- |
| Client applications | React, Vite, React Router, Axios |
| Dashboard visuals | Chart.js, react-chartjs-2, Lucide icons |
| API | Node.js, Express |
| Data | MongoDB Atlas, Mongoose |
| Security | bcryptjs password hashing, JSON Web Tokens, HTTP-only auth cookie |

## Notes

- Configure MongoDB Atlas network access and a valid database user before starting the backend.
- The Funds page is protected, so create and log in to an account first.
- Funds figures are currently initialized by the backend when the funds account is created; they are not live broker balances.
