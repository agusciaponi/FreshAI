const DEMO_USER = {
  name: "Alex",
  email: "alex@fresh.ai",
  password: "FreshAi2026!",
  preferences: {
    language: "en",
    diet: ["vegetarian", "quick"],
    cuisine: ["mediterranean", "asian"],
    restriction: []
  }
};

const USER_KEY = "fresh-ai-users";
const SESSION_KEY = "fresh-ai-current-user";
const THEMEALDB_BASE = "https://www.themealdb.com/api/json/v1/1";
const DEFAULT_PREFERENCES = {
  language: "en",
  diet: [],
  cuisine: [],
  restriction: []
};
const STORAGE_PLACES = ["Fridge", "Pantry", "Counter", "Freezer"];
const SHOPPING_CATEGORIES = ["Produce", "Dairy", "Pantry", "Protein", "Frozen", "Other"];
const SHOPPING_STATUSES = ["need", "have", "bought"];
const DEFAULT_ITEM_COLOR = "#1f8a5b";
const URGENT_ITEM_COLOR = "#ee6d58";
const RECIPE_RECOMMENDATION_LIMIT = 10;
const TASTE_EVENT_LIMIT = 250;

const LANGUAGE_OPTIONS = ["en", "es"];
const I18N = {
  en: {
    "app.title": "fresh AI",
    "language.en": "English",
    "language.es": "Spanish",
    "preference.vegan": "Vegan only",
    "preference.vegetarian": "Vegetarian",
    "preference.high-protein": "High protein",
    "preference.gluten-free": "Gluten-free",
    "preference.low-cost": "Low cost",
    "preference.quick": "Quick meals",
    "preference.batch-cook": "Batch cook",
    "preference.fish": "Fish",
    "preference.imported": "Imported",
    "preference.meal": "Meal",
    "preference.one-pan": "One pan",
    "preference.tray-bake": "Tray bake",
    "preference.dairy-free": "Dairy-free",
    "preference.nut-free": "Nut-free",
    "preference.mediterranean": "Mediterranean",
    "preference.asian": "Asian",
    "preference.italian": "Italian",
    "preference.mexican": "Mexican",
    "preference.indian": "Indian",
    "preference.american": "American",
    "brand.subtitle": "Kitchen waste prevention",
    "auth.eyebrow": "Kitchen intelligence",
    "auth.title": "Run your kitchen from what you already have.",
    "auth.copy": "Track groceries, prevent expiry waste, build meal plans, and create smart shopping lists from one clean dashboard.",
    "auth.ecoTarget": "eco-score target",
    "auth.sampleSaved": "sample food saved",
    "auth.consumerAccess": "consumer access",
    "auth.accountAccess": "Account access",
    "auth.mode": "Authentication mode",
    "auth.login": "Log in",
    "auth.signup": "Sign up",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Name",
    "auth.useDemo": "Use demo account",
    "auth.createAccount": "Create account",
    "auth.demoNote": "Demo user: alex@fresh.ai / FreshAi2026!",
    "auth.placeholderName": "Your name",
    "auth.placeholderEmail": "you@example.com",
    "auth.placeholderPassword": "Minimum 8 characters",
    "auth.receiptToRecipe": "Receipt to recipe",
    "auth.personalize": "Personalize recipe recommendations",
    "auth.personalizeCopy": "Choose what fresh AI should prioritize. You can change this later in Settings.",
    "nav.primary": "Primary navigation",
    "view.dashboard": "Dashboard",
    "view.inventory": "Inventory",
    "view.recipes": "Recipes",
    "view.shoppingList": "Shopping list",
    "view.impact": "Impact",
    "view.settings": "Settings",
    "top.sharedKitchen": "Shared kitchen",
    "top.notifications": "Notifications",
    "top.logout": "Log out",
    "notification.close": "Close notification",
    "notification.clearAll": "Clear all",
    "notification.itemFallback": "Item",
    "dashboard.today": "Today",
    "dashboard.heroTitle": "Use what expires first.",
    "dashboard.heroCopy": "The dashboard prioritizes food that needs attention, then turns it into meals and a smart shopping list.",
    "dashboard.scanReceipt": "Scan receipt",
    "dashboard.scanning": "Scanning...",
    "dashboard.generatePlan": "Generate meal plan",
    "metric.tracked": "Tracked items",
    "metric.aria": "Kitchen metrics",
    "metric.expiring": "Expiring soon",
    "metric.streak": "No-expiry streak",
    "metric.eco": "Eco-score",
    "section.priority": "Priority",
    "section.useFirst": "Use-first inventory",
    "section.synced": "Synced",
    "section.expiryControl": "Expiry control",
    "section.alerts": "Alerts",
    "section.aiPlan": "AI plan",
    "section.thisWeek": "This week",
    "section.manualEntry": "Manual entry",
    "section.addGrocery": "Add grocery",
    "form.item": "Item",
    "form.where": "Where",
    "form.quantity": "Quantity",
    "form.quantityUnit": "Quantity unit",
    "form.expiryDate": "Expiry date",
    "form.pickDate": "Pick a date",
    "form.addItem": "Add item",
    "form.category": "Category",
    "form.language": "Language",
    "form.amount": "Amount",
    "form.name": "Name",
    "inventory.allGroceries": "All groceries",
    "inventory.searchPlaceholder": "Search inventory",
    "recipes.eyebrow": "Personalized AI",
    "recipes.title": "Recipes from your kitchen",
    "recipes.preferenceSummaryDefault": "Recommendations use your saved preferences and available ingredients.",
    "recipes.sourceSummaryDefault": "Showing your best recipe matches.",
    "recipes.preferenceMatching": "Matching: {parts}",
    "recipes.preferenceEmpty": "No preferences selected yet. Showing balanced recommendations.",
    "recipes.sourceCount": "Showing {count} recipe that best matches your settings, kitchen, and recent choices.",
    "recipes.sourceCount_plural": "Showing {count} recipes that best match your settings, kitchen, and recent choices.",
    "shopping.eyebrow": "Smart shopping",
    "shopping.addItem": "Add item",
    "shopping.copy": "Build a list without rebuying what is already in your pantry or fridge.",
    "shopping.mealPlanning": "Meal planning",
    "shopping.neededThisWeek": "Needed this week",
    "shopping.generatedCopy": "Generated from the meal plan and checked against inventory.",
    "shopping.buildFromMealPlan": "Build from meal plan",
    "shopping.addToList": "Add to shopping list",
    "impact.metrics": "Metrics",
    "impact.title": "Waste reduction impact",
    "impact.foodSaved": "Food saved",
    "impact.itemsRescued": "items rescued",
    "impact.itemsExpired": "Items expired",
    "impact.weekly": "Weekly",
    "impact.monthly": "Monthly",
    "impact.last4Weeks": "Last 4 weeks",
    "impact.last6Months": "Last 6 months",
    "settings.appEyebrow": "App settings",
    "settings.eyebrow": "Personalization",
    "settings.title": "Recipe preferences",
    "settings.copy": "These settings are saved per user and drive recipe ranking, filtering, and meal planning.",
    "settings.languageLegend": "App language",
    "settings.languageCopy": "This language is used for the interface, receipt scanning, and ingredient review.",
    "settings.languageSave": "Save language",
    "settings.dietLegend": "Diet and nutrition",
    "settings.cuisineLegend": "Cuisine preferences",
    "settings.restrictionsLegend": "Restrictions",
    "settings.save": "Save preferences",
    "settings.tasteControls": "Taste controls",
    "settings.dismissedTitle": "Dismissed recipes",
    "settings.dismissedCopy": "Restore recipes hidden from recommendations if they were dismissed by mistake.",
    "modal.closeRecipeDetails": "Close recipe details",
    "modal.closeReceiptReview": "Close receipt review",
    "receipt.loadingAria": "Receipt scan in progress",
    "receipt.loadingEyebrow": "Gemini scan",
    "receipt.loadingTitle": "Reading your receipt",
    "receipt.loadingDefault": "Extracting groceries, quantities, storage, and expiry dates.",
    "receipt.loadingPreparing": "Preparing the receipt image.",
    "receipt.loadingReading": "Gemini is reading the receipt.",
    "receipt.loadingChecking": "Checking the detected grocery items.",
    "receipt.reviewEyebrow": "Receipt scan",
    "receipt.reviewTitle": "Review scanned groceries",
    "receipt.reviewCopy": "Confirm only the food items you want to add. Edit names, quantities, storage, or expiry dates before saving.",
    "receipt.add": "Add",
    "receipt.remove": "Remove",
    "receipt.detected": "Detected",
    "receipt.discard": "Discard",
    "receipt.addSelected": "Add selected items",
    "receipt.needsReview": "Needs review",
    "receipt.confidence": "{percent}% confidence",
    "receipt.noItemsReview": "No receipt items to review.",
    "receipt.model": "Model: {model}",
    "receipt.proFallbackUsed": "Pro fallback used",
    "receipt.ollamaReviewed": "Ollama reviewed",
    "recipe.time": "Time",
    "recipe.servings": "Servings",
    "recipe.kitchenMatch": "Kitchen match",
    "recipe.ingredients": "Ingredients",
    "recipe.instructions": "Cooking instructions",
    "recipe.add": "Add",
    "recipe.notInterested": "Not interested",
    "recipe.viewDetails": "View details",
    "recipe.hide": "Hide",
    "recipe.restore": "Restore",
    "recipe.uses": "Uses",
    "recipe.hiddenFallback": "This recipe is currently hidden from recommendations.",
    "recipe.hiddenTag": "Hidden",
    "recipe.allCovered": "All ingredients covered",
    "recipe.alreadyListed": "Missing ingredients are already on list",
    "recipe.noIngredients": "No ingredients listed",
    "recipe.noMatches": "No recipes match these preferences yet. Try relaxing one restriction in Settings.",
    "recipe.noDismissed": "No dismissed recipes yet.",
    "recipe.listUnavailable": "Ingredient list unavailable",
    "recipe.readyCoverage": "{ready}/{total} ready",
    "recipe.addMissing": "Add {count} missing ingredient",
    "recipe.addMissing_plural": "Add {count} missing ingredients",
    "recipe.titleFromIngredients": "{ingredients} recipe",
    "recipe.bodyFromIngredients": "A recipe built around {ingredients}.",
    "recipe.detailEyebrow": "{cuisine} recipe",
    "recipe.reasonExpiring": "Uses {name} before it expires.",
    "recipe.reasonIngredient": "Personal match: you often choose {name}.",
    "recipe.reasonCuisine": "Personal match: recent {cuisine} choices.",
    "recipe.reasonMissing": "Personal match: {count} missing ingredient.",
    "recipe.reasonMissing_plural": "Personal match: {count} missing ingredients.",
    "recipe.reasonKitchenReady": "{ready}/{total} ingredient already in your kitchen.",
    "recipe.reasonKitchenReady_plural": "{ready}/{total} ingredients already in your kitchen.",
    "recipe.reasonBalanced": "Balanced match for your settings.",
    "status.ready": "Ready",
    "status.listed": "On list",
    "status.missing": "Missing",
    "shopping.status.have": "Already have",
    "shopping.status.bought": "Bought",
    "shopping.status.need": "Need to buy",
    "shopping.sourceManual": "Manual",
    "shopping.sourceAlreadyInventory": "Already in inventory",
    "shopping.markBought": "Mark bought",
    "shopping.remove": "Remove",
    "shopping.empty": "Your shopping list is empty. Build it from the meal plan or add an item manually.",
    "shopping.phoneEmpty": "No shopping items yet.",
    "storage.fridge": "Fridge",
    "storage.pantry": "Pantry",
    "storage.counter": "Counter",
    "storage.freezer": "Freezer",
    "storage.pantryCounter": "Pantry & counter",
    "storage.fridgeSubtitle": "Fresh and chilled",
    "storage.pantryCounterSubtitle": "Dry goods and room-temperature food",
    "storage.freezerSubtitle": "Frozen for later",
    "storage.open": "Open",
    "storage.opening": "Opening",
    "storage.back": "Back to inventory",
    "storage.clearSearch": "Clear search",
    "storage.allLocations": "All storage locations",
    "storage.searchEyebrow": "Inventory search",
    "storage.searchCopy": "Showing every item that matches \"{query}\" across fridge, pantry, counter, and freezer.",
    "storage.noSearchMatch": "No inventory items match \"{query}\".",
    "storage.total": "Total",
    "storage.locations": "Locations",
    "storage.urgent": "Urgent",
    "storage.needAttention": "Need attention",
    "storage.expired": "Expired",
    "storage.stable": "Stable",
    "storage.itemsInside": "{count} item inside",
    "storage.itemsInside_plural": "{count} items inside",
    "storage.itemsCount": "{count} item",
    "storage.itemsCount_plural": "{count} items",
    "storage.matchesCount": "{count} match",
    "storage.matchesCount_plural": "{count} matches",
    "storage.searchSummary": "Search summary",
    "storage.storageSummary": "Storage summary",
    "storage.matchingQuery": " matching \"{query}\"",
    "storage.noItemsHere": "No items here.",
    "storage.noMatchingItemsHere": "No matching items here.",
    "storage.noPlaceItems": "No {place} items.",
    "storage.noMatchingPlaceItems": "No matching {place} items.",
    "storage.use": "Use",
    "storage.freeze": "Freeze",
    "storage.moveFridge": "Move to fridge",
    "storage.remove": "Remove",
    "storage.urgentCount": "{count} urgent",
    "category.produce": "Produce",
    "category.dairy": "Dairy",
    "category.pantry": "Pantry",
    "category.protein": "Protein",
    "category.frozen": "Frozen",
    "category.other": "Other",
    "days.today": "Today",
    "days.expired": "Expired",
    "days.day": "{count} day",
    "days.day_plural": "{count} days",
    "days.left": "{count} day left",
    "days.left_plural": "{count} days left",
    "days.expiredAgo": "Expired {count} day ago",
    "days.expiredAgo_plural": "Expired {count} days ago",
    "days.expiredAgoLower": "expired {count} day ago",
    "days.expiredAgoLower_plural": "expired {count} days ago",
    "days.expiresToday": "expires today",
    "days.noExpiryYet": "No expiry yet",
    "days.expiredToday": "Expired today",
    "days.dayClean": "day clean",
    "days.daysClean": "days clean",
    "days.noExpiryRecorded": "No expiry recorded yet",
    "days.streakReset": "Item expired today - streak reset",
    "days.sinceLast": "day since last expiry",
    "days.sinceLast_plural": "days since last expiry",
    "empty.noInventory": "No items currently in the inventory",
    "empty.noAlerts": "No urgent expiry alerts.",
    "empty.ecoHistory": "No eco-score data yet. Scores are recorded daily as you use the app.",
    "alert.expiredTitle": "{name} has expired",
    "alert.needsPlan": "{name} needs a plan",
    "alert.expiredCopy": "You were too late to save it",
    "alert.todayCopy": "Use it today or freeze it!",
    "alert.planCopy": "Plan it into a recipe before it is forgotten.",
    "phone.summary": "{count} item needs attention this week.",
    "phone.summary_plural": "{count} items need attention this week.",
    "toast.prefsSaved": "Preferences saved. Recommendations updated.",
    "toast.languageSaved": "Language updated.",
    "toast.emailWrong": "Email or password is incorrect.",
    "toast.signupInvalid": "Enter a name, a valid email, and a password with at least 8 characters.",
    "toast.accountExists": "An account already exists for this email.",
    "toast.itemNameRequired": "Enter an item name before adding it.",
    "toast.quantityRequired": "Enter an amount greater than zero.",
    "toast.expiryRequired": "Pick an expiry date before adding the item.",
    "toast.expiryPast": "Expiry date cannot be in the past.",
    "toast.itemAdded": "{name} added to inventory.",
    "toast.shoppingNameRequired": "Enter an item name before adding it to the list.",
    "toast.shoppingQuantityRequired": "Enter a shopping quantity greater than zero.",
    "toast.shoppingAdded": "{name} added to shopping list.",
    "toast.shoppingExists": "{name} is already in your inventory.",
    "toast.shoppingRebuilt": "Shopping list rebuilt from meal plan and inventory.",
    "toast.shoppingRemoved": "{name} removed from shopping list.",
    "toast.markedBoughtExists": "{name} marked bought. It was already in your inventory.",
    "toast.markedBoughtAdded": "{name} marked bought and added to inventory.",
    "toast.noMissingIngredients": "No missing ingredients to add for this recipe.",
    "toast.ingredientAdded": "{name} added to the shopping list.",
    "toast.ingredientsAdded": "{count} ingredient added to the shopping list.",
    "toast.ingredientsAdded_plural": "{count} ingredients added to the shopping list.",
    "toast.recipeHidden": "{name} hidden from future recommendations.",
    "toast.recipeRestored": "{name} restored to recommendations.",
    "toast.recipeStatusFetch": "Fetching TheMealDB recipes...",
    "toast.mealDbSynced": "TheMealDB synced {count} recipe. Duplicates removed across sources.",
    "toast.mealDbSynced_plural": "TheMealDB synced {count} recipes. Duplicates removed across sources.",
    "toast.mealDbFailedStatus": "TheMealDB fetch failed. Local RecipeNLG recipes are still available.",
    "toast.mealDbFetchFailed": "Could not fetch TheMealDB. Check connection and try again.",
    "toast.mealGenerated": "Meal plan generated from your preferences and expiring ingredients.",
    "toast.recipeNlgTooLarge": "RecipeNLG import skipped: use a smaller filtered CSV.",
    "toast.recipeNlgImported": "Imported {count} RecipeNLG row. Duplicates removed by title.",
    "toast.recipeNlgImported_plural": "Imported {count} RecipeNLG rows. Duplicates removed by title.",
    "toast.receiptUnavailable": "Receipt upload is not available right now.",
    "toast.receiptScanned": "Receipt scanned. New groceries were added.",
    "toast.receiptFileType": "Please select a JPG or PNG receipt image.",
    "toast.receiptTooLarge": "Receipt image is too large. Use an image under 10 MB.",
    "toast.receiptGeminiFailed": "Gemini receipt scan failed.",
    "toast.receiptNoFood": "Gemini could not extract food items. Try a clearer receipt photo.",
    "toast.receiptNoReviewable": "Gemini could not extract reviewable food items. Try a clearer receipt photo.",
    "toast.receiptReviewUnavailable": "Receipt review is not available right now.",
    "toast.receiptReviewPrompt": "Review {count} scanned item before adding.",
    "toast.receiptReviewPrompt_plural": "Review {count} scanned items before adding.",
    "toast.receiptOllamaRemoved": "Ollama reviewed the receipt and removed {count} non-food item.",
    "toast.receiptOllamaRemoved_plural": "Ollama reviewed the receipt and removed {count} non-food items.",
    "toast.receiptFallbackFailed": "Gemini Pro fallback failed, so the app used {model}.",
    "toast.receiptFailed": "Receipt scan failed: {message}",
    "toast.receiptItemNameRequired": "Every selected receipt item needs a name.",
    "toast.receiptExpiryPast": "Receipt item expiry dates cannot be in the past.",
    "toast.receiptSelectOne": "Select at least one receipt item to add.",
    "toast.receiptAdded": "{count} reviewed item added to inventory.",
    "toast.receiptAdded_plural": "{count} reviewed items added to inventory.",
    "toast.alreadyKitchen": "{name} is already in your kitchen.",
    "toast.alreadyShopping": "{name} is already on your shopping list.",
    "toast.onlyHave": "You only have {quantity}.",
    "toast.usedImpact": "{name} used ({quantity}). Impact updated.",
    "toast.discardedExpired": "{name} discarded (already expired).",
    "toast.alreadyFreezer": "{name} is already in the freezer.",
    "toast.alreadyFridge": "{name} is already in the fridge.",
    "toast.movedFreezer": "{name} moved to freezer ({quantity}).",
    "toast.movedFridge": "{name} moved to fridge ({quantity}).",
    "toast.markedExpired": "{name} marked expired ({quantity}).",
    "toast.removedInventory": "{name} removed from the inventory ({quantity}).",
    "prompt.quantityAction": "Quantity to {action} (available: {available})",
    "action.use": "use",
    "action.freeze": "freeze",
    "action.moveFridge": "move to the fridge",
    "validation.quantityPositive": "Enter a quantity greater than zero.",
    "validation.quantityMin": "Enter at least {amount} {unit}.",
    "validation.quantityWhole": "Use a whole number for {unit}.",
    "meal.defaultMon": "Uses yogurt and bread",
    "meal.defaultTue": "Uses cooked rice",
    "meal.defaultWed": "Freezer safe",
    "meal.matchNote": "{cuisine} match for your preferences"
  },
  es: {
    "app.title": "fresh AI",
    "language.en": "Inglés",
    "language.es": "Español",
    "preference.vegan": "Solo vegano",
    "preference.vegetarian": "Vegetariano",
    "preference.high-protein": "Alto en proteína",
    "preference.gluten-free": "Sin gluten",
    "preference.low-cost": "Bajo coste",
    "preference.quick": "Comidas rápidas",
    "preference.batch-cook": "Cocina por lotes",
    "preference.fish": "Pescado",
    "preference.imported": "Importada",
    "preference.meal": "Comida",
    "preference.one-pan": "Una sartén",
    "preference.tray-bake": "Bandeja al horno",
    "preference.dairy-free": "Sin lácteos",
    "preference.nut-free": "Sin frutos secos",
    "preference.mediterranean": "Mediterránea",
    "preference.asian": "Asiática",
    "preference.italian": "Italiana",
    "preference.mexican": "Mexicana",
    "preference.indian": "India",
    "preference.american": "Americana",
    "brand.subtitle": "Prevención de desperdicio en cocina",
    "auth.eyebrow": "Inteligencia de cocina",
    "auth.title": "Gestiona tu cocina con lo que ya tienes.",
    "auth.copy": "Controla tus alimentos, evita desperdicio por caducidad, crea planes de comida y listas de compra inteligentes desde un panel limpio.",
    "auth.ecoTarget": "objetivo eco-score",
    "auth.sampleSaved": "comida ahorrada de ejemplo",
    "auth.consumerAccess": "acceso gratuito",
    "auth.accountAccess": "Acceso a la cuenta",
    "auth.mode": "Modo de autenticación",
    "auth.login": "Iniciar sesión",
    "auth.signup": "Registrarse",
    "auth.email": "Email",
    "auth.password": "Contraseña",
    "auth.name": "Nombre",
    "auth.useDemo": "Usar cuenta demo",
    "auth.createAccount": "Crear cuenta",
    "auth.demoNote": "Usuario demo: alex@fresh.ai / FreshAi2026!",
    "auth.placeholderName": "Tu nombre",
    "auth.placeholderEmail": "tu@email.com",
    "auth.placeholderPassword": "Mínimo 8 caracteres",
    "auth.receiptToRecipe": "Ticket a receta",
    "auth.personalize": "Personaliza recomendaciones de recetas",
    "auth.personalizeCopy": "Elige qué debe priorizar fresh AI. Puedes cambiarlo luego en Ajustes.",
    "nav.primary": "Navegación principal",
    "view.dashboard": "Panel",
    "view.inventory": "Inventario",
    "view.recipes": "Recetas",
    "view.shoppingList": "Lista de compra",
    "view.impact": "Impacto",
    "view.settings": "Ajustes",
    "top.sharedKitchen": "Cocina compartida",
    "top.notifications": "Notificaciones",
    "top.logout": "Cerrar sesión",
    "notification.close": "Cerrar notificación",
    "notification.clearAll": "Limpiar todo",
    "notification.itemFallback": "Item",
    "dashboard.today": "Hoy",
    "dashboard.heroTitle": "Usa primero lo que caduca antes.",
    "dashboard.heroCopy": "El panel prioriza los alimentos que necesitan atención y los convierte en comidas y una lista de compra inteligente.",
    "dashboard.scanReceipt": "Escanear ticket",
    "dashboard.scanning": "Escaneando...",
    "dashboard.generatePlan": "Generar plan de comidas",
    "metric.tracked": "Items registrados",
    "metric.aria": "Métricas de cocina",
    "metric.expiring": "Caducan pronto",
    "metric.streak": "Racha sin caducar",
    "metric.eco": "Eco-score",
    "section.priority": "Prioridad",
    "section.useFirst": "Inventario a usar primero",
    "section.synced": "Sincronizado",
    "section.expiryControl": "Control de caducidad",
    "section.alerts": "Alertas",
    "section.aiPlan": "Plan IA",
    "section.thisWeek": "Esta semana",
    "section.manualEntry": "Entrada manual",
    "section.addGrocery": "Añadir alimento",
    "form.item": "Item",
    "form.where": "Dónde",
    "form.quantity": "Cantidad",
    "form.quantityUnit": "Unidad de cantidad",
    "form.expiryDate": "Fecha de caducidad",
    "form.pickDate": "Elige fecha",
    "form.addItem": "Añadir item",
    "form.category": "Categoría",
    "form.language": "Idioma",
    "form.amount": "Cantidad",
    "form.name": "Nombre",
    "inventory.allGroceries": "Todos los alimentos",
    "inventory.searchPlaceholder": "Buscar en inventario",
    "recipes.eyebrow": "IA personalizada",
    "recipes.title": "Recetas con tu cocina",
    "recipes.preferenceSummaryDefault": "Las recomendaciones usan tus preferencias guardadas y tus ingredientes disponibles.",
    "recipes.sourceSummaryDefault": "Mostrando tus mejores recetas.",
    "recipes.preferenceMatching": "Coincidencias: {parts}",
    "recipes.preferenceEmpty": "Sin preferencias seleccionadas. Mostrando recomendaciones equilibradas.",
    "recipes.sourceCount": "Mostrando {count} receta que mejor encaja con tus ajustes, cocina y elecciones recientes.",
    "recipes.sourceCount_plural": "Mostrando {count} recetas que mejor encajan con tus ajustes, cocina y elecciones recientes.",
    "shopping.eyebrow": "Compra inteligente",
    "shopping.addItem": "Añadir item",
    "shopping.copy": "Construye una lista sin recomprar lo que ya tienes en despensa o nevera.",
    "shopping.mealPlanning": "Planificación de comidas",
    "shopping.neededThisWeek": "Necesario esta semana",
    "shopping.generatedCopy": "Generado desde el plan de comidas y comprobado contra el inventario.",
    "shopping.buildFromMealPlan": "Crear desde plan",
    "shopping.addToList": "Añadir a lista de compra",
    "impact.metrics": "Métricas",
    "impact.title": "Impacto de reducción de desperdicio",
    "impact.foodSaved": "Comida salvada",
    "impact.itemsRescued": "items rescatados",
    "impact.itemsExpired": "Items caducados",
    "impact.weekly": "Semanal",
    "impact.monthly": "Mensual",
    "impact.last4Weeks": "Últimas 4 semanas",
    "impact.last6Months": "Últimos 6 meses",
    "settings.appEyebrow": "Ajustes de la app",
    "settings.eyebrow": "Personalización",
    "settings.title": "Preferencias de recetas",
    "settings.copy": "Estos ajustes se guardan por usuario y controlan el ranking, filtrado y planificación de comidas.",
    "settings.languageLegend": "Idioma de la app",
    "settings.languageCopy": "Este idioma se usa en la interfaz, el escaneo de tickets y la revisión de ingredientes.",
    "settings.languageSave": "Guardar idioma",
    "settings.dietLegend": "Dieta y nutrición",
    "settings.cuisineLegend": "Preferencias de cocina",
    "settings.restrictionsLegend": "Restricciones",
    "settings.save": "Guardar preferencias",
    "settings.tasteControls": "Control de gustos",
    "settings.dismissedTitle": "Recetas descartadas",
    "settings.dismissedCopy": "Restaura recetas ocultas si se descartaron por error.",
    "modal.closeRecipeDetails": "Cerrar detalles de receta",
    "modal.closeReceiptReview": "Cerrar revisión del ticket",
    "receipt.loadingAria": "Escaneo de ticket en curso",
    "receipt.loadingEyebrow": "Escaneo Gemini",
    "receipt.loadingTitle": "Leyendo tu ticket",
    "receipt.loadingDefault": "Extrayendo alimentos, cantidades, almacenamiento y caducidades.",
    "receipt.loadingPreparing": "Preparando la imagen del ticket.",
    "receipt.loadingReading": "Gemini está leyendo el ticket.",
    "receipt.loadingChecking": "Comprobando los alimentos detectados.",
    "receipt.reviewEyebrow": "Escaneo de ticket",
    "receipt.reviewTitle": "Revisa los alimentos escaneados",
    "receipt.reviewCopy": "Confirma solo los alimentos que quieres añadir. Edita nombres, cantidades, ubicación o caducidad antes de guardar.",
    "receipt.add": "Añadir",
    "receipt.remove": "Eliminar",
    "receipt.detected": "Detectado",
    "receipt.discard": "Descartar",
    "receipt.addSelected": "Añadir seleccionados",
    "receipt.needsReview": "Revisar",
    "receipt.confidence": "{percent}% confianza",
    "receipt.noItemsReview": "No hay items de ticket para revisar.",
    "receipt.model": "Modelo: {model}",
    "receipt.proFallbackUsed": "Fallback Pro usado",
    "receipt.ollamaReviewed": "Ollama revisó",
    "recipe.time": "Tiempo",
    "recipe.servings": "Raciones",
    "recipe.kitchenMatch": "Coincidencia cocina",
    "recipe.ingredients": "Ingredientes",
    "recipe.instructions": "Instrucciones",
    "recipe.add": "Añadir",
    "recipe.notInterested": "No me interesa",
    "recipe.viewDetails": "Ver detalles",
    "recipe.hide": "Ocultar",
    "recipe.restore": "Restaurar",
    "recipe.uses": "Usa",
    "recipe.hiddenFallback": "Esta receta está oculta actualmente en recomendaciones.",
    "recipe.hiddenTag": "Oculta",
    "recipe.allCovered": "Todos los ingredientes cubiertos",
    "recipe.alreadyListed": "Los ingredientes faltantes ya están en la lista",
    "recipe.noIngredients": "No hay ingredientes listados",
    "recipe.noMatches": "No hay recetas que coincidan con estas preferencias. Prueba a relajar una restricción en Ajustes.",
    "recipe.noDismissed": "Todavía no hay recetas descartadas.",
    "recipe.listUnavailable": "Lista de ingredientes no disponible",
    "recipe.readyCoverage": "{ready}/{total} listos",
    "recipe.addMissing": "Añadir {count} ingrediente faltante",
    "recipe.addMissing_plural": "Añadir {count} ingredientes faltantes",
    "recipe.titleFromIngredients": "Receta de {ingredients}",
    "recipe.bodyFromIngredients": "Una receta basada en {ingredients}.",
    "recipe.detailEyebrow": "Receta {cuisine}",
    "recipe.reasonExpiring": "Usa {name} antes de que caduque.",
    "recipe.reasonIngredient": "Coincidencia personal: sueles elegir {name}.",
    "recipe.reasonCuisine": "Coincidencia personal: elecciones recientes de cocina {cuisine}.",
    "recipe.reasonMissing": "Coincidencia personal: {count} ingrediente faltante.",
    "recipe.reasonMissing_plural": "Coincidencia personal: {count} ingredientes faltantes.",
    "recipe.reasonKitchenReady": "{ready}/{total} ingrediente ya está en tu cocina.",
    "recipe.reasonKitchenReady_plural": "{ready}/{total} ingredientes ya están en tu cocina.",
    "recipe.reasonBalanced": "Coincidencia equilibrada con tus ajustes.",
    "status.ready": "Disponible",
    "status.listed": "En lista",
    "status.missing": "Falta",
    "shopping.status.have": "Ya lo tienes",
    "shopping.status.bought": "Comprado",
    "shopping.status.need": "Por comprar",
    "shopping.sourceManual": "Manual",
    "shopping.sourceAlreadyInventory": "Ya en inventario",
    "shopping.markBought": "Marcar comprado",
    "shopping.remove": "Eliminar",
    "shopping.empty": "Tu lista de compra está vacía. Créala desde el plan de comidas o añade un item manualmente.",
    "shopping.phoneEmpty": "No hay items de compra.",
    "storage.fridge": "Nevera",
    "storage.pantry": "Despensa",
    "storage.counter": "Encimera",
    "storage.freezer": "Congelador",
    "storage.pantryCounter": "Despensa y encimera",
    "storage.fridgeSubtitle": "Fresco y refrigerado",
    "storage.pantryCounterSubtitle": "Secos y alimentos a temperatura ambiente",
    "storage.freezerSubtitle": "Congelado para más tarde",
    "storage.open": "Abrir",
    "storage.opening": "Abriendo",
    "storage.back": "Volver al inventario",
    "storage.clearSearch": "Limpiar búsqueda",
    "storage.allLocations": "Todas las ubicaciones",
    "storage.searchEyebrow": "Búsqueda de inventario",
    "storage.searchCopy": "Mostrando todos los items que coinciden con \"{query}\" en nevera, despensa, encimera y congelador.",
    "storage.noSearchMatch": "No hay items de inventario que coincidan con \"{query}\".",
    "storage.total": "Total",
    "storage.locations": "Ubicaciones",
    "storage.urgent": "Urgente",
    "storage.needAttention": "Necesitan atención",
    "storage.expired": "Caducado",
    "storage.stable": "Estable",
    "storage.itemsInside": "{count} item dentro",
    "storage.itemsInside_plural": "{count} items dentro",
    "storage.itemsCount": "{count} item",
    "storage.itemsCount_plural": "{count} items",
    "storage.matchesCount": "{count} coincidencia",
    "storage.matchesCount_plural": "{count} coincidencias",
    "storage.searchSummary": "Resumen de búsqueda",
    "storage.storageSummary": "Resumen de almacenamiento",
    "storage.matchingQuery": " que coinciden con \"{query}\"",
    "storage.noItemsHere": "No hay items aquí.",
    "storage.noMatchingItemsHere": "No hay items coincidentes aquí.",
    "storage.noPlaceItems": "No hay items en {place}.",
    "storage.noMatchingPlaceItems": "No hay items coincidentes en {place}.",
    "storage.use": "Usar",
    "storage.freeze": "Congelar",
    "storage.moveFridge": "Mover a nevera",
    "storage.remove": "Eliminar",
    "storage.urgentCount": "{count} urgente",
    "category.produce": "Fruta y verdura",
    "category.dairy": "Lácteos",
    "category.pantry": "Despensa",
    "category.protein": "Proteína",
    "category.frozen": "Congelados",
    "category.other": "Otros",
    "days.today": "Hoy",
    "days.expired": "Caducado",
    "days.day": "{count} día",
    "days.day_plural": "{count} días",
    "days.left": "queda {count} día",
    "days.left_plural": "quedan {count} días",
    "days.expiredAgo": "Caducó hace {count} día",
    "days.expiredAgo_plural": "Caducó hace {count} días",
    "days.expiredAgoLower": "caducó hace {count} día",
    "days.expiredAgoLower_plural": "caducó hace {count} días",
    "days.expiresToday": "caduca hoy",
    "days.noExpiryYet": "Sin caducidad todavía",
    "days.expiredToday": "Caducó hoy",
    "days.dayClean": "día limpio",
    "days.daysClean": "días limpios",
    "days.noExpiryRecorded": "Sin caducidades registradas",
    "days.streakReset": "Item caducado hoy - racha reiniciada",
    "days.sinceLast": "día desde la última caducidad",
    "days.sinceLast_plural": "días desde la última caducidad",
    "empty.noInventory": "No hay items actualmente en el inventario",
    "empty.noAlerts": "No hay alertas urgentes de caducidad.",
    "empty.ecoHistory": "Todavía no hay datos de eco-score. Las puntuaciones se registran diariamente al usar la app.",
    "alert.expiredTitle": "{name} ha caducado",
    "alert.needsPlan": "{name} necesita un plan",
    "alert.expiredCopy": "Llegaste tarde para salvarlo",
    "alert.todayCopy": "Úsalo hoy o congélalo.",
    "alert.planCopy": "Inclúyelo en una receta antes de olvidarlo.",
    "phone.summary": "{count} item necesita atención esta semana.",
    "phone.summary_plural": "{count} items necesitan atención esta semana.",
    "toast.prefsSaved": "Preferencias guardadas. Recomendaciones actualizadas.",
    "toast.languageSaved": "Idioma actualizado.",
    "toast.emailWrong": "Email o contraseña incorrectos.",
    "toast.signupInvalid": "Introduce nombre, email válido y contraseña de al menos 8 caracteres.",
    "toast.accountExists": "Ya existe una cuenta con este email.",
    "toast.itemNameRequired": "Introduce un nombre antes de añadir el item.",
    "toast.quantityRequired": "Introduce una cantidad mayor que cero.",
    "toast.expiryRequired": "Elige una fecha de caducidad antes de añadir el item.",
    "toast.expiryPast": "La fecha de caducidad no puede estar en el pasado.",
    "toast.itemAdded": "{name} añadido al inventario.",
    "toast.shoppingNameRequired": "Introduce un nombre antes de añadirlo a la lista.",
    "toast.shoppingQuantityRequired": "Introduce una cantidad de compra mayor que cero.",
    "toast.shoppingAdded": "{name} añadido a la lista de compra.",
    "toast.shoppingExists": "{name} ya está en tu inventario.",
    "toast.shoppingRebuilt": "Lista de compra reconstruida desde el plan de comidas e inventario.",
    "toast.shoppingRemoved": "{name} eliminado de la lista de compra.",
    "toast.markedBoughtExists": "{name} marcado como comprado. Ya estaba en tu inventario.",
    "toast.markedBoughtAdded": "{name} marcado como comprado y añadido al inventario.",
    "toast.noMissingIngredients": "No hay ingredientes faltantes para añadir en esta receta.",
    "toast.ingredientAdded": "{name} añadido a la lista de compra.",
    "toast.ingredientsAdded": "{count} ingrediente añadido a la lista de compra.",
    "toast.ingredientsAdded_plural": "{count} ingredientes añadidos a la lista de compra.",
    "toast.recipeHidden": "{name} ocultada de futuras recomendaciones.",
    "toast.recipeRestored": "{name} restaurada en recomendaciones.",
    "toast.recipeStatusFetch": "Buscando recetas en TheMealDB...",
    "toast.mealDbSynced": "TheMealDB sincronizó {count} receta. Duplicados eliminados entre fuentes.",
    "toast.mealDbSynced_plural": "TheMealDB sincronizó {count} recetas. Duplicados eliminados entre fuentes.",
    "toast.mealDbFailedStatus": "Falló TheMealDB. Las recetas locales RecipeNLG siguen disponibles.",
    "toast.mealDbFetchFailed": "No se pudo consultar TheMealDB. Revisa la conexión e inténtalo de nuevo.",
    "toast.mealGenerated": "Plan de comidas generado desde tus preferencias e ingredientes próximos a caducar.",
    "toast.recipeNlgTooLarge": "Importación RecipeNLG omitida: usa un CSV filtrado más pequeño.",
    "toast.recipeNlgImported": "Importada {count} fila RecipeNLG. Duplicados eliminados por título.",
    "toast.recipeNlgImported_plural": "Importadas {count} filas RecipeNLG. Duplicados eliminados por título.",
    "toast.receiptUnavailable": "La carga de tickets no está disponible ahora.",
    "toast.receiptScanned": "Ticket escaneado. Nuevos alimentos añadidos.",
    "toast.receiptFileType": "Selecciona una imagen JPG o PNG del ticket.",
    "toast.receiptTooLarge": "La imagen del ticket es demasiado grande. Usa una imagen menor de 10 MB.",
    "toast.receiptGeminiFailed": "Falló el escaneo de ticket con Gemini.",
    "toast.receiptNoFood": "Gemini no pudo extraer alimentos. Prueba con una foto más clara.",
    "toast.receiptNoReviewable": "Gemini no pudo extraer alimentos revisables. Prueba con una foto más clara.",
    "toast.receiptReviewUnavailable": "La revisión del ticket no está disponible ahora.",
    "toast.receiptReviewPrompt": "Revisa {count} item escaneado antes de añadirlo.",
    "toast.receiptReviewPrompt_plural": "Revisa {count} items escaneados antes de añadirlos.",
    "toast.receiptOllamaRemoved": "Ollama revisó el ticket y eliminó {count} item no alimentario.",
    "toast.receiptOllamaRemoved_plural": "Ollama revisó el ticket y eliminó {count} items no alimentarios.",
    "toast.receiptFallbackFailed": "El fallback a Gemini Pro falló, así que la app usó {model}.",
    "toast.receiptFailed": "Falló el escaneo del ticket: {message}",
    "toast.receiptItemNameRequired": "Cada item seleccionado necesita un nombre.",
    "toast.receiptExpiryPast": "Las fechas de caducidad del ticket no pueden estar en el pasado.",
    "toast.receiptSelectOne": "Selecciona al menos un item del ticket para añadir.",
    "toast.receiptAdded": "{count} item revisado añadido al inventario.",
    "toast.receiptAdded_plural": "{count} items revisados añadidos al inventario.",
    "toast.alreadyKitchen": "{name} ya está en tu cocina.",
    "toast.alreadyShopping": "{name} ya está en tu lista de compra.",
    "toast.onlyHave": "Solo tienes {quantity}.",
    "toast.usedImpact": "{name} usado ({quantity}). Impacto actualizado.",
    "toast.discardedExpired": "{name} descartado (ya caducado).",
    "toast.alreadyFreezer": "{name} ya está en el congelador.",
    "toast.alreadyFridge": "{name} ya está en la nevera.",
    "toast.movedFreezer": "{name} movido al congelador ({quantity}).",
    "toast.movedFridge": "{name} movido a la nevera ({quantity}).",
    "toast.markedExpired": "{name} marcado como caducado ({quantity}).",
    "toast.removedInventory": "{name} eliminado del inventario ({quantity}).",
    "prompt.quantityAction": "Cantidad para {action} (disponible: {available})",
    "action.use": "usar",
    "action.freeze": "congelar",
    "action.moveFridge": "mover a la nevera",
    "validation.quantityPositive": "Introduce una cantidad mayor que cero.",
    "validation.quantityMin": "Introduce al menos {amount} {unit}.",
    "validation.quantityWhole": "Usa un número entero para {unit}.",
    "meal.defaultMon": "Usa yogur y pan",
    "meal.defaultTue": "Usa arroz cocido",
    "meal.defaultWed": "Apto para congelador",
    "meal.matchNote": "Coincidencia {cuisine} con tus preferencias"
  }
};

