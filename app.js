const DEMO_USER = {
  name: "Alex",
  email: "alex@fresh.ai",
  password: "FreshAi2026!",
  preferences: {
    diet: ["vegetarian", "quick"],
    cuisine: ["mediterranean", "asian"],
    restriction: []
  }
};

const USER_KEY = "fresh-ai-users";
const SESSION_KEY = "fresh-ai-current-user";
const THEMEALDB_BASE = "https://www.themealdb.com/api/json/v1/1";
const DEFAULT_PREFERENCES = {
  diet: [],
  cuisine: [],
  restriction: []
};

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
      if (day) { this.setDate(day.dataset.date); this._close(); return; }
      if (e.target.closest('[data-dp="prev"]')) {
        this.viewMonth--;
        if (this.viewMonth < 0) { this.viewMonth = 11; this.viewYear--; }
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
        setTimeout(() => this.render(), 0); // Defer to process click cycle cleanly
        return;
      }

      const yearSelect = e.target.closest('[data-dp="year-select"]');
      if (yearSelect) {
        this.viewYear = parseInt(yearSelect.value, 10);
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
    this.selected = dateStr;
    this.input.value = dateStr;
    const d = new Date(dateStr + "T00:00:00");
    this.trigger.textContent = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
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
    if (days === 0)      this.hint.textContent = "Expires today";
    else if (days < 0)  this.hint.textContent = `Expired ${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} ago`;
    else                this.hint.textContent = `${days} day${days === 1 ? "" : "s"} left`;
  }

  render() {
    const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const DAYS   = ["Mo","Tu","We","Th","Fr","Sa","Su"];
    const today  = new Date(); today.setHours(0,0,0,0);
    const todayStr = localDateStr(today);
    const first  = new Date(this.viewYear, this.viewMonth, 1);
    const last   = new Date(this.viewYear, this.viewMonth + 1, 0);
    let startDow = first.getDay();
    startDow = startDow === 0 ? 6 : startDow - 1;
  
    let cells = Array(startDow).fill(`<span></span>`).join("");
    for (let d = 1; d <= last.getDate(); d++) {
      const ds = `${this.viewYear}-${String(this.viewMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      const cls = ["dp-day", ds === todayStr ? "is-today" : "", ds === this.selected ? "is-selected" : "", ds < todayStr ? "is-past" : ""].join(" ");
      cells += `<button type="button" class="${cls}" data-date="${ds}">${d}</button>`;
    }
  
    // FIXED: Build isolated Month Options
    const monthOptions = MONTHS.map((month, index) => {
      const isSelected = index === this.viewMonth ? 'selected' : '';
      return `<option value="${index}" ${isSelected}>${month}</option>`;
    }).join("");

    // FIXED: Build isolated Year Options (Rolling timeline: -5 to +5 years)
    const currentYear = new Date().getFullYear();
    const yearOptions = [];
    for (let y = currentYear - 5; y <= currentYear + 5; y++) {
      const isSelected = y === this.viewYear ? 'selected' : '';
      yearOptions.push(`<option value="${y}" ${isSelected}>${y}</option>`);
    }

    this.popup.innerHTML = `
      <div class="dp-header">
        <button type="button" class="dp-nav" data-dp="prev">‹</button>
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

function getSmartExpiryDays(productName) {
  const normalizedName = normalizeExpiryText(productName);
  let bestMatch = 7;

  SMART_EXPIRY_RULES.forEach((rule) => {
    const matches = rule.keywords.some((keyword) => normalizedName.includes(normalizeExpiryText(keyword)));
    if (matches) bestMatch = Math.min(bestMatch, rule.days);
  });

  return bestMatch;
}

const recipeNlgSeedCatalog = [
  {
    title: "Spinach yogurt flatbread",
    body: "Uses spinach, Greek yogurt, and bread before they expire.",
    cuisine: "mediterranean",
    diet: ["vegetarian", "quick", "low-cost"],
    restrictions: ["nut-free"],
    ingredients: ["spinach", "greek yogurt", "bread"],
    tags: ["18 min", "Vegetarian", "Mediterranean"]
  },
  {
    title: "Ginger mushroom rice bowl",
    body: "Turns cooked rice and mushrooms into a fast Asian-style dinner.",
    cuisine: "asian",
    diet: ["vegan", "vegetarian", "quick", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["cooked rice", "mushrooms", "carrots"],
    tags: ["14 min", "Vegan", "Asian"]
  },
  {
    title: "Tomato chickpea stew",
    body: "A pantry-first meal with enough portions for tomorrow.",
    cuisine: "mediterranean",
    diet: ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["tomatoes", "chickpeas", "carrots"],
    tags: ["25 min", "Vegan", "High protein"]
  },
  {
    title: "Mediterranean egg skillet",
    body: "Uses eggs, tomatoes, and pantry pasta sauce for a filling meal.",
    cuisine: "mediterranean",
    diet: ["vegetarian", "high-protein", "quick"],
    restrictions: ["nut-free"],
    ingredients: ["eggs", "tomatoes"],
    tags: ["16 min", "Vegetarian", "High protein"]
  },
  {
    title: "Peanut-free basil noodle bowl",
    body: "A quick Asian-inspired noodle bowl using basil and carrots.",
    cuisine: "asian",
    diet: ["vegan", "vegetarian", "quick", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["basil", "carrots", "pasta"],
    tags: ["20 min", "Vegan", "Nut-free"]
  },
  {
    title: "Italian tomato pasta rescue",
    body: "Uses pasta, tomatoes, and basil for a simple low-waste dinner.",
    cuisine: "italian",
    diet: ["vegan", "vegetarian", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["pasta", "tomatoes", "basil"],
    tags: ["22 min", "Vegan", "Italian"]
  },
  {
    title: "Mexican rice and egg bowl",
    body: "Combines cooked rice, eggs, and vegetables into a high-protein bowl.",
    cuisine: "mexican",
    diet: ["vegetarian", "high-protein", "gluten-free", "quick"],
    restrictions: ["nut-free"],
    ingredients: ["cooked rice", "eggs", "tomatoes"],
    tags: ["18 min", "Vegetarian", "Mexican"]
  },
  {
    title: "Indian lentil carrot dal",
    body: "Uses lentils and carrots in a freezer-friendly vegan dal.",
    cuisine: "indian",
    diet: ["vegan", "vegetarian", "high-protein", "gluten-free", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["lentils", "carrots"],
    tags: ["30 min", "Vegan", "Indian"]
  },
  {
    title: "American freezer breakfast bake",
    body: "Uses eggs, milk, and bread for a batch breakfast.",
    cuisine: "american",
    diet: ["vegetarian", "high-protein"],
    restrictions: ["nut-free"],
    ingredients: ["eggs", "milk", "bread"],
    tags: ["35 min", "Vegetarian", "Batch cook"]
  },
  {
    title: "Gluten-free carrot basil soup",
    body: "A simple soup for carrots and basil with no dairy or gluten.",
    cuisine: "mediterranean",
    diet: ["vegan", "vegetarian", "gluten-free", "low-cost"],
    restrictions: ["dairy-free", "nut-free"],
    ingredients: ["carrots", "basil"],
    tags: ["28 min", "Vegan", "Gluten-free"]
  }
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
  receiptScanCount: 0,
  search: "",
  recipeStatus: "RecipeNLG local subset loaded. TheMealDB can be fetched live."
};

const viewTitles = {
  dashboard: "Dashboard",
  inventory: "Inventory",
  recipes: "Recipes",
  shoppingList: "Shopping list",
  impact: "Impact",
  settings: "Settings"
};

const authScreen = document.querySelector("#authScreen");
const appShell = document.querySelector("#appShell");
const authMessage = document.querySelector("#authMessage");
const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");
const settingsForm = document.querySelector("#settingsForm");
const toast = document.querySelector("#toast");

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
  const rawUsers = JSON.parse(localStorage.getItem(USER_KEY) || "[]");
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
}

function setPreferenceFormValues(form, preferences) {
  form.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.checked = preferences[input.name]?.includes(input.value) || false;
  });
}

function preferenceSummary() {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const parts = [
    ...preferences.diet.map(formatPreference),
    ...preferences.cuisine.map(formatPreference),
    ...preferences.restriction.map(formatPreference)
  ];
  return parts.length ? `Matching: ${parts.join(", ")}` : "No preferences selected yet. Showing balanced recommendations.";
}

function formatPreference(value) {
  return value
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function createDefaultData() {
  return {
    items: structuredClone(defaultItems),
    shoppingList: structuredClone(defaultShoppingList),
    recipeNlgRecipes: structuredClone(recipeNlgSeedCatalog).map((recipe) => ({ ...recipe, source: "RecipeNLG local" })),
    mealDbRecipes: [],
    savedKg: 4.8,
    rescuedItems: 12,
    lastExpiredDate: null,
    ecoScoreHistory: [],
    mealPlan: [
      { day: "Mon", title: "Spinach flatbread", note: "Uses yogurt and bread" },
      { day: "Tue", title: "Mushroom rice bowl", note: "Uses cooked rice" },
      { day: "Wed", title: "Tomato chickpea stew", note: "Freezer safe" }
    ]
  };
}

function loadUserData(email) {
  const stored = localStorage.getItem(stateKey(email));
  if (stored) return migrateUserData(JSON.parse(stored));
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
  if (!Array.isArray(migrated.recipeNlgRecipes)) {
    migrated.recipeNlgRecipes = structuredClone(recipeNlgSeedCatalog).map((recipe) => ({ ...recipe, source: "RecipeNLG local" }));
  }
  if (!Array.isArray(migrated.mealDbRecipes)) {
    migrated.mealDbRecipes = [];
  }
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
  state.currentUser = user;
  state.data = loadUserData(user.email);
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
  return [...state.data.items].sort((a, b) => a.days - b.days);
}

function expiringItems() {
  return sortedItems().filter((item) => item.days <= 5);
}

function quantityToNumber(quantityText) {
  // Example inputs: "5 units", "2 cans", "1 pack", "1 knob", "750 g"...
  // We only need a simple multiplier for impact counters.
  const text = String(quantityText || "").trim();
  if (!text) return 1;

  // Grab the first number-like token (supports decimals and comma decimals)
  const match = text.match(/(\d+(?:[\.,]\d+)?)/);
  if (!match) return 1;

  const raw = match[1].replace(/,/g, ".");
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function ecoScore() {
  // Eco-score represents how many items were rescued vs how many expired.
  // Rescued items: state.data.rescuedItems (quantity-weighted)
  // Expired items: state.data.expiredRemovedCount (quantity-weighted)
  // If that counter doesn't exist yet, fall back to items still tracked in inventory with days < 0.
  const rescuedCount = state.data.rescuedItems ?? 0;

  // Quantity-weighted fallback while older states don't have expiredRemovedCount yet.
  const expiredCount =
    state.data.expiredRemovedCount ??
    sortedItems().filter((item) => item.days < 0).reduce((sum, item) => sum + quantityToNumber(item.quantity), 0);

  const total = rescuedCount + expiredCount;
  if (total <= 0) return "--";

  const rescuedRatio = Math.max(0, Math.min(1, rescuedCount / total));
  return Math.round(rescuedRatio * 100);
}


function computeStreak() {
  const lastExpired = state.data.lastExpiredDate;
  if (!lastExpired) return null; // no expiry ever recorded = streak not started
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const last = new Date(lastExpired);
  last.setHours(0, 0, 0, 0);
  const diffMs = today - last;
  const diffDays = Math.floor(diffMs / 86400000);
  return diffDays; // 0 = expired today (streak broken), >0 = days since last expiry
}

function itemSubtitle(item) {
  return `${item.place} item, ${item.quantity}, ${item.days === 0 ? "expires today" : `${item.days} day${item.days === 1 ? "" : "s"} left`}`;
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function recipeKey(recipe) {
  return normalizeText(recipe.title);
}

function dedupeRecipes(recipes) {
  const byTitle = new Map();
  recipes.forEach((recipe) => {
    const key = recipeKey(recipe);
    if (!key) return;
    const existing = byTitle.get(key);
    if (!existing) {
      byTitle.set(key, recipe);
      return;
    }
    const existingIngredients = new Set(existing.ingredients.map(normalizeText));
    const overlap = recipe.ingredients.filter((ingredient) => existingIngredients.has(normalizeText(ingredient))).length;
    if (overlap >= 2) return;
    byTitle.set(`${key}-${recipe.source || "source"}`, recipe);
  });
  return [...byTitle.values()];
}

function recipePool() {
  return dedupeRecipes([
    ...state.data.recipeNlgRecipes,
    ...state.data.mealDbRecipes
  ]);
}

function compatibleRecipes() {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  return recipePool().filter((recipe) => {
    if (preferences.diet.includes("vegan") && !recipe.diet.includes("vegan")) return false;
    if (preferences.diet.includes("vegetarian") && !recipe.diet.some((tag) => tag === "vegetarian" || tag === "vegan")) return false;
    return preferences.restriction.every((restriction) => recipe.restrictions.includes(restriction));
  });
}

function recommendedRecipes() {
  const preferences = state.currentUser?.preferences || DEFAULT_PREFERENCES;
  const priorityIngredients = sortedItems().slice(0, 6).map((item) => item.name.toLowerCase());
  const scored = compatibleRecipes().map((recipe) => {
    const cuisineScore = preferences.cuisine.includes(recipe.cuisine) ? 8 : 0;
    const dietScore = preferences.diet.reduce((score, tag) => score + (recipe.diet.includes(tag) ? 3 : 0), 0);
    const ingredientScore = recipe.ingredients.reduce((score, ingredient) => {
      return score + (priorityIngredients.some((item) => ingredient.includes(item) || item.includes(ingredient)) ? 2 : 0);
    }, 0);
    return { recipe, score: cuisineScore + dietScore + ingredientScore };
  });
  return scored
    .sort((a, b) => b.score - a.score || a.recipe.title.localeCompare(b.recipe.title))
    .map((entry) => entry.recipe);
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
      container.innerHTML = '<p class="empty-state">No eco-score data yet. Scores are recorded daily as you use the app.</p>';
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
      return d.toLocaleString("default", { month: "short" }) + " " + d.getDate();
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
      return new Date(+parts[0], +parts[1] - 1, 1).toLocaleString("default", { month: "short" });
    });
  }
}

function renderMetrics() {
  const score = ecoScore();
  document.querySelector("#metricTracked").textContent = state.data.items.length;
  document.querySelector("#metricExpiring").textContent = expiringItems().length;
  const rescuedCount = state.data.rescuedItems ?? 0;
  document.querySelector("#impactRescued").textContent = rescuedCount;

  // Impact page counters should match dashboard metrics.
  const expiredCount = state.data.expiredRemovedCount ?? expiringItems().filter((item) => item.days < 0).length;
  document.querySelector("#impactSaved").textContent = expiredCount;

  document.querySelector("#metricScore").textContent = score;
  document.querySelector("#impactScore").textContent = score;
  document.querySelector("#scoreBar").style.width = `${score}%`;

  // Streak — dashboard tile
  const streak = computeStreak();
  const streakValue = streak === null ? "--" : String(streak);
  const streakLabel = streak === null
    ? "No expiry yet"
    : streak === 0
      ? "Expired today"
      : streak === 1 ? "day clean" : "days clean";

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
      streakLabelEl.textContent = "No expiry recorded yet";
    } else if (streak === 0) {
      streakEl.textContent = "0";
      streakLabelEl.textContent = "Item expired today — streak reset";
    } else {
      streakEl.textContent = streak;
      streakLabelEl.textContent = streak === 1 ? "day since last expiry" : "days since last expiry";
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
  if (phoneSummary) phoneSummary.textContent = `${expiringItems().length} item${expiringItems().length === 1 ? "" : "s"} need attention this week.`;
}

function renderUseFirst() {
  const container = document.querySelector("#useFirstList");
  const rows = sortedItems()
    .filter((item) => item.days >= 0)
    .slice(0, 6);

  container.innerHTML = rows.length
    ? rows.map((item) => `
        <article class="list-row">
          <span class="color-dot" style="background:${item.color}" aria-hidden="true"></span>
          <div>
            <strong>${item.name}</strong>
            <p>${itemSubtitle(item)}</p>
          </div>
          <span class="day-count">${item.days}d</span>
        </article>
      `).join("")
    : `<p class="empty-state">No items currently in the inventory</p>`;
}


function renderAlerts() {
  const container = document.querySelector("#alertList");
  const rows = expiringItems().slice(0, 4);
  
  // Check for expiring items and create notifications
  if (state.data) {
    NotificationSystem.checkExpiryItems(state.data.items, 1, 3);
  }
  
  container.innerHTML = rows.length ? rows.map((item) => `
    <article class="alert-row ${item.days < 0 ? "is-expired" : ""}">
      <span class="alert-badge ${item.days < 0 ? "alert-badge-expired" : ""}">${item.days < 0 ? "☠️" : item.days}</span>
      <div>
        <strong>${item.days < 0 ? `${item.name} has expired` : `${item.name} needs a plan`}</strong>
        <p>${item.days < 0 ? "You were too late to save it" : (item.days <= 1 ? "Use it today or freeze it!" : "Plan it into a recipe before it is forgotten.")}</p>
      </div>
    </article>
  `).join("") : `<p class="empty-state">No urgent expiry alerts.</p>`;
}

function renderMeals() {
  document.querySelector("#mealPlanList").innerHTML = state.data.mealPlan.map((meal) => `
    <article class="meal-row">
      <span>${meal.day}</span>
      <strong>${meal.title}</strong>
      <p>${meal.note}</p>
    </article>
  `).join("");
}

function renderInventory() {
  const search = state.search.trim().toLowerCase();
  const rows = sortedItems().filter((item) => item.name.toLowerCase().includes(search));
  const storageGroups = ["Pantry", "Freezer", "Counter", "Fridge"];

  const renderActions = (item) => {
    // Expired items: only allow removing from inventory.
    if (item.days < 0) {
      return `
        <button type="button" data-action="remove-all" data-id="${item.id}">Remove</button>
      `;
    }

    // In the freezer: only allow using.
    if (item.place === "Freezer") {
      return `
      <span class="row-actions">
        <button type="button" data-action="use-one" data-id="${item.id}">Use 1</button>
        <button type="button" data-action="use-all" data-id="${item.id}">Use all</button>
      </span>
      `;
    }

    // Fresh items (not in freezer + not expired):
    // Buttons to Use / Freeze / Expire (per 1, and all).
    return `
      <span class="row-actions">
        <button type="button" data-action="use-one" data-id="${item.id}">Use 1</button>
        <button type="button" data-action="use-all" data-id="${item.id}">Use all</button>
        <button type="button" data-action="freeze-one" data-id="${item.id}">Freeze 1</button>
        <button type="button" data-action="freeze-all" data-id="${item.id}">Freeze all</button>
        <button type="button" data-action="expire-one" data-id="${item.id}">Expire 1</button>
        <button type="button" data-action="expire-all" data-id="${item.id}">Expire all</button>
      </span>
    `;
  };


  document.querySelector("#inventoryGrid").innerHTML = storageGroups.map((place) => {
    const items = rows.filter((item) => item.place === place);
    return `
      <section class="inventory-block">
        <div class="block-header">
          <div>
            <p class="eyebrow">${place}</p>
            <h4>${items.length} item${items.length === 1 ? "" : "s"}</h4>
          </div>
        </div>
        <div class="table-wrap">
          <table class="inventory-table">
            <thead>
              <tr>
                <th>Food</th>
                <th>Quantity</th>
                <th>Expires</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${items.length ? items.map((item) => `
                <tr>
                  <td>
                    <span class="food-name">
                      <span class="color-dot" style="background:${item.days < 0 ? '#222' : item.color}" aria-hidden="true"></span>
                      ${item.name}
                    </span>
                  </td>
                  <td>${item.quantity}</td>
                  <td>${item.days === 0 ? "Today" : `${item.days} day${item.days === 1 ? "" : "s"}`}</td>
                  <td>
                    <span class="row-actions">
                      ${renderActions(item)}
                    </span>
                  </td>
                </tr>
              `).join("") : `
                <tr>
                  <td colspan="4" class="empty-cell">No items in ${place.toLowerCase()}.</td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }).join("");
}


function renderRecipes() {
  const recommendations = recommendedRecipes();
  document.querySelector("#recipePreferenceSummary").textContent = preferenceSummary();
  document.querySelector("#recipeSourceSummary").textContent = `${state.recipeStatus} Unique recipes available: ${recipePool().length}.`;
  document.querySelector("#recipeGrid").innerHTML = recommendations.map((recipe, index) => `
    <article class="recipe-card ${index === 0 ? "is-best-match" : ""}">
      <div>
        <strong>${recipe.title}</strong>
        <p>${recipe.body}</p>
      </div>
      <footer>
        <span class="recipe-source">${recipe.source || "Recipe source"}</span>
        <span>${formatPreference(recipe.cuisine)}</span>
        ${recipe.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </footer>
    </article>
  `).join("") || `<p class="empty-state">No recipes match these preferences yet. Try relaxing one restriction in Settings.</p>`;
}

function renderSettings() {
  if (!state.currentUser) return;
  setPreferenceFormValues(settingsForm, state.currentUser.preferences);
}

function renderShoppingList() {
  const container = document.querySelector("#shoppingList");
  container.innerHTML = state.data.shoppingList.map((entry) => `
    <article class="shopping-row">
      <div>
        <strong>${entry.item}</strong>
        <p>${entry.quantity} · ${entry.category} · ${entry.source}</p>
      </div>
      <span class="row-actions">
        <span class="shopping-status ${entry.status}">${shoppingStatusLabel(entry.status)}</span>
        ${entry.status === "need" ? `<button type="button" data-shopping-action="bought" data-id="${entry.id}">Mark bought</button>` : ""}
        <button type="button" data-shopping-action="remove" data-id="${entry.id}">Remove</button>
      </span>
    </article>
  `).join("") || `<p class="empty-state">Your shopping list is empty. Build it from the meal plan or add an item manually.</p>`;
  const phoneEntries = state.data.shoppingList.filter((entry) => entry.status !== "bought").slice(0, 3);
  document.querySelector("#phoneShopping").innerHTML = phoneEntries.map((entry) => `
    <article class="listing-row">
      <strong>${entry.item}</strong>
      <p>${entry.quantity} · ${shoppingStatusLabel(entry.status)}</p>
    </article>
  `).join("") || `<p class="empty-state">No shopping items yet.</p>`;
}

function shoppingStatusLabel(status) {
  if (status === "have") return "Already have";
  if (status === "bought") return "Bought";
  return "Need to buy";
}

function renderPhonePreview() {
  const rows = sortedItems().slice(0, 3);
  document.querySelector("#phoneItems").innerHTML = rows.map((item) => `
    <article class="phone-item">
      <span class="color-dot" style="background:${item.color}" aria-hidden="true"></span>
      <div>
        <strong>${item.name}</strong>
        <p>${item.place}</p>
      </div>
      <span class="day-count">${item.days}d</span>
    </article>
  `).join("");
}

function renderAll() {
  if (!state.data) return;
  renderMetrics();
  renderUseFirst();
  renderAlerts();  // This now triggers notification checks
  renderMeals();
  renderInventory();
  renderRecipes();
  renderShoppingList();
  renderSettings();
  
  // Update notification badge
  NotificationSystem.updateBadge();
}

function setView(view) {
  state.activeView = view;
  document.querySelector("#viewTitle").textContent = viewTitles[view];
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.viewPanel === view);
  });
}



