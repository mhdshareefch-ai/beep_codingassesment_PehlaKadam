# AI prompt disclosure

I ran the original tests, proposed the three fixes and directed their implementation. The coding agent edited the code and assisted with the API, frontend, tests and documentation.

The prompts below preserve the available original requests. Reference images are omitted. Prompts used outside this chat to generate the supplied artwork are unavailable.

## Prompt 1

~~~~text
I ran pytest and identified three failures. Before changing anything, read ISSUE.md and verify my proposed approach against the existing implementation.

- normalize_city(): Normalize the input before looking it up in the alias dictionary instead of maintaining multiple case variations.
- min_years(): Reuse the existing numeric extraction logic and select the minimum value rather than the last value. Preserve the fallback behaviour.
- dedupe(): Use a set of normalized identity keys based on company, title and city, following ISSUE.md. Avoid unnecessary URL parsing if the URL is not part of the job identity. Preserve insertion order and the first occurrence.

Make the smallest correct changes in feed.py. Avoid rewriting working code, introducing dependencies or modifying the existing tests.



Check edge cases beyond the three provided tests, particularly whitespace, empty experience values and mixed-case duplicates, according to the documented behaviour.



Run pytest after the changes and show the diff. Explain any deviation from my proposed approach.



Do not implement the search API yet.
~~~~

## Prompt 2

~~~~text
Now that the original tests pass, implement the backend search function required by ISSUE.md.



Use the exact signature:



`search(jobs, city=None, role_contains=None, fresher_only=True)`



My proposed approach:

- Reuse fresher_feed(), dedupe(), normalize_city() and is_fresher() wherever appropriate instead of duplicating existing business logic.
- Apply city filtering using normalized, case-insensitive city comparisons.
- Apply role filtering using case-insensitive substring matching against the job title.
- When fresher_only is False, include experienced jobs as well, while retaining deduplication and city normalization.
- Combine filters using AND logic.
- Sort the results newest first using posted_on. Inspect the dataset's date format before deciding whether date parsing is necessary.
- Avoid mutating the original job records.
- Return an empty list when nothing matches.

Keep the implementation small, readable and dependency-free. Avoid unnecessary intermediate operations and abstractions.



Add separate tests covering default behaviour, individual and combined filters, city aliases, case-insensitive search, fresher_only=False, empty results, deduplication, sorting and input preservation.



Do not modify the original tests.



Run the complete test suite and show the implementation, test results and any assumptions made.



Do not build the HTTP endpoint yet.
~~~~

## Prompt 3

~~~~text
The search function is implemented and all 29 tests pass. Now expose it through a minimal FastAPI application.



Since the dataset contains only 325 static records, load it once at application startup. A database or caching layer would add unnecessary complexity.



Use the following approach:

- Resolve jobs.json using pathlib relative to the source file.
- Expose GET /jobs with optional city, q and fresher_only parameters.
- Map q directly to role_contains and delegate processing to search().
- Use FastAPI's built-in type validation rather than implementing custom validation.
- Return the matching jobs as a JSON array, including an empty array for no matches.
- Keep the HTTP layer independent of the business logic.
- Add only the necessary dependencies to requirements.txt.

Use FastAPI TestClient to verify the required endpoint, combined filters, default behaviour, invalid boolean parameters and empty results. Avoid duplicating the existing search unit tests.



Keep all existing tests and function signatures unchanged.



Run the complete test suite and provide the implementation, startup command and actual test results. Do not deploy yet.
~~~~

## Prompt 4

~~~~text
The backend implementation is complete with 37 passing tests. Now build a premium, artistic, mobile-first frontend for Pehla Kadam using the attached design reference.



The frontend is a demonstration of the existing backend, not a separate application.

### 1. Design direction

Create a youthful, welcoming career discovery platform for fresh graduates entering the job market.



Follow the attached reference closely, particularly its illustrations, visual hierarchy, typography, spacing and overall personality.