function t(key, params = {}) {
  const lang = currentAppLanguage();
  const template = I18N[lang]?.[key] ?? I18N.en[key] ?? key;
  return String(template).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? "");
}

function tp(key, count, params = {}) {
  const suffix = Number(count) === 1 ? "" : "_plural";
  return t(`${key}${suffix}`, { ...params, count });
}

function localeCode() {
  return currentAppLanguage() === "es" ? "es-ES" : "en-GB";
}

const defaultItems = [];

const SMART_EXPIRY_RULES = [
  { days: 4, keywords: ["spinach", "espinaca", "lettuce", "lechuga", "tomato", "tomate", "apple", "manzana", "banana", "platano", "mushroom", "champinon", "carrot", "zanahoria", "broccoli", "brocoli", "avocado", "aguacate", "grapes", "uvas", "strawberry", "fresa", "orange", "naranja", "lemon", "limon", "pepper", "pimiento", "cucumber", "pepino", "potato", "patata", "onion", "cebolla", "garlic", "ajo", "fresh herbs", "hierbas"] },
  { days: 5, keywords: ["milk", "leche", "yogurt", "yogur", "cheese", "queso", "cream", "crema", "butter", "mantequilla"] },
  { days: 3, keywords: ["chicken", "pollo", "beef", "carne", "pork", "cerdo", "turkey", "pavo", "minced meat", "carne picada", "sausage", "salchicha"] },
  { days: 2, keywords: ["fish", "pescado", "salmon", "atun", "tuna", "shrimp", "camarones"] },
  { days: 3, keywords: ["bread", "pan", "bolleria", "pastry", "croissant", "baguette"] },
  { days: 4, keywords: ["cooked rice", "rice cooked", "cooked pasta", "pasta cooked", "leftovers", "prepared meal", "ready to eat", "salsa", "sauce"] },
  { days: 90, keywords: ["pasta", "rice", "arroz", "lentils", "lentejas", "chickpeas", "garbanzos", "beans", "frijoles", "canned", "lata", "oil", "aceite", "vinegar", "vinagre", "flour", "harina", "sugar", "azucar"] },
  { days: 30, keywords: ["chips", "crisps", "cookies", "galletas", "crackers", "nuts", "frutos secos", "chocolate", "cereal"] },
  { days: 180, keywords: ["frozen", "congelado"] },
  { days: 14, keywords: ["eggs", "huevos"] }
];

