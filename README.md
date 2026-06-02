# FreshAI

FreshAI is a local-first kitchen inventory and food-waste prevention web prototype. It helps users track groceries by storage location, scan receipts into inventory, get expiry alerts, discover personalized recipe recommendations, and build shopping lists from what they already have.

The app is a static frontend served by a small Node.js server. Most account data is stored in the browser with `localStorage`; the server is used for local static hosting plus Gemini/Ollama helper endpoints.

## Main Features

### Inventory

- Three animated inventory zones: `Fridge`, `Pantry & counter`, and `Freezer`.
- Clicking a zone opens a cleaner detail view for the groceries stored there.
- Leaving Inventory and coming back resets the view to the three-zone overview.
- Manual grocery entry with structured quantities: amount plus unit.
- Quantity units include pieces, packs, bags, boxes, bottles, cans, jars, cartons, cups, bunches, slices, cloves, heads, loaves, grams, kilograms, milliliters, and liters.
- Quantity steppers adapt to the unit: whole units for count/package items, `0.1` for kg/L, and `50` for g/ml.
- Compatible quantity merging is supported for `g <-> kg` and `ml <-> L`.
- Custom expiry dates cannot be selected in the past.
- Inventory actions include using items, freezing items, moving items to the fridge, and removing expired items.
- When an item has more than one unit or uses measured quantities, the user is asked how much to use or move.
- Using food before it expires updates the Impact section; removing fresh food does not count as expired waste.

### Receipt Scanning

- Receipt scan accepts PNG/JPG images up to 10 MB.
- A loading overlay is shown while Gemini is reading and checking the receipt.
- Gemini extracts grocery items from the receipt image.
- The scanner asks Gemini for:
  - English and Spanish item names.
  - App-language item name.
  - Quantity text and inferred unit count.
  - Food category.
  - Best storage location.
  - Approximate expiry days.
  - Confidence score.
- The default model path uses Gemini Flash/Flash-Lite first.
- If confidence is below the configured threshold, the server can try the configured Gemini Pro model.
- Optional Ollama supervision can review the Gemini result, remove non-food receipt lines, and adjust storage/expiry guesses.
- Users review detected items before saving them, with editable name, quantity, storage, and expiry date fields.
- Receipt expiry dates cannot be set in the past.

### Ingredient Matching

- Recipe matching uses bilingual normalization and alias matching so near-equivalent ingredients can match across wording differences.
- Examples handled by the matcher include cases like Spanish ingredient names, plural/singular variants, and more specific inventory names such as iceberg lettuce matching lettuce.
- Optional Ollama supervision can review uncertain inventory-to-recipe matches and substitutions.

### Recipes

- The local recipe catalog contains 262 recipes with ingredients, cuisine, diet/restriction metadata, tags, and cooking instructions.
- Recommendations show the 10 recipes that best fit the current user.
- Ranking considers:
  - User settings and dietary preferences.
  - Available inventory ingredients.
  - Missing ingredient count.
  - Recipe cuisine/tags.
  - Learned taste signals from user behavior.
- Users can open recipe details to see ingredients, missing items, and cooking instructions.
- Missing ingredients can be added to the shopping list individually or all at once.
- Users can hide recipes they are not interested in.
- Hidden recipes can be restored from Settings.
- The app can also fetch additional recipes from TheMealDB and import a RecipeNLG-compatible CSV under 15 MB.

### Personalization

- Settings preferences affect recipe ranking.
- The app also stores lightweight taste events in local user state, such as opened recipes, recipe ingredients added to the shopping list, and inventory usage.
- These events help future recommendations favor the user's apparent cuisines, ingredients, effort level, and cooking time preferences.
- Dismissed recipes are excluded from recommendations until restored.

### Shopping List

- Users can add shopping items manually.
- The shopping list can be built from meal plan needs.
- Missing recipe ingredients can be added one by one or in bulk.
- Shopping entries can be marked as bought or removed.

### Notifications And Impact

- Expiry notifications flag food that needs attention.
- Notifications can be cleared individually or all at once.
- Impact metrics start from real user activity, not demo data.
- Impact tracks food saved in kg, rescued item count, expired food, eco-score, no-expiry streak, and weekly/monthly trends.
- Empty Impact history shows a clear empty state until the user has real activity.

## Run Locally

Requirements:

- Node.js `>=18`
- A modern browser
- Optional: Gemini API key for receipt scanning
- Optional: Ollama for local review/supervision

