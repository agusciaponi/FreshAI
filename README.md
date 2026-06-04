# FreshAI

**A local-first kitchen inventory and food-waste prevention product.**

FreshAI helps users understand what food they already have, use groceries before they expire, generate recipe ideas from available ingredients, and measure the impact of reducing household food waste.

This document is an improved secondary README draft for presentation and review purposes. It is intended to complement the existing technical README, with additional emphasis on the Software Engineering process behind the project.

## Product Overview

FreshAI is a browser-based prototype for household food management. The application combines inventory tracking, expiry alerts, receipt scanning, recipe suggestions, shopping-list generation, and impact metrics into one local-first workflow.

The project is designed as a university Software Engineering final project. It demonstrates not only a functional prototype, but also the development process used to move from problem discovery to MVP validation, implementation, quality improvements, and final delivery.

## Problem And Solution

### Problem

Household food waste often happens because users lose visibility over what is already in their kitchen:

- Users forget what is stored in the fridge, freezer, pantry, or counter.
- Items silently pass their expiration date.
- Users do not always know what to cook with remaining ingredients.
- Shopping decisions are often made without checking what is already available.

### Solution

FreshAI proposes a proactive kitchen assistant that helps users:

- Track groceries by storage location.
- Receive expiry alerts before food is wasted.
- Scan receipts and transform purchased items into inventory data.
- Get recipe suggestions based on available and expiring ingredients.
- Build smarter shopping lists from recipe needs and existing inventory.
- Follow food-waste impact through EcoScore, rescued items, expired food, and trend metrics.

## Main Features

### Inventory

- Three main storage zones: `Fridge`, `Pantry & counter`, and `Freezer`.
- Detail views for groceries stored in each zone.
- Manual grocery entry with quantity amount and unit.
- Expiry-date selection with past dates blocked.
- Inventory actions for using, freezing, moving, or removing items.
- Quantity handling for unit-based and measured products.
- Compatible quantity merging for measurements such as `g <-> kg` and `ml <-> L`.

### Receipt Scanning

- Receipt image upload for PNG/JPG files up to 10 MB.
- Gemini-powered extraction of grocery items from receipt images.
- Loading state while the receipt is being processed.
- Structured output including item names, quantity, category, storage location, expiry estimate, and confidence score.
- Review step before scanned products are saved into inventory.
- Optional Ollama review to help reject non-food receipt lines and improve uncertain extraction results.

### Recipe Suggestions

- Local recipe catalog with ingredients, cuisine, diet/restriction metadata, tags, and instructions.
- Recommendation ranking based on preferences, inventory, missing ingredients, cuisine, and learned user behavior.
- Recipe detail modal with ingredients, missing items, and instructions.
- Hidden recipe support, with restoration available from Settings.
- Optional live recipe fetch from TheMealDB.
- RecipeNLG-compatible CSV import for additional recipes under the configured browser limit.

### Shopping List

- Manual shopping-item entry.
- Shopping-list generation from meal-plan needs.
- Ability to add missing recipe ingredients individually or in bulk.
- Bought/remove actions for shopping-list entries.
- Basic inventory-aware behavior so existing items can be marked as already available.

### Notifications

- Expiry notifications for food requiring attention.
- Dismissible notification stack.
- Notification badge for unread notifications.
- Support for success, info, warning, error, expiry, and expired-item messages.

### EcoScore And Impact

- EcoScore and food-waste impact metrics.
- Rescued item count and estimated saved kilograms.
- Expired food tracking.
- No-expiry streak.
- Weekly and monthly trend views.
- Empty-state handling when no real impact history exists yet.

### Personalization

- Per-user preferences for diet, cuisine, and restrictions.
- User-specific recommendation behavior stored locally.
- Lightweight taste events from actions such as recipe opens, inventory usage, and shopping-list additions.
- Local accounts and sessions stored in browser storage.

## Technical Overview

| Area | Implementation |
| --- | --- |
| Frontend | Plain HTML, CSS, and JavaScript. Main files: `index.html`, `styles.css`, `app.js`, `notification-system.js`. |
| State storage | Browser `localStorage` stores local accounts, session, inventory, preferences, shopping list, dismissed recipes, and taste events. |
| Server | Small Node.js server in `server.js` using built-in Node modules. It serves static files and exposes local API routes. |
| Gemini API | Used by the backend to process receipt images and return structured grocery inventory data. Requires `GEMINI_API_KEY` or `GOOGLE_API_KEY`. |
| Ollama | Optional local reviewer for receipt-cleanup and uncertain ingredient matching. Disabled by default. |
| Recipe data | Local recipe catalog in the frontend, optional TheMealDB fetch, and RecipeNLG-compatible CSV import. |
| Product/expiry data | Local food expiry reference data exists under `data/food-expiry-db.js` as product/category-oriented shelf-life reference material. |

The project is local-first: most user data remains in the browser. Gemini is only used when the receipt scanner sends an uploaded image to the backend API, which then calls Google's API using the server-side key.

## Agile Development Process