function localDateStr(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

class CustomDatePicker {
  constructor({ triggerId, popupId, inputId, hintId }) {
    this.trigger  = document.querySelector(`#${triggerId}`);
    this.popup    = document.querySelector(`#${popupId}`);
    this.input    = document.querySelector(`#${inputId}`);
    this.hint     = document.querySelector(`#${hintId}`);
    this.selected = null;
    const now = new Date();
    this.viewYear  = now.getFullYear();
    this.viewMonth = now.getMonth();
    this._bindGlobal();
    this.render();
  }

  _bindGlobal() {
    this.trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      this._toggle();
    });
  
    this.popup.addEventListener("click", (e) => {
      const day = e.target.closest(".dp-day");
      if (day) {
        if (day.disabled || day.classList.contains("is-past")) return;
        this.setDate(day.dataset.date);
        this._close();
        return;
      }
      if (e.target.closest('[data-dp="prev"]')) {
        this.viewMonth--;
        if (this.viewMonth < 0) { this.viewMonth = 11; this.viewYear--; }
        this._coerceViewToMinimum();
        setTimeout(() => this.render(), 0); // Safe deferred render
        return;
      }
      if (e.target.closest('[data-dp="next"]')) {
        this.viewMonth++;
        if (this.viewMonth > 11) { this.viewMonth = 0; this.viewYear++; }
        setTimeout(() => this.render(), 0); // Safe deferred render
      }
    });

    // FIXED: Listen to separated Month and Year dropdown changes
    this.popup.addEventListener("change", (e) => {
      const monthSelect = e.target.closest('[data-dp="month-select"]');
      if (monthSelect) {
        this.viewMonth = parseInt(monthSelect.value, 10);
        this._coerceViewToMinimum();
        setTimeout(() => this.render(), 0); // Defer to process click cycle cleanly
        return;
      }

      const yearSelect = e.target.closest('[data-dp="year-select"]');
      if (yearSelect) {
        this.viewYear = parseInt(yearSelect.value, 10);
        this._coerceViewToMinimum();
        setTimeout(() => this.render(), 0); // Defer to process click cycle cleanly
      }
    });
  
    document.addEventListener("click", (e) => {
      const path = e.composedPath ? e.composedPath() : [];
      if (path.includes(this.popup) || e.target === this.trigger) return;
      this._close();
    });
  }

  _toggle() { this.popup.classList.contains("is-hidden") ? this._open() : this._close(); }

  _open() {
    this.render();
    this.popup.classList.remove("is-hidden");
    // Decide direction
    const rect = this.trigger.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom;
    if (below < 290) {
      this.popup.classList.add("opens-up");
      this.popup.classList.remove("opens-down");
    } else {
      this.popup.classList.add("opens-down");
      this.popup.classList.remove("opens-up");
    }
  }

  _close() { this.popup.classList.add("is-hidden"); }

  setDate(dateStr, silent = false) {
    const safeDateStr = dateStr < localDateStr() ? localDateStr() : dateStr;
    this.selected = safeDateStr;
    this.input.value = safeDateStr;
    const d = new Date(safeDateStr + "T00:00:00");
    this.trigger.textContent = d.toLocaleDateString(localeCode(), { day: "numeric", month: "short", year: "numeric" });
    this.viewYear  = d.getFullYear();
    this.viewMonth = d.getMonth();
    if (!silent) this._updateHint();
    this.render();
  }

  reset(daysFromNow = 0) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    this.setDate(localDateStr(d), true);
    this._updateHint();
  }

  getDays() {
    if (!this.selected) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const exp   = new Date(this.selected + "T00:00:00");
    return Math.round((exp - today) / 86400000);
  }

  _updateHint() {
    if (!this.hint) return;
    const days = this.getDays();
    if (days === null) { this.hint.textContent = ""; return; }
    this.hint.className = "days-remaining-hint" +
      (days <= 0 ? " is-urgent" : days <= 3 ? " is-warning" : "");
    if (days === 0)      this.hint.textContent = t("days.expiresToday");
    else if (days < 0)  this.hint.textContent = tp("days.expiredAgo", Math.abs(days));
    else                this.hint.textContent = tp("days.left", days);
  }

  _coerceViewToMinimum() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    if (this.viewYear < currentYear || (this.viewYear === currentYear && this.viewMonth < currentMonth)) {
      this.viewYear = currentYear;
      this.viewMonth = currentMonth;
    }
  }

  render() {
    this._coerceViewToMinimum();
    const MONTHS = Array.from({ length: 12 }, (_, index) =>
      new Date(2026, index, 1).toLocaleString(localeCode(), { month: "long" })
    );
    const DAYS = currentAppLanguage() === "es"
      ? ["Lu","Ma","Mi","Ju","Vi","Sa","Do"]
      : ["Mo","Tu","We","Th","Fr","Sa","Su"];
    const today  = new Date(); today.setHours(0,0,0,0);
    const todayStr = localDateStr(today);
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const isAtMinimumMonth = this.viewYear === currentYear && this.viewMonth === currentMonth;
    const first  = new Date(this.viewYear, this.viewMonth, 1);
    const last   = new Date(this.viewYear, this.viewMonth + 1, 0);
    let startDow = first.getDay();
    startDow = startDow === 0 ? 6 : startDow - 1;
  
    let cells = Array(startDow).fill(`<span></span>`).join("");
    for (let d = 1; d <= last.getDate(); d++) {
      const ds = `${this.viewYear}-${String(this.viewMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      const isPast = ds < todayStr;
      const cls = ["dp-day", ds === todayStr ? "is-today" : "", ds === this.selected ? "is-selected" : "", isPast ? "is-past" : ""].join(" ");
      cells += `<button type="button" class="${cls}" data-date="${ds}" ${isPast ? 'disabled aria-disabled="true"' : ""}>${d}</button>`;
    }
  
    // FIXED: Build isolated Month Options
    const monthOptions = MONTHS.map((month, index) => {
      const isSelected = index === this.viewMonth ? 'selected' : '';
      const isPastMonth = this.viewYear === currentYear && index < currentMonth;
      return `<option value="${index}" ${isSelected} ${isPastMonth ? "disabled" : ""}>${month}</option>`;
    }).join("");

    // FIXED: Build isolated Year Options (current year through +5 years)
    const yearOptions = [];
    for (let y = currentYear; y <= currentYear + 5; y++) {
      const isSelected = y === this.viewYear ? 'selected' : '';
      yearOptions.push(`<option value="${y}" ${isSelected}>${y}</option>`);
    }

    this.popup.innerHTML = `
      <div class="dp-header">
        <button type="button" class="dp-nav" data-dp="prev" ${isAtMinimumMonth ? "disabled aria-disabled=\"true\"" : ""}>‹</button>
        <div class="dp-selectors" style="display: flex; gap: 4px;">
          <select class="dp-month-select" data-dp="month-select">
            ${monthOptions}
          </select>
          <select class="dp-month-select" data-dp="year-select">
            ${yearOptions.join("")}
          </select>
        </div>
        <button type="button" class="dp-nav" data-dp="next">›</button>
      </div>
      <div class="dp-grid-header">${DAYS.map(d => `<span>${d}</span>`).join("")}</div>
      <div class="dp-grid">${cells}</div>`;
  }
}
function normalizeExpiryText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function safeColor(value, fallback = DEFAULT_ITEM_COLOR) {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(color) ? color : fallback;
}

function normalizeStoragePlace(place) {
  return STORAGE_PLACES.includes(place) ? place : "Fridge";
}

function displayStoragePlace(place) {
  const normalized = normalizeStoragePlace(place);
  return t(`storage.${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}`);
}

function normalizeShoppingCategory(category) {
  return SHOPPING_CATEGORIES.includes(category) ? category : "Other";
}

function displayShoppingCategory(category) {
  const normalized = normalizeShoppingCategory(category);
  return t(`category.${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}`);
}

function normalizeShoppingStatus(status) {
  return SHOPPING_STATUSES.includes(status) ? status : "need";
}

function normalizeQuantityText(value, fallback = "1 item") {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  if (!text || !isValidQuantityText(text)) return fallback;
  return text;
}

function isValidQuantityText(value) {
  const text = String(value ?? "").trim();
  if (!text) return false;
  if (/(^|[^\w])-+\d/.test(text)) return false;
  const numericTokens = text.match(/\d+(?:[\.,]\d+)?/g) || [];
  if (!numericTokens.length) return false;
  return numericTokens.every((token) => {
    const number = Number.parseFloat(token.replace(",", "."));
    return Number.isFinite(number) && number > 0;
  });
}

function formatQuantityNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "1";
  return Number.parseFloat(number.toFixed(3)).toString();
}

const INVARIABLE_QUANTITY_UNITS = new Set(["g", "kg", "mg", "ml", "l", "oz", "lb", "lbs", "tsp", "tbsp"]);
const QUANTITY_UNIT_PLURALS = {
  bag: "bags",
  ball: "balls",
  bottle: "bottles",
  box: "boxes",
  bunch: "bunches",
  can: "cans",
  carton: "cartons",
  clove: "cloves",
  container: "containers",
  cup: "cups",
  head: "heads",
  jar: "jars",
  knob: "knobs",
  loaf: "loaves",
  pack: "packs",
  piece: "pieces",
  slice: "slices",
  unit: "units"
};
const QUANTITY_UNIT_SINGULARS = Object.fromEntries(
  Object.entries(QUANTITY_UNIT_PLURALS).map(([singular, plural]) => [plural, singular])
);

function applyUnitCase(source, value) {
  if (source === source.toUpperCase()) return value.toUpperCase();
  if (source[0] === source[0]?.toUpperCase()) return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
  return value;
}

function singularizeQuantityUnit(unit) {
  const lower = unit.toLowerCase();
  if (INVARIABLE_QUANTITY_UNITS.has(lower)) return lower;
  if (QUANTITY_UNIT_SINGULARS[lower]) return QUANTITY_UNIT_SINGULARS[lower];
  if (lower.endsWith("ies")) return `${lower.slice(0, -3)}y`;
  if (lower.endsWith("ves")) return `${lower.slice(0, -3)}f`;
  if (/(ches|shes|xes|zes|sses)$/.test(lower)) return lower.slice(0, -2);
  if (lower.endsWith("oes")) return lower.slice(0, -2);
  if (lower.endsWith("s") && !lower.endsWith("ss")) return lower.slice(0, -1);
  return lower;
}

function pluralizeQuantityUnit(unit) {
  const lower = unit.toLowerCase();
  if (INVARIABLE_QUANTITY_UNITS.has(lower)) return lower;
  if (QUANTITY_UNIT_PLURALS[lower]) return QUANTITY_UNIT_PLURALS[lower];
  if (/[^aeiou]y$/.test(lower)) return `${lower.slice(0, -1)}ies`;
  if (/(ch|sh|x|z|s)$/.test(lower)) return `${lower}es`;
  return `${lower}s`;
}

function formatQuantityUnitForValue(unitText, valueNumber) {
  const match = String(unitText || "").trim().match(/^([A-Za-z]+)(.*)$/);
  if (!match) return String(unitText || "").trim();
  const unit = Number(valueNumber) === 1
    ? singularizeQuantityUnit(match[1])
    : pluralizeQuantityUnit(match[1]);
  return `${applyUnitCase(match[1], unit)}${match[2]}`;
}

const STRUCTURED_QUANTITY_UNITS = [
  "item", "unit", "piece",
  "pack", "bag", "box", "bottle", "can", "jar", "carton",
  "container", "cup", "bunch", "slice", "clove", "head", "loaf", "ball", "knob",
  "g", "kg", "ml", "l"
];
const STRUCTURED_QUANTITY_UNIT_SET = new Set(STRUCTURED_QUANTITY_UNITS);
const QUANTITY_UNIT_ALIASES = {
  items: "item",
  units: "unit",
  pieces: "piece",
  pcs: "piece",
  pc: "piece",
  packs: "pack",
  packets: "pack",
  bags: "bag",
  boxes: "box",
  bottles: "bottle",
  cans: "can",
  tins: "can",
  tin: "can",
  jars: "jar",
  cartons: "carton",
  bunches: "bunch",
  slices: "slice",
  cloves: "clove",
  heads: "head",
  gram: "g",
  grams: "g",
  kilo: "kg",
  kilos: "kg",
  kilogram: "kg",
  kilograms: "kg",
  litre: "l",
  litres: "l",
  liter: "l",
  liters: "l"
};
const QUANTITY_UNIT_CONVERSIONS = {
  g: { family: "weight", factor: 1 },
  kg: { family: "weight", factor: 1000 },
  ml: { family: "volume", factor: 1 },
  l: { family: "volume", factor: 1000 }
};
const QUANTITY_INPUT_CONFIG = {
  g: { min: 1, step: 50, integer: true },
  kg: { min: 0.1, step: 0.1, integer: false },
  ml: { min: 1, step: 50, integer: true },
  l: { min: 0.1, step: 0.1, integer: false }
};
const DEFAULT_QUANTITY_INPUT_CONFIG = { min: 1, step: 1, integer: true };

function canonicalQuantityUnit(unit, fallback = "item") {
  const normalized = normalizeText(unit);
  if (!normalized) return fallback;
  const compact = normalized.replace(/\s+/g, "");
  const alias = QUANTITY_UNIT_ALIASES[compact] || compact;
  if (STRUCTURED_QUANTITY_UNIT_SET.has(alias)) return alias;
  const singular = singularizeQuantityUnit(alias);
  return STRUCTURED_QUANTITY_UNIT_SET.has(singular) ? singular : fallback;
}

function sanitizeQuantityAmount(value, fallback = 1) {
  const number = Number.parseFloat(String(value ?? "").replace(",", "."));
  return Number.isFinite(number) && number > 0 ? Number.parseFloat(number.toFixed(3)) : fallback;
}

function quantityInputConfigForUnit(unit) {
  const normalizedUnit = canonicalQuantityUnit(unit, "item");
  return QUANTITY_INPUT_CONFIG[normalizedUnit] || DEFAULT_QUANTITY_INPUT_CONFIG;
}

function normalizeQuantityAmountForUnit(amount, unit) {
  const config = quantityInputConfigForUnit(unit);
  const safeAmount = Math.max(config.min, sanitizeQuantityAmount(amount, config.min));
  if (config.integer) return Math.max(config.min, Math.round(safeAmount));
  return Number.parseFloat(safeAmount.toFixed(3));
}

function validateQuantityAmountForUnit(amount, unit) {
  const normalizedUnit = canonicalQuantityUnit(unit, "item");
  const config = quantityInputConfigForUnit(normalizedUnit);
  const number = Number.parseFloat(String(amount ?? "").replace(",", "."));
  if (!Number.isFinite(number) || number <= 0) {
    return { ok: false, message: t("validation.quantityPositive") };
  }
  if (number < config.min) {
    return {
      ok: false,
      message: t("validation.quantityMin", {
        amount: formatQuantityNumber(config.min),
        unit: quantityUnitLabel(normalizedUnit, config.min)
      })
    };
  }
  if (config.integer && !Number.isInteger(number)) {
    return {
      ok: false,
      message: t("validation.quantityWhole", { unit: quantityUnitLabel(normalizedUnit, 2) })
    };
  }
  return {
    ok: true,
    value: config.integer ? Math.round(number) : Number.parseFloat(number.toFixed(3))
  };
}

function makeQuantity(amount, unit, fallback = { amount: 1, unit: "item" }) {
  const fallbackQuantity = {
    amount: sanitizeQuantityAmount(fallback?.amount, 1),
    unit: canonicalQuantityUnit(fallback?.unit, "item")
  };
  const normalizedAmount = sanitizeQuantityAmount(amount, fallbackQuantity.amount);
  const normalizedUnit = canonicalQuantityUnit(unit, fallbackQuantity.unit);
  return {
    amount: normalizedAmount,
    unit: normalizedUnit
  };
}

function parseLegacyQuantityText(value) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  if (!text || !isValidQuantityText(text)) return null;

  const numberMatch = text.match(/\d+(?:[\.,]\d+)?/);
  const amount = numberMatch ? sanitizeQuantityAmount(numberMatch[0], 1) : 1;
  let unit = "";

  if (numberMatch) {
    const afterNumber = text.slice(numberMatch.index + numberMatch[0].length);
    unit = afterNumber.match(/[A-Za-z]+/)?.[0] || "";
  }
  if (!unit || !canonicalQuantityUnit(unit, "")) {
    unit = (text.match(/[A-Za-z]+/g) || []).find((part) => canonicalQuantityUnit(part, "") !== "") || "";
  }

  return makeQuantity(amount, unit || "item");
}

function normalizeQuantity(value, fallback = { amount: 1, unit: "item" }) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return makeQuantity(value.amount ?? value.value ?? value.count, value.unit, fallback);
  }
  const legacyQuantity = parseLegacyQuantityText(value);
  return legacyQuantity || makeQuantity(fallback.amount, fallback.unit);
}

function quantityUnitLabel(unit, amount) {
  const normalizedUnit = canonicalQuantityUnit(unit, "item");
  if (normalizedUnit === "l") return "L";
  if (INVARIABLE_QUANTITY_UNITS.has(normalizedUnit)) return normalizedUnit;
  if (currentAppLanguage() === "es") {
    const labels = {
      item: ["elemento", "elementos"],
      unit: ["unidad", "unidades"],
      piece: ["pieza", "piezas"],
      pack: ["paquete", "paquetes"],
      bag: ["bolsa", "bolsas"],
      box: ["caja", "cajas"],
      bottle: ["botella", "botellas"],
      can: ["lata", "latas"],
      jar: ["tarro", "tarros"],
      carton: ["cartón", "cartones"],
      container: ["envase", "envases"],
      cup: ["taza", "tazas"],
      bunch: ["manojo", "manojos"],
      slice: ["loncha", "lonchas"],
      clove: ["diente", "dientes"],
      head: ["cabeza", "cabezas"],
      loaf: ["barra", "barras"],
      ball: ["bola", "bolas"],
      knob: ["trozo", "trozos"]
    };
    const label = labels[normalizedUnit];
    if (label) return Number(amount) === 1 ? label[0] : label[1];
  }
  return Number(amount) === 1
    ? singularizeQuantityUnit(normalizedUnit)
    : pluralizeQuantityUnit(normalizedUnit);
}

function quantityDisplayText(quantity) {
  const normalized = normalizeQuantity(quantity);
  return `${formatQuantityNumber(normalized.amount)} ${quantityUnitLabel(normalized.unit, normalized.amount)}`;
}

function convertQuantityAmount(amount, fromUnit, toUnit) {
  const from = QUANTITY_UNIT_CONVERSIONS[canonicalQuantityUnit(fromUnit, "")];
  const to = QUANTITY_UNIT_CONVERSIONS[canonicalQuantityUnit(toUnit, "")];
  if (!from || !to || from.family !== to.family) return null;
  return sanitizeQuantityAmount((amount * from.factor) / to.factor, amount);
}

function canCombineQuantities(left, right) {
  const leftQuantity = normalizeQuantity(left);
  const rightQuantity = normalizeQuantity(right);
  return leftQuantity.unit === rightQuantity.unit ||
    convertQuantityAmount(rightQuantity.amount, rightQuantity.unit, leftQuantity.unit) !== null;
}

function quantityImpactAmount(quantity, amountOverride = null) {
  const normalized = normalizeQuantity(quantity);
  const amount = sanitizeQuantityAmount(amountOverride ?? normalized.amount, normalized.amount);
  if (normalized.unit === "g") return amount / 1000;
  if (normalized.unit === "ml") return amount / 1000;
  return amount;
}

function normalizeDays(value, fallback = 7) {
  const days = Number(value);
  return Number.isFinite(days) ? Math.trunc(days) : fallback;
}

function formatDaysLabel(days) {
  const normalizedDays = normalizeDays(days, 0);
  if (normalizedDays === 0) return t("days.today");
  if (normalizedDays < 0) {
    const absDays = Math.abs(normalizedDays);
    return tp("days.expiredAgo", absDays);
  }
  return tp("days.day", normalizedDays);
}

function formatDayBadge(days) {
  const normalizedDays = normalizeDays(days, 0);
  if (normalizedDays === 0) return t("days.today");
  if (normalizedDays < 0) return t("days.expired");
  return `${normalizedDays}d`;
}

function formatExpiryPhrase(days) {
  const normalizedDays = normalizeDays(days, 0);
  if (normalizedDays === 0) return t("days.expiresToday");
  if (normalizedDays < 0) {
    const absDays = Math.abs(normalizedDays);
    return tp("days.expiredAgoLower", absDays);
  }
  return tp("days.left", normalizedDays);
}

function nonNegativeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : fallback;
}

function getSmartExpiryDays(productName) {
  const normalizedName = normalizeExpiryText(productName);
  if (!normalizedName) return 7;
  if (/\b(frozen|congelado|congelada|congelados|congeladas)\b/.test(normalizedName)) return 180;

  let bestMatch = null;
  SMART_EXPIRY_RULES.forEach((rule, ruleIndex) => {
    rule.keywords.forEach((keyword) => {
      const normalizedKeyword = normalizeExpiryText(keyword).trim();
      if (!normalizedKeyword || !normalizedName.includes(normalizedKeyword)) return;
      const candidate = {
        days: rule.days,
        keywordLength: normalizedKeyword.length,
        ruleIndex
      };
      if (
        !bestMatch ||
        candidate.keywordLength > bestMatch.keywordLength ||
        (candidate.keywordLength === bestMatch.keywordLength && candidate.days < bestMatch.days) ||
        (candidate.keywordLength === bestMatch.keywordLength && candidate.days === bestMatch.days && candidate.ruleIndex < bestMatch.ruleIndex)
      ) {
        bestMatch = candidate;
      }
    });
  });

  return bestMatch ? bestMatch.days : 7;
}

function recipe(title, body, cuisine, diet, restrictions, ingredients, tags) {
  return { title, body, cuisine, diet, restrictions, ingredients, tags };
}

const recipeNlgSeedCatalog = [
  recipe("Spinach yogurt flatbread", "Uses spinach, Greek yogurt, and bread before they expire.", "mediterranean", ["vegetarian", "quick", "low-cost"], ["nut-free"], ["spinach", "greek yogurt", "bread"], ["18 min", "Vegetarian", "Mediterranean", "Quick"]),
  recipe("Tomato chickpea stew", "A pantry-first meal with enough portions for tomorrow.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["tomatoes", "chickpeas", "carrots"], ["25 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Mediterranean egg skillet", "Uses eggs, tomatoes, and pantry sauce for a filling meal.", "mediterranean", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["eggs", "tomatoes", "spinach"], ["16 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Gluten-free carrot basil soup", "A simple soup for carrots and basil with no dairy or gluten.", "mediterranean", ["vegan", "vegetarian", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["carrots", "basil", "onion"], ["28 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Lentil cucumber salad", "A cold lentil salad for cucumbers, tomatoes, and herbs.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "cucumber", "tomatoes", "parsley"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("White bean tomato skillet", "Turns white beans and tomatoes into a fast saucy skillet.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "tomatoes", "garlic", "spinach"], ["18 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Rice stuffed peppers", "Uses peppers, cooked rice, and beans in a freezer-friendly bake.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["peppers", "cooked rice", "black beans", "tomatoes"], ["40 min", "Vegan", "Batch cook", "Gluten-free"]),
  recipe("Chickpea spinach soup", "A broth-based soup for chickpeas, spinach, and carrots.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "spinach", "carrots", "onion"], ["30 min", "Vegan", "High protein", "Low cost"]),
  recipe("Eggplant tomato bake", "Layers eggplant, tomatoes, and herbs into a light dinner.", "mediterranean", ["vegan", "vegetarian", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["eggplant", "tomatoes", "garlic", "basil"], ["35 min", "Vegan", "Gluten-free", "Mediterranean"]),
  recipe("Olive herb potato tray", "A sheet-pan meal for potatoes, onions, olives, and herbs.", "mediterranean", ["vegan", "vegetarian", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "onion", "olives", "parsley"], ["38 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Greek yogurt cucumber bowl", "A quick vegetarian bowl with yogurt, cucumber, chickpeas, and herbs.", "mediterranean", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["nut-free"], ["greek yogurt", "cucumber", "chickpeas", "tomatoes"], ["12 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Tuna white bean salad", "Uses canned tuna, white beans, and tomatoes for a protein-heavy lunch.", "mediterranean", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tuna", "white beans", "tomatoes", "cucumber"], ["10 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Chicken lemon rice soup", "A light soup for chicken, rice, carrots, and lemon.", "mediterranean", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chicken", "rice", "carrots", "lemon"], ["32 min", "High protein", "Gluten-free", "Mediterranean"]),
  recipe("Salmon tomato tray bake", "Pairs salmon with tomatoes, potatoes, and herbs on one tray.", "mediterranean", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "tomatoes", "potatoes", "parsley"], ["30 min", "High protein", "Gluten-free", "Fish"]),
  recipe("Hummus carrot plate", "A no-cook plate for hummus, carrots, cucumber, and olives.", "mediterranean", ["vegan", "vegetarian", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["hummus", "carrots", "cucumber", "olives"], ["8 min", "Vegan", "Quick", "Gluten-free"]),

  recipe("Ginger mushroom rice bowl", "Turns cooked rice and mushrooms into a fast Asian-style dinner.", "asian", ["vegan", "vegetarian", "quick", "low-cost"], ["dairy-free", "nut-free"], ["cooked rice", "mushrooms", "carrots", "ginger"], ["14 min", "Vegan", "Asian", "Quick"]),
  recipe("Tofu broccoli stir fry", "A quick stir fry using tofu, broccoli, carrots, and rice.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "broccoli", "carrots", "rice"], ["18 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Peanut-free basil noodle bowl", "A quick Asian-inspired noodle bowl using basil and carrots.", "asian", ["vegan", "vegetarian", "quick", "low-cost"], ["dairy-free", "nut-free"], ["basil", "carrots", "noodles", "cucumber"], ["20 min", "Vegan", "Nut-free", "Quick"]),
  recipe("Egg fried rice", "Uses cooked rice, eggs, peas, and carrots for a fast skillet meal.", "asian", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["cooked rice", "eggs", "peas", "carrots"], ["12 min", "Vegetarian", "Quick", "Gluten-free"]),
  recipe("Miso tofu vegetable soup", "A light soup with tofu, mushrooms, spinach, and miso broth.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "mushrooms", "spinach", "miso"], ["16 min", "Vegan", "High protein", "Quick"]),
  recipe("Teriyaki salmon rice bowl", "A salmon and rice bowl with cucumber and carrots.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["salmon", "rice", "cucumber", "carrots"], ["20 min", "High protein", "Gluten-free", "Asian"]),
  recipe("Cabbage tofu skillet", "Cabbage, tofu, ginger, and rice make a low-cost vegan dinner.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["cabbage", "tofu", "ginger", "rice"], ["18 min", "Vegan", "Low cost", "High protein"]),
  recipe("Kimchi egg rice", "Uses rice, eggs, kimchi, and scallions for a fast high-protein bowl.", "asian", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["cooked rice", "eggs", "kimchi", "scallions"], ["12 min", "Vegetarian", "Quick", "High protein"]),
  recipe("Thai chickpea coconut soup", "A coconut curry soup for chickpeas, carrots, and spinach.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "coconut milk", "carrots", "spinach"], ["28 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Edamame cucumber rice bowl", "A chilled rice bowl with edamame, cucumber, carrots, and ginger.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["edamame", "cucumber", "rice", "carrots"], ["15 min", "Vegan", "Quick", "High protein"]),
  recipe("Chicken ginger lettuce cups", "Chicken, carrots, and rice tucked into crisp lettuce cups.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "lettuce", "carrots", "rice"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Sesame-free soba vegetable bowl", "A nut-free noodle bowl with mushrooms, carrots, and greens.", "asian", ["vegan", "vegetarian", "quick", "low-cost"], ["dairy-free", "nut-free"], ["soba noodles", "mushrooms", "carrots", "spinach"], ["22 min", "Vegan", "Nut-free", "Asian"]),
  recipe("Pineapple tofu rice", "A sweet-savory rice skillet for tofu, pineapple, peas, and peppers.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "pineapple", "rice", "peas"], ["18 min", "Vegan", "High protein", "Quick"]),
  recipe("Beef broccoli rice", "A fast high-protein bowl with beef, broccoli, and rice.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beef", "broccoli", "rice", "ginger"], ["20 min", "High protein", "Gluten-free", "Asian"]),

  recipe("Italian tomato pasta rescue", "Uses pasta, tomatoes, and basil for a simple low-waste dinner.", "italian", ["vegan", "vegetarian", "low-cost"], ["dairy-free", "nut-free"], ["pasta", "tomatoes", "basil", "garlic"], ["22 min", "Vegan", "Italian", "Low cost"]),
  recipe("White bean minestrone", "A vegetable soup with beans, carrots, tomatoes, and pasta.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "carrots", "tomatoes", "pasta"], ["35 min", "Vegan", "High protein", "Italian"]),
  recipe("Mushroom risotto", "Uses rice, mushrooms, onions, and parmesan for a creamy vegetarian meal.", "italian", ["vegetarian", "gluten-free"], ["nut-free"], ["rice", "mushrooms", "onion", "parmesan"], ["32 min", "Vegetarian", "Gluten-free", "Italian"]),
  recipe("Eggplant lentil ragu", "A hearty vegan ragu with eggplant, lentils, and tomatoes.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["eggplant", "lentils", "tomatoes", "basil"], ["35 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Zucchini tomato frittata", "A quick egg bake for zucchini, tomatoes, and herbs.", "italian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["eggs", "zucchini", "tomatoes", "basil"], ["18 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Chickpea basil pasta", "Pasta with chickpeas, tomato, and basil for a low-cost dinner.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["pasta", "chickpeas", "tomatoes", "basil"], ["24 min", "Vegan", "High protein", "Italian"]),
  recipe("Tuna tomato pasta", "Uses tuna, pasta, tomatoes, and olives for a pantry-heavy meal.", "italian", ["high-protein", "low-cost", "quick"], ["dairy-free", "nut-free"], ["tuna", "pasta", "tomatoes", "olives"], ["18 min", "High protein", "Quick", "Italian"]),
  recipe("Chicken tomato orzo", "Chicken, orzo, tomatoes, and spinach in one skillet.", "italian", ["high-protein"], ["dairy-free", "nut-free"], ["chicken", "orzo", "tomatoes", "spinach"], ["28 min", "High protein", "Italian", "One pan"]),
  recipe("Polenta tomato beans", "Soft polenta topped with tomato beans and greens.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["polenta", "white beans", "tomatoes", "spinach"], ["25 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Tomato mozzarella salad", "A no-cook salad using tomatoes, mozzarella, basil, and chickpeas.", "italian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["tomatoes", "mozzarella", "basil", "chickpeas"], ["10 min", "Vegetarian", "Quick", "Gluten-free"]),
  recipe("Spinach ricotta bake", "A vegetarian bake for spinach, ricotta, eggs, and tomato sauce.", "italian", ["vegetarian", "high-protein", "gluten-free"], ["nut-free"], ["spinach", "ricotta", "eggs", "tomatoes"], ["30 min", "Vegetarian", "High protein", "Italian"]),
  recipe("Pasta e ceci", "A classic pasta and chickpea pot with tomato and rosemary.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["pasta", "chickpeas", "tomatoes", "rosemary"], ["28 min", "Vegan", "High protein", "Low cost"]),
  recipe("Sausage pepper rice", "Italian sausage, peppers, tomatoes, and rice in one skillet.", "italian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["sausage", "peppers", "tomatoes", "rice"], ["26 min", "High protein", "Gluten-free", "Italian"]),

  recipe("Mexican rice and egg bowl", "Combines cooked rice, eggs, and vegetables into a high-protein bowl.", "mexican", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["cooked rice", "eggs", "tomatoes", "black beans"], ["18 min", "Vegetarian", "Mexican", "High protein"]),
  recipe("Black bean sweet potato tacos", "Corn tortillas filled with black beans, sweet potato, and salsa.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["black beans", "sweet potato", "corn tortillas", "salsa"], ["30 min", "Vegan", "Gluten-free", "Mexican"]),
  recipe("Chickpea salsa bowl", "A no-fuss bowl with chickpeas, rice, salsa, corn, and avocado.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chickpeas", "rice", "salsa", "corn"], ["12 min", "Vegan", "Quick", "High protein"]),
  recipe("Lentil taco skillet", "A vegan taco filling using lentils, tomatoes, corn, and spices.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "tomatoes", "corn", "peppers"], ["25 min", "Vegan", "High protein", "Low cost"]),
  recipe("Chicken fajita rice", "Chicken, peppers, onions, and rice cooked as a fast bowl.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "peppers", "onion", "rice"], ["22 min", "High protein", "Quick", "Gluten-free"]),
  recipe("Fish taco salad", "A gluten-free taco salad with fish, cabbage, corn, and salsa.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["fish", "cabbage", "corn", "salsa"], ["20 min", "High protein", "Gluten-free", "Mexican"]),
  recipe("Breakfast bean scramble", "Eggs, black beans, tomatoes, and peppers for a quick breakfast.", "mexican", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "black beans", "tomatoes", "peppers"], ["15 min", "Vegetarian", "Quick", "High protein"]),
  recipe("Tomato tortilla soup", "A brothy soup for tomatoes, beans, corn tortillas, and avocado.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["tomatoes", "black beans", "corn tortillas", "avocado"], ["28 min", "Vegan", "Gluten-free", "Mexican"]),
  recipe("Avocado bean salad", "A cold salad with beans, avocado, tomato, corn, and lime.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["black beans", "avocado", "tomatoes", "corn"], ["10 min", "Vegan", "Quick", "Gluten-free"]),
  recipe("Turkey chili rice", "Ground turkey, beans, tomatoes, and rice for a batch meal.", "mexican", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "beans", "tomatoes", "rice"], ["35 min", "High protein", "Gluten-free", "Batch cook"]),
  recipe("Mushroom corn quesadilla", "A vegetarian quesadilla using mushrooms, corn, and cheese.", "mexican", ["vegetarian", "quick", "low-cost"], ["nut-free"], ["mushrooms", "corn", "cheese", "tortillas"], ["15 min", "Vegetarian", "Quick", "Mexican"]),
  recipe("Potato black bean hash", "A skillet hash with potatoes, black beans, peppers, and salsa.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "black beans", "peppers", "salsa"], ["24 min", "Vegan", "Low cost", "Gluten-free"]),
  recipe("Beef taco rice bowl", "Beef, rice, beans, tomatoes, and lettuce in a filling bowl.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beef", "rice", "black beans", "tomatoes"], ["22 min", "High protein", "Gluten-free", "Mexican"]),

  recipe("Indian lentil carrot dal", "Uses lentils and carrots in a freezer-friendly vegan dal.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "carrots", "tomatoes", "rice"], ["30 min", "Vegan", "Indian", "High protein"]),
  recipe("Chickpea spinach curry", "A tomato curry with chickpeas, spinach, and rice.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "spinach", "tomatoes", "rice"], ["28 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Tofu tikka rice", "A dairy-free tikka-style tofu bowl with rice and peppers.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "rice", "peppers", "tomatoes"], ["30 min", "Vegan", "High protein", "Indian"]),
  recipe("Egg curry tomato rice", "Boiled eggs in a tomato curry over rice.", "indian", ["vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "tomatoes", "rice", "onion"], ["25 min", "Vegetarian", "High protein", "Gluten-free"]),
  recipe("Chicken chana masala", "Chicken and chickpeas simmered with tomatoes and spices.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["chicken", "chickpeas", "tomatoes", "rice"], ["35 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Cauliflower potato aloo gobi", "A vegan potato and cauliflower skillet with warm spices.", "indian", ["vegan", "vegetarian", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["cauliflower", "potatoes", "peas", "tomatoes"], ["30 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Coconut vegetable korma", "A coconut curry for vegetables, chickpeas, and rice.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["coconut milk", "chickpeas", "carrots", "rice"], ["32 min", "Vegan", "Gluten-free", "Indian"]),
  recipe("Paneer tomato peas", "Paneer, peas, and tomato sauce for a vegetarian protein dinner.", "indian", ["vegetarian", "high-protein", "gluten-free"], ["nut-free"], ["paneer", "peas", "tomatoes", "rice"], ["28 min", "Vegetarian", "High protein", "Indian"]),
  recipe("Fish curry rice", "A coconut tomato curry with fish and rice.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["fish", "coconut milk", "tomatoes", "rice"], ["30 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Kidney bean rajma", "A low-cost kidney bean curry with rice.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["kidney beans", "tomatoes", "onion", "rice"], ["35 min", "Vegan", "High protein", "Low cost"]),
  recipe("Spiced yogurt potato bowl", "Potatoes, chickpeas, yogurt, and cucumber with Indian spices.", "indian", ["vegetarian", "high-protein", "gluten-free", "low-cost"], ["nut-free"], ["potatoes", "chickpeas", "greek yogurt", "cucumber"], ["20 min", "Vegetarian", "Gluten-free", "Indian"]),
  recipe("Quick cumin rice peas", "A fast rice skillet with peas, carrots, cumin, and eggs.", "indian", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["rice", "peas", "carrots", "eggs"], ["15 min", "Vegetarian", "Quick", "Gluten-free"]),
  recipe("Red lentil spinach dal", "Red lentils and spinach cook into a fast high-protein dal.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["red lentils", "spinach", "tomatoes", "rice"], ["22 min", "Vegan", "High protein", "Quick"]),

  recipe("American freezer breakfast bake", "Uses eggs, milk, and bread for a batch breakfast.", "american", ["vegetarian", "high-protein"], ["nut-free"], ["eggs", "milk", "bread", "spinach"], ["35 min", "Vegetarian", "Batch cook", "High protein"]),
  recipe("Turkey bean chili", "A high-protein chili with turkey, beans, tomatoes, and corn.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "beans", "tomatoes", "corn"], ["35 min", "High protein", "Gluten-free", "American"]),
  recipe("Chicken rice casserole", "Chicken, rice, broccoli, and cheese baked into a comfort meal.", "american", ["high-protein", "gluten-free"], ["nut-free"], ["chicken", "rice", "broccoli", "cheese"], ["40 min", "High protein", "Gluten-free", "Batch cook"]),
  recipe("Tuna melt skillet", "Tuna, bread, tomato, and cheese in a quick skillet melt.", "american", ["high-protein", "quick", "low-cost"], ["nut-free"], ["tuna", "bread", "tomatoes", "cheese"], ["15 min", "High protein", "Quick", "American"]),
  recipe("Lentil sloppy joes", "A vegan sloppy joe filling with lentils and tomato sauce.", "american", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "tomatoes", "onion", "buns"], ["30 min", "Vegan", "High protein", "Low cost"]),
  recipe("BBQ tofu sweet potato", "Tofu and sweet potato with smoky sauce and cabbage.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "sweet potato", "cabbage", "bbq sauce"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Egg salad lettuce cups", "A quick high-protein lunch with eggs, lettuce, and cucumber.", "american", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "lettuce", "cucumber", "celery"], ["12 min", "Vegetarian", "Quick", "Gluten-free"]),
  recipe("Veggie burger bowl", "Beans, rice, lettuce, tomato, and pickles as a burger-style bowl.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beans", "rice", "lettuce", "tomatoes"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Salmon potato cakes", "Salmon, potatoes, egg, and herbs formed into crisp cakes.", "american", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "potatoes", "eggs", "parsley"], ["28 min", "High protein", "Gluten-free", "American"]),
  recipe("Mac and cheese peas", "A comfort pasta using macaroni, cheese, milk, and peas.", "american", ["vegetarian", "low-cost"], ["nut-free"], ["pasta", "cheese", "milk", "peas"], ["22 min", "Vegetarian", "Low cost", "American"]),
  recipe("Broccoli cheddar frittata", "Eggs, broccoli, and cheddar for a protein-heavy vegetarian meal.", "american", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["eggs", "broccoli", "cheddar", "onion"], ["18 min", "Vegetarian", "High protein", "Gluten-free"]),
  recipe("White bean vegetable soup", "A low-cost soup with white beans, carrots, celery, and tomatoes.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "carrots", "celery", "tomatoes"], ["32 min", "Vegan", "High protein", "Low cost"]),
  recipe("Chicken avocado bowl", "Chicken, rice, avocado, lettuce, and tomatoes in a fast bowl.", "american", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "rice", "avocado", "lettuce"], ["18 min", "High protein", "Quick", "Gluten-free"]),
  recipe("Stuffed baked potatoes", "Baked potatoes filled with beans, broccoli, and cheese.", "american", ["vegetarian", "high-protein", "gluten-free", "low-cost"], ["nut-free"], ["potatoes", "beans", "broccoli", "cheese"], ["35 min", "Vegetarian", "Gluten-free", "Low cost"]),

  recipe("Roasted pepper chickpea couscous", "A fast couscous bowl with roasted peppers, chickpeas, cucumber, and herbs.", "mediterranean", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["couscous", "chickpeas", "peppers", "cucumber"], ["18 min", "Vegan", "High protein", "Quick"]),
  recipe("Lemon herb chicken potatoes", "Chicken, potatoes, carrots, and lemon roast together in one tray.", "mediterranean", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chicken", "potatoes", "carrots", "lemon"], ["38 min", "High protein", "Gluten-free", "Tray bake"]),
  recipe("Sardine tomato toast", "A quick toast using sardines, tomatoes, cucumber, and parsley.", "mediterranean", ["high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["sardines", "bread", "tomatoes", "cucumber"], ["10 min", "High protein", "Quick", "Low cost"]),
  recipe("Falafel salad bowl", "Chickpea falafel with lettuce, cucumber, tomatoes, and tahini-free dressing.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "lettuce", "cucumber", "tomatoes"], ["25 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Spinach feta omelet", "A quick omelet with spinach, feta, tomatoes, and herbs.", "mediterranean", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["eggs", "spinach", "feta", "tomatoes"], ["12 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Lentil lettuce tabbouleh cups", "Lentils, tomatoes, cucumber, and parsley served in lettuce cups.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "lettuce", "tomatoes", "cucumber"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Gazpacho bean bowl", "Cold tomato soup becomes a meal with white beans and cucumber.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tomatoes", "white beans", "cucumber", "peppers"], ["12 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Turkey zucchini skillet", "Ground turkey, zucchini, tomatoes, and rice make a fast high-protein skillet.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["turkey", "zucchini", "tomatoes", "rice"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Cod potato tomato stew", "Cod, potatoes, tomatoes, and onions simmer into a light stew.", "mediterranean", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["cod", "potatoes", "tomatoes", "onion"], ["32 min", "High protein", "Gluten-free", "Fish"]),
  recipe("Greek bean pita pockets", "White beans, cucumber, tomato, and lettuce stuffed into pita.", "mediterranean", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "pita", "cucumber", "tomatoes"], ["12 min", "Vegan", "High protein", "Quick"]),
  recipe("Egg tomato shakshuka", "Eggs poached in tomatoes, peppers, and onions for a quick skillet meal.", "mediterranean", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "tomatoes", "peppers", "onion"], ["20 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Cauliflower chickpea tray", "Cauliflower, chickpeas, carrots, and lemon roast into a vegan tray meal.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["cauliflower", "chickpeas", "carrots", "lemon"], ["35 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Pasta primavera beans", "Pasta with white beans, zucchini, tomatoes, and basil.", "mediterranean", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["pasta", "white beans", "zucchini", "tomatoes"], ["24 min", "Vegan", "High protein", "Low cost"]),
  recipe("Yogurt herb salmon salad", "Salmon, Greek yogurt, cucumber, and potatoes become a chilled protein salad.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["nut-free"], ["salmon", "greek yogurt", "cucumber", "potatoes"], ["18 min", "High protein", "Gluten-free", "Quick"]),

  recipe("Tofu spinach ramen", "A quick noodle soup with tofu, spinach, mushrooms, and ginger.", "asian", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tofu", "ramen noodles", "spinach", "mushrooms"], ["18 min", "Vegan", "High protein", "Quick"]),
  recipe("Shrimp cucumber rice bowl", "Shrimp, cucumber, rice, and carrots make a fresh high-protein bowl.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["shrimp", "cucumber", "rice", "carrots"], ["16 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Chickpea curry noodles", "Chickpeas, noodles, carrots, and coconut milk make a fast curry bowl.", "asian", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "noodles", "carrots", "coconut milk"], ["20 min", "Vegan", "High protein", "Quick"]),
  recipe("Peanut-free pad thai tofu", "Rice noodles, tofu, eggs, and cabbage in a nut-free pad thai style.", "asian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["rice noodles", "tofu", "eggs", "cabbage"], ["22 min", "Vegetarian", "Nut-free", "Gluten-free"]),
  recipe("Chicken cabbage rice skillet", "Chicken, cabbage, carrots, and rice in a quick ginger skillet.", "asian", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chicken", "cabbage", "carrots", "rice"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Mushroom edamame soba", "Soba noodles with mushrooms, edamame, spinach, and ginger.", "asian", ["vegan", "vegetarian", "high-protein", "quick"], ["dairy-free", "nut-free"], ["soba noodles", "mushrooms", "edamame", "spinach"], ["20 min", "Vegan", "High protein", "Asian"]),
  recipe("Coconut tofu green bean curry", "Tofu, green beans, carrots, and coconut milk simmer into a mild curry.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "green beans", "carrots", "coconut milk"], ["28 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Turkey lettuce rice bowl", "Turkey, lettuce, cucumber, carrots, and rice for a fresh quick bowl.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["turkey", "lettuce", "cucumber", "rice"], ["18 min", "High protein", "Quick", "Gluten-free"]),
  recipe("Egg drop spinach rice soup", "Eggs, spinach, rice, and carrots make a fast comforting soup.", "asian", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "spinach", "rice", "carrots"], ["15 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Sticky tofu broccoli potatoes", "Tofu, broccoli, and potatoes roast with a sticky tamari glaze.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "broccoli", "potatoes", "tamari"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Tuna cucumber sushi bowl", "Tuna, rice, cucumber, carrots, and avocado in a simple sushi bowl.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tuna", "rice", "cucumber", "avocado"], ["12 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Cabbage egg noodle stir fry", "Eggs, noodles, cabbage, and carrots cook into a cheap quick dinner.", "asian", ["vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "noodles", "cabbage", "carrots"], ["16 min", "Vegetarian", "Low cost", "Quick"]),
  recipe("Sweet potato chickpea red curry", "Sweet potato, chickpeas, spinach, and coconut milk in a red curry.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["sweet potato", "chickpeas", "spinach", "coconut milk"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Beef cucumber noodle salad", "Beef, cucumber, noodles, and carrots make a cold high-protein salad.", "asian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["beef", "cucumber", "noodles", "carrots"], ["20 min", "High protein", "Quick", "Asian"]),

  recipe("Lentil bolognese pasta", "A vegan tomato bolognese with lentils, pasta, carrots, and herbs.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "pasta", "tomatoes", "carrots"], ["30 min", "Vegan", "High protein", "Low cost"]),
  recipe("Basil bean potato salad", "Potatoes, white beans, basil, tomatoes, and cucumber in a chilled salad.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "white beans", "basil", "tomatoes"], ["18 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Tomato zucchini gnocchi", "Gnocchi, zucchini, tomatoes, and spinach cook in one pan.", "italian", ["vegetarian", "quick", "low-cost"], ["nut-free"], ["gnocchi", "zucchini", "tomatoes", "spinach"], ["18 min", "Vegetarian", "Quick", "Italian"]),
  recipe("Chicken pesto rice", "Chicken, rice, basil pesto, tomatoes, and spinach in a quick skillet.", "italian", ["high-protein", "gluten-free", "quick"], ["nut-free"], ["chicken", "rice", "basil", "tomatoes"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Salmon pea risotto", "A creamy rice dish using salmon, peas, onion, and parmesan.", "italian", ["high-protein", "gluten-free"], ["nut-free"], ["salmon", "rice", "peas", "parmesan"], ["32 min", "High protein", "Gluten-free", "Italian"]),
  recipe("Mushroom bean bruschetta", "White beans, mushrooms, tomatoes, and basil piled onto toast.", "italian", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "mushrooms", "tomatoes", "bread"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Turkey tomato meatballs", "Turkey meatballs simmered with tomatoes and served over rice or pasta.", "italian", ["high-protein", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "tomatoes", "onion", "rice"], ["32 min", "High protein", "Italian", "Low cost"]),
  recipe("Farro chickpea salad", "Farro, chickpeas, cucumber, tomatoes, and basil for a make-ahead salad.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["farro", "chickpeas", "cucumber", "tomatoes"], ["20 min", "Vegan", "High protein", "Italian"]),
  recipe("Kale white bean pasta", "Pasta, white beans, kale, tomatoes, and garlic in a pantry sauce.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["pasta", "white beans", "kale", "tomatoes"], ["24 min", "Vegan", "High protein", "Low cost"]),
  recipe("Ricotta pea toast", "Ricotta, peas, lemon, and herbs on toast for a quick vegetarian meal.", "italian", ["vegetarian", "high-protein", "quick", "low-cost"], ["nut-free"], ["ricotta", "peas", "bread", "lemon"], ["10 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Egg tomato polenta", "Eggs, tomato sauce, spinach, and polenta make a quick gluten-free bowl.", "italian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["eggs", "tomatoes", "spinach", "polenta"], ["18 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Sardine lemon pasta", "Sardines, pasta, lemon, parsley, and tomatoes make a pantry dinner.", "italian", ["high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["sardines", "pasta", "lemon", "tomatoes"], ["18 min", "High protein", "Quick", "Low cost"]),
  recipe("Tofu caponata rice", "Tofu, eggplant, tomatoes, olives, and rice make a vegan caponata bowl.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "eggplant", "tomatoes", "rice"], ["28 min", "Vegan", "Gluten-free", "High protein"]),

  recipe("Pinto bean taco salad", "Pinto beans, lettuce, tomatoes, corn, and avocado in a quick taco salad.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["pinto beans", "lettuce", "tomatoes", "corn"], ["12 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Chicken avocado lettuce tacos", "Chicken, avocado, tomatoes, and lettuce leaves make light tacos.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "avocado", "lettuce", "tomatoes"], ["18 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Sweet corn egg skillet", "Eggs, corn, potatoes, peppers, and salsa in a quick breakfast skillet.", "mexican", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "corn", "potatoes", "peppers"], ["18 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Tofu enchilada rice", "Tofu, rice, beans, tomatoes, and enchilada sauce make a vegan bowl.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "rice", "black beans", "tomatoes"], ["28 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Shrimp black bean bowl", "Shrimp, black beans, rice, salsa, and cabbage in a high-protein bowl.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["shrimp", "black beans", "rice", "cabbage"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Lentil stuffed peppers", "Peppers stuffed with lentils, rice, tomatoes, and corn.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["peppers", "lentils", "rice", "tomatoes"], ["38 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Turkey zucchini taco boats", "Zucchini boats filled with turkey, beans, tomatoes, and spices.", "mexican", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["turkey", "zucchini", "black beans", "tomatoes"], ["32 min", "High protein", "Gluten-free", "Mexican"]),
  recipe("Breakfast potato tacos", "Potatoes, eggs, peppers, and salsa tucked into warm tortillas.", "mexican", ["vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "eggs", "peppers", "tortillas"], ["20 min", "Vegetarian", "Quick", "Low cost"]),
  recipe("Bean corn tostadas", "Crisp tostadas topped with beans, corn, lettuce, and tomatoes.", "mexican", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["beans", "corn", "lettuce", "tomatoes"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Salmon salsa rice", "Salmon, rice, salsa, avocado, and cabbage for a fresh bowl.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["salmon", "rice", "salsa", "avocado"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Mushroom black bean soup", "Mushrooms, black beans, tomatoes, corn, and peppers in a hearty soup.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["mushrooms", "black beans", "tomatoes", "corn"], ["30 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Quinoa chickpea burrito bowl", "Quinoa, chickpeas, tomatoes, corn, and lettuce make a vegan bowl.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["quinoa", "chickpeas", "tomatoes", "corn"], ["18 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Beef pepper lettuce cups", "Beef, peppers, black beans, and salsa served in lettuce cups.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beef", "peppers", "black beans", "lettuce"], ["20 min", "High protein", "Gluten-free", "Quick"]),

  recipe("Tofu saag rice", "Tofu, spinach, tomatoes, and rice in a dairy-free saag-style bowl.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "spinach", "tomatoes", "rice"], ["30 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Chickpea cucumber chaat", "Chickpeas, cucumber, potatoes, tomatoes, and yogurt-free chaat spices.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "cucumber", "potatoes", "tomatoes"], ["15 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Chicken spinach curry", "Chicken, spinach, tomatoes, and rice simmer into a high-protein curry.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["chicken", "spinach", "tomatoes", "rice"], ["32 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Lentil coconut soup", "Red lentils, coconut milk, carrots, and spinach make a creamy vegan soup.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["red lentils", "coconut milk", "carrots", "spinach"], ["28 min", "Vegan", "High protein", "Gluten-free"]),
  recipe("Potato pea curry", "Potatoes, peas, tomatoes, and rice make a low-cost vegan curry.", "indian", ["vegan", "vegetarian", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "peas", "tomatoes", "rice"], ["30 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Turkey keema rice", "Ground turkey, peas, tomatoes, and rice in a quick keema-style skillet.", "indian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["turkey", "peas", "tomatoes", "rice"], ["24 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Eggplant chickpea masala", "Eggplant, chickpeas, tomatoes, and rice in a hearty vegan masala.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["eggplant", "chickpeas", "tomatoes", "rice"], ["34 min", "Vegan", "High protein", "Low cost"]),
  recipe("Salmon tomato curry", "Salmon, tomatoes, coconut milk, spinach, and rice in a mild curry.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "tomatoes", "coconut milk", "spinach"], ["28 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Mung bean vegetable khichdi", "Mung beans, rice, carrots, peas, and spices cook into a soft one-pot meal.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["mung beans", "rice", "carrots", "peas"], ["35 min", "Vegan", "High protein", "Low cost"]),
  recipe("Paneer cucumber wrap", "Paneer, cucumber, tomatoes, spinach, and flatbread in a vegetarian wrap.", "indian", ["vegetarian", "high-protein", "quick"], ["nut-free"], ["paneer", "cucumber", "tomatoes", "flatbread"], ["15 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Tofu cauliflower biryani", "Tofu, cauliflower, rice, peas, and spices in a vegan biryani-style pan.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "cauliflower", "rice", "peas"], ["34 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Red bean spinach curry", "Kidney beans, spinach, tomatoes, and rice in a high-protein curry.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["kidney beans", "spinach", "tomatoes", "rice"], ["30 min", "Vegan", "High protein", "Low cost"]),
  recipe("Yogurt lentil bowl", "Lentils, Greek yogurt, cucumber, tomatoes, and rice in a cooling bowl.", "indian", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["nut-free"], ["lentils", "greek yogurt", "cucumber", "rice"], ["18 min", "Vegetarian", "High protein", "Quick"]),

  recipe("Chicken bean soup", "Chicken, white beans, carrots, celery, and tomatoes in a simple soup.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chicken", "white beans", "carrots", "celery"], ["32 min", "High protein", "Gluten-free", "Low cost"]),
  recipe("Tofu ranch potato bowl", "Tofu, potatoes, lettuce, cucumber, and dairy-free ranch-style dressing.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "potatoes", "lettuce", "cucumber"], ["25 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Turkey lettuce burger bowls", "Turkey, lettuce, tomatoes, potatoes, and pickles in a burger-style bowl.", "american", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["turkey", "lettuce", "tomatoes", "potatoes"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Salmon corn chowder", "Salmon, corn, potatoes, milk, and celery in a hearty chowder.", "american", ["high-protein", "gluten-free"], ["nut-free"], ["salmon", "corn", "potatoes", "milk"], ["35 min", "High protein", "Gluten-free", "American"]),
  recipe("Chickpea avocado toast", "Chickpeas, avocado, tomatoes, and bread make a quick plant-based toast.", "american", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "avocado", "tomatoes", "bread"], ["10 min", "Vegan", "High protein", "Quick"]),
  recipe("Breakfast bean hash", "Beans, potatoes, eggs, peppers, and onions in a protein breakfast skillet.", "american", ["vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["beans", "potatoes", "eggs", "peppers"], ["24 min", "Vegetarian", "High protein", "Low cost"]),
  recipe("BBQ chicken rice skillet", "Chicken, rice, corn, tomatoes, and BBQ sauce make a quick skillet.", "american", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "rice", "corn", "tomatoes"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Lentil shepherd pie", "Lentils, potatoes, carrots, peas, and tomatoes baked into a vegan pie.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "potatoes", "carrots", "peas"], ["42 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Tuna white bean lettuce wraps", "Tuna, white beans, cucumber, and tomatoes wrapped in lettuce.", "american", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tuna", "white beans", "lettuce", "cucumber"], ["10 min", "High protein", "Quick", "Gluten-free"]),
  recipe("Broccoli tofu grain bowl", "Tofu, broccoli, rice, carrots, and a simple herb dressing.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "broccoli", "rice", "carrots"], ["20 min", "Vegan", "High protein", "Quick"]),
  recipe("Beef potato skillet", "Beef, potatoes, peppers, onions, and tomatoes in a filling skillet.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["beef", "potatoes", "peppers", "tomatoes"], ["28 min", "High protein", "Gluten-free", "American"]),
  recipe("Turkey egg breakfast cups", "Turkey, eggs, spinach, peppers, and potatoes baked into breakfast cups.", "american", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["turkey", "eggs", "spinach", "peppers"], ["30 min", "High protein", "Gluten-free", "Batch cook"]),
  recipe("Sweet potato black bean bake", "Sweet potatoes, black beans, corn, tomatoes, and peppers in a vegan bake.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["sweet potato", "black beans", "corn", "tomatoes"], ["38 min", "Vegan", "Gluten-free", "Low cost"]),

  recipe("Lemon lentil orzo soup", "Lentils, orzo, carrots, and lemon make a bright low-cost soup.", "mediterranean", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "orzo", "carrots", "lemon"], ["28 min", "Vegan", "High protein", "Mediterranean"]),
  recipe("Feta cucumber chickpea toast", "Chickpeas, feta, cucumber, tomatoes, and toast become a quick lunch.", "mediterranean", ["vegetarian", "high-protein", "quick", "low-cost"], ["nut-free"], ["chickpeas", "feta", "cucumber", "bread"], ["12 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Roasted cauliflower hummus bowl", "Cauliflower, hummus, rice, and cucumber make a filling vegan bowl.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["cauliflower", "hummus", "rice", "cucumber"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Sardine potato tomato plate", "Sardines, potatoes, tomatoes, and parsley make a fast protein plate.", "mediterranean", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["sardines", "potatoes", "tomatoes", "parsley"], ["18 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Halloumi pepper rice skillet", "Halloumi, peppers, rice, and tomatoes cook into a salty vegetarian skillet.", "mediterranean", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["halloumi", "peppers", "rice", "tomatoes"], ["22 min", "Vegetarian", "Gluten-free", "High protein"]),
  recipe("White bean kale pita", "White beans, kale, cucumber, and pita make a cheap Mediterranean meal.", "mediterranean", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "kale", "cucumber", "pita"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Tomato eggplant couscous", "Eggplant, tomatoes, couscous, and chickpeas make a warm vegan bowl.", "mediterranean", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["eggplant", "tomatoes", "couscous", "chickpeas"], ["30 min", "Vegan", "High protein", "Low cost"]),
  recipe("Chicken cucumber tzatziki bowl", "Chicken, cucumber, yogurt, rice, and tomatoes make a fresh high-protein bowl.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["nut-free"], ["chicken", "cucumber", "greek yogurt", "rice"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Garlic shrimp tomato rice", "Shrimp, tomatoes, rice, garlic, and spinach cook in one pan.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["shrimp", "tomatoes", "rice", "spinach"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Olive tuna chickpea pasta", "Tuna, chickpeas, olives, tomatoes, and pasta make a pantry-heavy dinner.", "mediterranean", ["high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tuna", "chickpeas", "olives", "pasta"], ["20 min", "High protein", "Quick", "Low cost"]),
  recipe("Zucchini lentil patties", "Lentils, zucchini, carrots, and herbs form pan-seared vegan patties.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "zucchini", "carrots", "parsley"], ["32 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Herbed tofu tabbouleh", "Tofu, bulgur, cucumber, tomatoes, and parsley make a protein tabbouleh.", "mediterranean", ["vegan", "vegetarian", "high-protein", "quick"], ["dairy-free", "nut-free"], ["tofu", "bulgur", "cucumber", "tomatoes"], ["18 min", "Vegan", "High protein", "Quick"]),
  recipe("Broccoli feta egg bake", "Eggs, broccoli, feta, and potatoes bake into a vegetarian dinner.", "mediterranean", ["vegetarian", "high-protein", "gluten-free"], ["nut-free"], ["eggs", "broccoli", "feta", "potatoes"], ["32 min", "Vegetarian", "Gluten-free", "High protein"]),
  recipe("Mushroom barley lemon soup", "Mushrooms, barley, carrots, and lemon make a simple vegan soup.", "mediterranean", ["vegan", "vegetarian", "low-cost"], ["dairy-free", "nut-free"], ["mushrooms", "barley", "carrots", "lemon"], ["35 min", "Vegan", "Low cost", "Mediterranean"]),
  recipe("Red pepper white bean dip plate", "White beans, roasted peppers, carrots, and cucumber become a no-cook plate.", "mediterranean", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["white beans", "peppers", "carrots", "cucumber"], ["10 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Salmon spinach quinoa", "Salmon, quinoa, spinach, and tomatoes make a high-protein bowl.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["salmon", "quinoa", "spinach", "tomatoes"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Turkey tomato lettuce wraps", "Turkey, tomatoes, cucumber, and rice fill crisp lettuce wraps.", "mediterranean", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["turkey", "tomatoes", "lettuce", "rice"], ["18 min", "High protein", "Gluten-free", "Quick"]),

  recipe("Tofu mango rice salad", "Tofu, mango, cucumber, rice, and carrots make a chilled vegan salad.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "mango", "cucumber", "rice"], ["16 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Chicken mushroom udon", "Chicken, mushrooms, udon noodles, and spinach cook into a quick soup bowl.", "asian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["chicken", "mushrooms", "udon noodles", "spinach"], ["22 min", "High protein", "Quick", "Asian"]),
  recipe("Tempeh green bean rice", "Tempeh, green beans, rice, and carrots make a high-protein skillet.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tempeh", "green beans", "rice", "carrots"], ["20 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Salmon miso potato bowl", "Salmon, potatoes, spinach, and miso dressing make a hearty bowl.", "asian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "potatoes", "spinach", "miso"], ["28 min", "High protein", "Gluten-free", "Asian"]),
  recipe("Lentil coconut noodle soup", "Lentils, coconut milk, noodles, and carrots simmer into a creamy soup.", "asian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "coconut milk", "noodles", "carrots"], ["25 min", "Vegan", "High protein", "Low cost"]),
  recipe("Beef pepper fried rice", "Beef, peppers, rice, eggs, and ginger make a fast skillet meal.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beef", "peppers", "rice", "eggs"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Eggplant tofu basil rice", "Eggplant, tofu, basil, and rice cook into a vegan basil bowl.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["eggplant", "tofu", "basil", "rice"], ["26 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Shrimp edamame noodle bowl", "Shrimp, edamame, noodles, and cucumber make a high-protein bowl.", "asian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["shrimp", "edamame", "noodles", "cucumber"], ["18 min", "High protein", "Quick", "Asian"]),
  recipe("Cucumber avocado tofu rolls", "Tofu, avocado, cucumber, rice, and carrots roll into a quick sushi-style meal.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "avocado", "cucumber", "rice"], ["15 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Pork cabbage rice skillet", "Pork, cabbage, carrots, and rice make a simple high-protein skillet.", "asian", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["pork", "cabbage", "carrots", "rice"], ["22 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Chickpea ginger noodle salad", "Chickpeas, noodles, cucumber, and ginger make a nut-free cold salad.", "asian", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "noodles", "cucumber", "ginger"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Kimchi tofu potato hash", "Tofu, kimchi, potatoes, and spinach make a spicy vegan hash.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "kimchi", "potatoes", "spinach"], ["20 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Turkey ginger soba cups", "Turkey, soba noodles, lettuce, and carrots make quick ginger cups.", "asian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["turkey", "soba noodles", "lettuce", "carrots"], ["18 min", "High protein", "Quick", "Asian"]),
  recipe("Mushroom pea ramen", "Mushrooms, peas, ramen noodles, and spinach make a low-cost soup.", "asian", ["vegan", "vegetarian", "quick", "low-cost"], ["dairy-free", "nut-free"], ["mushrooms", "peas", "ramen noodles", "spinach"], ["16 min", "Vegan", "Quick", "Low cost"]),
  recipe("Tuna edamame rice salad", "Tuna, edamame, rice, cucumber, and carrots make a chilled protein salad.", "asian", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tuna", "edamame", "rice", "cucumber"], ["14 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Broccoli egg noodle soup", "Eggs, broccoli, noodles, and carrots cook into a comforting quick soup.", "asian", ["vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "broccoli", "noodles", "carrots"], ["18 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Sweet chili tofu lettuce bowls", "Tofu, lettuce, cucumber, and rice make sweet chili vegan bowls.", "asian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "lettuce", "cucumber", "rice"], ["18 min", "Vegan", "Gluten-free", "Quick"]),

  recipe("Cannellini kale polenta", "Cannellini beans, kale, tomatoes, and polenta make a gluten-free Italian bowl.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "kale", "tomatoes", "polenta"], ["25 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Chickpea tomato gnocchi", "Gnocchi, chickpeas, tomatoes, and spinach cook into a fast skillet.", "italian", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["gnocchi", "chickpeas", "tomatoes", "spinach"], ["18 min", "Vegan", "High protein", "Quick"]),
  recipe("Turkey zucchini pasta", "Turkey, zucchini, pasta, and tomatoes make a high-protein dinner.", "italian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["turkey", "zucchini", "pasta", "tomatoes"], ["24 min", "High protein", "Quick", "Italian"]),
  recipe("Eggplant white bean caponata", "Eggplant, white beans, tomatoes, and olives simmer into a vegan caponata.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["eggplant", "white beans", "tomatoes", "olives"], ["32 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Salmon lemon risotto", "Salmon, rice, peas, and lemon make a high-protein risotto.", "italian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "rice", "peas", "lemon"], ["32 min", "High protein", "Gluten-free", "Italian"]),
  recipe("Spinach mushroom lasagna skillet", "Mushrooms, spinach, ricotta, and pasta create a skillet lasagna.", "italian", ["vegetarian", "high-protein"], ["nut-free"], ["mushrooms", "spinach", "ricotta", "pasta"], ["30 min", "Vegetarian", "High protein", "Italian"]),
  recipe("Pesto tofu pasta", "Tofu, pasta, basil, tomatoes, and spinach make a high-protein vegan pasta.", "italian", ["vegan", "vegetarian", "high-protein", "quick"], ["dairy-free", "nut-free"], ["tofu", "pasta", "basil", "tomatoes"], ["22 min", "Vegan", "High protein", "Quick"]),
  recipe("Broccoli ricotta rice bake", "Broccoli, ricotta, rice, and eggs bake into a vegetarian casserole.", "italian", ["vegetarian", "high-protein", "gluten-free"], ["nut-free"], ["broccoli", "ricotta", "rice", "eggs"], ["35 min", "Vegetarian", "Gluten-free", "High protein"]),
  recipe("Lentil spinach minestrone", "Lentils, spinach, tomatoes, carrots, and pasta make a hearty soup.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "spinach", "tomatoes", "pasta"], ["32 min", "Vegan", "High protein", "Low cost"]),
  recipe("Chicken bean bruschetta bowls", "Chicken, white beans, tomatoes, basil, and bread make a warm bowl.", "italian", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["chicken", "white beans", "tomatoes", "bread"], ["20 min", "High protein", "Quick", "Italian"]),
  recipe("Tomato tuna white bean toast", "Tuna, white beans, tomatoes, and basil pile onto toast.", "italian", ["high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["tuna", "white beans", "tomatoes", "bread"], ["12 min", "High protein", "Quick", "Low cost"]),
  recipe("Zucchini chickpea frittata", "Eggs, zucchini, chickpeas, and tomatoes make a protein-rich frittata.", "italian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["eggs", "zucchini", "chickpeas", "tomatoes"], ["18 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Mushroom pea farro", "Farro, mushrooms, peas, and parmesan make a filling vegetarian meal.", "italian", ["vegetarian", "high-protein"], ["nut-free"], ["farro", "mushrooms", "peas", "parmesan"], ["28 min", "Vegetarian", "High protein", "Italian"]),
  recipe("Beef tomato pasta bake", "Beef, tomatoes, pasta, and spinach bake into a high-protein dinner.", "italian", ["high-protein", "low-cost"], ["dairy-free", "nut-free"], ["beef", "tomatoes", "pasta", "spinach"], ["35 min", "High protein", "Low cost", "Italian"]),
  recipe("White bean pesto potatoes", "White beans, potatoes, basil, and tomatoes make a gluten-free pesto bowl.", "italian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["white beans", "potatoes", "basil", "tomatoes"], ["20 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Sardine tomato rice skillet", "Sardines, rice, tomatoes, and spinach cook into a pantry skillet.", "italian", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["sardines", "rice", "tomatoes", "spinach"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Roasted pepper lentil pasta", "Lentils, roasted peppers, pasta, and tomatoes make a vegan high-protein dinner.", "italian", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "peppers", "pasta", "tomatoes"], ["26 min", "Vegan", "High protein", "Low cost"]),

  recipe("Pinto bean potato tacos", "Pinto beans, potatoes, lettuce, and salsa fill low-cost tacos.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["pinto beans", "potatoes", "lettuce", "salsa"], ["24 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Chicken corn lettuce bowls", "Chicken, corn, lettuce, tomatoes, and rice make quick taco bowls.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "corn", "lettuce", "rice"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Tofu black bean chili", "Tofu, black beans, tomatoes, and peppers make a vegan chili.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["tofu", "black beans", "tomatoes", "peppers"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Shrimp avocado tostada salad", "Shrimp, avocado, cabbage, corn, and tostadas make a fresh salad.", "mexican", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["shrimp", "avocado", "cabbage", "corn"], ["18 min", "High protein", "Quick", "Mexican"]),
  recipe("Egg pepper breakfast burrito bowl", "Eggs, peppers, potatoes, and black beans make a breakfast bowl.", "mexican", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "peppers", "potatoes", "black beans"], ["18 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Lentil corn tortilla soup", "Lentils, corn, tomatoes, and tortillas simmer into a vegan soup.", "mexican", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "corn", "tomatoes", "tortillas"], ["28 min", "Vegan", "High protein", "Low cost"]),
  recipe("Beef zucchini enchilada skillet", "Beef, zucchini, black beans, and tomatoes cook with enchilada spices.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["beef", "zucchini", "black beans", "tomatoes"], ["24 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Salmon cabbage taco bowl", "Salmon, cabbage, avocado, rice, and salsa make a high-protein bowl.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["salmon", "cabbage", "avocado", "rice"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Mushroom pinto fajitas", "Mushrooms, pinto beans, peppers, and tortillas make vegetarian fajitas.", "mexican", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["mushrooms", "pinto beans", "peppers", "tortillas"], ["20 min", "Vegan", "High protein", "Quick"]),
  recipe("Turkey sweet potato chili", "Turkey, sweet potatoes, beans, and tomatoes make a batch chili.", "mexican", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "sweet potato", "beans", "tomatoes"], ["35 min", "High protein", "Gluten-free", "Batch cook"]),
  recipe("Chickpea tomato salsa wraps", "Chickpeas, tomatoes, lettuce, and salsa wrap into a quick vegan meal.", "mexican", ["vegan", "vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "tomatoes", "lettuce", "salsa"], ["12 min", "Vegan", "High protein", "Quick"]),
  recipe("Black bean quinoa soup", "Black beans, quinoa, tomatoes, and corn make a gluten-free soup.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["black beans", "quinoa", "tomatoes", "corn"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Potato egg salsa skillet", "Potatoes, eggs, salsa, and peppers cook into a quick breakfast skillet.", "mexican", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "eggs", "salsa", "peppers"], ["20 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Tofu corn nacho bowl", "Tofu, corn, black beans, tomatoes, and tortilla chips make a vegan bowl.", "mexican", ["vegan", "vegetarian", "high-protein", "quick"], ["dairy-free", "nut-free"], ["tofu", "corn", "black beans", "tomatoes"], ["15 min", "Vegan", "High protein", "Quick"]),
  recipe("Tuna avocado bean salad", "Tuna, avocado, beans, corn, and tomatoes make a no-cook salad.", "mexican", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tuna", "avocado", "beans", "corn"], ["10 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Chicken bean stuffed zucchini", "Chicken, beans, tomatoes, and zucchini bake into a high-protein meal.", "mexican", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["chicken", "beans", "tomatoes", "zucchini"], ["32 min", "High protein", "Gluten-free", "Mexican"]),
  recipe("Roasted carrot taco rice", "Carrots, rice, black beans, and salsa make a cheap vegan taco bowl.", "mexican", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["carrots", "rice", "black beans", "salsa"], ["25 min", "Vegan", "Gluten-free", "Low cost"]),

  recipe("Chickpea pumpkin curry", "Chickpeas, pumpkin, tomatoes, and rice simmer into a vegan curry.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chickpeas", "pumpkin", "tomatoes", "rice"], ["32 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Tofu pea tikka skillet", "Tofu, peas, tomatoes, and rice cook in a dairy-free tikka-style sauce.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "peas", "tomatoes", "rice"], ["28 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Lentil tomato rice pancakes", "Lentils, rice, tomatoes, and spinach become savory pan cakes.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "rice", "tomatoes", "spinach"], ["30 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Chicken cauliflower curry bowl", "Chicken, cauliflower, tomatoes, and rice make a high-protein curry bowl.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["chicken", "cauliflower", "tomatoes", "rice"], ["32 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Egg spinach masala toast", "Eggs, spinach, tomatoes, and toast make a quick masala breakfast.", "indian", ["vegetarian", "high-protein", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "spinach", "tomatoes", "bread"], ["15 min", "Vegetarian", "High protein", "Quick"]),
  recipe("Coconut kidney bean stew", "Kidney beans, coconut milk, tomatoes, and rice make a creamy vegan stew.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["kidney beans", "coconut milk", "tomatoes", "rice"], ["34 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Paneer pepper rice bowl", "Paneer, peppers, tomatoes, and rice make a vegetarian high-protein bowl.", "indian", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["paneer", "peppers", "tomatoes", "rice"], ["22 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Fish spinach dal", "Fish, lentils, spinach, and tomatoes cook into a high-protein dal.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["fish", "lentils", "spinach", "tomatoes"], ["30 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Potato chickpea dosa bowl", "Potatoes, chickpeas, cucumber, and rice make a dosa-inspired bowl.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["potatoes", "chickpeas", "cucumber", "rice"], ["26 min", "Vegan", "Gluten-free", "Low cost"]),
  recipe("Turkey lentil keema", "Turkey, lentils, peas, and tomatoes cook into a quick keema.", "indian", ["high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "lentils", "peas", "tomatoes"], ["24 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Red lentil carrot soup", "Red lentils, carrots, tomatoes, and rice make a fast vegan soup.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["red lentils", "carrots", "tomatoes", "rice"], ["22 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Tofu cucumber kachumber bowl", "Tofu, cucumber, tomatoes, rice, and lemon make a fresh vegan bowl.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "cucumber", "tomatoes", "rice"], ["15 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Beef tomato curry rice", "Beef, tomatoes, spinach, and rice simmer into a high-protein curry.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["beef", "tomatoes", "spinach", "rice"], ["32 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Mushroom pea pulao", "Mushrooms, peas, rice, and carrots make a quick vegetarian pulao.", "indian", ["vegan", "vegetarian", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["mushrooms", "peas", "rice", "carrots"], ["20 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Salmon chickpea curry", "Salmon, chickpeas, tomatoes, and rice make a high-protein curry.", "indian", ["high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["salmon", "chickpeas", "tomatoes", "rice"], ["30 min", "High protein", "Gluten-free", "Indian"]),
  recipe("Cauliflower tofu dal bowl", "Cauliflower, tofu, lentils, and rice make a vegan protein bowl.", "indian", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["cauliflower", "tofu", "lentils", "rice"], ["32 min", "Vegan", "Gluten-free", "High protein"]),

  recipe("Chicken broccoli potato soup", "Chicken, broccoli, potatoes, and carrots make a hearty soup.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["chicken", "broccoli", "potatoes", "carrots"], ["32 min", "High protein", "Gluten-free", "Low cost"]),
  recipe("Vegan bean sloppy joes", "Beans, tomatoes, peppers, and bread make low-cost vegan sloppy joes.", "american", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["beans", "tomatoes", "peppers", "bread"], ["25 min", "Vegan", "High protein", "Low cost"]),
  recipe("Egg spinach potato skillet", "Eggs, spinach, potatoes, and peppers cook into a quick breakfast skillet.", "american", ["vegetarian", "high-protein", "gluten-free", "quick", "low-cost"], ["dairy-free", "nut-free"], ["eggs", "spinach", "potatoes", "peppers"], ["18 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Turkey corn pasta salad", "Turkey, corn, pasta, cucumber, and tomatoes make a chilled protein salad.", "american", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["turkey", "corn", "pasta", "cucumber"], ["18 min", "High protein", "Quick", "American"]),
  recipe("Salmon cucumber toast", "Salmon, cucumber, tomatoes, and bread make a fast high-protein toast.", "american", ["high-protein", "quick"], ["dairy-free", "nut-free"], ["salmon", "cucumber", "tomatoes", "bread"], ["10 min", "High protein", "Quick", "American"]),
  recipe("Beef bean rice casserole", "Beef, beans, rice, tomatoes, and peppers bake into a filling casserole.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["beef", "beans", "rice", "tomatoes"], ["38 min", "High protein", "Gluten-free", "Low cost"]),
  recipe("Tofu sweet potato salad", "Tofu, sweet potatoes, lettuce, cucumber, and tomatoes make a vegan salad.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["tofu", "sweet potato", "lettuce", "cucumber"], ["20 min", "Vegan", "Gluten-free", "Quick"]),
  recipe("Tuna chickpea melt", "Tuna, chickpeas, tomatoes, cheese, and bread make a protein melt.", "american", ["high-protein", "quick", "low-cost"], ["nut-free"], ["tuna", "chickpeas", "cheese", "bread"], ["14 min", "High protein", "Quick", "Low cost"]),
  recipe("Lentil tomato mac", "Lentils, pasta, tomatoes, and carrots make a low-cost plant protein mac.", "american", ["vegan", "vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["lentils", "pasta", "tomatoes", "carrots"], ["28 min", "Vegan", "High protein", "Low cost"]),
  recipe("Shrimp corn lettuce cups", "Shrimp, corn, lettuce, tomatoes, and cucumber make quick cups.", "american", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["shrimp", "corn", "lettuce", "tomatoes"], ["14 min", "High protein", "Gluten-free", "Quick"]),
  recipe("Chicken avocado grain bowl", "Chicken, avocado, quinoa, cucumber, and tomatoes make a fresh bowl.", "american", ["high-protein", "gluten-free", "quick"], ["dairy-free", "nut-free"], ["chicken", "avocado", "quinoa", "cucumber"], ["20 min", "High protein", "Gluten-free", "Quick"]),
  recipe("White bean mushroom pot pie", "White beans, mushrooms, carrots, peas, and pastry make a vegetarian pie.", "american", ["vegetarian", "high-protein", "low-cost"], ["dairy-free", "nut-free"], ["white beans", "mushrooms", "carrots", "peas"], ["40 min", "Vegetarian", "High protein", "Low cost"]),
  recipe("Turkey kale quinoa soup", "Turkey, kale, quinoa, carrots, and tomatoes make a high-protein soup.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["turkey", "kale", "quinoa", "carrots"], ["32 min", "High protein", "Gluten-free", "Low cost"]),
  recipe("BBQ tofu baked potatoes", "Tofu, potatoes, corn, tomatoes, and BBQ sauce make a vegan plate.", "american", ["vegan", "vegetarian", "high-protein", "gluten-free"], ["dairy-free", "nut-free"], ["tofu", "potatoes", "corn", "tomatoes"], ["30 min", "Vegan", "Gluten-free", "High protein"]),
  recipe("Egg salad lettuce boats", "Eggs, lettuce, cucumber, potatoes, and yogurt dressing make quick boats.", "american", ["vegetarian", "high-protein", "gluten-free", "quick"], ["nut-free"], ["eggs", "lettuce", "cucumber", "greek yogurt"], ["12 min", "Vegetarian", "Gluten-free", "Quick"]),
  recipe("Beef cabbage tomato skillet", "Beef, cabbage, tomatoes, potatoes, and peppers cook in one pan.", "american", ["high-protein", "gluten-free", "low-cost"], ["dairy-free", "nut-free"], ["beef", "cabbage", "tomatoes", "potatoes"], ["28 min", "High protein", "Gluten-free", "Low cost"])
];

const defaultShoppingList = [
  {
    id: crypto.randomUUID(),
    item: "Chickpeas",
    quantity: "2 cans",
    category: "Pantry",
    source: "Tomato chickpea stew",
    status: "need"
  },
  {
    id: crypto.randomUUID(),
    item: "Ginger",
    quantity: "1 knob",
    category: "Produce",
    source: "Ginger mushroom rice bowl",
    status: "need"
  }
];

const state = {
  currentUser: null,
  data: null,
  activeView: "dashboard",
  openInventoryZone: null,
  activeInventoryZone: null,
  receiptScanCount: 0,
  activeRecipeKey: null,
  ollamaIngredientMatches: new Map(),
  ollamaIngredientPending: new Set(),
  ollamaIngredientSupervisorAvailable: null,
  pendingReceiptReview: null,
  search: "",
  recipeStatus: "Expanded local recipe catalog loaded. TheMealDB can still be fetched live."
};

const viewTitles = {
  dashboard: "Dashboard",
  inventory: "Inventory",
  recipes: "Recipes",
  shoppingList: "Shopping list",
  impact: "Impact",
  settings: "Settings"
};

function viewTitleLabel(view) {
  return t(`view.${view}`) || viewTitles[view] || view;
}

const authScreen = document.querySelector("#authScreen");
const appShell = document.querySelector("#appShell");
const authMessage = document.querySelector("#authMessage");
const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");
const languageForm = document.querySelector("#languageForm");
const settingsForm = document.querySelector("#settingsForm");
const dismissedRecipesList = document.querySelector("#dismissedRecipesList");
const groceryQuantityAmountInput = document.querySelector("#groceryForm [name=\"quantityAmount\"]");
const groceryQuantityUnitSelect = document.querySelector("#groceryForm [name=\"quantityUnit\"]");
const toast = document.querySelector("#toast");
const recipeModal = document.querySelector("#recipeModal");
const recipeModalContent = document.querySelector("#recipeModalContent");
const receiptReviewModal = document.querySelector("#receiptReviewModal");
const receiptReviewContent = document.querySelector("#receiptReviewContent");
const receiptScanLoading = document.querySelector("#receiptScanLoading");
const receiptScanLoadingText = document.querySelector("#receiptScanLoadingText");
let lastRecipeFocus = null;

class MercadonaReceiptParser {
  parseReceipt(rawText) {
    const lines = String(rawText || "")
      .split(/\r?\n/)
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    if (!lines.length) return [];

    const tableStart = this.findTableStart(lines);
    const startIndex = tableStart === -1 ? 0 : tableStart;
    const tableEnd = this.findTableEnd(lines, startIndex);
    const items = [];

    for (let index = startIndex; index < tableEnd; index += 1) {
      const line = lines[index];
      if (!line || this.isIgnorableLine(line)) continue;

      const weightedItem = this.parseWeightedItem(lines, index);
      if (weightedItem) {
        items.push(weightedItem.item);
        index = weightedItem.nextIndex;
        continue;
      }

      const normalItem = this.parseNormalItem(line);
      if (normalItem) items.push(normalItem);
    }

    return items.filter((item) => item?.name);
  }

  findTableStart(lines) {
    for (let index = 0; index < lines.length; index += 1) {
      const normalized = this.normalizeForMatching(lines[index]);
      const hasDescription = normalized.includes("descripcion") || normalized.includes("descripci");
      const hasPrice = normalized.includes("precio") || normalized.includes("importe");
      if (!hasDescription || !hasPrice) continue;
      let start = index + 1;
      while (start < lines.length && this.isSeparatorLine(lines[start])) start += 1;
      return start;
    }
    return -1;
  }

  findTableEnd(lines, startIndex = 0) {
    for (let index = startIndex; index < lines.length; index += 1) {
      const normalized = this.normalizeForMatching(lines[index]);
      if (/\btotal\b/.test(normalized) || normalized.includes("tarjeta") || normalized.includes("efectivo")) {
        return index;
      }
    }
    return lines.length;
  }

  parseNormalItem(line) {
    const matches = [...line.matchAll(/\d+[,.]\d{2}/g)];
    if (!matches.length) return null;

    const firstPriceIndex = matches[0].index ?? -1;
    if (firstPriceIndex <= 0) return null;

    const rawName = line.slice(0, firstPriceIndex).trim();
    const name = this.cleanItemName(rawName);
    if (!name) return null;

    const prices = matches.map((match) => this.parseSpanishNumber(match[0])).filter((value) => Number.isFinite(value));
    if (!prices.length) return null;

    let unitPrice = prices[0];
    let totalPrice = prices[0];
    let unitCount = 1;

    if (prices.length >= 2) {
      unitPrice = prices[prices.length - 2];
      totalPrice = prices[prices.length - 1];
      const inferredUnits = totalPrice / unitPrice;
      const roundedUnits = Math.round(inferredUnits);
      if (unitPrice > 0 && roundedUnits > 1 && Math.abs(inferredUnits - roundedUnits) < 0.05) {
        unitCount = roundedUnits;
      }
    }

    return {
      name,
      unitPrice,
      totalPrice,
      unitCount,
      quantityText: unitCount === 1 ? "1 item" : `${unitCount} units`
    };
  }

  parseWeightedItem(lines, index) {
    const nameLine = lines[index];
    const detailLine = lines[index + 1];
    if (!nameLine || !detailLine) return null;

    const normalizedDetails = this.normalizeForMatching(detailLine);
    if (!normalizedDetails.includes("kg") || !normalizedDetails.includes("/kg")) return null;

    const priceMatches = [...detailLine.matchAll(/\d+[,.]\d{2,3}/g)];
    const weightMatch = detailLine.match(/(\d+[,.]\d{2,3})\s*kg/i);
    if (!weightMatch || priceMatches.length < 2) return null;

    const name = this.cleanItemName(nameLine);
    const weightKg = this.parseSpanishNumber(weightMatch[1]);
    const unitPrice = this.parseSpanishNumber(priceMatches[priceMatches.length - 2][0]);
    const totalPrice = this.parseSpanishNumber(priceMatches[priceMatches.length - 1][0]);
    if (!name || !Number.isFinite(weightKg) || !Number.isFinite(unitPrice) || !Number.isFinite(totalPrice)) return null;

    return {
      item: {
        name,
        unitPrice,
        totalPrice,
        unitCount: 1,
        weightKg,
        quantityText: `${weightMatch[1]} kg`
      },
      nextIndex: index + 1
    };
  }

  parseSpanishNumber(str) {
    const normalized = String(str || "")
      .replace(/\./g, "")
      .replace(",", ".");
    const value = Number.parseFloat(normalized);
    return Number.isFinite(value) ? value : NaN;
  }

  cleanItemName(name) {
    const collapsed = String(name || "")
      .replace(/[|_=*~`]+/g, " ")
      .replace(/[^\p{L}\p{N}&/%+.\- ]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!collapsed) return "";

    const normalized = this.normalizeForMatching(collapsed);
    if (!/[a-z0-9]/i.test(collapsed) || normalized.length < 2) return "";
    if (/(fecha|hora|ticket|caja|empleado|importe|precio|descripcion|mercadona|iva|subtotal|total)/.test(normalized)) {
      return "";
    }

    return collapsed
      .split(" ")
      .map((word) => {
        if (/^[A-Z0-9]{1,3}$/.test(word)) return word;
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join(" ");
  }

  isIgnorableLine(line) {
    const normalized = this.normalizeForMatching(line);
    if (!normalized) return true;
    if (this.isSeparatorLine(line)) return true;
    return [
      "mercadona",
      "ticket",
      "caja",
      "fecha",
      "hora",
      "tarjeta",
      "efectivo",
      "iva",
      "base imponible",
      "subtotal",
      "total",
      "euros",
      "gracias"
    ].some((fragment) => normalized.includes(fragment));
  }

  isSeparatorLine(line) {
    return /^[-=_.\s]+$/.test(String(line || ""));
  }

  normalizeForMatching(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }
}

