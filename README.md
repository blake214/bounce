# NASA Asteroid Radar

A creative, full-stack web application that explores asteroid proximity data using NASA's Open APIs. Built with a React frontend and a Node.js (Express) backend, this interactive dashboard visualizes near-Earth objects in an engaging and intuitive way.

_Temp deployment:_ https://bounce.invoicegpt.app/

![screenshot](screenshot.png)

## Project Structure

```
🔹 backend/   # Node.js + Express API
🔹 frontend/  # React app (Vite)
🔹 README.md
```

## Tech Stack

- **Frontend:** React, Vite, TypeScript, Recharts
- **Backend:** Node.js, Express, TypeScript
- **API:** NASA Open API (Near Earth Object Web Service)
- **Deployment:** Kubernetes (deployed on personal cluster)

---

## Getting Started Locally

### Prerequisites

- Node.js (v20+) `nvm use 20`

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/nasa-asteroid-radar.git
cd nasa-asteroid-radar
```

### 2. Set Up Environment Variables

Create a `.env` file in the backend:

```
NODE_ENV=development
PORT=3000
NASA_API_URL=https://api.nasa.gov/neo/rest/v1
NASA_API_KEY=DEMO_KEY
LOG_LEVEL=info
```

Get your NASA API key here: [https://api.nasa.gov/](https://api.nasa.gov/)

### 3. Install Dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

### 4. Run Locally

#### Start Backend

```bash
cd backend
npm run dev
```

The server will start on http://localhost:3000 by default, with API routes mounted under `/api/v1`

#### Start Frontend

```bash
cd frontend
npm run dev
```

Open your browser at [http://localhost:5173](http://localhost:5173)

---

## Features

- Fetches and displays near-Earth asteroid data
- Radial radar-style chart of asteroid proximity
- Tooltip with object metadata (size, distance, name)
- Smooth loading transitions and error handling
- Type-safe API communication
- Modular monorepo architecture

---

## Deployment Notes

This project has been deployed using Kubernetes in a personal cluster. The backend is containerized with Docker and exposed as a service. The frontend is built and served statically.

---

## Testing

Backend tests:

```bash
cd backend
npm run test
```

---

## Notes on Development

A lot of the base setup (Express wiring, TypeScript config, Jest setup) was bootstrapped from docs and boilerplate AI-generated for efficiency.

The focus here was on:

- Laying out a clear, maintainable folder structure.
- Putting extra care into a few key functions with proper comments and close to production-style patterns.
- Setting up CI to run linting, type checks, and tests automatically.
- Using interfaces in services so they can be easily mocked in unit tests.

What I focused on:

- **Controllers** – Main request handlers. I spent the more time here making it easy to follow.
- **Services** – Contain the business logic and talk to external APIs. Designed to be swappable/mocked for testing.
- **Config & middleware** – Central place for env vars, logging, request IDs, and error handling.
- **Tests** – Jest with mocking so nothing has to hit a real external API during a run.

---

Made by Blake Kellett