function addGrocery(form) {
  const data = new FormData(form);
  const name = data.get("name").trim();
  const days = datePicker.getDays();
  if (!name || days === null) return;
  state.data.items.push({
    id: crypto.randomUUID(),
    name,
    place: data.get("place"),
    quantity: data.get("quantity").trim(),
    days,
    color: days <= 2 ? "#ee6d58" : "#1f8a5b"
  });
  form.reset();
  datePicker.reset(0);
  saveUserData();
  renderAll();
  NotificationSystem.notifySuccess(`${name} added to inventory.`);
}

async function scanReceiptWithOCR() {
  if (!receiptFileInput) {
    showToast("Receipt upload is not available right now.");
    return;
  }
  if (!window.Tesseract?.recognize) {
    showToast("OCR is not available right now.");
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
    showToast("Please select a JPG or PNG receipt image.");
    return;
  }

  showToast("Processing receipt with OCR...");

  try {
    let lastProgressBucket = 0;
    const result = await window.Tesseract.recognize(file, "spa", {
      logger: (message) => {
        if (message.status !== "recognizing text" || typeof message.progress !== "number") return;
        const bucket = Math.min(100, Math.floor(message.progress * 5) * 20);
        if (bucket >= 20 && bucket !== lastProgressBucket) {
          lastProgressBucket = bucket;
          showToast(`OCR: ${bucket}%`);
        }
      }
    });

    const rawText = result?.data?.text?.trim();
    if (!rawText) {
      showToast("No text found. Try a clearer image.");
      return;
    }

    const parsedItems = mercadonaReceiptParser.parseReceipt(rawText);
    if (!parsedItems.length) {
      showToast("Could not extract items. The receipt format might be different.");
      return;
    }

    const inventoryItems = parsedItems.map((item) => ({
      id: crypto.randomUUID(),
      name: item.name,
      place: "Fridge",
      quantity: item.quantityText || "1 item",
      days: getSmartExpiryDays(item.name),
      color: "#1f8a5b"
    }));

    state.data.items.push(...inventoryItems);
    saveUserData();
    renderAll();
    showToast(`✅ Added ${inventoryItems.length} item${inventoryItems.length === 1 ? "" : "s"} from receipt to inventory`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error || "Unknown error");
    showToast(`OCR failed: ${message}`);
  }
}
function scanReceipt() {
  state.receiptScanCount += 1;
  const additions = state.receiptScanCount % 2 === 1
    ? [
        { id: crypto.randomUUID(), name: "Mozzarella", place: "Fridge", quantity: "1 ball", days: 7, color: "#4776a7" },
        { id: crypto.randomUUID(), name: "Basil", place: "Fridge", quantity: "1 bunch", days: 3, color: "#1f8a5b" }
      ]
    : [
        { id: crypto.randomUUID(), name: "Bananas", place: "Counter", quantity: "5 units", days: 4, color: "#e0a52d" },
        { id: crypto.randomUUID(), name: "Lentils", place: "Pantry", quantity: "1 bag", days: 30, color: "#8b6f48" }
      ];
  state.data.items.push(...additions);
  saveUserData();
  renderAll();
  // showToast("Receipt scanned. New groceries were added.");
  NotificationSystem.notifySuccess("Receipt scanned. New groceries were added.");

}