const receiptFileInput = document.querySelector("#receiptFileInput");
const mercadonaReceiptParser = new MercadonaReceiptParser();

function loadUsers() {
  let rawUsers = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(USER_KEY) || "[]");
    rawUsers = Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read saved users:", error);
  }
  const stored = rawUsers.map((user) => {
    const fallback = user.email === DEMO_USER.email && !user.preferences ? DEMO_USER.preferences : DEFAULT_PREFERENCES;
    return normalizeUser(user, fallback);
  });
  if (!stored.some((user) => user.email === DEMO_USER.email)) {
    stored.push(normalizeUser(DEMO_USER));
  } else {
    const demo = stored.find((user) => user.email === DEMO_USER.email);
    if (!rawUsers.find((user) => user.email === DEMO_USER.email)?.preferences) {
      demo.preferences = normalizePreferences(DEMO_USER.preferences);
    }
  }
  localStorage.setItem(USER_KEY, JSON.stringify(stored));
  return stored;
}

function saveUsers(users) {
  localStorage.setItem(USER_KEY, JSON.stringify(users));
}

function stateKey(email) {
  return `fresh-ai-state-${email}`;
}

function normalizePreferences(preferences = {}, fallback = DEFAULT_PREFERENCES) {
  return {
    language: normalizeAppLanguage(preferences.language || fallback.language || "en"),
    diet: Array.isArray(preferences.diet) ? preferences.diet : [...fallback.diet],
    cuisine: Array.isArray(preferences.cuisine) ? preferences.cuisine : [...fallback.cuisine],
    restriction: Array.isArray(preferences.restriction) ? preferences.restriction : [...fallback.restriction]
  };
}

function normalizeUser(user, fallback = DEFAULT_PREFERENCES) {
  return {
    ...user,
    preferences: normalizePreferences(user.preferences, fallback)
  };
}

function getCheckedValues(form, name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function collectPreferences(form) {
  return normalizePreferences({
    language: state.currentUser?.preferences?.language || currentAppLanguage(),
    diet: getCheckedValues(form, "diet"),
    cuisine: getCheckedValues(form, "cuisine"),
    restriction: getCheckedValues(form, "restriction")
  });
}

function saveCurrentUserPreferences(preferences) {
  const users = loadUsers();
  const user = users.find((entry) => entry.email === state.currentUser.email);
  if (!user) return;
  user.preferences = normalizePreferences(preferences);
  state.currentUser.preferences = user.preferences;
  saveUsers(users);
  if (state.data) {
    state.data.language = user.preferences.language;
    saveUserData();
  }
}

function saveCurrentUserLanguage(language) {
  const users = loadUsers();
  const user = users.find((entry) => entry.email === state.currentUser.email);
  if (!user) return false;
  const normalizedLanguage = normalizeAppLanguage(language);
  const preferences = normalizePreferences(user.preferences);
  preferences.language = normalizedLanguage;
  user.preferences = preferences;
  state.currentUser.preferences = preferences;
  saveUsers(users);
  if (state.data) {
    state.data.language = normalizedLanguage;
    saveUserData();
  }
  return true;
}

function setPreferenceFormValues(form, preferences) {
  if (!form) return;
  const normalizedPreferences = normalizePreferences(preferences);
  form.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.checked = normalizedPreferences[input.name]?.includes(input.value) || false;
  });
}

function setLanguageFormValue(form, preferences) {
  if (!form) return;
  const languageSelect = form.querySelector("select[name='language']");
  if (languageSelect) languageSelect.value = normalizePreferences(preferences).language;
}

function preferenceSummary() {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const parts = [
    ...preferences.diet.map(formatPreference),
    ...preferences.cuisine.map(formatPreference),
    ...preferences.restriction.map(formatPreference)
  ];
  return parts.length
    ? t("recipes.preferenceMatching", { parts: parts.join(", ") })
    : t("recipes.preferenceEmpty");
}

function formatPreference(value) {
  const key = `preference.${normalizeText(value).replaceAll(" ", "-")}`;
  const translated = I18N[currentAppLanguage()]?.[key];
  if (translated) return translated;
  return value
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function setElementText(selector, key, params = {}) {
  const element = document.querySelector(selector);
  if (element) element.textContent = t(key, params);
}

function setElementsText(selector, keyOrFactory) {
  document.querySelectorAll(selector).forEach((element, index) => {
    const key = typeof keyOrFactory === "function" ? keyOrFactory(element, index) : keyOrFactory;
    if (key) element.textContent = t(key);
  });
}

function setElementAttribute(selector, attribute, key, params = {}) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, t(key, params));
}

function setLabelText(selector, key) {
  const label = document.querySelector(selector);
  if (!label) return;
  const node = [...label.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim());
  if (node) node.textContent = `${t(key)} `;
}

function updateOptionLabels(selectSelector, labelFn) {
  const optionSelector = selectSelector
    .split(",")
    .map((selector) => `${selector.trim()} option`)
    .join(", ");
  document.querySelectorAll(optionSelector).forEach((option) => {
    option.textContent = labelFn(option.value || option.textContent);
  });
}

function updatePreferenceLabels() {
  document.querySelectorAll(".check-option").forEach((label) => {
    const input = label.querySelector("input");
    if (!input) return;
    const value = input.value;
    const key = `preference.${value}`;
    const textNode = [...label.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim());
    if (textNode) textNode.textContent = ` ${t(key)}`;
  });
  document.querySelectorAll(".preference-group > span").forEach((element) => {
    const text = normalizeText(element.textContent);
    if (text === "diet" || text === "dieta") element.textContent = currentAppLanguage() === "es" ? "Dieta" : "Diet";
    if (text === "cuisines" || text === "cocinas") element.textContent = currentAppLanguage() === "es" ? "Cocinas" : "Cuisines";
    if (text === "restrictions" || text === "restricciones") element.textContent = currentAppLanguage() === "es" ? "Restricciones" : "Restrictions";
  });
}

function applyLanguageToStaticDom() {
  const lang = currentAppLanguage();
  syncGlobalI18nApi();
  document.documentElement.lang = lang;
  document.title = t("app.title");
  document.querySelector("#appShell")?.setAttribute("aria-label", t("app.title"));
  document.querySelector(".sidebar")?.setAttribute("aria-label", t("nav.primary"));
  setElementText(".auth-brand div span", "brand.subtitle");
  setElementText(".auth-copy .eyebrow", "auth.eyebrow");
  setElementText("#authTitle", "auth.title");
  setElementText(".auth-copy > p:not(.eyebrow)", "auth.copy");
  setElementText(".auth-proof article:nth-child(1) span", "auth.ecoTarget");
  setElementText(".auth-proof article:nth-child(2) span", "auth.sampleSaved");
  setElementText(".auth-proof article:nth-child(3) span", "auth.consumerAccess");
  document.querySelector(".auth-card")?.setAttribute("aria-label", t("auth.accountAccess"));
  document.querySelector(".auth-tabs")?.setAttribute("aria-label", t("auth.mode"));
  setElementText("#showLogin", "auth.login");
  setElementText("#showSignup", "auth.signup");
  setLabelText("#loginForm label:nth-of-type(1)", "auth.email");
  setLabelText("#loginForm label:nth-of-type(2)", "auth.password");
  setElementText("#loginForm .primary-button", "auth.login");
  setElementText("#fillDemo", "auth.useDemo");
  setLabelText("#signupForm label:nth-of-type(1)", "auth.name");
  setLabelText("#signupForm label:nth-of-type(2)", "auth.email");
  setLabelText("#signupForm label:nth-of-type(3)", "auth.password");
  setElementAttribute("#signupForm input[name='name']", "placeholder", "auth.placeholderName");
  setElementAttribute("#signupForm input[name='email']", "placeholder", "auth.placeholderEmail");
  setElementAttribute("#signupForm input[name='password']", "placeholder", "auth.placeholderPassword");
  setElementAttribute(".auth-copy", "data-label", "auth.receiptToRecipe");
  setElementText("#signupForm legend", "auth.personalize");
  setElementText("#signupForm .preference-fieldset > p", "auth.personalizeCopy");
  setLabelText("#signupForm .language-select-field", "form.language");
  setElementText("#signupForm .primary-button", "auth.createAccount");
  setElementText(".demo-note", "auth.demoNote");

  document.querySelectorAll(".side-nav [data-view]").forEach((button) => {
    button.textContent = viewTitleLabel(button.dataset.view);
  });
  setElementText(".topbar .eyebrow", "top.sharedKitchen");
  const viewTitle = document.querySelector("#viewTitle");
  if (viewTitle) viewTitle.textContent = viewTitleLabel(state.activeView);
  setElementAttribute("#notificationBell", "aria-label", "top.notifications");
  setElementText("#logoutButton", "top.logout");

  setElementText("#dashboardView .hero-panel .eyebrow", "dashboard.today");
  setElementText("#dashboardView .hero-panel h1", "dashboard.heroTitle");
  setElementText("#dashboardView .hero-panel p:not(.eyebrow)", "dashboard.heroCopy");
  setElementText("#scanReceipt", "dashboard.scanReceipt");
  setElementText("#generatePlan", "dashboard.generatePlan");
  setElementAttribute(".metric-row", "aria-label", "metric.aria");
  setElementText(".metric-row article:nth-child(1) span", "metric.tracked");
  setElementText(".metric-row article:nth-child(2) span", "metric.expiring");
  setElementText(".metric-row article:nth-child(3) span", "metric.streak");
  setElementText(".metric-row article:nth-child(4) span", "metric.eco");
  setElementText(".use-first-card .eyebrow", "section.priority");
  setElementText(".use-first-card h3", "section.useFirst");
  setElementText(".use-first-card .pill", "section.synced");
  setElementText(".alerts-card .eyebrow", "section.expiryControl");
  setElementText(".alerts-card h3", "section.alerts");
  setElementText(".meal-card .eyebrow", "section.aiPlan");
  setElementText(".meal-card h3", "section.thisWeek");
  setElementText(".add-card .eyebrow", "section.manualEntry");
  setElementText(".add-card h3", "section.addGrocery");
  setLabelText("#groceryForm label:nth-of-type(1)", "form.item");
  setLabelText("#groceryForm label:nth-of-type(2)", "form.where");
  setLabelText("#groceryForm label:nth-of-type(3)", "form.quantity");
  setLabelText("#groceryForm label:nth-of-type(4)", "form.expiryDate");
  document.querySelector("#groceryForm input[name='name']")?.setAttribute("placeholder", lang === "es" ? "Espinacas" : "Spinach");
  if (typeof datePicker !== "undefined" && datePicker.selected) {
    datePicker.setDate(datePicker.selected, true);
    datePicker._updateHint();
  } else {
    setElementText("#datePickerTrigger", "form.pickDate");
  }
  setElementAttribute("#groceryForm select[name='quantityUnit']", "aria-label", "form.quantityUnit");
  setElementText("#groceryForm .primary-button", "form.addItem");

  setElementText("#inventoryView .eyebrow", "view.inventory");
  setElementText("#inventoryView h3", "inventory.allGroceries");
  setElementAttribute("#inventorySearch", "placeholder", "inventory.searchPlaceholder");
  setElementText("#recipesView .eyebrow", "recipes.eyebrow");
  setElementText("#recipesView h3", "recipes.title");
  setElementText("#shoppingListView .market-layout > .card:nth-child(1) .eyebrow", "shopping.eyebrow");
  setElementText("#shoppingListView .market-layout > .card:nth-child(1) h3", "shopping.addItem");
  setElementText("#shoppingListView .market-layout > .card:nth-child(1) .muted-line", "shopping.copy");
  setLabelText("#shoppingForm label:nth-of-type(1)", "form.item");
  setLabelText("#shoppingForm label:nth-of-type(2)", "form.quantity");
  setLabelText("#shoppingForm label:nth-of-type(3)", "form.category");
  document.querySelector("#shoppingForm input[name='item']")?.setAttribute("placeholder", lang === "es" ? "Tofu" : "Tofu");
  document.querySelector("#shoppingForm input[name='quantity']")?.setAttribute("placeholder", lang === "es" ? "1 paquete" : "1 pack");
  setElementText("#shoppingForm .primary-button", "shopping.addToList");
  setElementText("#shoppingListView .market-layout > .card:nth-child(2) .eyebrow", "shopping.mealPlanning");
  setElementText("#shoppingListView .market-layout > .card:nth-child(2) h3", "shopping.neededThisWeek");
  setElementText("#shoppingListView .market-layout > .card:nth-child(2) .muted-line", "shopping.generatedCopy");
  setElementText("#buildShoppingList", "shopping.buildFromMealPlan");

  setElementText("#impactView .section-header .eyebrow", "impact.metrics");
  setElementText("#impactView .section-header h3", "impact.title");
  setElementText("#impactView .impact-grid article:nth-child(1) > span", "impact.foodSaved");
  setElementText(".impact-note", "impact.itemsRescued");
  const rescuedCount = document.querySelector("#impactRescued")?.textContent || "0";
  const impactNote = document.querySelector(".impact-note");
  if (impactNote) impactNote.innerHTML = `<span id="impactRescued">${escapeHtml(rescuedCount)}</span> ${escapeHtml(t("impact.itemsRescued"))}`;
  setElementText("#impactView .impact-grid article:nth-child(2) > span", "impact.itemsExpired");
  setElementText("#impactView .eco-score-tile > span", "metric.eco");
  setElementText("#impactView .streak-tile > span", "metric.streak");
  setElementsText(".impact-charts-row .card:nth-child(1) .eyebrow", "impact.weekly");
  setElementsText(".impact-charts-row .card:nth-child(1) h3", "impact.last4Weeks");
  setElementsText(".impact-charts-row .card:nth-child(2) .eyebrow", "impact.monthly");
  setElementsText(".impact-charts-row .card:nth-child(2) h3", "impact.last6Months");

  setElementText(".app-settings-card .section-header .eyebrow", "settings.appEyebrow");
  setElementText(".app-settings-card .section-header h3", "settings.languageLegend");
  setElementText(".app-settings-card .section-header .muted-line", "settings.languageCopy");
  setLabelText(".app-settings-card .language-select-field", "form.language");
  setElementText("#languageForm .language-save-button", "settings.languageSave");
  setElementText(".recipe-settings-card > .section-header .eyebrow", "settings.eyebrow");
  setElementText(".recipe-settings-card > .section-header h3", "settings.title");
  setElementText(".recipe-settings-card > .section-header .muted-line", "settings.copy");
  setElementText("#settingsForm fieldset:nth-of-type(1) legend", "settings.dietLegend");
  setElementText("#settingsForm fieldset:nth-of-type(2) legend", "settings.cuisineLegend");
  setElementText("#settingsForm fieldset:nth-of-type(3) legend", "settings.restrictionsLegend");
  setElementText("#settingsForm .primary-button", "settings.save");
  setElementText(".dismissed-recipes-panel .eyebrow", "settings.tasteControls");
  setElementText("#dismissedRecipesTitle", "settings.dismissedTitle");
  setElementText(".dismissed-recipes-panel .muted-line", "settings.dismissedCopy");

  setElementAttribute("[data-recipe-close]", "aria-label", "modal.closeRecipeDetails");
  setElementText("#recipeModal .recipe-modal-close", "modal.closeRecipeDetails");
  setElementAttribute("[data-receipt-review-close]", "aria-label", "modal.closeReceiptReview");
  setElementText("#receiptReviewModal .recipe-modal-close", "modal.closeReceiptReview");
  setElementAttribute("#receiptScanLoading", "aria-label", "receipt.loadingAria");
  setElementText(".receipt-scan-loading-card .eyebrow", "receipt.loadingEyebrow");
  setElementText(".receipt-scan-loading-card h3", "receipt.loadingTitle");
  setElementText("#receiptScanLoadingText", "receipt.loadingDefault");

  updatePreferenceLabels();
  updateOptionLabels("select[name='language']", (value) => t(`language.${normalizeAppLanguage(value)}`));
  updateOptionLabels("select[name='place']", displayStoragePlace);
  updateOptionLabels("select[name='category']", displayShoppingCategory);
  updateOptionLabels("select[name='quantityUnit'], [data-receipt-quantity-unit]", (value) => quantityUnitLabel(value, 2));
}

function localRecipeCatalog() {
  return structuredClone(recipeNlgSeedCatalog).map((entry) => ({ ...entry, source: "RecipeNLG local" }));
}

function createDefaultData() {
  return {
    items: structuredClone(defaultItems),
    shoppingList: structuredClone(defaultShoppingList),
    recipeNlgRecipes: localRecipeCatalog(),
    mealDbRecipes: [],
    dismissedRecipeKeys: [],
    language: "en",
    savedKg: 0,
    rescuedItems: 0,
    lastExpiredDate: null,
    ecoScoreHistory: [],
    impactVersion: 2,
    tasteEvents: [],
    mealPlan: [
      { day: "Mon", title: "Spinach yogurt flatbread", note: "Uses yogurt and bread" },
      { day: "Tue", title: "Ginger mushroom rice bowl", note: "Uses cooked rice" },
      { day: "Wed", title: "Tomato chickpea stew", note: "Freezer safe" }
    ]
  };
}

function normalizeInventoryItem(item) {
  const name = String(item?.name ?? "").replace(/\s+/g, " ").trim();
  if (!name) return null;

  const days = normalizeDays(item?.days, getSmartExpiryDays(name));
  const fallbackColor = days <= 2 ? URGENT_ITEM_COLOR : DEFAULT_ITEM_COLOR;

  return {
    ...item,
    id: item?.id || crypto.randomUUID(),
    name,
    place: normalizeStoragePlace(item?.place),
    quantity: normalizeQuantity(item?.quantity),
    days,
    color: safeColor(item?.color, fallbackColor)
  };
}

function normalizeShoppingEntry(entry) {
  const item = String(entry?.item ?? "").replace(/\s+/g, " ").trim();
  if (!item) return null;

  return {
    ...entry,
    id: entry?.id || crypto.randomUUID(),
    item,
    quantity: normalizeQuantityText(entry?.quantity),
    category: normalizeShoppingCategory(entry?.category),
    source: String(entry?.source || "Manual").replace(/\s+/g, " ").trim(),
    status: normalizeShoppingStatus(entry?.status)
  };
}