Install dependencies:

```bash
npm install
```

The project currently has no external npm dependencies, but running install is safe and keeps the workflow standard.

Start the local server:

```bash
npm start
```

Then open:

```text
http://127.0.0.1:8787/
```

You can also run:

```bash
npm run dev
```

Do not rely on opening `index.html` directly for the full app. Receipt scanning and ingredient match supervision use local API routes from `server.js`.

## Demo Account

```text
Email: alex@fresh.ai
Password: FreshAi2026!
```

You can also create a new local account from the signup screen. Accounts are stored in browser `localStorage`.

## Environment Variables

Create a `.env` file in the project root when using Gemini or Ollama. Use placeholders in committed docs and shared examples.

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

Notes:

- `GEMINI_API_KEY` is required only for receipt scanning.
- `GOOGLE_API_KEY` is also accepted as a fallback if `GEMINI_API_KEY` is not set.
- If no Gemini key is configured, the app still runs, but receipt scanning returns a server error.
- Ollama is optional. If it is disabled or unavailable, the app falls back to deterministic matching and Gemini-only receipt extraction.
- Keep real API keys out of documentation, screenshots, and public commits.

## Optional Ollama Setup

Install and run Ollama separately, then pull a local model:

```bash
ollama pull llama3.1:8b
ollama serve
```

Enable it in `.env`:

```env
OLLAMA_ENABLED=true
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.1:8b
```

Ollama is used as a reviewer, not as the primary source of truth. It can help reject non-food receipt lines and review fuzzy ingredient matches.

## Recipe Sources

- TheMealDB is fetched live with its free educational test API key `1`.
- RecipeNLG is represented by a local RecipeNLG-compatible subset and supports importing a filtered `.csv` under 15 MB from the Recipes screen.
- Recipes are de-duplicated by normalized title before recommendations are ranked against inventory and user preferences.

## Project Structure

```text
.
|-- index.html                  # Main app markup
|-- app.js                      # App state, inventory, recipes, matching, UI logic
|-- styles.css                  # Main visual system and responsive layout
|-- notification-system.js      # Notification behavior
|-- notification-styles.css     # Notification styling
|-- server.js                   # Local static server and API routes
|-- data/
|   `-- food-expiry-db.js       # Local food expiry reference rules
|-- assets/                     # Design and product visuals
|-- design-options.html         # Separate design exploration page
|-- design-concepts.css         # Styles for design exploration
|-- KANBAN-BOARD.md             # Project planning notes
`-- NOTIFICATION_INTEGRATION.md # Notification implementation notes
```

## API Routes

### `POST /api/scan-receipt`

Scans a receipt image with Gemini.

Expected body:

```json
{
  "image": {
    "mimeType": "image/png",
    "data": "base64_image_data"
  },
  "language": "en"
}
```

`language` can be `en` or `es`. The server still returns both `nameEn` and `nameEs` for each item.

### `POST /api/ingredient-match`

Reviews uncertain ingredient matches with Ollama when enabled.

Expected body:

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

If Ollama is disabled, the endpoint returns a disabled result and the frontend keeps using deterministic matching.

## Data Storage

- User accounts, inventory, settings, shopping list, dismissed recipes, and taste events are stored in browser `localStorage`.
- There is no production database.
- Clearing browser storage resets local app data.
- The server does not persist user data.

## Current Limitations

- Receipt scanning depends on Gemini availability, API quota, and image quality.
- Gemini free-tier keys may be enough for demos and testing, but quota and model availability can change.
- Gemini Pro fallback only works when the configured key has access to that model.
- Ollama supervision requires a local Ollama installation and a pulled model.
- The language setting is backend-aware for receipt and match flows, but the full UI language switch is expected to be wired separately.
- Shopping-list quantities are still simpler than inventory quantities.
- This is a prototype, not a production auth, database, or deployment setup.

## Useful Checks

Run JavaScript syntax checks:

```bash
node --check app.js
node --check server.js
node --check notification-system.js
```

Start the app and test the main flows:

```bash
npm start
```

Then verify login, inventory add/use/move, recipe details, shopping-list additions, dismissed recipe restore, notifications, and receipt scanning if a Gemini key is configured.

## Presentation

[Fresh AI presentacion.pdf](https://github.com/user-attachments/files/28475343/Fresh.AI.presentacion.pdf)