function generateMealPlan() {
  const recipes = recommendedRecipes().slice(0, 3);
  state.data.mealPlan = recipes.map((recipe, index) => ({
    day: ["Mon", "Tue", "Wed"][index],
    title: recipe.title,
    note: `${formatPreference(recipe.cuisine)} match for your preferences`
  }));
  saveUserData();
  renderAll();
  // showToast("Meal plan generated from your preferences and expiring ingredients.");
  NotificationSystem.notifySuccess("Meal plan generated from your preferences and expiring ingredients.");

}

function updateQuantityTextFromNumber(templateQuantityText, valueNumber) {
  // Keep the same “unit style” as the template (e.g., "units", "cans", "pack").
  // If we can't infer, fall back to "${valueNumber} units".
  const text = String(templateQuantityText || "").trim();
  const match = text.match(/\d+(?:[\.,]\d+)?/);
  const unit = match ? text.replace(match[0], "").trim() : text;
  if (!unit) {
    return `${valueNumber} units`;
  }
  return `${valueNumber} ${unit}`.replace(/\s+/g, " ").trim();
}

function splitQuantityItem(item, partNumber) {
  // Returns { remainingQty, remainingText, processedText }.
  // partNumber and remaining are based on quantityToNumber(item.quantity).
  const total = quantityToNumber(item.quantity);
  const used = Math.max(0, Math.min(total, partNumber));
  const remaining = total - used;

  return {
    total,
    used,
    remaining,
    remainingText: remaining > 0 ? updateQuantityTextFromNumber(item.quantity, remaining) : null,
    usedText: used > 0 ? updateQuantityTextFromNumber(item.quantity, used) : null
  };
}