function normalizeRecipeRecord(recipe, fallbackSource = "Recipe source") {
  const title = String(recipe?.title || "").replace(/\s+/g, " ").trim();
  if (!title) return null;
  const ingredients = Array.isArray(recipe?.ingredients)
    ? recipe.ingredients.map((ingredient) => String(ingredient || "").trim()).filter(Boolean)
    : [];
  const fallbackBody = ingredients.length
    ? `Recipe using ${ingredients.slice(0, 4).join(", ")}.`
    : "Recipe details available.";

  return {
    ...recipe,
    title,
    body: String(recipe?.body || fallbackBody).trim(),
    cuisine: String(recipe?.cuisine || "american").trim(),
    diet: Array.isArray(recipe?.diet) ? recipe.diet.map(String) : [],
    restrictions: Array.isArray(recipe?.restrictions) ? recipe.restrictions.map(String) : [],
    ingredients,
    instructions: Array.isArray(recipe?.instructions) ? recipe.instructions.map((step) => String(step || "").trim()).filter(Boolean) : [],
    tags: Array.isArray(recipe?.tags) ? recipe.tags.map(String) : [],
    source: String(recipe?.source || fallbackSource).trim()
  };
}

function normalizeTasteEvent(event) {
  const type = normalizeText(event?.type).replaceAll(" ", "_");
  if (!type) return null;
  const createdAt = String(event?.createdAt || localDateStr()).slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(createdAt)) return null;

  return {
    type,
    createdAt,
    recipeKey: normalizeText(event?.recipeKey),
    recipeTitle: String(event?.recipeTitle || "").replace(/\s+/g, " ").trim(),
    cuisine: normalizeText(event?.cuisine),
    diet: Array.isArray(event?.diet) ? event.diet.map(normalizeText).filter(Boolean) : [],
    tags: Array.isArray(event?.tags) ? event.tags.map(normalizeText).filter(Boolean) : [],
    ingredients: Array.isArray(event?.ingredients)
      ? event.ingredients.map(primaryIngredientKey).filter(Boolean)
      : [],
    missingCount: nonNegativeNumber(event?.missingCount, 0),
    readyCount: nonNegativeNumber(event?.readyCount, 0),
    timeMinutes: nonNegativeNumber(event?.timeMinutes, 0)
  };
}

function isLegacySampleImpactState(data, migrated) {
  const rawSavedKg = Number(data?.savedKg);
  const rawRescuedItems = Number(data?.rescuedItems);
  const rawExpiredCount = data?.expiredRemovedCount === undefined ? 0 : Number(data.expiredRemovedCount);
  const hasNoRealInventory = Array.isArray(migrated.items) && migrated.items.length === 0;
  const hasNoRecordedExpiry = !data?.lastExpiredDate;
  const hasLegacyHistory = !Array.isArray(data?.ecoScoreHistory) ||
    data.ecoScoreHistory.every((entry) => Number(entry?.score) === 100);

  return hasNoRealInventory &&
    hasNoRecordedExpiry &&
    rawSavedKg === 4.8 &&
    rawRescuedItems === 12 &&
    (!Number.isFinite(rawExpiredCount) || rawExpiredCount === 0) &&
    hasLegacyHistory;
}

function loadUserData(email) {
  const stored = localStorage.getItem(stateKey(email));
  if (stored) {
    try {
      return migrateUserData(JSON.parse(stored));
    } catch (error) {
      console.error("Could not read saved user data:", error);
    }
  }
  const data = createDefaultData();
  localStorage.setItem(stateKey(email), JSON.stringify(data));
  return data;
}

function migrateUserData(data) {
  const migrated = {
    ...createDefaultData(),
    ...data
  };
  if (!Array.isArray(migrated.shoppingList)) {
    migrated.shoppingList = Array.isArray(data.listings)
      ? data.listings.map((listing) => ({
          id: listing.id || crypto.randomUUID(),
          item: listing.item,
          quantity: "1 item",
          category: "Other",
          source: listing.window || "Manual",
          status: "need"
        }))
      : structuredClone(defaultShoppingList);
  }
  migrated.items = Array.isArray(migrated.items)
    ? migrated.items.map(normalizeInventoryItem).filter(Boolean)
    : structuredClone(defaultItems);
  migrated.shoppingList = Array.isArray(migrated.shoppingList)
    ? migrated.shoppingList.map(normalizeShoppingEntry).filter(Boolean)
    : structuredClone(defaultShoppingList);
  if (!Array.isArray(migrated.recipeNlgRecipes)) {
    migrated.recipeNlgRecipes = localRecipeCatalog();
  }
  if (!Array.isArray(migrated.mealDbRecipes)) {
    migrated.mealDbRecipes = [];
  }
  migrated.tasteEvents = Array.isArray(migrated.tasteEvents)
    ? migrated.tasteEvents.map(normalizeTasteEvent).filter(Boolean).slice(-TASTE_EVENT_LIMIT)
    : [];
  migrated.dismissedRecipeKeys = Array.isArray(migrated.dismissedRecipeKeys)
    ? [...new Set(migrated.dismissedRecipeKeys.map(normalizeText).filter(Boolean))]
    : [];
  migrated.language = normalizeAppLanguage(migrated.language || state.currentUser?.preferences?.language || "en");
  migrated.recipeNlgRecipes = dedupeRecipes([
    ...localRecipeCatalog(),
    ...migrated.recipeNlgRecipes
  ]).map((recipe) => normalizeRecipeRecord(recipe, "RecipeNLG local")).filter(Boolean);
  migrated.mealDbRecipes = migrated.mealDbRecipes
    .map((recipe) => normalizeRecipeRecord(recipe, "TheMealDB"))
    .filter(Boolean);
  migrated.savedKg = nonNegativeNumber(migrated.savedKg, 0);
  migrated.rescuedItems = Math.ceil(nonNegativeNumber(migrated.rescuedItems, 0));
  migrated.expiredRemovedCount = migrated.expiredRemovedCount === undefined
    ? migrated.items.filter((item) => normalizeDays(item.days) < 0).reduce((sum, item) => sum + quantityImpactAmount(item.quantity), 0)
    : nonNegativeNumber(migrated.expiredRemovedCount, 0);
  migrated.ecoScoreHistory = Array.isArray(migrated.ecoScoreHistory)
    ? migrated.ecoScoreHistory
        .map((entry) => ({
          date: String(entry?.date || ""),
          score: Math.min(100, nonNegativeNumber(entry?.score, NaN))
        }))
        .filter((entry) => /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && Number.isFinite(entry.score))
    : [];
  if (isLegacySampleImpactState(data, migrated)) {
    migrated.savedKg = 0;
    migrated.rescuedItems = 0;
    migrated.expiredRemovedCount = 0;
    migrated.ecoScoreHistory = [];
  }
  migrated.impactVersion = 2;
  const localRecipesByTitle = new Map(localRecipeCatalog().map((recipe) => [normalizeText(recipe.title), recipe]));
  migrated.mealPlan = Array.isArray(migrated.mealPlan)
    ? migrated.mealPlan
        .map((meal) => {
          const title = String(meal?.title || "").trim();
          const storedCuisine = String(meal?.cuisine || "").trim();
          const inferredCuisine = localRecipesByTitle.get(normalizeText(title))?.cuisine || "";
          return {
            day: String(meal?.day || "").trim(),
            title,
            cuisine: storedCuisine ? normalizeCuisine(storedCuisine) : inferredCuisine,
            note: String(meal?.note || "").trim()
          };
        })
        .filter((meal) => meal.day && meal.title)
    : createDefaultData().mealPlan;
  if (!migrated.mealPlan.length) migrated.mealPlan = createDefaultData().mealPlan;
  localStorage.setItem(stateKey(state.currentUser?.email || ""), JSON.stringify(migrated));
  return migrated;
}