FreshAI was developed over five Agile sprints. The process combined Scrum-style sprint planning with Kanban visibility, feature branching, prototyping, manual validation, and iterative quality improvements.

| Sprint | Focus | Software Engineering Link |
| --- | --- | --- |
| Sprint 0 | Setup of the working system, GitHub repository, folder structure, Kanban board, branching strategy, and team workflow. | Project initialization, configuration management, version control foundations, team coordination, and communication protocols. |
| Sprint 1 | Discovery and backlog definition, Product Canvas, requirements, epics, and user stories. First clickable HTML/JS prototype to validate the concept direction. | Requirements engineering, stakeholder and problem analysis, backlog creation, user-centered planning, and early concept validation. |
| Sprint 2 | MVP and validation: first functional interface, notification system, and basic receipt/ticket scanner. Pull request architecture enforced for all merges. | Prototyping, iterative development, MVP validation, early usability testing, and peer-review process establishment. |
| Sprint 3 | Implementation and quality improvements: recipes, inventory logic, shopping-list generation, impact checking, visual design, and testing quality. Async notification render bug discovered and fixed. | Incremental implementation, integration, refactoring, quality assurance, and defect detection. |
| Sprint 4 | Final delivery: EcoScore, expiration notifications, receipt scanning with Gemini AI, add-groceries flow, recipe suggestions, expiration calendar, performance improvements, and final documentation. | Stabilization, delivery preparation, operational documentation, maintainability, and final validation. |

### Process Practices

- **Agile iteration:** features were developed progressively across sprints instead of being built in one large phase.
- **Kanban visibility:** the board provided visibility into backlog items, sprint goals, and progress.
- **GitHub workflow:** GitHub supported version control, feature branching, and code integration.
- **Prototype-first validation:** early UI and receipt-scanning flows were used to validate the product concept before final polish.
- **Testing and quality:** manual checks, bug fixing, and logic improvements were part of later sprint work.
- **Operations and maintenance:** run instructions, environment variables, API limitations, and known issues are documented for future maintainers.

## How To Run Locally

### Requirements

- Node.js `>=18`
- A modern browser
- Optional: Gemini API key for receipt scanning
- Optional: Ollama for local supervision/review

### Install

```bash
npm install
```

The project currently has no external runtime dependencies. Running `npm install` keeps the workflow consistent with standard Node.js projects and prepares the setup if dependencies are added in future work.

### Start

```bash
npm start
```

Then open:

```text
http://127.0.0.1:8787/
```

Development mode currently uses the same server command:

```bash
npm run dev
```

Do not rely on opening `index.html` directly for the complete app, because receipt scanning and ingredient-match supervision require the local API routes in `server.js`.

## Environment Variables

Create a local `.env` file in the project root if using Gemini or Ollama. Do not commit real API keys.