function handleInventoryAction(action, id, qtyOverride) {
  const item = state.data.items.find((entry) => entry.id === id);
  if (!item) return;

  const expired = item.days < 0;

  const applyUsePart = (useAll) => {
    const qtyTotal = quantityToNumber(item.quantity);
    const usedQty = useAll ? qtyTotal : 1;
    const split = splitQuantityItem(item, usedQty);
    if (split.used <= 0) return;

    // Remove current item, then either re-add the remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);

    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        quantity: split.remainingText
      });
    }

    // Only count a successful "rescue" if the item was not already expired.
    if (!expired) {
      state.data.savedKg += item.days <= 5 ? 0.4 : 0.2;
      state.data.rescuedItems += split.used;
      NotificationSystem.notifySuccess(`${item.name} used (${split.used}×). Impact updated.`);
    } else {
      NotificationSystem.notifySuccess(`${item.name} discarded (already expired).`);
    }
  };

  const applyFreezePart = (freezeAll) => {
    const qtyTotal = quantityToNumber(item.quantity);
    const freezeQty = freezeAll ? qtyTotal : 1;
    const split = splitQuantityItem(item, freezeQty);
    if (split.used <= 0) return;

    // Remove current item, re-add remaining portion (if any)
    state.data.items = state.data.items.filter((entry) => entry.id !== id);

    // Frozen processed portion: merge with existing Freezer entry of same name + days, or create new
    const frozenDays = item.days + 21;
    const existingFrozen = state.data.items.find(
      (entry) => entry.place === "Freezer" &&
        normalizeText(entry.name) === normalizeText(item.name) &&
        entry.days === frozenDays
    );
    if (existingFrozen) {
      const existingQty = quantityToNumber(existingFrozen.quantity);
      existingFrozen.quantity = updateQuantityTextFromNumber(existingFrozen.quantity, existingQty + split.used);
    } else {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        place: "Freezer",
        days: frozenDays,
        quantity: split.usedText
      });
    }

    // Remaining portion stays where it was (original place + original days)
    if (split.remaining > 0) {
      state.data.items.push({
        ...item,
        id: crypto.randomUUID(),
        quantity: split.remainingText
      });
    }

    NotificationSystem.notifySuccess(`${item.name} moved to freezer (${split.used}×).`);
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
        days: item.days
      });
    }

    state.data.expiredRemovedCount = (state.data.expiredRemovedCount ?? 0) + split.used;
    state.data.lastExpiredDate = new Date().toISOString();
    NotificationSystem.notifyInfo(`${item.name} marked expired (${split.used}×).`);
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
        days: item.days
      });
    }

    // Keep impact counter consistent with existing “remove” behavior for expired items.
    state.data.expiredRemovedCount = (state.data.expiredRemovedCount ?? 0) + split.used;
    NotificationSystem.notifyInfo(`${item.name} removed from the inventory (${split.used}×).`);
  };

  if (action === "use-one") applyUsePart(false);
  if (action === "use-all") applyUsePart(true);

  if (action === "freeze-one") applyFreezePart(false);
  if (action === "freeze-all") applyFreezePart(true);
  if (action === "expire-one") applyExpirePart(false);
  if (action === "expire-all") applyExpirePart(true);
  if (action === "remove-one") applyRemovePart(false);
  if (action === "remove-all") applyRemovePart(true);

  saveUserData();
  renderAll();
}