function saveUserData() {
  if (!state.currentUser || !state.data) return;
  localStorage.setItem(stateKey(state.currentUser.email), JSON.stringify(state.data));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function setAuthMode(mode) {
  const isLogin = mode === "login";
  document.querySelector("#showLogin").classList.toggle("is-active", isLogin);
  document.querySelector("#showSignup").classList.toggle("is-active", !isLogin);
  document.querySelector("#showLogin").setAttribute("aria-selected", String(isLogin));
  document.querySelector("#showSignup").setAttribute("aria-selected", String(!isLogin));
  loginForm.classList.toggle("is-active", isLogin);
  signupForm.classList.toggle("is-active", !isLogin);
  authMessage.textContent = "";
}

function login(user) {
  state.currentUser = normalizeUser(user);
  state.data = loadUserData(user.email);
  state.data.language = state.currentUser.preferences.language;
  localStorage.setItem(SESSION_KEY, user.email);
  authScreen.classList.add("is-hidden");
  appShell.classList.remove("is-hidden");
  document.querySelector("#activeUserName").textContent = user.name;
  
  // Initialize notifications
  NotificationSystem.renderNotifications();
  NotificationSystem.updateBadge();
  
  renderAll();
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  state.currentUser = null;
  state.data = null;
  appShell.classList.add("is-hidden");
  authScreen.classList.remove("is-hidden");
}

function sortedItems() {
  return [...state.data.items].sort((a, b) => normalizeDays(a.days) - normalizeDays(b.days));
}

function expiringItems() {
  return sortedItems().filter((item) => normalizeDays(item.days) <= 5);
}

function quantityToNumber(quantity) {
  return normalizeQuantity(quantity).amount;
}

function ecoScore() {
  // Eco-score represents how many items were rescued vs how many expired.
  // Rescued items: state.data.rescuedItems (quantity-weighted)
  // Expired items: state.data.expiredRemovedCount (quantity-weighted)
  // If that counter doesn't exist yet, fall back to items still tracked in inventory with days < 0.
  const rescuedCount = nonNegativeNumber(state.data.rescuedItems, 0);

  // Quantity-weighted fallback while older states don't have expiredRemovedCount yet.
  const expiredCount = state.data.expiredRemovedCount === undefined
    ? sortedItems().filter((item) => normalizeDays(item.days) < 0).reduce((sum, item) => sum + quantityImpactAmount(item.quantity), 0)
    : nonNegativeNumber(state.data.expiredRemovedCount, 0);

  const total = rescuedCount + expiredCount;
  if (total <= 0) return "--";

  const rescuedRatio = Math.max(0, Math.min(1, rescuedCount / total));
  return Math.round(rescuedRatio * 100);
}


function computeStreak() {
  const lastExpired = state.data.lastExpiredDate;
  if (!lastExpired) return null; // no expiry ever recorded = streak not started
  const lastExpiredTime = Date.parse(lastExpired);
  if (!Number.isFinite(lastExpiredTime)) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const last = new Date(lastExpiredTime);
  last.setHours(0, 0, 0, 0);
  const diffMs = today - last;
  const diffDays = Math.floor(diffMs / 86400000);
  return Math.max(0, diffDays); // 0 = expired today (streak broken), >0 = days since last expiry
}

function itemSubtitle(item) {
  return `${displayStoragePlace(item.place)}, ${quantityDisplayText(item.quantity)}, ${formatExpiryPhrase(item.days)}`;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const INGREDIENT_STOP_WORDS = new Set([
  "a", "an", "and", "bag", "bags", "bottle", "bottles", "box", "boxes", "bunch", "bunches",
  "can", "cans", "carton", "cartons", "chopped", "container", "containers", "cup",
  "cups", "diced", "fresh", "frozen", "g", "gram", "grams", "ground", "jar", "jars", "kg",
  "large", "l", "lb", "lbs", "medium", "minced", "ml", "of", "organic", "oz", "pack", "packs",
  "piece", "pieces", "raw", "s", "small", "sliced", "the", "to", "whole"
]);

const INGREDIENT_ALIAS_GROUPS = [
  ["lettuce", "lettuce", "lechuga", "iceberg lettuce", "lechuga iceberg", "romaine lettuce", "cos lettuce", "little gem", "cogollo"],
  ["arugula", "arugula", "rocket", "rucula", "rugula"],
  ["lambs lettuce", "lambs lettuce", "lamb lettuce", "canonigos", "canons"],
  ["spinach", "spinach", "espinaca", "espinacas"],
  ["tomato", "tomato", "tomatoes", "tomate", "tomates", "cherry tomato", "cherry tomatoes"],
  ["pepper", "bell pepper", "red pepper", "green pepper", "yellow pepper", "pepper", "peppers", "pimiento", "pimientos"],
  ["cucumber", "cucumber", "pepino", "pepinos"],
  ["corn tortillas", "corn tortilla", "corn tortillas", "tortilla de maiz", "tortillas de maiz", "tortilla de maíz", "tortillas de maíz"],
  ["corn", "corn", "maiz", "maíz"],
  ["cabbage", "cabbage", "col", "repollo"],
  ["peas", "pea", "peas", "guisante", "guisantes"],
  ["carrot", "carrot", "carrots", "zanahoria", "zanahorias"],
  ["cauliflower", "cauliflower", "coliflor"],
  ["celery", "celery", "apio"],
  ["eggplant", "eggplant", "aubergine", "berenjena"],
  ["green beans", "green bean", "green beans", "judia verde", "judias verdes", "judía verde", "judías verdes"],
  ["kale", "kale", "col rizada"],
  ["pumpkin", "pumpkin", "calabaza"],
  ["zucchini", "zucchini", "courgette", "calabacin", "calabacín"],
  ["potato", "potato", "potatoes", "patata", "patatas", "papa", "papas"],
  ["sweet potato", "sweet potato", "sweet potatoes", "boniato", "boniatos", "batata", "batatas"],
  ["onion", "onion", "onions", "cebolla", "cebollas"],
  ["scallions", "scallion", "scallions", "spring onion", "spring onions", "cebolleta", "cebolletas"],
  ["garlic", "garlic", "ajo", "ajos"],
  ["ginger", "ginger", "jengibre"],
  ["mushroom", "mushroom", "mushrooms", "champinon", "champinones", "seta", "setas"],
  ["broccoli", "broccoli", "brocoli"],
  ["avocado", "avocado", "avocados", "aguacate", "aguacates"],
  ["chickpeas", "chickpea", "chickpeas", "garbanzo", "garbanzos"],
  ["tofu", "tofu"],
  ["edamame", "edamame"],
  ["black beans", "black bean", "black beans", "alubia negra", "alubias negras", "frijol negro", "frijoles negros"],
  ["kidney beans", "kidney bean", "kidney beans", "alubia roja", "alubias rojas"],
  ["mung beans", "mung bean", "mung beans", "judia mungo", "judias mungo", "judía mungo", "judías mungo"],
  ["pinto beans", "pinto bean", "pinto beans", "alubia pinta", "alubias pintas"],
  ["white beans", "white bean", "white beans", "alubia blanca", "alubias blancas", "judia blanca", "judias blancas"],
  ["lentils", "lentil", "lentils", "lenteja", "lentejas"],
  ["red lentils", "red lentil", "red lentils", "lenteja roja", "lentejas rojas"],
  ["beans", "bean", "beans", "frijol", "frijoles", "judia", "judias", "alubia", "alubias"],
  ["barley", "barley", "cebada"],
  ["bulgur", "bulgur"],
  ["cooked rice", "cooked rice", "arroz cocido"],
  ["couscous", "couscous", "cuscus", "cuscús"],
  ["farro", "farro"],
  ["quinoa", "quinoa"],
  ["rice", "rice", "arroz"],
  ["gnocchi", "gnocchi", "ñoquis"],
  ["noodles", "noodle", "noodles", "fideo", "fideos"],
  ["ramen noodles", "ramen noodle", "ramen noodles", "fideo ramen", "fideos ramen"],
  ["rice noodles", "rice noodle", "rice noodles", "fideo de arroz", "fideos de arroz"],
  ["soba noodles", "soba noodle", "soba noodles", "fideo soba", "fideos soba"],
  ["udon noodles", "udon noodle", "udon noodles", "fideo udon", "fideos udon"],
  ["orzo", "orzo"],
  ["polenta", "polenta"],
  ["pasta", "pasta", "macaroni", "macarrones", "spaghetti", "espagueti", "espaguetis", "noodles"],
  ["flatbread", "flatbread", "pan plano"],
  ["buns", "bun", "buns", "panecillo", "panecillos"],
  ["pita", "pita", "pan de pita"],
  ["tortillas", "tortilla", "tortillas"],
  ["bread", "bread", "pan", "baguette", "loaf"],
  ["croissant", "croissant", "croissants", "medialuna", "medialunas"],
  ["egg", "egg", "eggs", "huevo", "huevos"],
  ["coconut milk", "coconut milk", "leche de coco"],
  ["milk", "milk", "leche"],
  ["soy milk", "soy milk", "soy drink", "soja natural", "bebida de soja", "leche de soja"],
  ["greek yogurt", "greek yogurt", "yogur griego"],
  ["yogurt", "yogurt", "yogur", "yoghurt", "greek yogurt", "yogur griego"],
  ["cheddar", "cheddar"],
  ["feta", "feta"],
  ["halloumi", "halloumi"],
  ["mozzarella", "mozzarella"],
  ["paneer", "paneer"],
  ["parmesan", "parmesan", "parmesano"],
  ["ricotta", "ricotta"],
  ["cheese", "cheese", "queso", "quesos"],
  ["butter", "butter", "mantequilla"],
  ["cream", "cream", "crema", "nata"],
  ["chicken", "chicken", "pollo"],
  ["beef", "beef", "ternera", "vacuno", "carne de vacuno"],
  ["pork", "pork", "cerdo"],
  ["sausage", "sausage", "sausages", "salchicha", "salchichas"],
  ["turkey", "turkey", "pavo"],
  ["ham", "ham", "jamon", "lacon"],
  ["cod", "cod", "bacalao"],
  ["fish", "fish", "pescado"],
  ["salmon", "salmon"],
  ["sardines", "sardine", "sardines", "sardina", "sardinas"],
  ["tuna", "tuna", "atun"],
  ["shrimp", "shrimp", "prawn", "prawns", "gamba", "gambas", "camaron", "camarones"],
  ["tempeh", "tempeh"],
  ["flour", "flour", "harina"],
  ["sugar", "sugar", "azucar"],
  ["oil", "oil", "aceite", "olive oil", "aceite de oliva"],
  ["vinegar", "vinegar", "vinagre"],
  ["basil", "basil", "albahaca"],
  ["parsley", "parsley", "perejil"],
  ["cilantro", "cilantro", "coriander"],
  ["rosemary", "rosemary", "romero"],
  ["hummus", "hummus"],
  ["kimchi", "kimchi"],
  ["miso", "miso"],
  ["olives", "olive", "olives", "aceituna", "aceitunas"],
  ["salsa", "salsa"],
  ["tamari", "tamari"],
  ["bbq sauce", "bbq sauce", "barbecue sauce", "salsa barbacoa"],
  ["lemon", "lemon", "lemons", "limon", "limones"],
  ["lime", "lime", "limes", "lima", "limas"],
  ["apple", "apple", "apples", "manzana", "manzanas"],
  ["banana", "banana", "bananas", "platano", "platanos"],
  ["mango", "mango"],
  ["orange", "orange", "oranges", "naranja", "naranjas"],
  ["pineapple", "pineapple", "piña", "pina"],
  ["strawberry", "strawberry", "strawberries", "fresa", "fresas"],
  ["grapes", "grape", "grapes", "uva", "uvas"],
  ["truffle sauce", "truffle sauce", "salsa trufa", "salsa de trufa"],
  ["soy sauce", "soy sauce", "salsa soja", "salsa de soja"]
];

const INGREDIENT_DISPLAY_NAMES = {
  lettuce: { en: "lettuce", es: "lechuga" },
  arugula: { en: "arugula", es: "rúcula" },
  "lambs lettuce": { en: "lamb's lettuce", es: "canónigos" },
  spinach: { en: "spinach", es: "espinacas" },
  tomato: { en: "tomatoes", es: "tomates" },
  pepper: { en: "peppers", es: "pimientos" },
  cucumber: { en: "cucumber", es: "pepino" },
  corn: { en: "corn", es: "maíz" },
  "corn tortillas": { en: "corn tortillas", es: "tortillas de maíz" },
  cabbage: { en: "cabbage", es: "repollo" },
  peas: { en: "peas", es: "guisantes" },
  carrot: { en: "carrots", es: "zanahorias" },
  cauliflower: { en: "cauliflower", es: "coliflor" },
  celery: { en: "celery", es: "apio" },
  eggplant: { en: "eggplant", es: "berenjena" },
  "green beans": { en: "green beans", es: "judías verdes" },
  kale: { en: "kale", es: "col rizada" },
  pumpkin: { en: "pumpkin", es: "calabaza" },
  zucchini: { en: "zucchini", es: "calabacín" },
  potato: { en: "potatoes", es: "patatas" },
  "sweet potato": { en: "sweet potatoes", es: "boniatos" },
  onion: { en: "onion", es: "cebolla" },
  scallions: { en: "scallions", es: "cebolletas" },
  garlic: { en: "garlic", es: "ajo" },
  ginger: { en: "ginger", es: "jengibre" },
  mushroom: { en: "mushrooms", es: "champiñones" },
  broccoli: { en: "broccoli", es: "brócoli" },
  avocado: { en: "avocado", es: "aguacate" },
  chickpeas: { en: "chickpeas", es: "garbanzos" },
  tofu: { en: "tofu", es: "tofu" },
  edamame: { en: "edamame", es: "edamame" },
  "black beans": { en: "black beans", es: "alubias negras" },
  "kidney beans": { en: "kidney beans", es: "alubias rojas" },
  "mung beans": { en: "mung beans", es: "judías mungo" },
  "pinto beans": { en: "pinto beans", es: "alubias pintas" },
  lentils: { en: "lentils", es: "lentejas" },
  "red lentils": { en: "red lentils", es: "lentejas rojas" },
  beans: { en: "beans", es: "alubias" },
  "white beans": { en: "white beans", es: "alubias blancas" },
  barley: { en: "barley", es: "cebada" },
  bulgur: { en: "bulgur", es: "bulgur" },
  "cooked rice": { en: "cooked rice", es: "arroz cocido" },
  couscous: { en: "couscous", es: "cuscús" },
  farro: { en: "farro", es: "farro" },
  quinoa: { en: "quinoa", es: "quinoa" },
  rice: { en: "rice", es: "arroz" },
  gnocchi: { en: "gnocchi", es: "ñoquis" },
  noodles: { en: "noodles", es: "fideos" },
  "ramen noodles": { en: "ramen noodles", es: "fideos ramen" },
  "rice noodles": { en: "rice noodles", es: "fideos de arroz" },
  "soba noodles": { en: "soba noodles", es: "fideos soba" },
  "udon noodles": { en: "udon noodles", es: "fideos udon" },
  orzo: { en: "orzo", es: "orzo" },
  polenta: { en: "polenta", es: "polenta" },
  pasta: { en: "pasta", es: "pasta" },
  flatbread: { en: "flatbread", es: "pan plano" },
  buns: { en: "buns", es: "panecillos" },
  pita: { en: "pita", es: "pan de pita" },
  tortillas: { en: "tortillas", es: "tortillas" },
  bread: { en: "bread", es: "pan" },
  croissant: { en: "croissant", es: "croissant" },
  egg: { en: "eggs", es: "huevos" },
  "coconut milk": { en: "coconut milk", es: "leche de coco" },
  milk: { en: "milk", es: "leche" },
  "soy milk": { en: "soy drink", es: "bebida de soja" },
  "greek yogurt": { en: "Greek yogurt", es: "yogur griego" },
  yogurt: { en: "yogurt", es: "yogur" },
  cheddar: { en: "cheddar", es: "cheddar" },
  feta: { en: "feta", es: "feta" },
  halloumi: { en: "halloumi", es: "halloumi" },
  mozzarella: { en: "mozzarella", es: "mozzarella" },
  paneer: { en: "paneer", es: "paneer" },
  parmesan: { en: "parmesan", es: "parmesano" },
  ricotta: { en: "ricotta", es: "ricotta" },
  cheese: { en: "cheese", es: "queso" },
  butter: { en: "butter", es: "mantequilla" },
  cream: { en: "cream", es: "nata" },
  chicken: { en: "chicken", es: "pollo" },
  beef: { en: "beef", es: "ternera" },
  pork: { en: "pork", es: "cerdo" },
  sausage: { en: "sausage", es: "salchicha" },
  turkey: { en: "turkey", es: "pavo" },
  ham: { en: "ham", es: "jamón" },
  cod: { en: "cod", es: "bacalao" },
  fish: { en: "fish", es: "pescado" },
  salmon: { en: "salmon", es: "salmón" },
  sardines: { en: "sardines", es: "sardinas" },
  tuna: { en: "tuna", es: "atún" },
  shrimp: { en: "shrimp", es: "gambas" },
  tempeh: { en: "tempeh", es: "tempeh" },
  flour: { en: "flour", es: "harina" },
  sugar: { en: "sugar", es: "azúcar" },
  oil: { en: "oil", es: "aceite" },
  vinegar: { en: "vinegar", es: "vinagre" },
  basil: { en: "basil", es: "albahaca" },
  parsley: { en: "parsley", es: "perejil" },
  cilantro: { en: "cilantro", es: "cilantro" },
  rosemary: { en: "rosemary", es: "romero" },
  hummus: { en: "hummus", es: "hummus" },
  kimchi: { en: "kimchi", es: "kimchi" },
  miso: { en: "miso", es: "miso" },
  olives: { en: "olives", es: "aceitunas" },
  salsa: { en: "salsa", es: "salsa" },
  tamari: { en: "tamari", es: "tamari" },
  "bbq sauce": { en: "BBQ sauce", es: "salsa barbacoa" },
  lemon: { en: "lemon", es: "limón" },
  lime: { en: "lime", es: "lima" },
  apple: { en: "apples", es: "manzanas" },
  banana: { en: "bananas", es: "plátanos" },
  mango: { en: "mango", es: "mango" },
  orange: { en: "oranges", es: "naranjas" },
  pineapple: { en: "pineapple", es: "piña" },
  strawberry: { en: "strawberries", es: "fresas" },
  grapes: { en: "grapes", es: "uvas" },
  "truffle sauce": { en: "truffle sauce", es: "salsa de trufa" },
  "soy sauce": { en: "soy sauce", es: "salsa de soja" }
};

const INGREDIENT_TOKEN_CACHE = new Map();
const INGREDIENT_CANONICAL_KEYS_CACHE = new Map();
const PRIMARY_INGREDIENT_KEY_CACHE = new Map();
let ingredientAliasMatchersCache = null;
let recipePoolCache = {
  recipeNlgRecipes: null,
  mealDbRecipes: null,
  result: null
};

function singularizeIngredientToken(token) {
  if (token.length <= 3) return token;
  if (token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.endsWith("oes")) return token.slice(0, -2);
  if (/(ches|shes|sses|xes|zes)$/.test(token)) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function ingredientTokens(value) {
  const normalized = normalizeText(value);
  if (INGREDIENT_TOKEN_CACHE.has(normalized)) return INGREDIENT_TOKEN_CACHE.get(normalized);
  const tokens = normalized
    .split(" ")
    .map(singularizeIngredientToken)
    .filter((token) => token && !INGREDIENT_STOP_WORDS.has(token) && !/^\d+$/.test(token));
  INGREDIENT_TOKEN_CACHE.set(normalized, tokens);
  return tokens;
}

function tokenPhraseContains(haystackTokens, needleTokens) {
  if (!haystackTokens.length || !needleTokens.length || needleTokens.length > haystackTokens.length) return false;
  return haystackTokens.some((_, index) =>
    needleTokens.every((token, offset) => haystackTokens[index + offset] === token)
  );
}

function ingredientAliasMatchers() {
  if (!ingredientAliasMatchersCache) {
    ingredientAliasMatchersCache = INGREDIENT_ALIAS_GROUPS.map(([canonical, ...aliases]) => ({
      canonical,
      aliasTokens: [canonical, ...aliases].map(ingredientTokens).filter((tokens) => tokens.length)
    }));
  }
  return ingredientAliasMatchersCache;
}

function canonicalIngredientKeys(value) {
  const normalized = normalizeText(value);
  if (INGREDIENT_CANONICAL_KEYS_CACHE.has(normalized)) {
    return new Set(INGREDIENT_CANONICAL_KEYS_CACHE.get(normalized));
  }
  const tokens = ingredientTokens(value);
  if (!tokens.length) return new Set();

  const keys = ingredientAliasMatchers().reduce((matches, matcher) => {
    if (matcher.aliasTokens.some((aliasTokens) => tokenPhraseContains(tokens, aliasTokens))) {
      matches.add(matcher.canonical);
    }
    return matches;
  }, new Set());
  INGREDIENT_CANONICAL_KEYS_CACHE.set(normalized, [...keys]);
  return keys;
}

function primaryIngredientKey(value) {
  const normalized = normalizeText(value);
  if (PRIMARY_INGREDIENT_KEY_CACHE.has(normalized)) return PRIMARY_INGREDIENT_KEY_CACHE.get(normalized);
  const keys = [...canonicalIngredientKeys(value)];
  const primary = keys.length
    ? keys.sort((a, b) => b.length - a.length || a.localeCompare(b))[0]
    : ingredientTokens(value).join(" ");
  PRIMARY_INGREDIENT_KEY_CACHE.set(normalized, primary);
  return primary;
}

function displayIngredientName(value) {
  const key = primaryIngredientKey(value);
  const label = INGREDIENT_DISPLAY_NAMES[key]?.[currentAppLanguage()];
  return label || String(value || "").replace(/\s+/g, " ").trim();
}

function displayIngredientList(ingredients) {
  const names = ingredients.map(displayIngredientName).filter(Boolean);
  if (!names.length) return currentAppLanguage() === "es" ? "los ingredientes" : "the ingredients";
  if (names.length === 1) return names[0];
  if (names.length === 2) return currentAppLanguage() === "es" ? `${names[0]} y ${names[1]}` : `${names[0]} and ${names[1]}`;
  const last = names[names.length - 1];
  const prefix = names.slice(0, -1).join(", ");
  return currentAppLanguage() === "es" ? `${prefix} y ${last}` : `${prefix}, and ${last}`;
}

function displayInventoryItemName(item) {
  if (!item) return "";
  if (currentAppLanguage() === "es" && item.nameEs) return item.nameEs;
  if (currentAppLanguage() === "en" && item.nameEn) return item.nameEn;
  return displayIngredientName(item.name || item.nameEn || item.nameEs);
}

function inventoryItemMatchText(item) {
  return [item?.name, item?.nameEn, item?.nameEs].filter(Boolean).join(" ");
}

function syncGlobalI18nApi() {
  window.FreshAIi18n = {
    language: currentAppLanguage,
    t,
    tp,
    itemName: displayInventoryItemName
  };
}

function ingredientTextMatch(left, right) {
  const leftTokens = ingredientTokens(left);
  const rightTokens = ingredientTokens(right);
  if (!leftTokens.length || !rightTokens.length) return false;

  const leftKey = primaryIngredientKey(left);
  const rightKey = primaryIngredientKey(right);
  if (leftKey && rightKey && leftKey === rightKey) return true;

  const leftKeys = canonicalIngredientKeys(left);
  const rightKeys = canonicalIngredientKeys(right);
  if ([...leftKeys].some((key) => rightKeys.has(key))) return true;

  return tokenPhraseContains(leftTokens, rightTokens) || tokenPhraseContains(rightTokens, leftTokens);
}

function ingredientPairKey(inventoryItem, recipeIngredient) {
  return [
    primaryIngredientKey(inventoryItem),
    primaryIngredientKey(recipeIngredient),
    normalizeText(inventoryItem),
    normalizeText(recipeIngredient)
  ].join("::");
}

function cachedOllamaIngredientMatch(inventoryItem, recipeIngredient) {
  const decision = state.ollamaIngredientMatches.get(ingredientPairKey(inventoryItem, recipeIngredient));
  return Boolean(decision?.match && nonNegativeNumber(decision.confidence, 0) >= 0.62);
}

function buildIngredientMatchContext() {
  const inventoryEntries = (state.data?.items || [])
    .map(inventoryItemMatchText)
    .filter((entry) => normalizeText(entry));
  const shoppingEntries = (state.data?.shoppingList || [])
    .filter((entry) => normalizeShoppingStatus(entry.status) !== "bought")
    .map((entry) => entry.item)
    .filter((entry) => normalizeText(entry));
  const keysFor = (entries) => entries.reduce((keys, entry) => {
    canonicalIngredientKeys(entry).forEach((key) => keys.add(key));
    const primary = primaryIngredientKey(entry);
    if (primary) keys.add(primary);
    return keys;
  }, new Set());

  return {
    inventoryEntries,
    inventoryKeys: keysFor(inventoryEntries),
    shoppingEntries,
    shoppingKeys: keysFor(shoppingEntries)
  };
}

function contextMatchesIngredient(entries, keys, ingredient, includeOllama = false) {
  const primary = primaryIngredientKey(ingredient);
  if (primary && keys.has(primary)) return true;
  const ingredientKeys = canonicalIngredientKeys(ingredient);
  if ([...ingredientKeys].some((key) => keys.has(key))) return true;
  return entries.some((entry) =>
    ingredientTextMatch(entry, ingredient) || (includeOllama && cachedOllamaIngredientMatch(entry, ingredient))
  );
}

function deterministicInventoryMatch(ingredient) {
  if (!state.data || !normalizeText(ingredient)) return false;
  return state.data.items.some((item) => ingredientTextMatch(inventoryItemMatchText(item), ingredient));
}

function supervisedInventoryMatch(ingredient) {
  if (!state.data || !normalizeText(ingredient)) return false;
  return state.data.items.some((item) =>
    ingredientTextMatch(inventoryItemMatchText(item), ingredient) || cachedOllamaIngredientMatch(inventoryItemMatchText(item), ingredient)
  );
}

function recipeKey(recipe) {
  return normalizeText(recipe.title);
}

function dedupeRecipes(recipes) {
  const byTitle = new Map();
  recipes.map((recipe) => normalizeRecipeRecord(recipe)).filter(Boolean).forEach((recipe) => {
    const key = recipeKey(recipe);
    if (!key) return;
    const existing = byTitle.get(key);
    if (!existing) {
      byTitle.set(key, recipe);
      return;
    }
    const existingIngredients = new Set(existing.ingredients.map(primaryIngredientKey));
    const overlap = recipe.ingredients.filter((ingredient) => existingIngredients.has(primaryIngredientKey(ingredient))).length;
    if (overlap >= 2) return;
    byTitle.set(`${key}-${recipe.source || "source"}`, recipe);
  });
  return [...byTitle.values()];
}

function recipePool() {
  if (
    recipePoolCache.result &&
    recipePoolCache.recipeNlgRecipes === state.data.recipeNlgRecipes &&
    recipePoolCache.mealDbRecipes === state.data.mealDbRecipes
  ) {
    return recipePoolCache.result;
  }
  const result = dedupeRecipes([
    ...state.data.recipeNlgRecipes,
    ...state.data.mealDbRecipes
  ]);
  recipePoolCache = {
    recipeNlgRecipes: state.data.recipeNlgRecipes,
    mealDbRecipes: state.data.mealDbRecipes,
    result
  };
  return result;
}

function dismissedRecipeKeySet() {
  return new Set(
    (state.data?.dismissedRecipeKeys || [])
      .map(normalizeText)
      .filter(Boolean)
  );
}

function compatibleRecipes() {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const dismissedKeys = dismissedRecipeKeySet();
  return recipePool().filter((recipe) => {
    if (dismissedKeys.has(recipeKey(recipe))) return false;
    if (preferences.diet.includes("vegan") && !recipe.diet.includes("vegan")) return false;
    if (preferences.diet.includes("vegetarian") && !recipe.diet.some((tag) => tag === "vegetarian" || tag === "vegan")) return false;
    if (preferences.diet.includes("gluten-free") && !recipe.diet.includes("gluten-free")) return false;
    return preferences.restriction.every((restriction) => recipe.restrictions.includes(restriction));
  });
}

function addWeightedSignal(map, key, weight) {
  const normalizedKey = normalizeText(key);
  if (!normalizedKey || !Number.isFinite(weight) || weight <= 0) return;
  map[normalizedKey] = (map[normalizedKey] || 0) + weight;
}

function tasteEventWeight(type) {
  return {
    recipe_opened: 1,
    recipe_ingredient_added: 2.8,
    recipe_missing_added: 3.5,
    inventory_used: 1.4
  }[type] || 0.5;
}

function tasteEventRecencyWeight(createdAt) {
  const eventDate = new Date(`${createdAt}T00:00:00`);
  if (!Number.isFinite(eventDate.getTime())) return 0.5;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const ageDays = Math.max(0, Math.floor((today - eventDate) / 86400000));
  return Math.max(0.35, 1 - ageDays / 90);
}

function recipeTimeMinutes(recipe) {
  const label = recipeTimeLabel(recipe);
  const match = String(label || "").match(/\d+/);
  return match ? Number.parseInt(match[0], 10) : 30;
}

function recipeTasteSnapshot(recipe, overrides = {}) {
  const coverage = recipeCoverage(recipe);
  return {
    recipeKey: recipeKey(recipe),
    recipeTitle: recipe.title,
    cuisine: recipe.cuisine,
    diet: recipe.diet || [],
    tags: [...(recipe.tags || []), ...(recipe.diet || [])],
    ingredients: uniqueRecipeIngredients(recipe),
    missingCount: coverage.missing,
    readyCount: coverage.ready,
    timeMinutes: recipeTimeMinutes(recipe),
    ...overrides
  };
}

function recordTasteEvent(event, { persist = true } = {}) {
  if (!state.data) return;
  const normalizedEvent = normalizeTasteEvent({
    createdAt: localDateStr(),
    ...event
  });
  if (!normalizedEvent) return;

  if (!Array.isArray(state.data.tasteEvents)) state.data.tasteEvents = [];
  const lastEvent = state.data.tasteEvents[state.data.tasteEvents.length - 1];
  const isDuplicateOpen = lastEvent &&
    normalizedEvent.type === "recipe_opened" &&
    lastEvent.type === normalizedEvent.type &&
    lastEvent.recipeKey === normalizedEvent.recipeKey &&
    lastEvent.createdAt === normalizedEvent.createdAt;
  if (isDuplicateOpen) return;

  state.data.tasteEvents.push(normalizedEvent);
  if (state.data.tasteEvents.length > TASTE_EVENT_LIMIT) {
    state.data.tasteEvents.splice(0, state.data.tasteEvents.length - TASTE_EVENT_LIMIT);
  }
  if (persist) saveUserData();
}

function recordRecipeTasteEvent(type, recipe, overrides = {}, options = {}) {
  if (!recipe) return;
  recordTasteEvent({
    type,
    ...recipeTasteSnapshot(recipe, overrides)
  }, options);
}

function learnedTasteProfile() {
  const profile = {
    cuisines: {},
    tags: {},
    ingredients: {},
    recentRecipeKeys: new Set(),
    averageMissingCount: null,
    averageTimeMinutes: null,
    eventCount: 0
  };

  const events = Array.isArray(state.data?.tasteEvents) ? state.data.tasteEvents : [];
  let missingWeight = 0;
  let missingTotal = 0;
  let timeWeight = 0;
  let timeTotal = 0;

  events.forEach((event, index) => {
    const weight = tasteEventWeight(event.type) * tasteEventRecencyWeight(event.createdAt);
    if (weight <= 0) return;
    profile.eventCount += 1;

    addWeightedSignal(profile.cuisines, event.cuisine, weight);
    [...(event.diet || []), ...(event.tags || [])].forEach((tag) => addWeightedSignal(profile.tags, tag, weight));
    (event.ingredients || []).forEach((ingredient) => addWeightedSignal(profile.ingredients, ingredient, weight));

    if (event.recipeKey && index >= Math.max(0, events.length - 12)) {
      profile.recentRecipeKeys.add(event.recipeKey);
    }
    if (Number.isFinite(event.missingCount) && event.type.startsWith("recipe_")) {
      missingTotal += event.missingCount * weight;
      missingWeight += weight;
    }
    if (Number.isFinite(event.timeMinutes) && event.timeMinutes > 0 && event.type.startsWith("recipe_")) {
      timeTotal += event.timeMinutes * weight;
      timeWeight += weight;
    }
  });

  profile.averageMissingCount = missingWeight ? missingTotal / missingWeight : null;
  profile.averageTimeMinutes = timeWeight ? timeTotal / timeWeight : null;
  return profile;
}

function weightedPreferenceScore(map, key, multiplier = 2.5, cap = 10) {
  const weight = map[normalizeText(key)] || 0;
  return Math.min(cap, Math.sqrt(weight) * multiplier);
}

function learnedRecipeScore(recipe, coverage, profile) {
  if (!profile.eventCount) return { score: 0, signals: [] };

  const signals = [];
  let score = 0;
  const cuisineScore = weightedPreferenceScore(profile.cuisines, recipe.cuisine, 2.7, 9);
  if (cuisineScore > 0) {
    score += cuisineScore;
    signals.push({ type: "cuisine", label: formatPreference(recipe.cuisine), score: cuisineScore });
  }

  const tagScore = [...(recipe.tags || []), ...(recipe.diet || [])]
    .reduce((sum, tag) => sum + weightedPreferenceScore(profile.tags, tag, 1.4, 4), 0);
  if (tagScore > 0) {
    score += Math.min(10, tagScore);
    signals.push({ type: "style", label: "recent style", score: tagScore });
  }

  const ingredientSignals = uniqueRecipeIngredients(recipe)
    .map((ingredient) => ({
      ingredient,
      score: weightedPreferenceScore(profile.ingredients, primaryIngredientKey(ingredient), 2.2, 6)
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
  const ingredientScore = Math.min(14, ingredientSignals.reduce((sum, entry) => sum + entry.score, 0));
  if (ingredientScore > 0) {
    score += ingredientScore;
    signals.push({ type: "ingredient", label: ingredientSignals[0].ingredient, score: ingredientScore });
  }

  if (profile.averageMissingCount !== null) {
    if (coverage.missing <= Math.ceil(profile.averageMissingCount)) {
      score += 4;
      signals.push({ type: "friction", label: "low shopping effort", score: 4 });
    } else if (coverage.missing > profile.averageMissingCount + 2) {
      score -= 5;
    }
  }

  const minutes = recipeTimeMinutes(recipe);
  if (profile.averageTimeMinutes !== null && minutes > 0) {
    if (minutes <= profile.averageTimeMinutes + 5) {
      score += 3;
      signals.push({ type: "time", label: `${minutes} min`, score: 3 });
    } else if (minutes > profile.averageTimeMinutes + 15) {
      score -= 4;
    }
  }

  if (profile.recentRecipeKeys.has(recipeKey(recipe))) {
    score -= 2;
  }

  return { score, signals };
}

function kitchenMatchReason(recipe, coverage, priorityItems, learnedSignals) {
  const recipeIngredients = uniqueRecipeIngredients(recipe);
  const expiringMatch = priorityItems.find((item) =>
    item.days <= 3 && recipeIngredients.some((ingredient) => ingredientTextMatch(ingredient, item.name))
  );
  if (expiringMatch) {
    return t("recipe.reasonExpiring", { name: displayIngredientName(expiringMatch.displayName || expiringMatch.name) });
  }

  const ingredientSignal = learnedSignals.find((signal) => signal.type === "ingredient");
  if (ingredientSignal) {
    return t("recipe.reasonIngredient", { name: displayIngredientName(ingredientSignal.label) });
  }

  const cuisineSignal = learnedSignals.find((signal) => signal.type === "cuisine");
  if (cuisineSignal) {
    return t("recipe.reasonCuisine", { cuisine: formatPreference(cuisineSignal.label) });
  }

  const frictionSignal = learnedSignals.find((signal) => signal.type === "friction");
  if (frictionSignal && coverage.total) {
    return tp("recipe.reasonMissing", coverage.missing);
  }

  if (coverage.ready > 0) {
    return tp("recipe.reasonKitchenReady", coverage.ready, { ready: coverage.ready, total: coverage.total });
  }
  return t("recipe.reasonBalanced");
}

function scoredRecommendedRecipes(limit = RECIPE_RECOMMENDATION_LIMIT) {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const matchContext = buildIngredientMatchContext();
  const priorityItems = sortedItems().slice(0, 10).map((item) => ({
    name: inventoryItemMatchText(item),
    displayName: displayInventoryItemName(item),
    days: normalizeDays(item.days)
  })).filter((item) => normalizeText(item.name));
  const profile = learnedTasteProfile();
  const scored = compatibleRecipes().map((recipe) => {
    const cuisineScore = preferences.cuisine.includes(recipe.cuisine) ? 12 : 0;
    const dietScore = preferences.diet.reduce((score, tag) => {
      if (tag === "vegan" || tag === "vegetarian" || tag === "gluten-free") return score;
      return score + (recipe.diet.includes(tag) ? 5 : 0);
    }, 0);
    const restrictionScore = preferences.restriction.reduce((score, tag) => score + (recipe.restrictions.includes(tag) ? 3 : 0), 0);
    const recipeIngredients = recipe.ingredients.map((ingredient) => String(ingredient || "").trim()).filter(Boolean);
    const ingredientScore = recipeIngredients.reduce((score, ingredient) => {
      const match = priorityItems.find((item) => ingredientTextMatch(ingredient, item.name));
      if (!match) return score;
      const expiryBoost = match.days <= 1 ? 7 : match.days <= 3 ? 5 : match.days <= 7 ? 3 : 1;
      return score + 8 + expiryBoost;
    }, 0);
    const coverageScore = priorityItems.length
      ? recipeIngredients.filter((ingredient) => priorityItems.some((item) => ingredientTextMatch(ingredient, item.name))).length * 2
      : 0;
    const coverage = recipeCoverage(recipe, matchContext);
    const learned = learnedRecipeScore(recipe, coverage, profile);
    return {
      recipe,
      score: cuisineScore + dietScore + restrictionScore + ingredientScore + coverageScore + learned.score,
      reason: kitchenMatchReason(recipe, coverage, priorityItems, learned.signals),
      learnedScore: learned.score
    };
  });
  return scored
    .sort((a, b) => b.score - a.score || a.recipe.title.localeCompare(b.recipe.title))
    .slice(0, limit);
}

function recommendedRecipes(limit = RECIPE_RECOMMENDATION_LIMIT) {
  return scoredRecommendedRecipes(limit).map((entry) => entry.recipe);
}

function findRecipeByKey(key) {
  const normalizedKey = normalizeText(key);
  if (!normalizedKey) return null;
  return recipePool().find((recipe) => recipeKey(recipe) === normalizedKey) || null;
}

function uniqueRecipeIngredients(recipe) {
  const seen = new Set();
  return (recipe.ingredients || []).map((ingredient) => String(ingredient || "").replace(/\s+/g, " ").trim()).filter((ingredient) => {
    const key = primaryIngredientKey(ingredient);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function activeShoppingEntryFor(name) {
  if (!normalizeText(name) || !state.data) return null;
  return state.data.shoppingList.find((entry) => {
    if (normalizeShoppingStatus(entry.status) === "bought") return false;
    return ingredientTextMatch(entry.item, name);
  }) || null;
}

function hasActiveShoppingItem(name, context = null) {
  if (context) return contextMatchesIngredient(context.shoppingEntries, context.shoppingKeys, name);
  return Boolean(activeShoppingEntryFor(name));
}

function recipeIngredientState(ingredient, context = null) {
  if (hasInventoryItem(ingredient, context)) {
    return { status: "ready", label: t("status.ready") };
  }
  if (hasActiveShoppingItem(ingredient, context)) {
    return { status: "listed", label: t("status.listed") };
  }
  return { status: "missing", label: t("status.missing") };
}

function recipeIngredientsToBuy(recipe, context = null) {
  return uniqueRecipeIngredients(recipe).filter((ingredient) => recipeIngredientState(ingredient, context).status === "missing");
}

function collectOllamaIngredientReviewPairs(recipes, maxPairs = 40) {
  if (!state.data || state.ollamaIngredientSupervisorAvailable === false) return [];
  const inventoryItems = state.data.items.slice(0, 30);
  if (!inventoryItems.length) return [];

  const pairs = [];
  const seenIngredients = new Set();
  recipes.forEach((recipe) => {
    uniqueRecipeIngredients(recipe).forEach((ingredient) => {
      const ingredientKey = primaryIngredientKey(ingredient);
      if (!ingredientKey || seenIngredients.has(ingredientKey)) return;
      seenIngredients.add(ingredientKey);
      if (deterministicInventoryMatch(ingredient)) return;

      inventoryItems.forEach((item) => {
        if (pairs.length >= maxPairs) return;
        const id = ingredientPairKey(item.name, ingredient);
        if (!id || state.ollamaIngredientMatches.has(id) || state.ollamaIngredientPending.has(id)) return;
        pairs.push({
          id,
          inventoryItem: item.name,
          inventoryPlace: item.place,
          inventoryQuantity: quantityDisplayText(item.quantity),
          recipeIngredient: ingredient
        });
      });
    });
  });
  return pairs;
}

async function scheduleOllamaIngredientReview(recipes) {
  if (!Array.isArray(recipes) || !recipes.length || state.ollamaIngredientSupervisorAvailable === false) return;
  const pairs = collectOllamaIngredientReviewPairs(recipes);
  if (!pairs.length) return;

  pairs.forEach((pair) => state.ollamaIngredientPending.add(pair.id));
  try {
    const response = await fetch("/api/ingredient-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: currentAppLanguage(), pairs })
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload) return;
    if (payload.enabled === false) {
      state.ollamaIngredientSupervisorAvailable = false;
      return;
    }

    state.ollamaIngredientSupervisorAvailable = true;
    let changed = false;
    (payload.matches || []).forEach((match) => {
      if (!match?.id) return;
      const previous = state.ollamaIngredientMatches.get(match.id);
      const decision = {
        match: Boolean(match.match),
        confidence: nonNegativeNumber(match.confidence, 0),
        substitute: Boolean(match.substitute),
        reason: String(match.reason || "").trim()
      };
      state.ollamaIngredientMatches.set(match.id, decision);
      if (decision.match && !previous?.match) changed = true;
    });

    if (changed) {
      renderRecipes();
      if (state.activeRecipeKey && recipeModal && !recipeModal.classList.contains("is-hidden")) {
        const activeRecipe = findRecipeByKey(state.activeRecipeKey);
        if (activeRecipe) renderRecipeDetail(activeRecipe);
      }
    }
  } catch (error) {
    console.warn("Ollama ingredient supervisor skipped:", error);
  } finally {
    pairs.forEach((pair) => state.ollamaIngredientPending.delete(pair.id));
  }
}

function queueOllamaIngredientReview(recipes) {
  if (!Array.isArray(recipes) || !recipes.length || state.ollamaIngredientSupervisorAvailable === false) return;
  const runReview = () => scheduleOllamaIngredientReview(recipes);
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(runReview, { timeout: 1600 });
    return;
  }
  window.setTimeout(runReview, 120);
}

function recipeCoverage(recipe, context = null) {
  const ingredients = uniqueRecipeIngredients(recipe);
  const counts = ingredients.reduce((totals, ingredient) => {
    totals[recipeIngredientState(ingredient, context).status] += 1;
    return totals;
  }, { ready: 0, listed: 0, missing: 0 });
  return { ...counts, total: ingredients.length };
}

function recipeTimeLabel(recipe) {
  const timeTag = (recipe.tags || []).find((tag) => /\b\d+\s*min\b/i.test(tag));
  if (timeTag) return timeTag;
  if ((recipe.diet || []).includes("quick")) return "20 min";
  if ((recipe.tags || []).some((tag) => normalizeText(tag).includes("batch cook"))) return "40 min";
  return "30 min";
}

function recipeServingsLabel(recipe) {
  const ingredientCount = uniqueRecipeIngredients(recipe).length;
  const count = ingredientCount >= 5 ? 3 : 2;
  return currentAppLanguage() === "es" ? `${count} raciones` : `${count} servings`;
}

function recipeIngredientPhrase(ingredients) {
  return displayIngredientList(ingredients);
}

function recipeCuisineSeasoning(recipe) {
  if (currentAppLanguage() === "es") {
    const seasoningByCuisineEs = {
      american: "sal, pimienta, ajo y un poco de mostaza o limón si tienes",
      asian: "salsa de soja, jengibre, ajo y un chorrito de vinagre o lima",
      indian: "curry o garam masala, ajo, jengibre y chile al gusto",
      italian: "aceite de oliva, ajo, albahaca u orégano y pimienta negra",
      mediterranean: "aceite de oliva, limón, ajo, perejil y pimienta negra",
      mexican: "comino, pimentón, chile, lima y cilantro si tienes"
    };
    return seasoningByCuisineEs[recipe.cuisine] || "sal, pimienta, ajo y las hierbas que tengas";
  }
  const seasoningByCuisine = {
    american: "salt, pepper, garlic, and a little mustard or lemon if you have it",
    asian: "soy sauce, ginger, garlic, and a small splash of vinegar or lime",
    indian: "curry powder or garam masala, garlic, ginger, and chili to taste",
    italian: "olive oil, garlic, basil or oregano, and black pepper",
    mediterranean: "olive oil, lemon, garlic, parsley, and black pepper",
    mexican: "cumin, paprika, chili, lime, and cilantro if available"
  };
  return seasoningByCuisine[recipe.cuisine] || "salt, pepper, garlic, and any herbs you like";
}

function localizedRecipeTitle(recipe) {
  if (currentAppLanguage() !== "es") return recipe.title;
  const ingredients = uniqueRecipeIngredients(recipe).slice(0, 3);
  return t("recipe.titleFromIngredients", { ingredients: displayIngredientList(ingredients) });
}

function localizedRecipeBody(recipe) {
  if (currentAppLanguage() !== "es") return recipe.body;
  const ingredients = uniqueRecipeIngredients(recipe).slice(0, 4);
  return t("recipe.bodyFromIngredients", { ingredients: displayIngredientList(ingredients) });
}

function localizedMealDay(day) {
  if (currentAppLanguage() !== "es") return day;
  const map = { Mon: "Lun", Tue: "Mar", Wed: "Mié", Thu: "Jue", Fri: "Vie", Sat: "Sáb", Sun: "Dom" };
  return map[day] || day;
}

function localizedMealTitle(title) {
  const recipe = recipePool().find((entry) => normalizeText(entry.title) === normalizeText(title));
  return recipe ? localizedRecipeTitle(recipe) : title;
}

function cuisineKeyFromMealNoteLabel(label) {
  const normalized = normalizeText(label);
  const labels = {
    americana: "american",
    american: "american",
    asiatica: "asian",
    asian: "asian",
    india: "indian",
    indian: "indian",
    italiana: "italian",
    italian: "italian",
    mediterranea: "mediterranean",
    mediterranean: "mediterranean",
    mexicana: "mexican",
    mexican: "mexican"
  };
  return labels[normalized] || normalizeCuisine(normalized);
}

function localizedMealNote(note, meal = {}) {
  if (meal.cuisine) return t("meal.matchNote", { cuisine: formatPreference(meal.cuisine) });
  const normalized = normalizeText(note);
  const englishMatch = normalized.match(/^([a-z]+) match for your preferences$/);
  if (englishMatch) return t("meal.matchNote", { cuisine: formatPreference(cuisineKeyFromMealNoteLabel(englishMatch[1])) });
  const spanishMatch = normalized.match(/^coincidencia ([a-z]+) con tus preferencias$/);
  if (spanishMatch) return t("meal.matchNote", { cuisine: formatPreference(cuisineKeyFromMealNoteLabel(spanishMatch[1])) });
  if (currentAppLanguage() !== "es") return note;
  if (normalized.includes("yogurt") || normalized.includes("yogur")) return t("meal.defaultMon");
  if (normalized.includes("cooked rice") || normalized.includes("arroz")) return t("meal.defaultTue");
  if (normalized.includes("freezer")) return t("meal.defaultWed");
  return note;
}

function recipeInstructions(recipe) {
  const savedInstructions = Array.isArray(recipe.instructions) ? recipe.instructions.filter(Boolean) : [];
  if (savedInstructions.length && currentAppLanguage() !== "es") return savedInstructions;

  const ingredients = uniqueRecipeIngredients(recipe);
  const titleText = normalizeText(`${recipe.title} ${recipe.body} ${(recipe.tags || []).join(" ")}`);
  const mainIngredient = ingredients[0] || "the main ingredient";
  const supportingIngredients = recipeIngredientPhrase(ingredients.slice(1, 4));
  const seasoning = recipeCuisineSeasoning(recipe);
  const isBake = /(bake|tray|roast|casserole|frittata|muffin|loaf|sheet pan|sheetpan)/.test(titleText);
  const isSoup = /(soup|stew|dal|curry|chili|broth)/.test(titleText);
  const isCold = /(salad|slaw|toast|wrap|sandwich|smoothie)/.test(titleText);
  const isPastaOrRice = /(pasta|noodle|rice|risotto|grain|bowl)/.test(titleText);

  if (isCold) {
    if (currentAppLanguage() === "es") {
      return [
        `Prepara ${recipeIngredientPhrase(ingredients.slice(0, 5))}: lava los vegetales, retira partes dañadas y corta todo en trozos cómodos.`,
        `Haz un aliño rápido con ${seasoning}. Debe tener sabor para que los ingredientes frescos no queden planos.`,
        `Combina ${displayIngredientName(mainIngredient)}${supportingIngredients === "los ingredientes" ? "" : ` con ${supportingIngredients}`} y mezcla con cuidado.`,
        "Prueba, ajusta sal o acidez y sirve al momento. Guarda sobras separadas del pan o las hojas verdes cuando sea posible."
      ];
    }
    return [
      `Prep ${recipeIngredientPhrase(ingredients.slice(0, 5))}: wash produce, trim anything wilted, and cut everything into bite-size pieces.`,
      `Make a quick dressing or spread with ${seasoning}. Keep it punchy so the fresh ingredients do not taste flat.`,
      `Combine ${mainIngredient}${supportingIngredients === "the ingredients" ? "" : ` with ${supportingIngredients}`} and fold gently so the softer ingredients stay intact.`,
      "Taste, adjust salt or acid, then serve right away. Pack leftovers separately from bread or greens when possible."
    ];
  }

  if (isBake) {
    if (currentAppLanguage() === "es") {
      return [
        `Calienta el horno a 200 C y prepara ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Corta los vegetales densos más pequeños para que se cocinen bien.`,
        `Mezcla ${displayIngredientName(mainIngredient)}${supportingIngredients === "los ingredientes" ? "" : ` y ${supportingIngredients}`} con aceite y ${seasoning}.`,
        "Hornea hasta que el ingrediente más firme esté tierno y los bordes dorados, normalmente entre 20 y 35 minutos.",
        "Deja reposar 5 minutos y divide en raciones. Guarda las sobras en un recipiente cerrado cuando se enfríen."
      ];
    }
    return [
      `Heat the oven to 200 C and prep ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Cut dense vegetables smaller so everything cooks evenly.`,
      `Toss ${mainIngredient}${supportingIngredients === "the ingredients" ? "" : ` and ${supportingIngredients}`} with oil and ${seasoning}.`,
      "Bake until the firmest ingredient is tender and the edges are lightly browned, usually 20 to 35 minutes depending on size.",
      "Rest for 5 minutes, then portion into servings. Store leftovers in a sealed container once cool."
    ];
  }

  if (isSoup) {
    if (currentAppLanguage() === "es") {
      return [
        `Prepara ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Empieza por aromáticos o verduras firmes para que se ablanden primero.`,
        `Calienta aceite en una olla, añade ${displayIngredientName(mainIngredient)} y luego incorpora ${supportingIngredients} con ${seasoning}.`,
        "Añade agua o caldo hasta cubrir, cuece a fuego suave hasta que esté tierno y remueve de vez en cuando.",
        "Prueba y ajusta el punto. Termina con hierbas, limón, yogur o un chorrito de aceite si encaja con tus preferencias."
      ];
    }
    return [
      `Prep ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Start with the aromatics or firm vegetables so they can soften first.`,
      `Warm oil in a pot, add ${mainIngredient}, then stir in ${supportingIngredients} with ${seasoning}.`,
      "Add enough water or stock to cover, simmer until tender, and stir occasionally so nothing sticks.",
      "Taste and adjust seasoning. Finish with herbs, lemon, yogurt, or a small drizzle of oil if it fits your preferences."
    ];
  }

  if (isPastaOrRice) {
    if (currentAppLanguage() === "es") {
      return [
        "Cocina la pasta, arroz, fideos o cereal base si no está ya cocido. Reserva un poco del agua de cocción para la salsa.",
        `En una sartén, cocina ${displayIngredientName(mainIngredient)}${supportingIngredients === "los ingredientes" ? "" : ` con ${supportingIngredients}`} hasta que esté caliente y tierno.`,
        `Sazona con ${seasoning}, añade la base cocida y afloja con agua o caldo si hace falta.`,
        "Termina a fuego bajo hasta que todo esté brillante y caliente. Prueba de nuevo antes de servir."
      ];
    }
    return [
      `Cook the pasta, rice, noodles, or grain base if it is not already cooked. Save a small splash of cooking water for the sauce.`,
      `In a pan, cook ${mainIngredient}${supportingIngredients === "the ingredients" ? "" : ` with ${supportingIngredients}`} until hot and tender.`,
      `Season with ${seasoning}, then fold in the cooked base and loosen with a splash of water or stock if needed.`,
      "Finish over low heat until everything is glossy and hot. Taste once more before serving."
    ];
  }

  if (currentAppLanguage() === "es") {
    return [
      `Prepara ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Pon más cerca de la sartén lo que vaya a caducar antes para usarlo primero.`,
      `Calienta una sartén con un poco de aceite y cocina ${displayIngredientName(mainIngredient)} hasta que empiece a ablandarse o dorarse.`,
      `${supportingIngredients === "los ingredientes" ? "Añade el resto de ingredientes" : `Añade ${supportingIngredients}`} y sazona con ${seasoning}.`,
      "Cocina hasta que esté caliente y tierno. Ajusta sal, acidez o hierbas y sirve al momento o enfría y guarda las sobras."
    ];
  }
  return [
    `Prep ${recipeIngredientPhrase(ingredients.slice(0, 5))}. Put the ingredients that expire soonest closest to your pan so they get used first.`,
    `Heat a pan with a little oil, then cook ${mainIngredient} until it starts to soften or brown.`,
    `${supportingIngredients === "the ingredients" ? "Add the remaining ingredients" : `Add ${supportingIngredients}`} and season with ${seasoning}.`,
    "Cook until hot and tender, then adjust salt, acid, or herbs. Serve immediately or cool and store leftovers."
  ];
}

function renderEcoCharts() {
  if (!state.data) return;
  const history = Array.isArray(state.data.ecoScoreHistory) ? state.data.ecoScoreHistory : [];

  function getWeekKey(dateStr) {
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    const day = (d.getDay() + 6) % 7;
    const monday = new Date(d);
    monday.setDate(d.getDate() - day);
    return monday.toISOString().slice(0, 10);
  }

  function getMonthKey(dateStr) {
    return dateStr.slice(0, 7);
  }

  function groupAvg(entries, keyFn) {
    const map = new Map();
    entries.forEach(function(entry) {
      const k = keyFn(entry.date);
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(entry.score);
    });
    return Array.from(map.entries()).map(function(pair) {
      const scores = pair[1];
      return { key: pair[0], avg: Math.round(scores.reduce(function(a, b) { return a + b; }, 0) / scores.length) };
    }).sort(function(a, b) { return a.key.localeCompare(b.key); });
  }

  function buildSvgChart(container, buckets, labelFn) {
    if (!container) return;
    if (!buckets.length) {
      container.innerHTML = `<p class="empty-state">${escapeHtml(t("empty.ecoHistory"))}</p>`;
      return;
    }
    const W = 600, H = 210, padL = 36, padR = 12, padT = 24, padB = 44;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const barGap = 10;
    const barW = Math.max(10, Math.floor((chartW - barGap * (buckets.length - 1)) / buckets.length));
    const totalBarsW = barW * buckets.length + barGap * (buckets.length - 1);
    const startX = padL + (chartW - totalBarsW) / 2;
    const yLines = [0, 25, 50, 75, 100];
    let gridLines = "";
    yLines.forEach(function(v) {
      const y = padT + chartH - (v / 100) * chartH;
      gridLines += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y + '" y2="' + y + '" stroke="#d7ded7" stroke-width="1"/>';
      gridLines += '<text x="' + (padL - 5) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="#68746d">' + v + '</text>';
    });
    let bars = "";
    buckets.forEach(function(b, i) {
      const x = startX + i * (barW + barGap);
      const bh = Math.max(2, (b.avg / 100) * chartH);
      const y = padT + chartH - bh;
      const color = b.avg >= 75 ? "#25a66a" : b.avg >= 50 ? "#f4be36" : "#f05d43";
      const midX = x + barW / 2;
      const label = labelFn(b.key);
      bars += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + bh + '" rx="3" fill="' + color + '"/>';
      bars += '<text x="' + midX + '" y="' + (padT + chartH + 16) + '" text-anchor="middle" font-size="10" fill="#68746d">' + label + '</text>';
      bars += '<text x="' + midX + '" y="' + (y - 5) + '" text-anchor="middle" font-size="10" fill="#141915" font-weight="700">' + b.avg + '</text>';
    });
    container.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">' + gridLines + bars + '</svg>';
  }

  const weeklyContainer = document.querySelector("#ecoChartWeekly");
  if (weeklyContainer) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 28);
    const cutoffStr = cutoff.toISOString().slice(0, 10);
    const recent = history.filter(function(e) { return e.date >= cutoffStr; });
    const buckets = groupAvg(recent, getWeekKey);
    buildSvgChart(weeklyContainer, buckets, function(key) {
      const d = new Date(key + "T00:00:00");
      return d.toLocaleString(localeCode(), { month: "short" }) + " " + d.getDate();
    });
  }

  const monthlyContainer = document.querySelector("#ecoChartMonthly");
  if (monthlyContainer) {
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - 6);
    const cutoffStr = cutoff.toISOString().slice(0, 7);
    const recent = history.filter(function(e) { return e.date.slice(0, 7) >= cutoffStr; });
    const buckets = groupAvg(recent, getMonthKey);
    buildSvgChart(monthlyContainer, buckets, function(key) {
      const parts = key.split("-");
      return new Date(+parts[0], +parts[1] - 1, 1).toLocaleString(localeCode(), { month: "short" });
    });
  }
}

function renderMetrics() {
  const score = ecoScore();
  document.querySelector("#metricTracked").textContent = state.data.items.length;
  document.querySelector("#metricExpiring").textContent = expiringItems().length;
  const savedKg = nonNegativeNumber(state.data.savedKg, 0);
  const rescuedCount = nonNegativeNumber(state.data.rescuedItems, 0);
  const savedKgEl = document.querySelector("#impactSavedKg");
  if (savedKgEl) savedKgEl.textContent = `${formatQuantityNumber(savedKg)} kg`;
  const rescuedEl = document.querySelector("#impactRescued");
  if (rescuedEl) rescuedEl.textContent = formatQuantityNumber(rescuedCount);

  // Impact page counters should match dashboard metrics.
  const expiredCount = state.data.expiredRemovedCount === undefined
    ? expiringItems().filter((item) => normalizeDays(item.days) < 0).reduce((sum, item) => sum + quantityImpactAmount(item.quantity), 0)
    : nonNegativeNumber(state.data.expiredRemovedCount, 0);
  document.querySelector("#impactSaved").textContent = formatQuantityNumber(expiredCount);

  document.querySelector("#metricScore").textContent = score;
  document.querySelector("#impactScore").textContent = score;
  document.querySelector("#scoreBar").style.width = `${typeof score === "number" ? score : 0}%`;

  // Streak — dashboard tile
  const streak = computeStreak();
  const streakValue = streak === null ? "--" : String(streak);
  const streakLabel = streak === null
    ? t("days.noExpiryYet")
    : streak === 0
      ? t("days.expiredToday")
      : streak === 1 ? t("days.dayClean") : t("days.daysClean");

  const metricStreakEl = document.querySelector("#metricStreak");
  const metricStreakLabelEl = document.querySelector("#metricStreakLabel");
  if (metricStreakEl) metricStreakEl.textContent = streakValue;
  if (metricStreakLabelEl) metricStreakLabelEl.textContent = streakLabel;

  // Streak — impact tile
  const streakEl = document.querySelector("#impactStreak");
  const streakLabelEl = document.querySelector("#impactStreakLabel");
  if (streakEl && streakLabelEl) {
    if (streak === null) {
      streakEl.textContent = "--";
      streakLabelEl.textContent = t("days.noExpiryRecorded");
    } else if (streak === 0) {
      streakEl.textContent = "0";
      streakLabelEl.textContent = t("days.streakReset");
    } else {
      streakEl.textContent = streak;
      streakLabelEl.textContent = tp("days.sinceLast", streak);
    }
  }

  // Record eco-score snapshot for history charts (at most once per day)
  if (score !== "--") {
    const todayStr = new Date().toISOString().slice(0, 10);
    if (!Array.isArray(state.data.ecoScoreHistory)) state.data.ecoScoreHistory = [];
    const last = state.data.ecoScoreHistory[state.data.ecoScoreHistory.length - 1];
    if (!last || last.date !== todayStr) {
      state.data.ecoScoreHistory.push({ date: todayStr, score: Number(score) });
      // Keep at most 200 entries
      if (state.data.ecoScoreHistory.length > 200) state.data.ecoScoreHistory.splice(0, state.data.ecoScoreHistory.length - 200);
      saveUserData();
    }
  }

  renderEcoCharts();

  const phoneScore = document.querySelector("#phoneScore");
  const phoneSummary = document.querySelector("#phoneSummary");
  if (phoneScore) phoneScore.textContent = score;
  if (phoneSummary) phoneSummary.textContent = tp("phone.summary", expiringItems().length);
}

function renderUseFirst() {
  const container = document.querySelector("#useFirstList");
  const rows = sortedItems()
    .filter((item) => normalizeDays(item.days) >= 0)
    .slice(0, 6);

  container.innerHTML = rows.length
    ? rows.map((item) => `
        <article class="list-row">
          <span class="color-dot" style="background:${safeColor(item.color)}" aria-hidden="true"></span>
          <div>
            <strong>${escapeHtml(displayInventoryItemName(item))}</strong>
            <p>${escapeHtml(itemSubtitle(item))}</p>
          </div>
          <span class="day-count">${escapeHtml(formatDayBadge(item.days))}</span>
        </article>
      `).join("")
    : `<p class="empty-state">${escapeHtml(t("empty.noInventory"))}</p>`;
}


function renderAlerts() {
  const container = document.querySelector("#alertList");
  const rows = expiringItems().slice(0, 4);
  
  // Check for expiring items and create notifications
  if (state.data) {
    NotificationSystem.checkExpiryItems(state.data.items, 1, 3);
  }
  
  container.innerHTML = rows.length ? rows.map((item) => {
    const days = normalizeDays(item.days);
    const expired = days < 0;
    const safeName = escapeHtml(displayInventoryItemName(item));
    return `
      <article class="alert-row ${expired ? "is-expired" : ""}">
        <span class="alert-badge ${expired ? "alert-badge-expired" : ""}">${expired ? "☠️" : days}</span>
        <div>
          <strong>${expired ? escapeHtml(t("alert.expiredTitle", { name: displayInventoryItemName(item) })) : escapeHtml(t("alert.needsPlan", { name: displayInventoryItemName(item) }))}</strong>
          <p>${expired ? escapeHtml(t("alert.expiredCopy")) : (days <= 1 ? escapeHtml(t("alert.todayCopy")) : escapeHtml(t("alert.planCopy")))}</p>
        </div>
      </article>
    `;
  }).join("") : `<p class="empty-state">${escapeHtml(t("empty.noAlerts"))}</p>`;
}

function renderMeals() {
  document.querySelector("#mealPlanList").innerHTML = state.data.mealPlan.map((meal) => `
    <article class="meal-row">
      <span>${escapeHtml(localizedMealDay(meal.day))}</span>
      <strong>${escapeHtml(localizedMealTitle(meal.title))}</strong>
      <p>${escapeHtml(localizedMealNote(meal.note, meal))}</p>
    </article>
  `).join("");
}

function inventoryZones() {
  return [
    {
      id: "fridge",
      title: displayStoragePlace("Fridge"),
      subtitle: t("storage.fridgeSubtitle"),
      places: ["Fridge"],
      visual: "fridge"
    },
    {
      id: "pantry-counter",
      title: t("storage.pantryCounter"),
      subtitle: t("storage.pantryCounterSubtitle"),
      places: ["Pantry", "Counter"],
      visual: "pantry"
    },
    {
      id: "freezer",
      title: displayStoragePlace("Freezer"),
      subtitle: t("storage.freezerSubtitle"),
      places: ["Freezer"],
      visual: "freezer"
    }
  ];
}

function findInventoryZone(zoneId) {
  return inventoryZones().find((zone) => zone.id === zoneId) || null;
}

function renderInventory() {
  const search = normalizeText(state.search);
  const rows = sortedItems().filter((item) => {
    if (!search) return true;
    return normalizeText(`${inventoryItemMatchText(item)} ${quantityDisplayText(item.quantity)} ${displayStoragePlace(item.place)} ${item.place}`).includes(search);
  });
  const zones = inventoryZones();

  const renderActions = (item) => {
    const itemId = escapeHtml(item.id);
    const place = normalizeStoragePlace(item.place);
    if (normalizeDays(item.days) < 0) {
      return `<button class="storage-action storage-action-remove" type="button" data-action="remove" data-id="${itemId}">${escapeHtml(t("storage.remove"))}</button>`;
    }

    return `
      <button class="storage-action storage-action-use" type="button" data-action="use" data-id="${itemId}">${escapeHtml(t("storage.use"))}</button>
      ${place !== "Freezer" ? `<button class="storage-action" type="button" data-action="freeze" data-id="${itemId}">${escapeHtml(t("storage.freeze"))}</button>` : ""}
      ${place !== "Fridge" ? `<button class="storage-action" type="button" data-action="move-fridge" data-id="${itemId}">${escapeHtml(t("storage.moveFridge"))}</button>` : ""}
    `;
  };

  const renderStorageVisual = (zone) => {
    if (zone.visual === "fridge") {
      return `
        <span class="storage-visual storage-visual-fridge" aria-hidden="true">
          <span class="storage-shell">
            <span class="storage-interior">
              <span class="storage-shelf"></span>
              <span class="storage-shelf"></span>
            </span>
            <span class="storage-door storage-door-main">
              <span class="storage-handle"></span>
              <span class="storage-door-line"></span>
            </span>
          </span>
        </span>
      `;
    }

    if (zone.visual === "pantry") {
      return `
        <span class="storage-visual storage-visual-pantry" aria-hidden="true">
          <span class="storage-countertop"></span>
          <span class="storage-shell">
            <span class="storage-interior">
              <span class="storage-shelf"></span>
              <span class="storage-shelf"></span>
            </span>
            <span class="storage-door storage-door-left"><span class="storage-handle"></span></span>
            <span class="storage-door storage-door-right"><span class="storage-handle"></span></span>
          </span>
        </span>
      `;
    }

    return `
      <span class="storage-visual storage-visual-freezer" aria-hidden="true">
        <span class="storage-shell">
          <span class="storage-interior">
            <span class="storage-frost"></span>
            <span class="storage-shelf"></span>
            <span class="storage-shelf"></span>
            <span class="storage-freezer-drawer"></span>
            <span class="storage-freezer-drawer"></span>
          </span>
          <span class="storage-door storage-door-main">
            <span class="storage-handle"></span>
          </span>
        </span>
      </span>
    `;
  };

  const renderStorageItem = (item) => {
    const days = normalizeDays(item.days);
    const expired = days < 0;
    const soon = days >= 0 && days <= 2;
    const initial = String(item.name || "?").trim().charAt(0).toUpperCase() || "?";
    return `
      <article class="storage-item-row ${expired ? "is-expired" : ""}">
        <span class="storage-item-icon" style="--item-color:${expired ? "#222" : safeColor(item.color)}" aria-hidden="true">${escapeHtml(initial)}</span>
        <div class="storage-item-copy">
          <strong>${escapeHtml(displayInventoryItemName(item))}</strong>
          <p>${escapeHtml(quantityDisplayText(item.quantity))}</p>
        </div>
        <div class="storage-item-meta">
          <span class="storage-badge ${expired ? "is-danger" : soon ? "is-warning" : ""}">${escapeHtml(formatDaysLabel(days))}</span>
          <span class="storage-badge">${escapeHtml(displayStoragePlace(item.place))}</span>
        </div>
        <span class="row-actions storage-item-actions">
          ${renderActions(item)}
        </span>
      </article>
    `;
  };

  const renderZoneItems = (zone, items) => {
    if (!items.length) {
      return `<p class="empty-state">${escapeHtml(t(search ? "storage.noMatchingItemsHere" : "storage.noItemsHere"))}</p>`;
    }

    if (zone.id !== "pantry-counter") {
      return `<div class="storage-item-list">${items.map(renderStorageItem).join("")}</div>`;
    }

    return zone.places.map((place) => {
      const placeItems = items.filter((item) => normalizeStoragePlace(item.place) === place);
      return `
        <section class="storage-subsection">
          <div class="storage-subsection-header">
            <p class="eyebrow">${escapeHtml(displayStoragePlace(place))}</p>
            <strong>${escapeHtml(tp("storage.itemsCount", placeItems.length))}</strong>
          </div>
          ${placeItems.length
            ? `<div class="storage-item-list">${placeItems.map(renderStorageItem).join("")}</div>`
            : `<p class="empty-state">${escapeHtml(t(search ? "storage.noMatchingPlaceItems" : "storage.noPlaceItems", { place: displayStoragePlace(place).toLowerCase() }))}</p>`}
        </section>
      `;
    }).join("");
  };

  if (search) {
    const searchLabel = state.search.trim();
    const groups = zones.map((zone) => {
      const items = rows.filter((item) => zone.places.includes(normalizeStoragePlace(item.place)));
      if (!items.length) return "";
      return `
        <section class="storage-search-group">
          <div class="storage-search-group-header">
            <p class="eyebrow">${escapeHtml(zone.title)}</p>
            <strong>${escapeHtml(tp("storage.matchesCount", items.length))}</strong>
          </div>
          ${renderZoneItems(zone, items)}
        </section>
      `;
    }).join("");

    document.querySelector("#inventoryGrid").innerHTML = `
      <section class="storage-detail-page storage-search-page" data-storage-search>
        <div class="storage-detail-nav">
          <button class="ghost-button compact storage-back-button" type="button" data-inventory-clear-search>${escapeHtml(t("storage.clearSearch"))}</button>
          <span>${escapeHtml(t("storage.allLocations"))}</span>
        </div>
        <header class="storage-detail-hero storage-detail-hero-search">
          <div>
            <p class="eyebrow">${escapeHtml(t("storage.searchEyebrow"))}</p>
            <h3>${escapeHtml(tp("storage.matchesCount", rows.length))}</h3>
            <p>${escapeHtml(t("storage.searchCopy", { query: searchLabel }))}</p>
          </div>
          <div class="storage-detail-stats" aria-label="${escapeHtml(t("storage.searchSummary"))}">
            <article>
              <span>${escapeHtml(t("storage.total"))}</span>
              <strong>${rows.length}</strong>
            </article>
            <article>
              <span>${escapeHtml(t("storage.locations"))}</span>
              <strong>${zones.filter((zone) => rows.some((item) => zone.places.includes(normalizeStoragePlace(item.place)))).length}</strong>
            </article>
            <article>
              <span>${escapeHtml(t("storage.urgent"))}</span>
              <strong>${rows.filter((item) => normalizeDays(item.days) <= 2).length}</strong>
            </article>
          </div>
        </header>
        <div class="storage-detail-content">
          ${rows.length ? groups : `<p class="empty-state">${escapeHtml(t("storage.noSearchMatch", { query: searchLabel }))}</p>`}
        </div>
      </section>
    `;
    return;
  }

  const activeZone = findInventoryZone(state.activeInventoryZone);
  if (activeZone) {
    const activeItems = rows.filter((item) => activeZone.places.includes(normalizeStoragePlace(item.place)));
    const urgentCount = activeItems.filter((item) => normalizeDays(item.days) <= 2).length;
    const expiredCount = activeItems.filter((item) => normalizeDays(item.days) < 0).length;
    const readyCount = Math.max(0, activeItems.length - urgentCount);
    const placeSummary = activeZone.places.length > 1 ? activeZone.places.map(displayStoragePlace).join(" + ") : displayStoragePlace(activeZone.places[0]);
    document.querySelector("#inventoryGrid").innerHTML = `
      <section class="storage-detail-page" data-storage-detail="${escapeHtml(activeZone.id)}">
        <div class="storage-detail-nav">
          <button class="ghost-button compact storage-back-button" type="button" data-storage-back>${escapeHtml(t("storage.back"))}</button>
          <span>${escapeHtml(placeSummary)}</span>
        </div>
        <header class="storage-detail-hero storage-detail-hero-${escapeHtml(activeZone.visual)}">
          <div>
            <p class="eyebrow">${escapeHtml(activeZone.title)}</p>
            <h3>${escapeHtml(tp("storage.itemsInside", activeItems.length))}</h3>
            <p>${escapeHtml(activeZone.subtitle)}${search ? escapeHtml(t("storage.matchingQuery", { query: state.search.trim() })) : ""}</p>
          </div>
          <div class="storage-detail-stats" aria-label="${escapeHtml(t("storage.storageSummary"))}">
            <article>
              <span>${escapeHtml(t("storage.total"))}</span>
              <strong>${activeItems.length}</strong>
            </article>
            <article>
              <span>${escapeHtml(t("storage.needAttention"))}</span>
              <strong>${urgentCount}</strong>
            </article>
            <article>
              <span>${escapeHtml(t(expiredCount ? "storage.expired" : "storage.stable"))}</span>
              <strong>${expiredCount || readyCount}</strong>
            </article>
          </div>
        </header>
        <div class="storage-detail-content">
          ${renderZoneItems(activeZone, activeItems)}
        </div>
      </section>
    `;
    return;
  }

  document.querySelector("#inventoryGrid").innerHTML = zones.map((zone) => {
    const items = rows.filter((item) => zone.places.includes(normalizeStoragePlace(item.place)));
    const urgentCount = items.filter((item) => normalizeDays(item.days) <= 2).length;
    const isOpening = state.openInventoryZone === zone.id;
    return `
      <section class="storage-zone storage-zone-${zone.visual} ${isOpening ? "is-open" : ""}" data-storage-zone="${escapeHtml(zone.id)}">
        <button class="storage-open-button" type="button" data-storage-open="${escapeHtml(zone.id)}" aria-label="${escapeHtml(t("storage.open"))} ${escapeHtml(zone.title)}">
          ${renderStorageVisual(zone)}
          <span class="storage-zone-copy">
            <span class="eyebrow">${escapeHtml(zone.title)}</span>
            <strong>${escapeHtml(tp("storage.itemsCount", items.length))}</strong>
            <span>${escapeHtml(zone.subtitle)}</span>
          </span>
          <span class="storage-zone-meta">
            <span>${escapeHtml(urgentCount ? t("storage.urgentCount", { count: urgentCount }) : t("storage.stable"))}</span>
            <span class="storage-open-label">${escapeHtml(t("storage.open"))}</span>
          </span>
        </button>
      </section>
    `;
  }).join("");
}

function setStorageZoneDomState(zoneElement, isOpen) {
  if (!zoneElement) return;
  const button = zoneElement.querySelector("[data-storage-open]");
  const label = zoneElement.querySelector(".storage-open-label");
  zoneElement.classList.toggle("is-open", isOpen);
  if (button) button.disabled = isOpen;
  if (label) label.textContent = isOpen ? t("storage.opening") : t("storage.open");
}

function animateStorageZone(zoneElement, isOpening) {
  const gsapInstance = window.gsap;
  if (!zoneElement || !gsapInstance) return;
  const visual = zoneElement.querySelector(".storage-visual");
  gsapInstance.killTweensOf([visual]);

  if (isOpening) {
    gsapInstance.fromTo(visual, { y: 0, scale: 1 }, {
      y: -4,
      scale: 1.015,
      duration: 0.22,
      ease: "power2.out",
      yoyo: true,
      repeat: 1
    });
  }
}

function openStorageZone(zoneId) {
  if (!findInventoryZone(zoneId)) return;
  state.openInventoryZone = zoneId;
  document.querySelectorAll("[data-storage-zone]").forEach((zoneElement) => {
    const isOpen = zoneElement.dataset.storageZone === zoneId;
    setStorageZoneDomState(zoneElement, isOpen);
    if (zoneElement.dataset.storageZone === zoneId) animateStorageZone(zoneElement, isOpen);
  });

  window.setTimeout(() => {
    state.activeInventoryZone = zoneId;
    state.openInventoryZone = null;
    renderInventory();
  }, 520);
}

function closeStorageDetail() {
  state.activeInventoryZone = null;
  state.openInventoryZone = null;
  renderInventory();
}

function recipeDisplayTags(recipe) {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const selectedDietTags = preferences.diet
    .filter((tag) => (recipe.diet || []).includes(tag))
    .map(formatPreference);
  const selectedRestrictionTags = preferences.restriction
    .filter((tag) => (recipe.restrictions || []).includes(tag))
    .map(formatPreference);
  const timeTags = (recipe.tags || []).filter((tag) => /\b\d+\s*min\b/i.test(tag));
  const displayTags = (recipe.tags || [])
    .filter((tag) => !["RecipeNLG local", "RecipeNLG", "TheMealDB", "Recipe source"].includes(tag))
    .map(formatPreference);
  const tags = [
    formatPreference(recipe.cuisine),
    ...timeTags,
    ...selectedDietTags,
    ...selectedRestrictionTags,
    ...displayTags
  ];
  const seen = new Set();
  return tags.filter((tag) => {
    const key = normalizeText(tag);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 6);
}

function recipeIngredientSummary(recipe) {
  return displayIngredientList((recipe.ingredients || []).slice(0, 5));
}

function renderRecipeDetail(recipe) {
  if (!recipeModalContent || !recipe) return;

  const ingredients = uniqueRecipeIngredients(recipe);
  const coverage = recipeCoverage(recipe);
  const missingIngredients = recipeIngredientsToBuy(recipe);
  const recipeKeyValue = recipeKey(recipe);
  const coverageLabel = coverage.total
    ? t("recipe.readyCoverage", { ready: coverage.ready, total: coverage.total })
    : t("recipe.listUnavailable");
  const actionLabel = missingIngredients.length
    ? tp("recipe.addMissing", missingIngredients.length)
    : coverage.missing === 0 && coverage.listed > 0
      ? t("recipe.alreadyListed")
      : t("recipe.allCovered");

  recipeModalContent.innerHTML = `
    <header class="recipe-detail-header">
      <p class="eyebrow">${escapeHtml(t("recipe.detailEyebrow", { cuisine: formatPreference(recipe.cuisine) }))}</p>
      <h3 id="recipeModalTitle">${escapeHtml(localizedRecipeTitle(recipe))}</h3>
      <p class="muted-line">${escapeHtml(localizedRecipeBody(recipe))}</p>
      <div class="recipe-detail-tags">
        ${recipeDisplayTags(recipe).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
      </div>
    </header>

    <div class="recipe-detail-meta" aria-label="${escapeHtml(t("recipe.kitchenMatch"))}">
      <article>
        <span>${escapeHtml(t("recipe.time"))}</span>
        <strong>${escapeHtml(recipeTimeLabel(recipe))}</strong>
      </article>
      <article>
        <span>${escapeHtml(t("recipe.servings"))}</span>
        <strong>${escapeHtml(recipeServingsLabel(recipe))}</strong>
      </article>
      <article>
        <span>${escapeHtml(t("recipe.kitchenMatch"))}</span>
        <strong>${escapeHtml(coverageLabel)}</strong>
      </article>
    </div>

    <div class="recipe-detail-body">
      <section class="recipe-detail-section">
        <h4>${escapeHtml(t("recipe.ingredients"))}</h4>
        <ul class="ingredient-checklist">
          ${ingredients.map((ingredient) => {
            const ingredientState = recipeIngredientState(ingredient);
            const canAddIngredient = ingredientState.status === "missing";
            return `
              <li>
                <strong>${escapeHtml(displayIngredientName(ingredient))}</strong>
                <span class="ingredient-meta">
                  <span class="ingredient-status ${escapeHtml(ingredientState.status)}">${escapeHtml(ingredientState.label)}</span>
                  ${canAddIngredient ? `
                    <button class="ghost-button compact" type="button" data-recipe-ingredient="${escapeHtml(ingredient)}" data-recipe-key="${escapeHtml(recipeKeyValue)}">
                      ${escapeHtml(t("recipe.add"))}
                    </button>
                  ` : ""}
                </span>
              </li>
            `;
          }).join("") || `<li><strong>${escapeHtml(t("recipe.noIngredients"))}</strong><span class="ingredient-status missing">${escapeHtml(t("status.missing"))}</span></li>`}
        </ul>
      </section>

      <section class="recipe-detail-section">
        <h4>${escapeHtml(t("recipe.instructions"))}</h4>
        <ol class="recipe-instructions">
          ${recipeInstructions(recipe).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ol>
      </section>
    </div>

    <div class="recipe-detail-actions">
      <button class="ghost-button recipe-dismiss-button" type="button" data-recipe-dismiss="${escapeHtml(recipeKeyValue)}">
        ${escapeHtml(t("recipe.notInterested"))}
      </button>
      <button class="ghost-button" type="button" data-recipe-close>${escapeHtml(t("modal.closeRecipeDetails"))}</button>
      <button class="primary-button" type="button" data-recipe-shopping="${escapeHtml(recipeKeyValue)}" ${missingIngredients.length ? "" : "disabled"}>
        ${escapeHtml(actionLabel)}
      </button>
    </div>
  `;
  queueOllamaIngredientReview([recipe]);
}

function addRecipeIngredientToShopping(key, ingredient) {
  const recipe = findRecipeByKey(key);
  if (!recipe) return;

  const cleanIngredient = uniqueRecipeIngredients(recipe).find((entry) => ingredientTextMatch(entry, ingredient));
  if (!cleanIngredient) return;
  const missingCount = recipeIngredientsToBuy(recipe).length;

  if (hasInventoryItem(cleanIngredient)) {
    NotificationSystem.notifyInfo(t("toast.alreadyKitchen", { name: displayIngredientName(cleanIngredient) }));
    renderRecipeDetail(recipe);
    return;
  }
  if (hasActiveShoppingItem(cleanIngredient)) {
    NotificationSystem.notifyInfo(t("toast.alreadyShopping", { name: displayIngredientName(cleanIngredient) }));
    renderRecipeDetail(recipe);
    return;
  }

  upsertShoppingItem({
    id: crypto.randomUUID(),
    item: cleanIngredient,
    quantity: "1 item",
    category: inferShoppingCategory(cleanIngredient),
    source: recipe.title,
    status: "need"
  });
  recordRecipeTasteEvent("recipe_ingredient_added", recipe, {
    ingredients: [cleanIngredient],
    missingCount
  }, { persist: false });

  saveUserData();
  renderAll();
  renderRecipeDetail(findRecipeByKey(key) || recipe);
  NotificationSystem.notifySuccess(t("toast.ingredientAdded", { name: displayIngredientName(cleanIngredient) }));
}

function openRecipeDetail(key, trigger = null) {
  const recipe = findRecipeByKey(key);
  if (!recipe || !recipeModal) return;
  lastRecipeFocus = trigger || document.activeElement;
  state.activeRecipeKey = recipeKey(recipe);
  recordRecipeTasteEvent("recipe_opened", recipe);
  renderRecipeDetail(recipe);
  recipeModal.classList.remove("is-hidden");
  recipeModal.querySelector(".recipe-modal-close")?.focus();
}

function closeRecipeDetail() {
  if (!recipeModal) return;
  recipeModal.classList.add("is-hidden");
  if (lastRecipeFocus?.isConnected && typeof lastRecipeFocus.focus === "function") {
    lastRecipeFocus.focus();
  }
  lastRecipeFocus = null;
  state.activeRecipeKey = null;
}

function recipeTitleFromKey(key) {
  return normalizeText(key)
    .split(" ")
    .filter(Boolean)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

function dismissedRecipeEntries() {
  const keys = (state.data?.dismissedRecipeKeys || [])
    .map(normalizeText)
    .filter(Boolean);
  const recipesByKey = new Map(recipePool().map((recipe) => [recipeKey(recipe), recipe]));
  return [...new Set(keys)].map((key) => {
    const recipe = recipesByKey.get(key);
    return {
      key,
      recipe,
      title: recipe ? localizedRecipeTitle(recipe) : recipeTitleFromKey(key),
      body: recipe ? localizedRecipeBody(recipe) : t("recipe.hiddenFallback"),
      tags: recipe ? recipeDisplayTags(recipe).slice(0, 4) : [t("recipe.hiddenTag")]
    };
  });
}

function dismissRecipe(key) {
  const recipe = findRecipeByKey(key);
  if (!recipe || !state.data) return;

  const normalizedKey = recipeKey(recipe);
  if (!Array.isArray(state.data.dismissedRecipeKeys)) {
    state.data.dismissedRecipeKeys = [];
  }
  if (!state.data.dismissedRecipeKeys.includes(normalizedKey)) {
    state.data.dismissedRecipeKeys.push(normalizedKey);
  }

  state.data.mealPlan = (state.data.mealPlan || [])
    .filter((meal) => normalizeText(meal.title) !== normalizedKey);

  if (state.activeRecipeKey === normalizedKey) {
    closeRecipeDetail();
  }

  saveUserData();
  renderAll();
  NotificationSystem.notifyInfo(t("toast.recipeHidden", { name: localizedRecipeTitle(recipe) }));
}

function restoreDismissedRecipe(key) {
  if (!state.data) return;
  const normalizedKey = normalizeText(key);
  if (!normalizedKey || !Array.isArray(state.data.dismissedRecipeKeys)) return;

  const restoredEntry = dismissedRecipeEntries().find((entry) => entry.key === normalizedKey);
  state.data.dismissedRecipeKeys = state.data.dismissedRecipeKeys
    .map(normalizeText)
    .filter((entryKey) => entryKey && entryKey !== normalizedKey);

  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(t("toast.recipeRestored", { name: restoredEntry?.title || recipeTitleFromKey(normalizedKey) }));
}

function addMissingRecipeIngredients(key) {
  const recipe = findRecipeByKey(key);
  if (!recipe) return;
  const missingIngredients = recipeIngredientsToBuy(recipe);
  if (!missingIngredients.length) {
    NotificationSystem.notifyInfo(t("toast.noMissingIngredients"));
    renderRecipeDetail(recipe);
    return;
  }
  const missingCount = missingIngredients.length;

  missingIngredients.forEach((ingredient) => {
    upsertShoppingItem({
      id: crypto.randomUUID(),
      item: ingredient,
      quantity: "1 item",
      category: inferShoppingCategory(ingredient),
      source: recipe.title,
      status: "need"
    });
  });
  recordRecipeTasteEvent("recipe_missing_added", recipe, {
    ingredients: missingIngredients,
    missingCount
  }, { persist: false });

  saveUserData();
  renderAll();
  renderRecipeDetail(findRecipeByKey(key) || recipe);
  NotificationSystem.notifySuccess(tp("toast.ingredientsAdded", missingIngredients.length));
}


function renderRecipes() {
  const recommendations = scoredRecommendedRecipes();
  document.querySelector("#recipePreferenceSummary").textContent = preferenceSummary();
  document.querySelector("#recipeSourceSummary").textContent =
    recommendations.length
      ? tp("recipes.sourceCount", recommendations.length)
      : t("recipe.noMatches");
  document.querySelector("#recipeGrid").innerHTML = recommendations.map((entry, index) => {
    const recipe = entry.recipe;
    const ingredients = recipeIngredientSummary(recipe);
    const key = recipeKey(recipe);
    return `
      <article class="recipe-card ${index === 0 ? "is-best-match" : ""}" data-recipe-key="${escapeHtml(key)}">
        <div>
          <strong>${escapeHtml(localizedRecipeTitle(recipe))}</strong>
          <p>${escapeHtml(localizedRecipeBody(recipe))}</p>
          <p class="recipe-personal-reason">${escapeHtml(entry.reason)}</p>
          ${ingredients ? `<p class="recipe-ingredients">${escapeHtml(t("recipe.uses"))}: ${escapeHtml(ingredients)}</p>` : ""}
        </div>
        <footer>
          ${recipeDisplayTags(recipe).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
        </footer>
        <div class="recipe-card-actions">
          <button class="ghost-button compact recipe-detail-button" type="button" data-recipe-open="${escapeHtml(key)}">
            ${escapeHtml(t("recipe.viewDetails"))}
          </button>
          <button class="ghost-button compact recipe-dismiss-button" type="button" data-recipe-dismiss="${escapeHtml(key)}" aria-label="${escapeHtml(t("recipe.hide"))} ${escapeHtml(localizedRecipeTitle(recipe))}">
            ${escapeHtml(t("recipe.hide"))}
          </button>
        </div>
      </article>
    `;
  }).join("") || `<p class="empty-state">${escapeHtml(t("recipe.noMatches"))}</p>`;
  queueOllamaIngredientReview(recommendations.map((entry) => entry.recipe));
}

function renderSettings() {
  if (!state.currentUser) return;
  setLanguageFormValue(languageForm, state.currentUser.preferences);
  setPreferenceFormValues(settingsForm, state.currentUser.preferences);
  if (!dismissedRecipesList) return;

  const dismissedRecipes = dismissedRecipeEntries();
  dismissedRecipesList.innerHTML = dismissedRecipes.length
    ? dismissedRecipes.map((entry) => `
      <article class="dismissed-recipe-row">
        <div>
          <strong>${escapeHtml(entry.title)}</strong>
          <p>${escapeHtml(entry.body)}</p>
          <div class="dismissed-recipe-tags">
            ${entry.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>
        <button class="ghost-button compact" type="button" data-recipe-restore="${escapeHtml(entry.key)}">
          ${escapeHtml(t("recipe.restore"))}
        </button>
      </article>
    `).join("")
    : `<p class="empty-state">${escapeHtml(t("recipe.noDismissed"))}</p>`;
}

function renderShoppingList() {
  const container = document.querySelector("#shoppingList");
  container.innerHTML = state.data.shoppingList.map((entry) => `
    <article class="shopping-row">
      <div>
        <strong>${escapeHtml(displayIngredientName(entry.item))}</strong>
        <p>${escapeHtml(entry.quantity)} · ${escapeHtml(displayShoppingCategory(entry.category))} · ${escapeHtml(localizedShoppingSource(entry.source))}</p>
      </div>
      <span class="row-actions">
        <span class="shopping-status ${escapeHtml(normalizeShoppingStatus(entry.status))}">${escapeHtml(shoppingStatusLabel(entry.status))}</span>
        ${normalizeShoppingStatus(entry.status) === "need" ? `<button type="button" data-shopping-action="bought" data-id="${escapeHtml(entry.id)}">${escapeHtml(t("shopping.markBought"))}</button>` : ""}
        <button type="button" data-shopping-action="remove" data-id="${escapeHtml(entry.id)}">${escapeHtml(t("shopping.remove"))}</button>
      </span>
    </article>
  `).join("") || `<p class="empty-state">${escapeHtml(t("shopping.empty"))}</p>`;
  const phoneEntries = state.data.shoppingList.filter((entry) => normalizeShoppingStatus(entry.status) !== "bought").slice(0, 3);
  const phoneShopping = document.querySelector("#phoneShopping");
  if (phoneShopping) {
    phoneShopping.innerHTML = phoneEntries.map((entry) => `
      <article class="listing-row">
        <strong>${escapeHtml(displayIngredientName(entry.item))}</strong>
        <p>${escapeHtml(entry.quantity)} · ${escapeHtml(shoppingStatusLabel(entry.status))}</p>
      </article>
    `).join("") || `<p class="empty-state">${escapeHtml(t("shopping.phoneEmpty"))}</p>`;
  }
}

function shoppingStatusLabel(status) {
  if (status === "have") return t("shopping.status.have");
  if (status === "bought") return t("shopping.status.bought");
  return t("shopping.status.need");
}

function localizedShoppingSource(source) {
  const normalized = normalizeText(source);
  if (normalized === "manual") return t("shopping.sourceManual");
  if (normalized.includes("already in inventory")) return t("shopping.sourceAlreadyInventory");
  const recipe = recipePool().find((entry) => normalizeText(entry.title) === normalized);
  return recipe ? localizedRecipeTitle(recipe) : source;
}

function renderPhonePreview() {
  const rows = sortedItems().slice(0, 3);
  const phoneItems = document.querySelector("#phoneItems");
  if (!phoneItems) return;
  phoneItems.innerHTML = rows.map((item) => `
    <article class="phone-item">
      <span class="color-dot" style="background:${safeColor(item.color)}" aria-hidden="true"></span>
      <div>
        <strong>${escapeHtml(displayInventoryItemName(item))}</strong>
        <p>${escapeHtml(displayStoragePlace(item.place))}</p>
      </div>
      <span class="day-count">${escapeHtml(formatDayBadge(item.days))}</span>
    </article>
  `).join("");
}

function renderAll() {
  if (!state.data) return;
  applyLanguageToStaticDom();
  renderMetrics();
  renderUseFirst();
  renderAlerts();  // This now triggers notification checks
  renderMeals();
  renderInventory();
  renderRecipes();
  renderShoppingList();
  renderSettings();
  applyLanguageToStaticDom();
  
  // Update notification badge
  NotificationSystem.updateBadge();
}

function renderViewContent(view) {
  if (!state.data) return;
  if (view === "dashboard") {
    renderMetrics();
    renderUseFirst();
    renderAlerts();
    renderMeals();
    return;
  }
  if (view === "inventory") {
    renderInventory();
    return;
  }
  if (view === "recipes") {
    renderRecipes();
    return;
  }
  if (view === "shoppingList") {
    renderShoppingList();
    return;
  }
  if (view === "impact") {
    renderMetrics();
    return;
  }
  if (view === "settings") {
    renderSettings();
  }
}

function setView(view) {
  const shouldResetInventoryDetail = view !== "inventory" && (state.activeInventoryZone || state.openInventoryZone);
  if (shouldResetInventoryDetail) {
    state.activeInventoryZone = null;
    state.openInventoryZone = null;
  }

  state.activeView = view;
  document.querySelector("#viewTitle").textContent = viewTitleLabel(view);
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.viewPanel === view);
  });

  renderViewContent(view);
  applyLanguageToStaticDom();
}


function syncInventoryQuantityInputControls() {
  if (!groceryQuantityAmountInput || !groceryQuantityUnitSelect) return;
  const config = quantityInputConfigForUnit(groceryQuantityUnitSelect.value);
  groceryQuantityAmountInput.min = String(config.min);
  groceryQuantityAmountInput.step = String(config.step);

  const currentAmount = Number.parseFloat(String(groceryQuantityAmountInput.value || "").replace(",", "."));
  if (!Number.isFinite(currentAmount) || currentAmount < config.min) {
    groceryQuantityAmountInput.value = formatQuantityNumber(config.min);
    return;
  }

  if (config.integer && !Number.isInteger(currentAmount)) {
    groceryQuantityAmountInput.value = formatQuantityNumber(Math.max(config.min, Math.round(currentAmount)));
  }
}


function readInventoryQuantityFromForm(form) {
  const data = new FormData(form);
  const hasStructuredQuantity = data.has("quantityAmount") || data.has("quantityUnit");
  if (!hasStructuredQuantity) {
    const legacyQuantity = normalizeQuantityText(data.get("quantity"), "");
    return legacyQuantity ? normalizeQuantity(legacyQuantity) : null;
  }

  const amount = Number.parseFloat(String(data.get("quantityAmount") || "").replace(",", "."));
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const unit = data.get("quantityUnit") || "item";
  return makeQuantity(normalizeQuantityAmountForUnit(amount, unit), unit);
}

function addGrocery(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").replace(/\s+/g, " ").trim();
  const quantity = readInventoryQuantityFromForm(form);
  const days = datePicker.getDays();
  if (!name) {
    NotificationSystem.notifyWarning(t("toast.itemNameRequired"));
    return;
  }
  if (!quantity) {
    NotificationSystem.notifyWarning(t("toast.quantityRequired"));
    return;
  }
  if (days === null) {
    NotificationSystem.notifyWarning(t("toast.expiryRequired"));
    return;
  }
  if (days < 0) {
    NotificationSystem.notifyWarning(t("toast.expiryPast"));
    return;
  }
  state.data.items.push({
    id: crypto.randomUUID(),
    name,
    nameEn: currentAppLanguage() === "en" ? name : "",
    nameEs: currentAppLanguage() === "es" ? name : "",
    place: normalizeStoragePlace(data.get("place")),
    quantity,
    days,
    color: days <= 2 ? URGENT_ITEM_COLOR : DEFAULT_ITEM_COLOR
  });
  form.reset();
  datePicker.reset(0);
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(t("toast.itemAdded", { name }));
}

function fileToBase64Payload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const result = String(reader.result || "");
      const match = result.match(/^data:(.+);base64,(.+)$/);
      if (!match) {
        reject(new Error("Could not read the receipt image."));
        return;
      }
      resolve({
        mimeType: match[1],
        data: match[2]
      });
    });
    reader.addEventListener("error", () => reject(new Error("Could not read the receipt image.")));
    reader.readAsDataURL(file);
  });
}

