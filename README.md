# Pehla Kadam

Backend-track submission for Beep Engineering’s “Fix and extend the repo” assessment. Search 325 fictional job posts through a Python function or FastAPI endpoint. The React dashboard is an optional demonstration.

## Run

Verified with Python 3.14. From the project root:

```sh
python -m venv .venv
```

Activate with `.\.venv\Scripts\Activate.ps1` on Windows or `source .venv/bin/activate` on macOS/Linux, then:

```sh
python -m pip install -r requirements.txt
python -m uvicorn jobfeed.api:app
```

Open [the dashboard](http://127.0.0.1:8000/) or [Swagger docs](http://127.0.0.1:8000/docs). The frontend build is included. To rebuild it, run `npm ci` followed by `npm run build` inside `frontend/`.

## API

`GET /jobs?city=Pune&q=analyst` returns a JSON array, newest first. Filters combine with AND. No matches return `[]`. Invalid boolean values return HTTP 422.

| Parameter | Default | Behavior |
|---|---|---|
| `city` | All cities | Case-insensitive, normalized city matching |
| `q` | All titles | Case-insensitive title substring |
| `fresher_only` | `true` | Accepts zero or one year of experience. Set to `false` to include all experience levels. |

The Python entry point is `search(jobs, city=None, role_contains=None, fresher_only=True)`.

## Implementation

- Normalize city input before alias lookup.
- Use the lowest experience number, preserving fresher/intern and unknown-value fallbacks.
- Deduplicate normalized company, title and city keys using a set, keeping the first occurrence.
- Reuse the Python helpers in search. FastAPI validates parameters and delegates to search.
- Load JSON once per application startup. Sort fixed-width ISO dates as strings.

`jobfeed/` contains the backend, `data/` the dataset, `tests/` the tests, `frontend/` React/TypeScript source and `static/` its built assets.

## Tests and limitations

Run `python -m pytest -q`. **38 tests passed** in local verification. The original tests are preserved.

Experience parsing assumes integer years and dates use `YYYY-MM-DD`. Dataset updates require a restart. Listings are fictional. Hosted deployment and employer hidden tests have not been verified.

See [NOTES.md](NOTES.md) for assessment notes and [AI_PROMPTS.md](AI_PROMPTS.md) for AI disclosure.

## Vercel

The root configuration defines the FastAPI service `app` and Vite service `frontend`. API and documentation paths route to `app`; other paths route to `frontend`. The browser calls the public `/jobs` route on the same domain. There are no internal service calls or binding variables.

Vercel builds the frontend independently with `npm run build -- --mode vercel`, producing `frontend/dist/` with root-relative assets. The standard `npm run build` still generates `static/` for local FastAPI serving.

Use the repository root when importing the project. Test all services locally with `vercel dev --local`. Verify `/`, `/jobs?city=Pune&q=analyst` and `/docs` after deployment.