function addShoppingItem(form) {
  const data = new FormData(form);
  const item = data.get("item").trim();
  const exists = hasInventoryItem(item);
  upsertShoppingItem({
    id: crypto.randomUUID(),
    item,
    quantity: data.get("quantity").trim(),
    category: data.get("category"),
    source: exists ? "Already in inventory" : "Manual",
    status: exists ? "have" : "need"
  });
  form.reset();
  saveUserData();
  renderAll();
  // showToast(exists ? `${item} is already in your inventory.` : `${item} added to shopping list.`);
  NotificationSystem.notifySuccess(exists ? `${item} is already in your inventory.` : `${item} added to shopping list.`);

}

function hasInventoryItem(name) {
  const needle = normalizeText(name);
  return state.data.items.some((item) => {
    const haystack = normalizeText(item.name);
    return haystack === needle || haystack.includes(needle) || needle.includes(haystack);
  });
}

function upsertShoppingItem(entry) {
  const key = normalizeText(entry.item);
  const existing = state.data.shoppingList.find((item) => normalizeText(item.item) === key && item.status !== "bought");
  if (existing) {
    existing.quantity = entry.quantity || existing.quantity;
    existing.category = entry.category || existing.category;
    existing.source = existing.source.includes(entry.source) ? existing.source : `${existing.source}, ${entry.source}`;
    existing.status = existing.status === "have" ? "have" : entry.status;
    return;
  }
  state.data.shoppingList.unshift(entry);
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
  // showToast("Shopping list rebuilt from meal plan and inventory.");
  NotificationSystem.notifySuccess("Shopping list rebuilt from meal plan and inventory.");

}