function normalizeAppLanguage(value) {
  const normalized = normalizeText(value);
  if (["es", "esp", "espanol", "spanish", "castellano"].includes(normalized)) return "es";
  return "en";
}

function currentAppLanguage() {
  const preferences = state.currentUser?.preferences || {};
  return normalizeAppLanguage(
    preferences.language ||
    preferences.locale ||
    preferences.appLanguage ||
    state.data?.language ||
    state.data?.settings?.language ||
    (!state.currentUser ? document.querySelector("#signupForm select[name='language']")?.value : "") ||
    document.documentElement.lang ||
    "en"
  );
}

function dateStrFromDays(days = 0) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + Math.max(0, normalizeDays(days, 0)));
  return localDateStr(date);
}

function daysFromDateStr(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ""))) return null;
  const selected = new Date(`${dateStr}T00:00:00`);
  const today = new Date(`${localDateStr()}T00:00:00`);
  if (!Number.isFinite(selected.getTime()) || selected < today) return null;
  return Math.round((selected - today) / 86400000);
}

function receiptReviewUnitOptions(selectedUnit) {
  const selected = canonicalQuantityUnit(selectedUnit, "item");
  return STRUCTURED_QUANTITY_UNITS.map((unit) => `
    <option value="${escapeHtml(unit)}" ${unit === selected ? "selected" : ""}>${escapeHtml(quantityUnitLabel(unit, 2))}</option>
  `).join("");
}

function normalizeReceiptScanItem(item, language = currentAppLanguage()) {
  const appLanguage = normalizeAppLanguage(language);
  const rawName = String(item?.name || item?.rawText || "").replace(/\s+/g, " ").trim();
  const fallbackName = rawName || (appLanguage === "es" ? "Item del ticket" : "Receipt item");
  const nameEn = String(item?.nameEn || (appLanguage === "en" ? rawName : "") || fallbackName).replace(/\s+/g, " ").trim();
  const nameEs = String(item?.nameEs || (appLanguage === "es" ? rawName : "") || nameEn).replace(/\s+/g, " ").trim();
  const name = String(appLanguage === "es" ? (nameEs || rawName || nameEn) : (nameEn || rawName || nameEs)).replace(/\s+/g, " ").trim();
  const hasModelExpiry = item?.expiryDays !== null && item?.expiryDays !== undefined && item?.expiryDays !== "";
  const days = Math.max(0, hasModelExpiry ? normalizeDays(item.expiryDays, getSmartExpiryDays(name)) : getSmartExpiryDays(name));

  return {
    id: crypto.randomUUID(),
    rawText: String(item?.rawText || rawName || name).replace(/\s+/g, " ").trim(),
    name,
    nameEn,
    nameEs,
    place: normalizeStoragePlace(item?.storagePlace || item?.place),
    quantity: normalizeQuantity(item?.quantity || item?.quantityText || item?.unitCount || "1 item"),
    days,
    confidence: nonNegativeNumber(item?.confidence, 0),
    category: String(item?.category || "").replace(/\s+/g, " ").trim(),
    notes: String(item?.notes || "").replace(/\s+/g, " ").trim()
  };
}

function normalizeReceiptScanItems(items, language = currentAppLanguage()) {
  return (Array.isArray(items) ? items : [])
    .map((item) => normalizeReceiptScanItem(item, language))
    .filter((item) => item.name);
}

function receiptReviewItemToInventoryItem(item) {
  const name = String(item?.name || "").replace(/\s+/g, " ").trim();
  const days = Math.max(0, normalizeDays(item?.days, getSmartExpiryDays(name)));
  return {
    id: crypto.randomUUID(),
    name,
    nameEn: String(item?.nameEn || name).replace(/\s+/g, " ").trim(),
    nameEs: String(item?.nameEs || item?.nameEn || name).replace(/\s+/g, " ").trim(),
    place: normalizeStoragePlace(item?.place),
    quantity: normalizeQuantity(item?.quantity),
    days,
    color: days <= 2 ? URGENT_ITEM_COLOR : DEFAULT_ITEM_COLOR
  };
}

function syncReceiptReviewQuantityInput(row) {
  if (!row) return;
  const amountInput = row.querySelector("[data-receipt-quantity-amount]");
  const unitSelect = row.querySelector("[data-receipt-quantity-unit]");
  if (!amountInput || !unitSelect) return;

  const config = quantityInputConfigForUnit(unitSelect.value);
  amountInput.min = String(config.min);
  amountInput.step = String(config.step);
  const currentAmount = Number.parseFloat(String(amountInput.value || "").replace(",", "."));
  if (!Number.isFinite(currentAmount) || currentAmount < config.min) {
    amountInput.value = formatQuantityNumber(config.min);
    return;
  }
  if (config.integer && !Number.isInteger(currentAmount)) {
    amountInput.value = formatQuantityNumber(Math.max(config.min, Math.round(currentAmount)));
  }
}

function receiptReviewMetaLine(meta = {}) {
  const parts = [];
  if (meta.modelUsed) parts.push(t("receipt.model", { model: meta.modelUsed }));
  if (meta.fallbackToPro) parts.push(t("receipt.proFallbackUsed"));
  if (meta.ollama?.used) parts.push(t("receipt.ollamaReviewed"));
  return parts.join(" / ");
}

function renderReceiptReviewModal() {
  if (!receiptReviewContent || !state.pendingReceiptReview) return;
  const items = state.pendingReceiptReview.items || [];
  const meta = state.pendingReceiptReview.meta || {};
  const metaLine = receiptReviewMetaLine(meta);

  receiptReviewContent.innerHTML = `
    <header class="receipt-review-header">
      <p class="eyebrow">${escapeHtml(t("receipt.reviewEyebrow"))}</p>
      <h3 id="receiptReviewTitle">${escapeHtml(t("receipt.reviewTitle"))}</h3>
      <p class="muted-line">${escapeHtml(t("receipt.reviewCopy"))}</p>
      ${metaLine ? `<p class="receipt-review-meta">${escapeHtml(metaLine)}</p>` : ""}
    </header>

    <div class="receipt-review-list">
      ${items.map((item, index) => {
        const quantity = normalizeQuantity(item.quantity);
        const expiryDate = dateStrFromDays(item.days);
        const confidence = item.confidence ? t("receipt.confidence", { percent: Math.round(item.confidence * 100) }) : t("receipt.needsReview");
        return `
          <article class="receipt-review-row" data-receipt-review-item="${escapeHtml(item.id)}" data-name-en="${escapeHtml(item.nameEn)}" data-name-es="${escapeHtml(item.nameEs)}">
            <div class="receipt-review-row-head">
              <label class="receipt-include-option">
                <input type="checkbox" data-receipt-include checked />
                <span>${escapeHtml(t("receipt.add"))}</span>
              </label>
              <span class="receipt-review-chip">${escapeHtml(confidence)}</span>
              <button class="ghost-button compact" type="button" data-receipt-remove="${escapeHtml(item.id)}">${escapeHtml(t("receipt.remove"))}</button>
            </div>
            <div class="receipt-review-fields">
              <label>
                ${escapeHtml(t("form.name"))}
                <input type="text" data-receipt-name value="${escapeHtml(item.name)}" aria-label="${escapeHtml(t("form.name"))} ${index + 1}" />
              </label>
              <label>
                ${escapeHtml(t("form.where"))}
                <select data-receipt-place aria-label="${escapeHtml(t("form.where"))} ${index + 1}">
                  ${STORAGE_PLACES.map((place) => `<option value="${escapeHtml(place)}" ${place === item.place ? "selected" : ""}>${escapeHtml(displayStoragePlace(place))}</option>`).join("")}
                </select>
              </label>
              <label>
                ${escapeHtml(t("form.quantity"))}
                <span class="quantity-control receipt-quantity-control">
                  <input type="number" data-receipt-quantity-amount min="${escapeHtml(quantityInputConfigForUnit(quantity.unit).min)}" step="${escapeHtml(quantityInputConfigForUnit(quantity.unit).step)}" value="${escapeHtml(formatQuantityNumber(quantity.amount))}" aria-label="${escapeHtml(t("form.amount"))} ${index + 1}" />
                  <select data-receipt-quantity-unit aria-label="${escapeHtml(t("form.quantity"))} ${index + 1}">
                    ${receiptReviewUnitOptions(quantity.unit)}
                  </select>
                </span>
              </label>
              <label>
                ${escapeHtml(t("form.expiryDate"))}
                <input type="date" data-receipt-expiry min="${escapeHtml(localDateStr())}" value="${escapeHtml(expiryDate)}" aria-label="${escapeHtml(t("form.expiryDate"))} ${index + 1}" />
              </label>
            </div>
            <p class="receipt-review-source">${escapeHtml(t("receipt.detected"))}: ${escapeHtml(item.rawText || item.name)}</p>
          </article>
        `;
      }).join("") || `<p class="empty-state">${escapeHtml(t("receipt.noItemsReview"))}</p>`}
    </div>

    <div class="receipt-review-actions">
      <button class="ghost-button" type="button" data-receipt-review-close>${escapeHtml(t("receipt.discard"))}</button>
      <button class="primary-button" type="button" data-receipt-confirm ${items.length ? "" : "disabled"}>${escapeHtml(t("receipt.addSelected"))}</button>
    </div>
  `;
}