```env
PORT=8787

GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_CONFIDENCE_THRESHOLD=0.72
GEMINI_PRIMARY_MODEL=gemini-2.5-flash-lite
GEMINI_FLASH_LITE_MODEL=gemini-2.5-flash-lite
GEMINI_FLASH_MODEL=gemini-2.5-flash
GEMINI_PRO_MODEL=gemini-2.5-pro

OLLAMA_ENABLED=false
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.1:8b
OLLAMA_TIMEOUT_MS=8000
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | Local server port. Defaults to `8787`. |
| `GEMINI_API_KEY` | Only for receipt scan | Gemini key used by the backend receipt scanner. |
| `GOOGLE_API_KEY` | Alternative | Accepted as a fallback if `GEMINI_API_KEY` is not set. |
| `GEMINI_CONFIDENCE_THRESHOLD` | No | Confidence threshold for deciding whether to try the Pro fallback model. |
| `GEMINI_*_MODEL` | No | Model names used by the receipt-scanning flow. |
| `OLLAMA_ENABLED` | No | Enables or disables optional local Ollama review. |
| `OLLAMA_BASE_URL` | Only if Ollama enabled | Local Ollama server URL. |
| `OLLAMA_MODEL` | Only if Ollama enabled | Local Ollama model name. |
| `OLLAMA_TIMEOUT_MS` | No | Timeout for Ollama review requests. |

## Demo Account

A pre-loaded local demo account is available for convenience during testing and evaluation. This account exists in browser `localStorage` only and is not connected to any production system.

```text
Email:    alex@fresh.ai
Password: FreshAi2026!
```

Users can also create their own local accounts from the signup screen. All accounts are stored in the browser and are not sent to any external service.

## Project Structure

```text
.
|-- index.html                  # Main application markup
|-- app.js                      # App state, inventory, recipes, matching, UI logic
|-- styles.css                  # Main visual system and responsive layout
|-- notification-system.js      # Notification behavior
|-- notification-styles.css     # Notification styles
|-- server.js                   # Local static server and API routes
|-- package.json                # npm scripts and Node engine requirement
|-- data/
|   `-- food-expiry-db.js       # Local food/product expiry reference rules
|-- assets/                     # Design and product visuals
|-- design-options.html         # Separate visual design exploration page
|-- design-concepts.css         # Styles for design exploration
|-- Acceptance_criteria.xlsx    # User-story acceptance criteria
|-- KANBAN-BOARD.md             # Project planning link/notes
|-- NOTIFICATION_INTEGRATION.md # Notification implementation notes
`-- README.md                   # Existing technical README
```

## API Routes Summary

| Route | Method | Purpose | Requires |
| --- | --- | --- | --- |
| `/api/scan-receipt` | `POST` | Sends a receipt image to Gemini and returns structured grocery data. | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| `/api/ingredient-match` | `POST` | Uses optional Ollama review for uncertain inventory-to-recipe ingredient matches. | Ollama only if enabled |

### Receipt Scan Request Shape

```json
{
  "image": {
    "mimeType": "image/png",
    "data": "base64_image_data"
  },
  "language": "en"
}
```

### Ingredient Match Request Shape

```json
{
  "language": "en",
  "pairs": [
    {
      "recipeIngredient": "lettuce",
      "inventoryIngredient": "iceberg lettuce"
    }
  ]
}
```

## Data Storage And Privacy Notes

- User accounts, sessions, inventory, preferences, shopping list, dismissed recipes, and taste events are stored in browser `localStorage`.
- There is no production authentication system.
- There is no production database.
- Clearing browser storage resets local user data.
- Receipt images are sent from the frontend to the local Node server, then from the server to Gemini when receipt scanning is used.
- API keys should remain server-side in `.env`; they should not be placed in frontend code.
- Ollama, when enabled, runs locally and is used as an optional reviewer rather than the primary extraction system.

## Current Limitations

- This is a prototype, not a production deployment.
- Receipt scanning depends on Gemini API availability, API quota, model access, and image quality.
- Without a Gemini API key, the app can still run, but receipt scanning returns an error.
- Ollama supervision requires a separate local Ollama installation and a pulled model.
- The language setting is backend-aware for receipt and match flows, but full UI language switching is not yet implemented.
- Shopping-list quantities are simpler than the inventory quantity model.
- The local-first storage model is useful for a prototype but is not suitable for multi-device production sync.
- Product/expiry reference data is prototype-oriented and can be expanded or integrated more deeply in future versions.
- Several improvements listed under Possible Future Improvements, including automated tests, full accessibility coverage, and complete language switching, were intentionally scoped out. As a time-limited academic prototype, the priority was delivering a functional and well-documented product within the sprint constraints. These areas are acknowledged and would be addressed in a production iteration.

## Testing And Useful Manual Checks

Run syntax checks:

```bash
node --check app.js
node --check server.js
node --check notification-system.js
```

Suggested manual validation:

- Log in with the demo account.
- Add a grocery manually with quantity, unit, storage place, and expiry date.
- Use or move inventory items and confirm impact metrics update.
- Confirm expired/expiring notifications appear and can be dismissed.
- Open recipe details and add missing ingredients to the shopping list.
- Hide a recipe and restore it from Settings.
- Build the shopping list from meal-plan needs.
- Mark shopping items as bought and confirm inventory behavior.
- Test receipt scanning with a Gemini key configured.
- If Ollama is enabled, verify that disabled/unavailable Ollama does not break the main app flow.

## Team Workflow And Collaboration

FreshAI used a lightweight Agile ecosystem:

- **GitHub:** version control, repository structure, feature-branch workflow, and integration history.
- **Kanban board:** backlog visibility, sprint goals, and progress tracking.
- **Discord/WhatsApp:** day-to-day team communication, coordination, and quick decision-making.
- **README and documentation:** operational knowledge, run instructions, API notes, and project limitations.

The workflow reflects common Software Engineering practices: requirements discovery, sprint planning, prototyping, iterative implementation, quality improvement, and final documentation.

## Team Members And Roles

| Team member | Role |
| --- | --- |
| Mikel Carbonés | Scrum Master |
| Alvaro Garcia | UX Designer |
| Nicolas Rodrigues Kramer | Innovation Research |
| Agustina Ciaponi | Computer Vision |
| Clara Oberle | Product Designer |
| Alex Jarne | Tech Lead |
| Bet Jara | Quality Assurance |

## Final Presentation

Final presentation link: **[Fresh AI presentacion.pdf](https://github.com/user-attachments/files/28475343/Fresh.AI.presentacion.pdf)**

## Possible Future Improvements

- Add a production-ready authentication and database layer.
- Add multi-device sync for inventory and preferences.
- Expand the product/expiry database and connect it more deeply to receipt and manual-entry flows.
- Add automated tests for inventory logic, receipt normalization, recipe ranking, and API routes.
- Improve accessibility testing and keyboard navigation coverage.
- Add a fuller language-switching system for the complete UI.
- Add deployment documentation for a hosted demo environment.
- Add clearer offline/demo fallback behavior for receipt scanning when no Gemini key is configured.
- Improve observability with structured logs for API errors and receipt-scan failures.
- Add import/export options for local user data.
