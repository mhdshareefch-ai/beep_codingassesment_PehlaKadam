Mixed-case cities missed aliases. Strip whitespace and lowercase before looking up the canonical name.
Experience ranges used the last number. Use the lowest integer and preserve the fresher, intern and unknown-value fallbacks.
Raw field comparisons missed duplicates. Track normalized company, title and city in a set and retain the first record.
Search reuses the feed rules, combines city and title filters, and sorts copies newest first with stable ties.
FastAPI reads the dataset once per process at startup and delegates GET /jobs to search.
URL parsing was deliberately avoided because a URL is not part of job identity. The static dataset needs no database.
Experience parsing assumes integer years, and string sorting assumes fixed-width YYYY-MM-DD dates.