function inferShoppingCategory(name) {
  const normalized = normalizeText(name);
  if (["spinach", "tomato", "tomatoes", "carrot", "carrots", "basil", "ginger", "mushrooms"].some((word) => normalized.includes(word))) return "Produce";
  if (["milk", "yogurt", "mozzarella", "egg", "eggs"].some((word) => normalized.includes(word))) return "Dairy";
  if (["lentils", "pasta", "rice", "bread", "chickpeas"].some((word) => normalized.includes(word))) return "Pantry";
  return "Other";
}

function handleShoppingAction(action, id) {
  const entry = state.data.shoppingList.find((item) => item.id === id);
  if (!entry) return;
  if (action === "remove") {
    state.data.shoppingList = state.data.shoppingList.filter((item) => item.id !== id);
    showToast(`${entry.item} removed from shopping list.`);
  }
  if (action === "bought") {
    entry.status = "bought";
    if (!hasInventoryItem(entry.item)) {
      state.data.items.push({
        id: crypto.randomUUID(),
        name: entry.item,
        place: entry.category === "Frozen" ? "Freezer" : entry.category === "Pantry" ? "Pantry" : "Fridge",
        quantity: entry.quantity,
        days: 7,
        color: "#1f8a5b"
      });
    }
    showToast(`${entry.item} marked bought and added to inventory.`);
  }
  saveUserData();
  renderAll();
}

