# mcptesting

Node.js backend starter project with Express, PostgreSQL, dotenv, nodemon, and ESLint.

## Scripts

- `npm install` installs dependencies.
- `npm start` starts the backend once.
- `npm run dev` starts the backend with automatic reload.
- `npm run lint` checks the code with ESLint.

## Project structure

- `src/index.js` starts the backend process.
- `src/app.js` creates the Express app and middleware.
- `src/routes/health.js` contains a simple health endpoint.
- `src/config/env.js` loads and validates environment values.
- `src/db/pool.js` manages the PostgreSQL connection pool.

## Why use a src folder?

The `src` folder is just a convention for keeping application source code separate from config files, logs, builds, and dependencies. For backend work, it is common because it makes the project easier to organize as the codebase grows.

It is not required. Node can run `server.js` from the project root just fine. The folder does not make something more "backend" by itself; it only helps structure the backend code.

## Getting started

```bash
copy .env.example .env
npm install
npm run dev
```

## Database

The project is configured for PostgreSQL with these local defaults in `.env`:

- database: `PPS_II`
- user: `postgres`
- host: `localhost`
- port: `5432`

If your PostgreSQL username or host is different, update `.env`.

## Endpoints

- `GET /` returns a basic service message.
- `GET /health` returns an API health response and checks the PostgreSQL connection.
- `GET /users` returns all rows from the `users` table.