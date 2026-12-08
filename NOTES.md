City aliases failed for mixed-case input. Strip surrounding whitespace and lowercase before alias lookup.
Experience ranges used the last value. Select the numeric minimum and preserve fresher, intern and unknown-value fallbacks.
Duplicate detection used raw fields. Track normalized company, title and city keys in a set and keep the first record.
Search reuses the helpers, combines filters and returns copied records in descending ISO date order.
FastAPI loads the dataset once per process and delegates GET /jobs to search.
URL parsing, a database and a cache service were unnecessary for the static dataset and were deliberately avoided.
Experience parsing assumes integer years. Sorting assumes YYYY-MM-DD dates. Dataset changes require a restart.