async function syncTheMealDb() {
  const candidates = sortedItems().slice(0, 8).map((item) => normalizeText(item.name).replaceAll(" ", "_"));
  const fetched = [];
  state.recipeStatus = "Fetching TheMealDB recipes...";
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
    state.recipeStatus = `TheMealDB synced ${fetched.length} recipes. Duplicates removed across sources.`;
    saveUserData();
    renderAll();
    showToast(state.recipeStatus);
  } catch (error) {
    state.recipeStatus = "TheMealDB fetch failed. Local RecipeNLG recipes are still available.";
    renderRecipes();
    showToast("Could not fetch TheMealDB. Check connection and try again.");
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
    state.recipeStatus = "RecipeNLG file is too large for browser import. Please use a filtered CSV under 15 MB.";
    renderRecipes();
    showToast("RecipeNLG import skipped: use a smaller filtered CSV.");
    return;
  }
  const text = await file.text();
  const recipes = parseRecipeNlgCsv(text).map((recipe) => ({ ...recipe, source: "RecipeNLG import" }));
  state.data.recipeNlgRecipes = dedupeRecipes([...state.data.recipeNlgRecipes, ...recipes]).filter((recipe) => recipe.source?.startsWith("RecipeNLG"));
  state.recipeStatus = `Imported ${recipes.length} RecipeNLG rows. Duplicates removed by title.`;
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
document.querySelector("#notificationBell").addEventListener("click", () => {
  const unread = NotificationSystem.getUnreadNotifications();
  if (unread.length > 0) {
    NotificationSystem.markAllAsRead();
    NotificationSystem.updateBadge();
  }
});
document.querySelector("#showLogin").addEventListener("click", () => setAuthMode("login"));
document.querySelector("#showSignup").addEventListener("click", () => setAuthMode("signup"));
document.querySelector("#fillDemo").addEventListener("click", () => {
  loginForm.elements.email.value = DEMO_USER.email;
  loginForm.elements.password.value = DEMO_USER.password;
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const users = loadUsers();
  const data = new FormData(loginForm);
  const user = users.find((entry) => entry.email === data.get("email") && entry.password === data.get("password"));
  if (!user) {
    authMessage.textContent = "Email or password is incorrect.";
    return;
  }
  login(user);
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const users = loadUsers();
  const data = new FormData(signupForm);
  const email = data.get("email").trim().toLowerCase();
  if (users.some((user) => user.email === email)) {
    authMessage.textContent = "An account already exists for this email.";
    return;
  }
  const user = {
    name: data.get("name").trim(),
    email,
    password: data.get("password"),
    preferences: collectPreferences(signupForm)
  };
  users.push(user);
  saveUsers(users);
  localStorage.setItem(stateKey(email), JSON.stringify(createDefaultData()));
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
document.querySelector("#scanReceipt").addEventListener("click", scanReceiptWithOCR);
document.querySelector("#generatePlan").addEventListener("click", generateMealPlan);
document.querySelector("#refreshRecipes").addEventListener("click", generateMealPlan);
document.querySelector("#syncMealDb").addEventListener("click", syncTheMealDb);
document.querySelector("#recipeNlgImport").addEventListener("change", (event) => {
  importRecipeNlgCsv(event.target.files[0]);
  event.target.value = "";
});
document.querySelector("#inventorySearch").addEventListener("input", (event) => {
  state.search = event.target.value;
  renderInventory();
});
document.querySelector("#inventoryGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  // Legacy bulk-action UI removed; actions are now direct (use-one/use-all/etc).

  handleInventoryAction(button.dataset.action, button.dataset.id);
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
settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveCurrentUserPreferences(collectPreferences(settingsForm));
  generateMealPlan();
  renderAll();
  showToast("Preferences saved. Recommendations updated.");
});


const datePicker = new CustomDatePicker({
  triggerId: "datePickerTrigger",
  popupId:   "datePickerPopup",
  inputId:   "expiryDateInput",
  hintId:    "daysRemainingHint"
});

datePicker.reset(0);

loadUsers();
const sessionEmail = localStorage.getItem(SESSION_KEY);
const sessionUser = loadUsers().find((user) => user.email === sessionEmail);
if (sessionUser) login(sessionUser);
