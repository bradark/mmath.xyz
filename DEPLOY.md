# Deploying MMA Math to Railway

The app is two containers, deployed as two Railway services in one project:

| Service | Root directory               | What it is                                  |
| ------- | ---------------------------- | ------------------------------------------- |
| `api`   | `flask-server`               | Flask + scikit-learn model, served by gunicorn |
| `web`   | `web-client-new/web-client`  | React build served by nginx                  |

Each directory has its own `Dockerfile` and `railway.json`, so Railway builds them with Docker automatically.

## 1. Deploy the API

1. In Railway, **New Project → Deploy from GitHub repo** and pick this repo.
2. Open the new service → **Settings → Root Directory** → `flask-server`. Rename the service to `api`.
3. **Settings → Networking → Generate Domain.** Note the URL (e.g. `https://api-production-xxxx.up.railway.app`).
4. Wait for the deploy; the health check hits `/poke` and should return `{"msg": "Poke!"}`.

No variables are required. Railway injects `PORT`; gunicorn binds to it.

## 2. Deploy the web client

1. In the same project, **New → GitHub Repo** (same repo again).
2. **Settings → Root Directory** → `web-client-new/web-client`. Rename the service to `web`.
3. **Variables** → add:

   ```
   REACT_APP_API_URL = https://${{api.RAILWAY_PUBLIC_DOMAIN}}
   ```

   (That reference resolves to the API's public domain; or paste the URL from step 1.3 — no trailing slash.)
   This is baked into the JavaScript bundle at build time, so changing it requires a redeploy.
   A production build never falls back to localhost: if the variable is missing, API calls have no base URL and the browser console logs `REACT_APP_API_URL was not set…`. A value without `https://` is accepted and normalized.

   To run the UI locally against the deployed API, put the same URL in `web-client-new/web-client/.env.development.local` (git-ignored) as `REACT_APP_API_URL=https://…`, or `export REACT_APP_API_URL=…` before `docker compose up --build`.
4. **Settings → Networking → Generate Domain.** That's the site.

## Local test of the containers

```
docker compose up --build
```

Web: http://localhost:3000 · API: http://localhost:5000/poke

## Troubleshooting

**`Error: Cannot find module '/app/index.js'` (Node.js vXX)** — the service is building from the repo root, not from a service directory. Railway's auto-detection finds the legacy `package.json` at the repo root (which has no start script) and runs `node index.js`. Neither container uses Node at runtime, so this log line means the Dockerfile was never used.

Fix: open the service → **Settings → Source → Root Directory** and set it to `flask-server` (API) or `web-client-new/web-client` (web), then redeploy. The build log should start with `[internal] load build definition from Dockerfile`, and the web runtime log should show nginx, the API log gunicorn.

Note: `RAILWAY_DOCKERFILE_PATH` is *not* a substitute for Root Directory here — the Dockerfiles `COPY` paths relative to their own directory, so the build context must be the service directory.

## Notes

- `model.pkl` lives at `flask-server/src/data/model.pkl` and is loaded relative to the code, so the API runs from any working directory. Override with the `MODEL_PATH` env var if needed.
- `requirements.txt` pins scikit-learn/numpy/pandas to the versions the model was pickled with. Upgrading them may break unpickling.
- CORS on the API is wide open (`flask_cors.CORS(app)`), so the web service can be on any domain.
- Running the API without Docker: `cd flask-server/src && python server.py` (uses `PORT`, default 5000).