function openReceiptReview(items, meta = {}) {
  if (!receiptReviewModal || !receiptReviewContent) return false;
  state.pendingReceiptReview = {
    items: normalizeReceiptScanItems(items, currentAppLanguage()),
    meta
  };
  renderReceiptReviewModal();
  receiptReviewModal.classList.remove("is-hidden");
  receiptReviewModal.querySelector("[data-receipt-confirm]")?.focus();
  return true;
}

function closeReceiptReview() {
  state.pendingReceiptReview = null;
  receiptReviewModal?.classList.add("is-hidden");
  if (receiptReviewContent) receiptReviewContent.innerHTML = "";
}

function readReceiptReviewItemsFromModal() {
  if (!receiptReviewContent) return { ok: false, items: [] };
  const rows = [...receiptReviewContent.querySelectorAll("[data-receipt-review-item]")];
  const items = [];

  for (const row of rows) {
    if (!row.querySelector("[data-receipt-include]")?.checked) continue;

    const nameInput = row.querySelector("[data-receipt-name]");
    const amountInput = row.querySelector("[data-receipt-quantity-amount]");
    const unitSelect = row.querySelector("[data-receipt-quantity-unit]");
    const placeSelect = row.querySelector("[data-receipt-place]");
    const expiryInput = row.querySelector("[data-receipt-expiry]");
    const name = String(nameInput?.value || "").replace(/\s+/g, " ").trim();
    if (!name) {
      NotificationSystem.notifyWarning(t("toast.receiptItemNameRequired"));
      nameInput?.focus();
      return { ok: false, items: [] };
    }

    const quantityValidation = validateQuantityAmountForUnit(amountInput?.value, unitSelect?.value || "item");
    if (!quantityValidation.ok) {
      NotificationSystem.notifyWarning(quantityValidation.message);
      amountInput?.focus();
      return { ok: false, items: [] };
    }

    const days = daysFromDateStr(expiryInput?.value);
    if (days === null) {
      NotificationSystem.notifyWarning(t("toast.receiptExpiryPast"));
      expiryInput?.focus();
      return { ok: false, items: [] };
    }

    const appLanguage = currentAppLanguage();
    const storedNameEn = row.dataset.nameEn || name;
    const storedNameEs = row.dataset.nameEs || storedNameEn;
    items.push(receiptReviewItemToInventoryItem({
      name,
      nameEn: appLanguage === "en" ? name : storedNameEn,
      nameEs: appLanguage === "es" ? name : storedNameEs,
      place: placeSelect?.value,
      quantity: makeQuantity(quantityValidation.value, unitSelect?.value || "item"),
      days
    }));
  }

  if (!items.length) {
    NotificationSystem.notifyWarning(t("toast.receiptSelectOne"));
    return { ok: false, items: [] };
  }

  return { ok: true, items };
}

function confirmReceiptReview() {
  const result = readReceiptReviewItemsFromModal();
  if (!result.ok) return;

  state.data.items.push(...result.items);
  saveUserData();
  closeReceiptReview();
  renderAll();
  NotificationSystem.notifySuccess(tp("toast.receiptAdded", result.items.length));
}

function removeReceiptReviewRow(row) {
  if (!row) return;
  row.remove();
  const hasRows = Boolean(receiptReviewContent?.querySelector("[data-receipt-review-item]"));
  const confirmButton = receiptReviewContent?.querySelector("[data-receipt-confirm]");
  if (confirmButton) confirmButton.disabled = !hasRows;
  if (!hasRows) {
    const list = receiptReviewContent?.querySelector(".receipt-review-list");
    if (list) list.innerHTML = `<p class="empty-state">${escapeHtml(t("receipt.noItemsReview"))}</p>`;
  }
}

function setReceiptScanLoading(isLoading, message = t("receipt.loadingDefault")) {
  if (!receiptScanLoading) return;
  receiptScanLoading.classList.toggle("is-hidden", !isLoading);
  receiptScanLoading.setAttribute("aria-busy", String(isLoading));
  if (receiptScanLoadingText) {
    receiptScanLoadingText.textContent = message;
  }

  const scanButton = document.querySelector("#scanReceipt");
  if (scanButton) {
    scanButton.disabled = isLoading;
    scanButton.textContent = isLoading ? t("dashboard.scanning") : t("dashboard.scanReceipt");
  }
}

async function scanReceiptWithGemini() {
  if (!receiptFileInput) {
    showToast(t("toast.receiptUnavailable"));
    return;
  }

  receiptFileInput.value = "";
  const file = await new Promise((resolve) => {
    const handleChange = () => resolve(receiptFileInput.files?.[0] || null);
    receiptFileInput.addEventListener("change", handleChange, { once: true });
    receiptFileInput.click();
  });

  if (!file) return;

  const allowedTypes = new Set(["image/jpeg", "image/jpg", "image/png"]);
  if (!allowedTypes.has(file.type)) {
    showToast(t("toast.receiptFileType"));
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showToast(t("toast.receiptTooLarge"));
    return;
  }

  setReceiptScanLoading(true);

  try {
    setReceiptScanLoading(true, t("receipt.loadingPreparing"));
    const image = await fileToBase64Payload(file);
    setReceiptScanLoading(true, t("receipt.loadingReading"));
    const response = await fetch("/api/scan-receipt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image, language: currentAppLanguage() })
    });

    setReceiptScanLoading(true, t("receipt.loadingChecking"));
    let payload = null;
    try {
      payload = await response.json();
    } catch (error) {
      payload = null;
    }

    if (!response.ok) {
      const message = payload?.error || t("toast.receiptGeminiFailed");
      showToast(message);
      return;
    }

    const parsedItems = Array.isArray(payload?.result?.items) ? payload.result.items : [];
    if (!parsedItems.length) {
      showToast(t("toast.receiptNoFood"));
      return;
    }

    const reviewItems = normalizeReceiptScanItems(parsedItems, currentAppLanguage());
    if (!reviewItems.length) {
      showToast(t("toast.receiptNoReviewable"));
      return;
    }

    const didOpenReview = openReceiptReview(reviewItems, {
      modelUsed: payload.modelUsed,
      fallbackToPro: payload.fallbackToPro,
      ollama: payload.ollama
    });
    if (!didOpenReview) {
      showToast(t("toast.receiptReviewUnavailable"));
      return;
    }

    showToast(tp("toast.receiptReviewPrompt", reviewItems.length));
    if (payload.ollama?.used && payload.ollama.removedCount > 0 && window.NotificationSystem?.notifyInfo) {
      NotificationSystem.notifyInfo(tp("toast.receiptOllamaRemoved", payload.ollama.removedCount));
    }
    if (payload.fallbackError && window.NotificationSystem?.notifyWarning) {
      NotificationSystem.notifyWarning(t("toast.receiptFallbackFailed", { model: payload.modelUsed }));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error || "Unknown error");
    showToast(t("toast.receiptFailed", { message }));
  } finally {
    setReceiptScanLoading(false);
  }
}
function scanReceipt() {
  state.receiptScanCount += 1;
  const additions = state.receiptScanCount % 2 === 1
    ? [
        { id: crypto.randomUUID(), name: "Mozzarella", place: "Fridge", quantity: normalizeQuantity("1 ball"), days: 7, color: "#4776a7" },
        { id: crypto.randomUUID(), name: "Basil", place: "Fridge", quantity: normalizeQuantity("1 bunch"), days: 3, color: "#1f8a5b" }
      ]
    : [
        { id: crypto.randomUUID(), name: "Bananas", place: "Counter", quantity: normalizeQuantity("5 units"), days: 4, color: "#e0a52d" },
        { id: crypto.randomUUID(), name: "Lentils", place: "Pantry", quantity: normalizeQuantity("1 bag"), days: 30, color: "#8b6f48" }
      ];
  state.data.items.push(...additions);
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(t("toast.receiptScanned"));

}

function generateMealPlan() {
  const recipes = recommendedRecipes().slice(0, 3);
  state.data.mealPlan = recipes.map((recipe, index) => ({
    day: ["Mon", "Tue", "Wed"][index],
    title: recipe.title,
    cuisine: recipe.cuisine,
    note: t("meal.matchNote", { cuisine: formatPreference(recipe.cuisine) })
  }));
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(t("toast.mealGenerated"));

}

function updateQuantityTextFromNumber(templateQuantity, valueNumber) {
  const quantity = normalizeQuantity(templateQuantity);
  return makeQuantity(valueNumber, quantity.unit, quantity);
}

function splitQuantityItem(item, partNumber) {
  const itemQuantity = normalizeQuantity(item.quantity);
  const total = itemQuantity.amount;
  const used = Number.parseFloat(Math.max(0, Math.min(total, partNumber)).toFixed(3));
  const remaining = Number.parseFloat(Math.max(0, total - used).toFixed(3));

  return {
    total,
    used,
    remaining,
    remainingText: remaining > 0 ? makeQuantity(remaining, itemQuantity.unit, itemQuantity) : null,
    usedText: used > 0 ? makeQuantity(used, itemQuantity.unit, itemQuantity) : null
  };
}

function getInventoryActionQuantity(item, actionLabel, qtyOverride) {
  const itemQuantity = normalizeQuantity(item.quantity);
  const total = itemQuantity.amount;
  const parseRequestedQuantity = (rawValue) => {
    const validation = validateQuantityAmountForUnit(rawValue, itemQuantity.unit);
    if (!validation.ok) {
      NotificationSystem.notifyWarning(validation.message);
      return null;
    }
    if (validation.value > total) {
      NotificationSystem.notifyWarning(t("toast.onlyHave", { quantity: quantityDisplayText(itemQuantity) }));
      return null;
    }
    return validation.value;
  };

  if (qtyOverride !== undefined && qtyOverride !== null) {
    return parseRequestedQuantity(qtyOverride);
  }
  const isMeasuredUnit = Boolean(QUANTITY_UNIT_CONVERSIONS[itemQuantity.unit]);
  if (total <= 1 && !isMeasuredUnit) return total;

  const answer = window.prompt(
    t("prompt.quantityAction", { action: actionLabel, available: quantityDisplayText(itemQuantity) }),
    formatQuantityNumber(total)
  );
  if (answer === null) return null;

  return parseRequestedQuantity(answer);
}

function addSplitPortion(item, place, days, quantity) {
  const portionQuantity = normalizeQuantity(quantity);
  const existing = state.data.items.find((entry) =>
    normalizeStoragePlace(entry.place) === place &&
    normalizeText(entry.name) === normalizeText(item.name) &&
    normalizeDays(entry.days) === normalizeDays(days) &&
    canCombineQuantities(entry.quantity, portionQuantity)
  );
  if (existing) {
    const existingQuantity = normalizeQuantity(existing.quantity);
    const convertedAmount = convertQuantityAmount(portionQuantity.amount, portionQuantity.unit, existingQuantity.unit);
    existing.quantity = makeQuantity(existingQuantity.amount + (convertedAmount ?? portionQuantity.amount), existingQuantity.unit, existingQuantity);
    return;
  }

  state.data.items.push({
    ...item,
    id: crypto.randomUUID(),
    place,
    days,
    quantity: portionQuantity
  });
}

function handleInventoryAction(action, id, qtyOverride) {
  const item = state.data.items.find((entry) => entry.id === id);
  if (!item) return;

  const itemDays = normalizeDays(item.days);
  const expired = itemDays < 0;

  const applyUsePart = (quantity) => {
    const usedQty = quantity ?? getInventoryActionQuantity(item, t("action.use"), qtyOverride);
    if (usedQty === null) return false;
    const split = splitQuantityItem(item, usedQty);
    if (split.used <= 0) return false;

    // Remove current item, then either re-add the remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);

    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        days: itemDays,
        quantity: split.remainingText
      });
    }

    // Only count a successful "rescue" if the item was not already expired.
    if (!expired) {
      const impactAmount = quantityImpactAmount(item.quantity, split.used);
      state.data.savedKg = nonNegativeNumber(state.data.savedKg) + (itemDays <= 5 ? 0.4 : 0.2) * impactAmount;
      state.data.rescuedItems = nonNegativeNumber(state.data.rescuedItems) + Math.ceil(impactAmount);
      recordTasteEvent({
        type: "inventory_used",
        ingredients: [item.name],
        readyCount: 1
      }, { persist: false });
      NotificationSystem.notifySuccess(t("toast.usedImpact", { name: displayInventoryItemName(item), quantity: quantityDisplayText(split.usedText) }));
    } else {
      NotificationSystem.notifySuccess(t("toast.discardedExpired", { name: displayInventoryItemName(item) }));
    }
    return true;
  };

  const applyFreezePart = (quantity) => {
    if (normalizeStoragePlace(item.place) === "Freezer") {
      NotificationSystem.notifyInfo(t("toast.alreadyFreezer", { name: displayInventoryItemName(item) }));
      return false;
    }
    const freezeQty = quantity ?? getInventoryActionQuantity(item, t("action.freeze"), qtyOverride);
    if (freezeQty === null) return false;
    const split = splitQuantityItem(item, freezeQty);
    if (split.used <= 0) return false;

    // Remove current item, re-add remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);

    const frozenDays = itemDays + 21;
    addSplitPortion(item, "Freezer", frozenDays, split.usedText);

    // Remaining portion stays where it was (original place + original days)
    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        days: itemDays,
        quantity: split.remainingText
      });
    }

    NotificationSystem.notifySuccess(t("toast.movedFreezer", { name: displayInventoryItemName(item), quantity: quantityDisplayText(split.usedText) }));
    return true;
  };

  const applyMoveToFridgePart = (quantity) => {
    if (normalizeStoragePlace(item.place) === "Fridge") {
      NotificationSystem.notifyInfo(t("toast.alreadyFridge", { name: displayInventoryItemName(item) }));
      return false;
    }
    const moveQty = quantity ?? getInventoryActionQuantity(item, t("action.moveFridge"), qtyOverride);
    if (moveQty === null) return false;
    const split = splitQuantityItem(item, moveQty);
    if (split.used <= 0) return false;

    state.data.items = state.data.items.filter((entry) => entry.id !== id);
    const fridgeDays = normalizeStoragePlace(item.place) === "Freezer"
      ? Math.min(itemDays, getSmartExpiryDays(item.name))
      : itemDays;
    addSplitPortion(item, "Fridge", fridgeDays, split.usedText);

    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        days: itemDays,
        quantity: split.remainingText
      });
    }

    NotificationSystem.notifySuccess(t("toast.movedFridge", { name: displayInventoryItemName(item), quantity: quantityDisplayText(split.usedText) }));
    return true;
  };

  const applyExpirePart = (expireAll) => {
    const qtyTotal = quantityToNumber(item.quantity);
    const expireQty = expireAll ? qtyTotal : 1;
    const split = splitQuantityItem(item, expireQty);
    if (split.used <= 0) return;

    // Remove current item, re-add remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);
    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        quantity: split.remainingText,
        // keep remaining portion as-is (it may still be expired already); the action is per-part
        days: itemDays
      });
    }

    state.data.expiredRemovedCount = nonNegativeNumber(state.data.expiredRemovedCount) + quantityImpactAmount(item.quantity, split.used);
    state.data.lastExpiredDate = new Date().toISOString();
    NotificationSystem.notifyInfo(t("toast.markedExpired", { name: displayInventoryItemName(item), quantity: quantityDisplayText(split.usedText) }));
  };

  const applyRemovePart = (removeAll) => {
    const qtyTotal = quantityToNumber(item.quantity);
    const removeQty = removeAll ? qtyTotal : 1;
    const split = splitQuantityItem(item, removeQty);
    if (split.used <= 0) return;

    // Remove current item, re-add remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);
    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        quantity: split.remainingText,
        days: itemDays
      });
    }

    if (expired) {
      state.data.expiredRemovedCount = nonNegativeNumber(state.data.expiredRemovedCount) + quantityImpactAmount(item.quantity, split.used);
      state.data.lastExpiredDate = new Date().toISOString();
    }
    NotificationSystem.notifyInfo(t("toast.removedInventory", { name: displayInventoryItemName(item), quantity: quantityDisplayText(split.usedText) }));
  };

  let changed = false;
  if (action === "use") changed = applyUsePart();
  if (action === "freeze") changed = applyFreezePart();
  if (action === "move-fridge") changed = applyMoveToFridgePart();
  if (action === "remove") {
    applyRemovePart(true);
    changed = true;
  }
  if (action === "use-one") changed = applyUsePart(1);
  if (action === "use-all") changed = applyUsePart(quantityToNumber(item.quantity));

  if (action === "freeze-one") changed = applyFreezePart(1);
  if (action === "freeze-all") changed = applyFreezePart(quantityToNumber(item.quantity));
  if (action === "expire-one") applyExpirePart(false);
  if (action === "expire-all") applyExpirePart(true);
  if (action === "remove-one") applyRemovePart(false);
  if (action === "remove-all") applyRemovePart(true);

  if (!changed && !["expire-one", "expire-all", "remove-one", "remove-all"].includes(action)) return;
  saveUserData();
  renderAll();
}



function addShoppingItem(form) {
  const data = new FormData(form);
  const item = String(data.get("item") || "").replace(/\s+/g, " ").trim();
  const quantity = normalizeQuantityText(data.get("quantity"), "");
  if (!item) {
    NotificationSystem.notifyWarning(t("toast.shoppingNameRequired"));
    return;
  }
  if (!quantity) {
    NotificationSystem.notifyWarning(t("toast.shoppingQuantityRequired"));
    return;
  }
  const exists = hasInventoryItem(item);
  upsertShoppingItem({
    id: crypto.randomUUID(),
    item,
    quantity,
    category: normalizeShoppingCategory(data.get("category")),
    source: exists ? "Already in inventory" : "Manual",
    status: exists ? "have" : "need"
  });
  form.reset();
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(exists
    ? t("toast.shoppingExists", { name: displayIngredientName(item) })
    : t("toast.shoppingAdded", { name: displayIngredientName(item) }));

}

function hasInventoryItem(name, context = null) {
  if (context) return contextMatchesIngredient(context.inventoryEntries, context.inventoryKeys, name, true);
  return supervisedInventoryMatch(name);
}

function upsertShoppingItem(entry) {
  const key = normalizeText(entry.item);
  if (!key) return;
  const existing = activeShoppingEntryFor(entry.item);
  if (existing) {
    existing.quantity = normalizeQuantityText(entry.quantity, existing.quantity);
    existing.category = normalizeShoppingCategory(entry.category || existing.category);
    existing.source = existing.source.includes(entry.source) ? existing.source : `${existing.source}, ${entry.source}`;
    existing.status = normalizeShoppingStatus(existing.status) === "have" ? "have" : normalizeShoppingStatus(entry.status);
    return;
  }
  const normalizedEntry = normalizeShoppingEntry(entry);
  if (normalizedEntry) state.data.shoppingList.unshift(normalizedEntry);
}

function buildShoppingListFromMealPlan() {
  const recipes = recommendedRecipes();
  const selectedTitles = new Set(state.data.mealPlan.map((meal) => meal.title));
  const selectedRecipes = recipes.filter((recipe) => selectedTitles.has(recipe.title)).slice(0, 4);
  selectedRecipes.forEach((recipe) => {
    recipe.ingredients.forEach((ingredient) => {
      if (!ingredient || ingredient.length < 3) return;
      const have = hasInventoryItem(ingredient);
      upsertShoppingItem({
        id: crypto.randomUUID(),
        item: ingredient,
        quantity: "1 item",
        category: inferShoppingCategory(ingredient),
        source: recipe.title,
        status: have ? "have" : "need"
      });
    });
  });
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(t("toast.shoppingRebuilt"));

}

function inferShoppingCategory(name) {
  const normalized = normalizeText(name);
  const hasAny = (words) => words.some((word) => normalized.includes(word));
  if (hasAny(["frozen", "ice cream"])) return "Frozen";
  if (hasAny([
    "apple", "avocado", "banana", "basil", "broccoli", "cabbage", "carrot", "cauliflower", "celery",
    "cilantro", "cucumber", "eggplant", "garlic", "ginger", "greens", "herbs", "kale", "leek", "lemon",
    "lettuce", "lime", "mushroom", "onion", "parsley", "pea", "pepper", "potato", "pumpkin", "spinach",
    "squash", "tomato", "zucchini"
  ])) return "Produce";
  if (hasAny([
    "beef", "chicken", "cod", "egg", "eggs", "fish", "ham", "lentils", "pork", "salmon", "sardines",
    "sausage", "shrimp", "tempeh", "tofu", "tuna", "turkey"
  ])) return "Protein";
  if (hasAny([
    "butter", "cheddar", "cheese", "cream", "feta", "greek yogurt", "milk", "mozzarella", "parmesan",
    "ricotta", "yogurt"
  ])) return "Dairy";
  if (hasAny([
    "bagel", "beans", "bread", "chickpeas", "coconut milk", "couscous", "flour", "lentil", "noodle",
    "oats", "oil", "pasta", "quinoa", "rice", "sauce", "tortilla", "vinegar"
  ])) return "Pantry";
  return "Other";
}

function handleShoppingAction(action, id) {
  const entry = state.data.shoppingList.find((item) => item.id === id);
  if (!entry) return;
  if (action === "remove") {
    state.data.shoppingList = state.data.shoppingList.filter((item) => item.id !== id);
    showToast(t("toast.shoppingRemoved", { name: displayIngredientName(entry.item) }));
  }
  if (action === "bought") {
    const alreadyInInventory = hasInventoryItem(entry.item);
    entry.status = "bought";
    if (!alreadyInInventory) {
      const category = normalizeShoppingCategory(entry.category);
      const days = getSmartExpiryDays(entry.item);
      state.data.items.push({
        id: crypto.randomUUID(),
        name: entry.item,
        nameEn: currentAppLanguage() === "en" ? entry.item : "",
        nameEs: currentAppLanguage() === "es" ? entry.item : "",
        place: category === "Frozen" ? "Freezer" : category === "Pantry" ? "Pantry" : "Fridge",
        quantity: normalizeQuantity(entry.quantity),
        days,
        color: days <= 2 ? URGENT_ITEM_COLOR : DEFAULT_ITEM_COLOR
      });
    }
    showToast(alreadyInInventory
      ? t("toast.markedBoughtExists", { name: displayIngredientName(entry.item) })
      : t("toast.markedBoughtAdded", { name: displayIngredientName(entry.item) }));
  }
  saveUserData();
  renderAll();
}

async function syncTheMealDb() {
  const candidates = sortedItems().slice(0, 8).map((item) => normalizeText(item.name).replaceAll(" ", "_"));
  const fetched = [];
  state.recipeStatus = t("toast.recipeStatusFetch");
  renderRecipes();
  try {
    for (const ingredient of candidates) {
      const listResponse = await fetch(`${THEMEALDB_BASE}/filter.php?i=${encodeURIComponent(ingredient)}`);
      if (!listResponse.ok) continue;
      const listData = await listResponse.json();
      const meals = (listData.meals || []).slice(0, 3);
      for (const meal of meals) {
        if (fetched.some((recipe) => recipe.externalId === meal.idMeal)) continue;
        const detailResponse = await fetch(`${THEMEALDB_BASE}/lookup.php?i=${meal.idMeal}`);
        if (!detailResponse.ok) continue;
        const detailData = await detailResponse.json();
        const detail = detailData.meals?.[0];
        if (detail) fetched.push(normalizeMealDbRecipe(detail));
      }
      if (fetched.length >= 10) break;
    }
    const merged = dedupeRecipes([...state.data.mealDbRecipes, ...fetched]);
    state.data.mealDbRecipes = merged.filter((recipe) => recipe.source === "TheMealDB");
    state.recipeStatus = tp("toast.mealDbSynced", fetched.length);
    saveUserData();
    renderAll();
    showToast(state.recipeStatus);
  } catch (error) {
    state.recipeStatus = t("toast.mealDbFailedStatus");
    renderRecipes();
    showToast(t("toast.mealDbFetchFailed"));
  }
}

function normalizeMealDbRecipe(meal) {
  const ingredients = [];
  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim();
    if (ingredient) ingredients.push(ingredient);
  }
  const cuisine = normalizeCuisine(meal.strArea);
  return {
    externalId: meal.idMeal,
    title: meal.strMeal,
    body: `TheMealDB recipe using ${ingredients.slice(0, 4).join(", ")}.`,
    cuisine,
    diet: inferDietTags(meal, ingredients),
    restrictions: inferRestrictions(ingredients),
    ingredients,
    tags: [meal.strCategory || "Meal", formatPreference(cuisine), "TheMealDB"],
    source: "TheMealDB"
  };
}

function normalizeCuisine(area = "") {
  const normalized = normalizeText(area);
  if (["chinese", "japanese", "thai", "vietnamese", "malaysian"].includes(normalized)) return "asian";
  if (["italian"].includes(normalized)) return "italian";
  if (["mexican"].includes(normalized)) return "mexican";
  if (["indian"].includes(normalized)) return "indian";
  if (["american", "canadian"].includes(normalized)) return "american";
  if (["greek", "spanish", "french", "turkish", "croatian", "moroccan"].includes(normalized)) return "mediterranean";
  return normalized || "american";
}

function inferDietTags(meal, ingredients) {
  const text = normalizeText(`${meal.strMeal} ${meal.strCategory} ${ingredients.join(" ")}`);
  const meatWords = ["chicken", "beef", "pork", "lamb", "fish", "salmon", "tuna", "shrimp", "bacon", "sausage"];
  const animalWords = [...meatWords, "egg", "eggs", "milk", "cheese", "cream", "yogurt", "butter"];
  const tags = ["low-cost"];
  if (!animalWords.some((word) => text.includes(word))) tags.push("vegan", "vegetarian");
  else if (!meatWords.some((word) => text.includes(word))) tags.push("vegetarian");
  if (["chickpea", "lentil", "bean", "egg", "chicken", "beef", "fish"].some((word) => text.includes(word))) tags.push("high-protein");
  if (!["pasta", "bread", "flour", "noodle"].some((word) => text.includes(word))) tags.push("gluten-free");
  if ((meal.strInstructions || "").length < 900) tags.push("quick");
  return [...new Set(tags)];
}

function inferRestrictions(ingredients) {
  const text = normalizeText(ingredients.join(" "));
  const restrictions = [];
  if (!["milk", "cheese", "cream", "yogurt", "butter"].some((word) => text.includes(word))) restrictions.push("dairy-free");
  if (!["peanut", "almond", "cashew", "walnut", "nut"].some((word) => text.includes(word))) restrictions.push("nut-free");
  return restrictions;
}

async function importRecipeNlgCsv(file) {
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) {
    state.recipeStatus = t("toast.recipeNlgTooLarge");
    renderRecipes();
    showToast(t("toast.recipeNlgTooLarge"));
    return;
  }
  const text = await file.text();
  const recipes = parseRecipeNlgCsv(text).map((recipe) => ({ ...recipe, source: "RecipeNLG import" }));
  state.data.recipeNlgRecipes = dedupeRecipes([...state.data.recipeNlgRecipes, ...recipes]).filter((recipe) => recipe.source?.startsWith("RecipeNLG"));
  state.recipeStatus = tp("toast.recipeNlgImported", recipes.length);
  saveUserData();
  renderAll();
  showToast(state.recipeStatus);
}

function parseRecipeNlgCsv(text) {
  const rows = parseCsvRows(text, 500);
  if (rows.length < 2) return [];
  const headers = rows[0].map((header) => normalizeText(header));
  const titleIndex = findHeader(headers, ["title", "name"]);
  const ingredientsIndex = findHeader(headers, ["ingredients", "ner"]);
  const directionsIndex = findHeader(headers, ["directions", "instructions"]);
  return rows.slice(1).map((row) => {
    const title = row[titleIndex] || "RecipeNLG recipe";
    const ingredients = parseIngredientList(row[ingredientsIndex]);
    const body = row[directionsIndex] ? String(row[directionsIndex]).slice(0, 160) : `RecipeNLG recipe using ${ingredients.slice(0, 4).join(", ")}.`;
    return {
      title,
      body,
      cuisine: inferCuisineFromRecipe(title, ingredients),
      diet: inferDietTags({ strMeal: title, strCategory: "", strInstructions: body }, ingredients),
      restrictions: inferRestrictions(ingredients),
      ingredients,
      tags: ["RecipeNLG", "Imported", `${ingredients.length} ingredients`]
    };
  }).filter((recipe) => recipe.title && recipe.ingredients.length);
}

function findHeader(headers, candidates) {
  const index = headers.findIndex((header) => candidates.some((candidate) => header.includes(candidate)));
  return index === -1 ? 0 : index;
}

function parseIngredientList(value = "") {
  const cleaned = String(value)
    .replace(/^\[|\]$/g, "")
    .replaceAll("\"", "")
    .replaceAll("'", "");
  return cleaned.split(/,\s*/).map((item) => item.trim()).filter(Boolean).slice(0, 16);
}

function inferCuisineFromRecipe(title, ingredients) {
  const text = normalizeText(`${title} ${ingredients.join(" ")}`);
  if (["soy", "ginger", "rice", "noodle", "sesame"].some((word) => text.includes(word))) return "asian";
  if (["pasta", "basil", "parmesan", "mozzarella"].some((word) => text.includes(word))) return "italian";
  if (["taco", "tortilla", "cilantro", "bean"].some((word) => text.includes(word))) return "mexican";
  if (["curry", "dal", "lentil", "turmeric"].some((word) => text.includes(word))) return "indian";
  if (["tomato", "olive", "chickpea", "yogurt"].some((word) => text.includes(word))) return "mediterranean";
  return "american";
}

function parseCsvRows(text, limit = 500) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === "\"" && quoted && next === "\"") {
      cell += "\"";
      i += 1;
    } else if (char === "\"") {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell);
      rows.push(row);
      if (rows.length >= limit) break;
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (row.length || cell) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}
// Notification bell button
function clearVisibleNotifications() {
  NotificationSystem.markAllAsRead();
  NotificationSystem.updateBadge();
  NotificationSystem.renderNotifications();
}
document.querySelector("#notificationBell").addEventListener("pointerdown", clearVisibleNotifications);
document.querySelector("#notificationBell").addEventListener("click", clearVisibleNotifications);
document.querySelector("#showLogin").addEventListener("click", () => setAuthMode("login"));
document.querySelector("#showSignup").addEventListener("click", () => setAuthMode("signup"));
document.querySelector("#fillDemo").addEventListener("click", () => {
  loginForm.elements.email.value = DEMO_USER.email;
  loginForm.elements.password.value = DEMO_USER.password;
});
signupForm.querySelector("select[name='language']")?.addEventListener("change", applyLanguageToStaticDom);

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const users = loadUsers();
  const data = new FormData(loginForm);
  const email = String(data.get("email") || "").trim().toLowerCase();
  const password = String(data.get("password") || "");
  const user = users.find((entry) => entry.email === email && entry.password === password);
  if (!user) {
    authMessage.textContent = t("toast.emailWrong");
    return;
  }
  login(user);
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const users = loadUsers();
  const data = new FormData(signupForm);
  const name = String(data.get("name") || "").replace(/\s+/g, " ").trim();
  const email = data.get("email").trim().toLowerCase();
  const password = String(data.get("password") || "");
  if (!name || !email || password.length < 8) {
    authMessage.textContent = t("toast.signupInvalid");
    return;
  }
  if (users.some((user) => user.email === email)) {
    authMessage.textContent = t("toast.accountExists");
    return;
  }
  const user = {
    name,
    email,
    password,
    preferences: collectPreferences(signupForm)
  };
  users.push(user);
  saveUsers(users);
  const newData = createDefaultData();
  newData.language = user.preferences.language;
  localStorage.setItem(stateKey(email), JSON.stringify(newData));
  login(user);
});

document.querySelector("#logoutButton").addEventListener("click", logout);
document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
document.querySelector("#groceryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  addGrocery(event.currentTarget);
});
groceryQuantityUnitSelect?.addEventListener("change", syncInventoryQuantityInputControls);
groceryQuantityAmountInput?.addEventListener("blur", syncInventoryQuantityInputControls);
document.querySelector("#scanReceipt").addEventListener("click", scanReceiptWithGemini);
document.querySelector("#generatePlan").addEventListener("click", generateMealPlan);
document.querySelector("#refreshRecipes")?.addEventListener("click", generateMealPlan);
document.querySelector("#syncMealDb")?.addEventListener("click", syncTheMealDb);
document.querySelector("#recipeNlgImport")?.addEventListener("change", (event) => {
  importRecipeNlgCsv(event.target.files[0]);
  event.target.value = "";
});
document.querySelector("#inventorySearch").addEventListener("input", (event) => {
  state.search = event.target.value;
  state.activeInventoryZone = null;
  state.openInventoryZone = null;
  renderInventory();
});
document.querySelector("#inventoryGrid").addEventListener("click", (event) => {
  if (event.target.closest("[data-inventory-clear-search]")) {
    state.search = "";
    state.activeInventoryZone = null;
    state.openInventoryZone = null;
    document.querySelector("#inventorySearch").value = "";
    renderInventory();
    return;
  }

  if (event.target.closest("[data-storage-back]")) {
    closeStorageDetail();
    return;
  }

  const button = event.target.closest("[data-action]");
  if (button) {
    handleInventoryAction(button.dataset.action, button.dataset.id);
    return;
  }

  const storageButton = event.target.closest("[data-storage-open]");
  if (storageButton) {
    openStorageZone(storageButton.dataset.storageOpen);
  }
});
document.querySelector("#recipeGrid").addEventListener("click", (event) => {
  const dismissButton = event.target.closest("[data-recipe-dismiss]");
  if (dismissButton) {
    dismissRecipe(dismissButton.dataset.recipeDismiss);
    return;
  }
  const openButton = event.target.closest("[data-recipe-open]");
  if (openButton) {
    openRecipeDetail(openButton.dataset.recipeOpen, openButton);
    return;
  }
  const card = event.target.closest("[data-recipe-key]");
  if (!card) return;
  openRecipeDetail(card.dataset.recipeKey, card);
});
document.querySelector("#recipeGrid").addEventListener("keydown", (event) => {
  if (!["Enter", " "].includes(event.key)) return;
  if (event.target.closest("[data-recipe-open], [data-recipe-dismiss]")) return;
  const card = event.target.closest("[data-recipe-key]");
  if (!card) return;
  event.preventDefault();
  openRecipeDetail(card.dataset.recipeKey, card);
});
recipeModal?.addEventListener("click", (event) => {
  const dismissButton = event.target.closest("[data-recipe-dismiss]");
  if (dismissButton) {
    dismissRecipe(dismissButton.dataset.recipeDismiss);
    return;
  }
  const ingredientButton = event.target.closest("[data-recipe-ingredient]");
  if (ingredientButton) {
    addRecipeIngredientToShopping(ingredientButton.dataset.recipeKey, ingredientButton.dataset.recipeIngredient);
    return;
  }
  const shoppingButton = event.target.closest("[data-recipe-shopping]");
  if (shoppingButton) {
    addMissingRecipeIngredients(shoppingButton.dataset.recipeShopping);
    return;
  }
  if (event.target.closest("[data-recipe-close]")) {
    closeRecipeDetail();
  }
});
receiptReviewModal?.addEventListener("click", (event) => {
  if (event.target.closest("[data-receipt-review-close]")) {
    closeReceiptReview();
    return;
  }
  const removeButton = event.target.closest("[data-receipt-remove]");
  if (removeButton) {
    removeReceiptReviewRow(removeButton.closest("[data-receipt-review-item]"));
    return;
  }
  if (event.target.closest("[data-receipt-confirm]")) {
    confirmReceiptReview();
  }
});
receiptReviewContent?.addEventListener("change", (event) => {
  const row = event.target.closest("[data-receipt-review-item]");
  if (!row) return;
  if (event.target.closest("[data-receipt-quantity-unit]")) {
    syncReceiptReviewQuantityInput(row);
  }
  if (event.target.closest("[data-receipt-include]")) {
    row.classList.toggle("is-excluded", !event.target.checked);
  }
});
receiptReviewContent?.addEventListener("blur", (event) => {
  const row = event.target.closest("[data-receipt-review-item]");
  if (row && event.target.closest("[data-receipt-quantity-amount]")) {
    syncReceiptReviewQuantityInput(row);
  }
}, true);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && receiptReviewModal && !receiptReviewModal.classList.contains("is-hidden")) {
    closeReceiptReview();
    return;
  }
  if (event.key === "Escape" && recipeModal && !recipeModal.classList.contains("is-hidden")) {
    closeRecipeDetail();
  }
});
document.querySelector("#shoppingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  addShoppingItem(event.currentTarget);
});
document.querySelector("#buildShoppingList").addEventListener("click", buildShoppingListFromMealPlan);
document.querySelector("#shoppingList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-shopping-action]");
  if (button) handleShoppingAction(button.dataset.shoppingAction, button.dataset.id);
});
languageForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedLanguage = languageForm.querySelector("select[name='language']")?.value || currentAppLanguage();
  const saved = saveCurrentUserLanguage(selectedLanguage);
  if (!saved) return;
  applyLanguageToStaticDom();
  renderSettings();
  NotificationSystem.renderNotifications();
  NotificationSystem.updateBadge();
  showToast(t("toast.languageSaved"));
});
settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveCurrentUserPreferences(collectPreferences(settingsForm));
  generateMealPlan();
  renderAll();
  showToast(t("toast.prefsSaved"));
});
dismissedRecipesList?.addEventListener("click", (event) => {
  const restoreButton = event.target.closest("[data-recipe-restore]");
  if (!restoreButton) return;
  restoreDismissedRecipe(restoreButton.dataset.recipeRestore);
});


const datePicker = new CustomDatePicker({
  triggerId: "datePickerTrigger",
  popupId:   "datePickerPopup",
  inputId:   "expiryDateInput",
  hintId:    "daysRemainingHint"
});

datePicker.reset(0);
syncInventoryQuantityInputControls();
applyLanguageToStaticDom();

loadUsers();
const sessionEmail = localStorage.getItem(SESSION_KEY);
const sessionUser = loadUsers().find((user) => user.email === sessionEmail);
if (sessionUser) login(sessionUser);
