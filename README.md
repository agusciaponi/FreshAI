# fresh AI

Functional web prototype for a kitchen inventory and food-waste prevention app.

Open `index.html` in a browser, or run a local static server from the project folder:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`.

Demo account:

- Email: `alex@fresh.ai`
- Password: `FreshAi2026!`

The app includes login/signup, per-user recipe preferences, sample inventory data, expiry alerts, recipe suggestions, eco-score updates, receipt-scan simulation, shopping-list generation, and add/use/freeze item interactions.

The current visual direction is a refreshed premium grocery-tech redesign. `design-options.html` keeps the separate concept exploration page.

Recipe sources:

- TheMealDB is fetched live with its free educational test API key `1`.
- RecipeNLG is represented by a local RecipeNLG-compatible subset and supports importing a filtered `.csv` under 15 MB from the Recipes screen.
- Recipes are de-duplicated by normalized title before recommendations are ranked against inventory and user preferences.


[Fresh AI presentacion.pdf](https://github.com/user-attachments/files/28473859/Fresh.AI.presentacion.pdf)