- Background: warm off-white (#FAF8FF).
- Primary colour: rich purple (#7138D1).
- Text: deep charcoal (#17152B).
- Secondary accents: soft lavender, peach and mint green.
- Typography: Plus Jakarta Sans or a similar modern sans-serif.
- Use expressive editorial illustrations featuring young graduates, laptops, backpacks and career journeys.
- Use subtle shadows, organic decorative shapes and thoughtful spacing.
- Avoid excessive gradients, glassmorphism, generic dashboard layouts and unnecessary animations.

### 2. Mobile-first experience

Design for a 375–430px mobile viewport first, then adapt naturally to tablets and desktops.



Create a welcoming illustrated introduction with the headline "Your first step starts here" and a clear action to explore jobs. Keep this compact and avoid mandatory onboarding.



The main job feed should contain:

- Pehla Kadam branding.
- An illustrated welcome section.
- Role search input.
- City filter.
- Fresher-only toggle, enabled by default.
- Dynamic results count.
- Newest-first job listings.
- Clear filters action.

### 3. Job cards

Create compact, visually appealing job cards displaying:

- Job title.
- Company name.
- Location.
- Experience requirement.
- Posting date.
- Fresher label when applicable.
- A link to the job details or source URL, where appropriate.

Use consistent, colour-coded company initials or original abstract icons. Do not use real company logos for fictional companies or invent verification badges.



All job information and counts must come from the actual dataset.

### 4. Illustrations and assets

Generate or create original editorial-style illustrations inspired by the attached reference.



Use colourful, expressive characters with organic shapes and a polished flat-vector aesthetic. The artwork should feel purposeful rather than decorative filler.



Store image assets locally and optimize them for mobile loading. If image generation is unavailable, create lightweight SVG illustrations rather than using unrelated stock photography.

### 5. Desktop adaptation

Do not simply stretch the mobile layout.



Create a wider editorial hero with text on the left and artwork on the right. Position the search controls below the hero and display job cards in a balanced, responsive grid or list.



Maintain the same visual identity across screen sizes.

### 6. Backend integration

Use vanilla HTML, CSS and JavaScript served by the existing FastAPI application.

- Serve the frontend at `/`.
- Use GET /jobs as the single source of truth.
- Construct query parameters using URLSearchParams.
- Debounce search input by 300ms.
- Cancel outdated requests using AbortController.
- Prevent stale responses from overwriting newer results.
- Render data safely using textContent.
- Do not duplicate filtering, sorting or deduplication logic in the frontend.
- Implement loading, error and empty states.
- Populate city options from the actual dataset.

### 7. Quality requirements

- Accessible form labels and keyboard navigation.
- Touch-friendly controls.
- No horizontal overflow on mobile.
- Optimized image assets.
- Responsive typography.
- Subtle micro-interactions.
- No non-functional buttons or placeholder navigation.
- Clearly identify the listings as fictional demonstration data.
- Include an unobtrusive link to `/docs`.

### 8. Constraints

Do not introduce React, Tailwind, a database, authentication or unnecessary dependencies.



Preserve all existing backend functions, API contracts and tests.



Keep HTML, CSS, JavaScript and image assets organized in a static directory.



The reference image is visual inspiration, not a literal feature specification. Avoid adding account, profile, bookmark or company-directory features that are outside the assessment scope.



After implementation, test the mobile and desktop layouts, verify frontend integration with the API, run the complete pytest suite and report actual results and limitations.



The final product should feel like a professionally designed, artistic career discovery platform rather than a basic coding assessment.
~~~~

## Prompt 5

~~~~text
wha teck stack did you use
~~~~

## Prompt 6

~~~~text
use a good tech stack
~~~~

## Prompt 7

~~~~text
can you fix project structuir  its kind of messy
~~~~

## Prompt 8

~~~~text
i will added onboaring images can you please add that ? make  add pagination dot and button to next, also i added image for the main dashboard banner and the logo itsself
~~~~

## Prompt 9

~~~~text
the dashboard should look like this , also the onboarding should be full screen not a pop up
~~~~

## Prompt 10

~~~~text
this is the ui you created and this is the reference , there is lot of difference , please remove that emoji it feels like ai slop , also add navigation bar like the reference also look at the placement of logo in refernce make it like that, make the overall ui better
~~~~

## Prompt 11

~~~~text
# Project context

We are completing the Beep Engineering hiring assessment titled "Fix and extend the repo."

The original repository is a small Python job feed containing 325 fictional job posts. Pehla Kadam is a fictional company created specifically for this assessment.

The employer's requirements are:

1. Fix the three original failing tests without modifying the tests.
2. Read and satisfy ISSUE.md.
3. Complete one engineering track. We selected Backend.
4. Implement the exact function signature:
   `search(jobs, city=None, role_contains=None, fresher_only=True)`
5. Expose `GET /jobs?city=Pune&q=analyst`.
6. Preserve existing function names because the employer runs hidden tests.
7. Write NOTES.md explaining what broke, what changed and what was discarded, in a maximum of 10 lines.
8. Submit a public GitHub repository and a deployed URL if possible.

AI assistance is explicitly permitted, but all prompts must be disclosed. I may be asked to modify and explain my implementation during a live technical interview.

The employer values correctness, simplicity, honest limitations and efficient engineering over unnecessary complexity.

# What we have implemented

- Fixed the three original bugs using minimal changes.
- Implemented case-insensitive city normalization.
- Corrected minimum experience extraction.
- Implemented normalized, set-based duplicate detection.
- Added search functionality by reusing existing business logic.
- Implemented a lightweight FastAPI endpoint.
- Loaded the static JSON dataset once during application startup.
- Added independent unit and API tests.
- Created an optional artistic, mobile-first frontend that demonstrates the backend.
- Integrated original illustrations, branding and onboarding screens.

The last confirmed backend result was 37 passing tests before the frontend additions. Verify the current state rather than assuming that result still holds.

# Objective

Development is now complete. Perform a comprehensive but efficient pre-submission audit. Treat this as a code review by an experienced engineer evaluating a junior backend candidate.

## Phase 1 — Requirements and regression audit

Read README.md, ISSUE.md, the existing source code, tests and dependencies.

Compare the implementation against every mandatory assessment requirement.

Verify that:
- Original tests and dataset remain unchanged.
- Existing function names, signatures and expected return types are preserved.
- All three original defects are correctly resolved.
- The implementation does not contain hardcoded test-specific solutions.
- Business logic remains independent of the HTTP and frontend layers.

## Phase 2 — Hidden-test readiness

Independently examine potential edge cases using the documented behaviour as the source of truth.

Review:
- City aliases, case variations, whitespace and unknown cities.
- Minimum experience parsing and fresher eligibility boundaries.
- Duplicate identity, city aliases, URL variations and first-occurrence preservation.
- Empty inputs and empty search results.
- Individual and combined search filters.
- Default arguments and fresher_only=False.
- Newest-first sorting and equal-date ordering.
- Input mutation and repeat-call consistency.

Identify meaningful coverage gaps in our current tests. Add independent regression tests only where necessary.

Do not change established behaviour to accommodate speculative or undocumented inputs.

## Phase 3 — API reliability

Verify that:
- GET /jobs works without parameters.
- GET /jobs?city=Pune&q=analyst returns correct results.
- Query parameters map correctly to search().
- Invalid boolean parameters receive appropriate validation responses.
- Empty results return an empty JSON array.
- The dataset is loaded once per application startup.
- File paths work independently of the current working directory.
- The application starts successfully in a clean environment.

Check that frontend requests do not introduce duplicated filtering logic or unnecessary API calls.

## Phase 4 — Mobile-first frontend

Preserve the existing artistic design. Do not redesign it.

Verify:
- Onboarding controls and completion persistence.
- Image loading and correct aspect ratios.
- Mobile responsiveness at widths of 320px, 375px, 390px and 430px.
- Tablet and desktop layouts.
- Search, city selection and fresher-only filtering.
- Accurate results counts.
- Loading, empty and error states.
- Debouncing and stale-response handling.
- Keyboard accessibility and touch-friendly controls.
- Safe rendering of job data.
- No horizontal overflow, broken links or non-functional controls.

Ensure the UI clearly identifies the job listings as fictional assessment data.

## Phase 5 — Engineering efficiency

Review the code for actual inefficiencies, unnecessary dependencies, repeated operations, dead code and avoidable complexity.

Evaluate whether each implementation decision is proportional to a dataset of only 325 records.

Check image sizes and frontend loading performance.

Do not introduce databases, caching frameworks, authentication, additional architectural layers or unnecessary dependencies.

Only make changes that resolve a confirmed problem or deliver a measurable improvement without increasing complexity.

## Phase 6 — Repository and deployment readiness

Check:
- requirements.txt and dependency compatibility.
- Relative asset and dataset paths.
- Hardcoded local paths.
- Exposed credentials or sensitive files.
- Virtual environment and cache exclusions.
- Deployment compatibility.
- Unnecessary generated files and development artifacts.

Do not deploy or push anything yet.

## Phase 7 — Final validation

Run the complete pytest suite after all confirmed fixes.

Perform actual browser and API verification using available tools. Do not claim browser testing, performance measurements or deployment success if they were not performed.

Provide a concise final report containing:

1. Mandatory requirements checklist.
2. Confirmed defects discovered.
3. Changes made and why.
4. Hidden-test coverage gaps addressed.
5. Actual test results.
6. Frontend verification results.
7. Efficiency improvements, if any.
8. Remaining limitations.
9. Deployment readiness.
10. Overall submission readiness.

# Strict constraints

Do not add features, redesign working screens or refactor code solely for stylistic reasons.

Do not modify the original tests or fictional dataset.

Do not chase a higher test count at the expense of meaningful coverage.

Keep every change small, justified and easy to explain during a live interview.

Do not claim that the employer's hidden tests are guaranteed to pass.

The goal is the smallest reliable, maintainable and complete submission that satisfies the actual assessment.
~~~~

## Prompt 12

~~~~text
# Project context

This repository is my submission for the Beep Engineering hiring assessment, "Fix and extend the repo."



I selected the Backend track. The mandatory deliverables are fixing three original Python bugs, implementing the required search function, exposing a search API, preserving compatibility with hidden tests, writing NOTES.md with a maximum of 10 lines and submitting a public GitHub repository.



The mobile-first Pehla Kadam frontend is an optional demonstration of the completed backend.



The company explicitly permits AI assistance and requires disclosure of prompts. Honest limitations are valued more than exaggerated claims.

# Objective

Prepare concise, professional and technically accurate documentation for the final submission.



Inspect the final implementation, dependencies, test suite and verification report before writing anything.

## 1. README.md

Create a clear README suitable for a technical recruiter who may spend only a few minutes reviewing the repository.



Include:

- Project name and concise description.
- Assessment context and selected Backend track.
- Key functionality.
- The three original defects and their solutions.
- Technology stack.
- A concise architecture overview.
- Repository structure.
- Installation and environment setup.
- Exact application startup command.
- API endpoint documentation.
- Query parameter descriptions and defaults.
- Practical API request examples.
- Instructions for accessing Swagger documentation.
- Instructions for running tests.
- Actual verified test results.
- Key engineering decisions.
- Known limitations.

Explain why we chose:

- Minimal changes to the original implementation.
- Reuse of existing business logic.
- Set-based duplicate detection.
- ISO date string sorting, if supported by the final implementation.
- One-time dataset loading.
- A lightweight FastAPI application.
- Vanilla frontend technologies instead of a separate framework.
- Independent regression tests without modifying the original tests.

Only describe decisions supported by the actual implementation.



Include an application screenshot or GIF only if a genuine asset already exists or can be captured from the running application.



Do not invent screenshots, performance benchmarks, deployment URLs or verification results.

## 2. NOTES.md

This is a mandatory assessment deliverable.



Write NOTES.md in a strict maximum of 10 lines.



Cover:

- What broke in the original implementation.
- How each of the three defects was fixed.
- How search and the API were implemented.
- What was actually discarded or deliberately avoided.
- Honest remaining limitations.

Use concise, natural language.



Do not fabricate failed experiments or discarded implementations. If no alternative implementation was written, explain which unnecessary approaches were deliberately avoided.



Verify the physical line count does not exceed 10.

## 3. AI_PROMPTS.md

Create an organized record of the actual AI prompts used during development, if the original prompts are available.



Organize them by development stage:

- Repository analysis and debugging.
- Search implementation.
- API implementation.
- Frontend development.
- Asset generation and integration.
- Final verification and hidden-test preparation.
- Documentation.

Preserve the actual prompts rather than reconstructing or improving them retrospectively.



If any original prompt is unavailable, explicitly identify it as missing so I can supply it manually.



Include enough information to make AI usage transparent.

## 4. Repository hygiene

Verify .gitignore appropriately excludes:

- Virtual environments.
- Python bytecode and caches.
- Pytest caches.
- Local environment files containing secrets.
- Temporary development artifacts.

Ensure all application source files, required images, dependencies and fictional dataset files remain included.

## 5. Documentation quality

Use natural, confident and concise technical writing.



Avoid excessive emojis, marketing language, unnecessary badges, inflated claims and generic AI-generated descriptions.



Do not describe the application as production-ready or enterprise-grade unless those claims are supported.



Make the documentation easy to read, reproduce and explain during a technical interview.

# Final output

Report:

- Files created or updated.
- NOTES.md line count.
- Actual test results referenced.
- Missing AI prompts, if any.
- Documentation claims that could not be independently verified.
- Any remaining items required before GitHub publication and deployment.

Do not change application logic, modify tests, add features, deploy the application or push to GitHub during this stage.
~~~~
