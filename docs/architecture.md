# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep route components responsible for presenting data and accessible loading, empty, and error states. Use the shared API client with relative `/api` paths so Vite can proxy requests to Express.
- Logic tier decision: Keep HTTP validation, status codes, and response shaping in the Express API tier. Reject malformed input and missing references with deliberate 4xx responses rather than allowing database cast errors to become 500 responses.
- Data tier decision: Define required fields, references, and safe defaults in the Mongoose models. Keep seed data representative and make seeding repeatable without deleting or overwriting unrelated records.
- Activity tracking approach: Accept `userId`, `teamId`, `type`, and `minutes`; validate both IDs and their referenced records; store the references and submitted activity details with server-computed points and an occurrence timestamp.
- Team management approach: Require a name, preserve the submitted name and mascot, and default members to an empty array when none are supplied.
- Leaderboard approach: Sum activity points by team, sort totals highest-first, and return each team name, total, and 1-based rank.
- Workout suggestions approach: Find the user by email and use their goal or recent activity pattern to select a matching workout. Include a reason for the first suggestion and return a deliberate 4xx response when the email has no matching user.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend` — checks model validation, defaults, and idempotent representative seeding. Baseline: 4 failed, 1 passed; missing required model fields account for the failures, while the seed contract passes.
- API command: `npm run test:api --prefix octofit-tracker/backend` — checks activity and team validation/create/list behavior, leaderboard ranking, and personalized workout suggestions. Baseline: 4 failed; invalid activity/team requests return 501 instead of 4xx validation responses, the leaderboard is empty, and the first suggestion does not match Mona's endurance activity.
- Frontend command: `npm test --prefix octofit-tracker/frontend` — checks API-backed content, the workout request, and accessible loading, empty, and error states on each route. Baseline: 15 failed; expected content/request behavior and route states are not yet satisfied.
- Backend build command: `npm run build --prefix octofit-tracker/backend` — checks backend TypeScript compilation. Not run in the current baseline.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend` — checks frontend TypeScript compilation and Vite production bundling. Not run in the current baseline.
