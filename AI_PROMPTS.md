# AI assistance

I identified the original failures, proposed the fixes and directed the implementation. The coding agent reviewed the approach, applied changes and assisted with tests, the API and the optional frontend.

The following are edited summaries of the substantive development prompts. They consolidate the original instructions for readability. Routine setup and documentation exchanges are omitted.

## Bug fixes

Review ISSUE.md and verify the proposed fixes against the existing code. Normalize city input before alias lookup, select the minimum extracted experience value, and deduplicate normalized company, title and city keys while retaining the first occurrence. Make minimal changes, preserve existing tests and check relevant edge cases.

## Search

Implement `search(jobs, city=None, role_contains=None, fresher_only=True)` using the existing helpers. Combine normalized city matching and case-insensitive title matching with AND logic. Include all experience levels when requested, preserve the input records and return results newest first. Add independent tests for filters, duplicates, sorting and input preservation.

## HTTP API

Expose search through FastAPI at `GET /jobs`. Load the JSON once at startup using a source-relative path. Map `q` to `role_contains` and use built-in query validation. Test defaults, combined filters, invalid booleans, empty results and startup loading.

## Optional frontend

Build a responsive Pehla Kadam dashboard using the supplied references and artwork. Use the existing API for job results and city options. Add debounced search, request cancellation, accessible controls and loading, empty and error states. Use React, TypeScript and Vite, and serve the build through FastAPI. Integrate full-screen onboarding, the supplied logo and banner, and working navigation.

## Final review

Audit the Backend-track requirements, hidden-test edge cases, API reliability and frontend integration. Fix confirmed problems, preserve the original tests and dataset, and run the complete suite. Report actual verification results and remaining limitations.

The supplied artwork was integrated during development. Any separate prompts used to generate it are unavailable in this chat.
