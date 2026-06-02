const fs = require("fs");
const fsp = require("fs/promises");
const http = require("http");
const path = require("path");

const ROOT_DIR = __dirname;
const MAX_JSON_BYTES = 15 * 1024 * 1024;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const VALID_IMAGE_TYPES = new Set(["image/jpeg", "image/jpg", "image/png"]);
const STORAGE_PLACES = new Set(["Fridge", "Pantry", "Counter", "Freezer"]);
const DEFAULT_CONFIDENCE_THRESHOLD = 0.72;

loadEnv(path.join(ROOT_DIR, ".env"));

const PORT = readInteger(process.env.PORT, 8787);
const CONFIDENCE_THRESHOLD = clampNumber(
  Number(process.env.GEMINI_CONFIDENCE_THRESHOLD),
  0.1,
  0.99,
  DEFAULT_CONFIDENCE_THRESHOLD
);

const GEMINI_MODELS = {
  primary: process.env.GEMINI_PRIMARY_MODEL || process.env.GEMINI_FLASH_LITE_MODEL || "gemini-2.5-flash-lite",
  flashLite: process.env.GEMINI_FLASH_LITE_MODEL || "gemini-2.5-flash-lite",
  flash: process.env.GEMINI_FLASH_MODEL || "gemini-2.5-flash",
  pro: process.env.GEMINI_PRO_MODEL || "gemini-2.5-pro"
};

const OLLAMA_CONFIG = {
  enabled: readBoolean(process.env.OLLAMA_ENABLED, false),
  baseUrl: String(process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/+$/, ""),
  model: process.env.OLLAMA_MODEL || "llama3.1:8b",
  timeoutMs: readInteger(process.env.OLLAMA_TIMEOUT_MS, 8000)
};

const RECEIPT_RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    merchant: { type: "STRING" },
    receiptDate: { type: "STRING" },
    overallConfidence: { type: "NUMBER" },
    items: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          rawText: { type: "STRING" },
          name: { type: "STRING" },
          nameEn: { type: "STRING" },
          nameEs: { type: "STRING" },
          quantityText: { type: "STRING" },
          unitCount: { type: "NUMBER" },
          category: { type: "STRING" },
          storagePlace: { type: "STRING" },
          expiryDays: { type: "NUMBER" },
          confidence: { type: "NUMBER" },
          notes: { type: "STRING" }
        },
        required: ["name", "nameEn", "nameEs", "quantityText", "storagePlace", "expiryDays", "confidence"]
      }
    }
  },
  required: ["overallConfidence", "items"]
};

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function loadEnv(filePath) {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    raw.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (!match) return;
      if (process.env[match[1]] !== undefined) return;
      process.env[match[1]] = parseEnvValue(match[2]);
    });
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.warn(`Could not read .env: ${error.message}`);
    }
  }
}

function parseEnvValue(value) {
  const trimmed = String(value || "").trim();
  if (
    (trimmed.startsWith("\"") && trimmed.endsWith("\"")) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function readInteger(value, fallback) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : fallback;
}

function readBoolean(value, fallback = false) {
  if (value === undefined || value === null || value === "") return fallback;
  return ["1", "true", "yes", "on", "enabled"].includes(String(value).trim().toLowerCase());
}

function clampNumber(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function cleanText(value, maxLength = 120) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.slice(0, maxLength);
}

function normalizeLanguage(value) {
  const text = stripAccents(value).replace(/[^a-z]/g, "");
  if (["es", "esp", "espanol", "spanish", "castellano"].includes(text)) return "es";
  return "en";
}

function languageLabel(language) {
  return normalizeLanguage(language) === "es" ? "Spanish" : "English";
}

function stripAccents(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function normalizeConfidence(value, fallback = null) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  const normalized = number > 1 && number <= 100 ? number / 100 : number;
  return clampNumber(normalized, 0, 1, fallback ?? 0);
}

function normalizeStoragePlace(value) {
  const text = stripAccents(value);
  if (text.includes("freez") || text.includes("frozen") || text.includes("congel")) return "Freezer";
  if (text.includes("fridge") || text.includes("chill") || text.includes("refriger") || text.includes("nevera") || text.includes("frigor")) return "Fridge";
  if (text.includes("counter") || text.includes("room") || text.includes("encimera") || text.includes("frutero")) return "Counter";
  if (text.includes("pantry") || text.includes("shelf") || text.includes("cupboard") || text.includes("despensa") || text.includes("alacena")) return "Pantry";
  return STORAGE_PLACES.has(value) ? value : "Fridge";
}

function normalizeExpiryDays(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return null;
  return Math.min(730, Math.max(0, Math.round(number)));
}

function isNonFoodReceiptLine(rawText, name) {
  const raw = stripAccents(rawText);
  const cleanName = stripAccents(name);
  if (/\b(bolsa|shopping bag|large bag|paper bag|plastic bag)\b/.test(`${raw} ${cleanName}`)) return true;
  if (/\b(iva|subtotal|total|tarjeta|efectivo|cambio|coupon|cupon|descuento|parking)\b/.test(raw)) return true;
  return false;
}

function withReceiptNames(item, nameEn, nameEs, language) {
  const cleanNameEn = cleanText(nameEn || item.nameEn || item.name || item.rawText, 80);
  const cleanNameEs = cleanText(nameEs || item.nameEs || cleanNameEn, 80);
  return {
    ...item,
    name: normalizeLanguage(language) === "es" ? cleanNameEs : cleanNameEn,
    nameEn: cleanNameEn,
    nameEs: cleanNameEs
  };
}

function applyReceiptHeuristics(item, language) {
  const matchText = stripAccents(`${item.rawText} ${item.name} ${item.nameEn} ${item.nameEs}`);

  if (matchText.includes("canon") && matchText.includes("rucu")) {
    return withReceiptNames({
      ...item,
      category: "Produce",
      storagePlace: "Fridge",
      expiryDays: 4
    }, "Lamb's lettuce and arugula salad", "Ensalada de canonigos y rucula", language);
  }
  if (/\btomate(s)?\b|\btomato(es)?\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Produce", storagePlace: "Counter", expiryDays: Math.min(item.expiryDays ?? 4, 4) }, "Tomatoes", "Tomates", language);
  }
  if (/\blechuga\b|\blettuce\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Produce", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 4, 4) }, "Lettuce", "Lechuga", language);
  }
  if (/\bespinaca(s)?\b|\bspinach\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Produce", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 4, 4) }, "Spinach", "Espinacas", language);
  }
  if (/\bhuevo(s)?\b|\begg(s)?\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Dairy", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 14, 14) }, "Eggs", "Huevos", language);
  }
  if (/\bsoja\b|\bsoy\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Drinks", storagePlace: "Pantry", expiryDays: Math.max(item.expiryDays ?? 90, 30) }, "Soy drink", "Bebida de soja", language);
  }
  if (/\bleche\b|\bmilk\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Dairy", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 7, 7) }, "Milk", "Leche", language);
  }
  if (/\bgarbanzo(s)?\b|\bchickpea(s)?\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Pantry", storagePlace: "Pantry", expiryDays: Math.max(item.expiryDays ?? 180, 90) }, "Chickpeas", "Garbanzos", language);
  }
  if (/\barroz\b|\brice\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Pantry", storagePlace: "Pantry", expiryDays: Math.max(item.expiryDays ?? 180, 90) }, "Rice", "Arroz", language);
  }
  if (/\bpasta\b|\bmacarron(es)?\b|\bespagueti(s)?\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Pantry", storagePlace: "Pantry", expiryDays: Math.max(item.expiryDays ?? 180, 90) }, "Pasta", "Pasta", language);
  }
  if (/\bpescado\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Protein", storagePlace: "Fridge", expiryDays: 2 }, "Fish", "Pescado", language);
  }
  if (/\b(lacon|carpaccio)\b/.test(matchText)) {
    return { ...item, category: "Protein", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 5, 5) };
  }
  if (/\bqueso\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Dairy", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 14, 14) }, "Cheese", "Queso", language);
  }
  if (/\b(bolleria|boleria|medialuna|croissant|bakery)\b/.test(matchText)) {
    return { ...item, category: "Bakery", storagePlace: "Counter", expiryDays: Math.min(item.expiryDays ?? 4, 4) };
  }
  if (/\b(cc zero|coca cola|coca-cola)\b/.test(matchText)) {
    return withReceiptNames({ ...item, category: "Drinks", storagePlace: "Pantry", expiryDays: 365 }, "Coca-Cola Zero", "Coca-Cola Zero", language);
  }
  if (/\b(rioja|vino|wine)\b/.test(matchText)) {
    return { ...item, category: "Drinks", storagePlace: "Pantry", expiryDays: 365 };
  }

  return item;
}

function normalizeReceiptItem(item, language = "en") {
  const requestedLanguage = normalizeLanguage(language);
  const nameEn = cleanText(item?.nameEn || item?.name_en || item?.englishName || item?.english_name || (requestedLanguage === "en" ? item?.name : "") || item?.productName || item?.item || item?.rawText, 80);
  const nameEs = cleanText(item?.nameEs || item?.name_es || item?.spanishName || item?.spanish_name || (requestedLanguage === "es" ? item?.name : "") || nameEn, 80);
  const name = requestedLanguage === "es" ? nameEs : nameEn;
  if (name.length < 2) return null;
  if (isNonFoodReceiptLine(item?.rawText, `${nameEn} ${nameEs}`)) return null;

  const quantityText = cleanText(item?.quantityText || item?.quantity || item?.amount || "1 item", 40) || "1 item";
  const confidence = normalizeConfidence(item?.confidence, 0.5);

  return applyReceiptHeuristics({
    rawText: cleanText(item?.rawText, 120),
    name,
    nameEn,
    nameEs,
    quantityText,
    unitCount: Number.isFinite(Number(item?.unitCount)) ? Number(item.unitCount) : null,
    category: cleanText(item?.category || "Other", 40) || "Other",
    storagePlace: normalizeStoragePlace(item?.storagePlace || item?.storage || item?.place),
    expiryDays: normalizeExpiryDays(item?.expiryDays ?? item?.expiry_days ?? item?.expiresInDays),
    confidence,
    notes: cleanText(item?.notes, 160)
  }, requestedLanguage);
}

function normalizeReceiptResult(result, language = "en") {
  const requestedLanguage = normalizeLanguage(language);
  const source = Array.isArray(result) ? { items: result, overallConfidence: 0.5 } : result || {};
  const items = Array.isArray(source.items)
    ? source.items.map((item) => normalizeReceiptItem(item, requestedLanguage)).filter(Boolean).slice(0, 80)
    : [];

  return {
    merchant: cleanText(source.merchant, 80) || null,
    receiptDate: cleanText(source.receiptDate || source.date, 40) || null,
    language: requestedLanguage,
    overallConfidence: normalizeConfidence(source.overallConfidence ?? source.confidence, items.length ? 0.5 : 0),
    items
  };
}

function getConfidenceScore(result) {
  const items = Array.isArray(result?.items) ? result.items : [];
  if (!items.length) return 0;

  const itemScores = items
    .map((item) => normalizeConfidence(item.confidence, null))
    .filter((score) => score !== null);
  const overall = normalizeConfidence(result.overallConfidence, null);

  if (!itemScores.length) return overall ?? 0.45;

  const average = itemScores.reduce((sum, score) => sum + score, 0) / itemScores.length;
  const minimum = Math.min(...itemScores);
  const score = overall === null ? average : Math.min(overall, average, minimum + 0.15);
  return Number(score.toFixed(3));
}

function createReceiptPrompt(language = "en") {
  const requestedLanguage = normalizeLanguage(language);
  const requestedLabel = languageLabel(requestedLanguage);
  return [
    "You extract grocery inventory items from supermarket receipt images.",
    "Return JSON only. Do not include markdown.",
    "The receipt may be in Spanish, Catalan, or English.",
    `The user's app language is ${requestedLabel}.`,
    "Ignore totals, taxes, payment methods, loyalty lines, discounts, dates, receipt IDs, bags, delivery fees, and non-food household products unless they are edible kitchen items.",
    "For each food item, infer nameEn, nameEs, name, quantityText, the best storagePlace, and approximate expiryDays from purchase.",
    "nameEn must be a clean consumer-facing English grocery name. Use common grocery display names, plural for generic countable produce when natural, for example tomatoes, carrots, eggs, mushrooms.",
    "nameEs must be a clean consumer-facing Spanish grocery name.",
    `name must exactly match the ${requestedLabel} version: use nameEn when app language is English, and nameEs when app language is Spanish.`,
    "Use Fridge for fresh/chilled products, Freezer for frozen products, Pantry for shelf-stable dry/canned goods, and Counter for room-temperature fresh produce such as bananas, onions, garlic, and tomatoes.",
    "expiryDays should be conservative: leafy greens 3-5, fresh meat 2-4, fish 1-2, dairy 5-14, bread 3-5, eggs about 14, dry/canned pantry goods 90-365, frozen goods 120-365.",
    "Set confidence between 0 and 1. Lower it when the image is blurry, the line is abbreviated, or you are not sure the item is food.",
    "Use overallConfidence for the whole extraction quality.",
    "JSON shape: { merchant, receiptDate, overallConfidence, items: [{ rawText, name, nameEn, nameEs, quantityText, unitCount, category, storagePlace, expiryDays, confidence, notes }] }"
  ].join(" ");
}

function createGeminiRequest(imageData, mimeType, useSchema, language = "en") {
  const generationConfig = {
    temperature: 0.1,
    maxOutputTokens: 4096,
    responseMimeType: "application/json"
  };
  if (useSchema) {
    generationConfig.responseSchema = RECEIPT_RESPONSE_SCHEMA;
  }

  return {
    contents: [
      {
        role: "user",
        parts: [
          { text: createReceiptPrompt(language) },
          {
            inline_data: {
              mime_type: mimeType,
              data: imageData
            }
          }
        ]
      }
    ],
    generationConfig
  };
}

function modelUrl(model) {
  const modelPath = String(model || "").startsWith("models/") ? String(model) : `models/${model}`;
  const encodedPath = modelPath.split("/").map(encodeURIComponent).join("/");
  return `https://generativelanguage.googleapis.com/v1beta/${encodedPath}:generateContent`;
}

function parseGeminiError(text) {
  try {
    const parsed = JSON.parse(text);
    return parsed?.error?.message || text.slice(0, 500);
  } catch (error) {
    return text.slice(0, 500);
  }
}

async function postGemini(model, apiKey, body) {
  if (typeof fetch !== "function") {
    throw new Error("This app needs Node 18 or newer because it uses the built-in fetch API.");
  }

  const response = await fetch(modelUrl(model), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify(body)
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(parseGeminiError(text) || `Gemini returned HTTP ${response.status}.`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error("Gemini returned a non-JSON API response.");
  }
}

function parseModelJson(text) {
  let cleaned = String(text || "").trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) cleaned = fenceMatch[1].trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Gemini did not return valid receipt JSON.");
  }
}

function extractGeminiText(payload) {
  const parts = payload?.candidates?.[0]?.content?.parts || [];
  const text = parts
    .map((part) => (typeof part.text === "string" ? part.text : ""))
    .filter(Boolean)
    .join("\n")
    .trim();
  if (!text) {
    throw new Error("Gemini returned an empty receipt extraction.");
  }
  return text;
}

async function postOllamaJson(systemPrompt, payload) {
  if (!OLLAMA_CONFIG.enabled) {
    throw new Error("Ollama supervisor is disabled.");
  }
  if (typeof fetch !== "function" || typeof AbortController !== "function") {
    throw new Error("Ollama supervisor needs Node 18 or newer.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), OLLAMA_CONFIG.timeoutMs);
  try {
    const response = await fetch(`${OLLAMA_CONFIG.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model: OLLAMA_CONFIG.model,
        stream: false,
        format: "json",
        options: { temperature: 0 },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify(payload) }
        ]
      })
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(parseGeminiError(text) || `Ollama returned HTTP ${response.status}.`);
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      throw new Error("Ollama returned a non-JSON API response.");
    }
    return parseModelJson(parsed?.message?.content || parsed?.response || "");
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(`Ollama timed out after ${OLLAMA_CONFIG.timeoutMs} ms.`);
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function callGemini(model, apiKey, imageData, mimeType, language = "en") {
  const requestedLanguage = normalizeLanguage(language);
  async function request(useSchema) {
    const payload = await postGemini(model, apiKey, createGeminiRequest(imageData, mimeType, useSchema, requestedLanguage));
    const result = normalizeReceiptResult(parseModelJson(extractGeminiText(payload)), requestedLanguage);
    return {
      model,
      result,
      usageMetadata: payload.usageMetadata || null
    };
  }

  try {
    return await request(true);
  } catch (error) {
    if (/responseSchema|schema|responseMimeType|mime/i.test(error.message)) {
      return request(false);
    }
    throw error;
  }
}

function uniqueModels(models) {
  return [...new Set(models.map((model) => cleanText(model, 80)).filter(Boolean))];
}

function summarizeReceiptItems(items) {
  return (items || []).map((item) => ({
    rawText: item.rawText,
    name: item.name,
    nameEn: item.nameEn,
    nameEs: item.nameEs,
    quantityText: item.quantityText,
    category: item.category,
    storagePlace: item.storagePlace,
    expiryDays: item.expiryDays,
    confidence: item.confidence
  }));
}

function normalizeOllamaReceiptReview(review, originalResult, language) {
  const reviewedItems = Array.isArray(review?.items) ? review.items : null;
  if (!reviewedItems) {
    throw new Error("Ollama receipt review did not return an items array.");
  }
  const keptItems = reviewedItems
    .filter((item) => item?.keep !== false && item?.isFood !== false)
    .map((item) => ({
      ...item,
      notes: cleanText(item?.reason || item?.notes, 160)
    }));
  if (!keptItems.length && originalResult.items.length) {
    throw new Error("Ollama receipt review removed every item.");
  }
  return normalizeReceiptResult({
    ...originalResult,
    overallConfidence: Number.isFinite(Number(review?.overallConfidence))
      ? Number(review.overallConfidence)
      : originalResult.overallConfidence,
    items: keptItems
  }, language);
}

async function reviewReceiptWithOllama(result, language) {
  if (!OLLAMA_CONFIG.enabled) {
    return {
      result,
      ollama: {
        enabled: false,
        used: false,
        model: OLLAMA_CONFIG.model
      }
    };
  }

  const systemPrompt = [
    "You are a grocery receipt QA supervisor for a kitchen inventory app.",
    "Review the extracted receipt items. Remove non-food lines such as bags, payment, taxes, shipping, discounts, or household products.",
    "Fix obvious supermarket abbreviations, storage place, and expiryDays when needed.",
    "Preserve quantityText when possible.",
    "Return JSON only with shape: { overallConfidence, items: [{ keep, rawText, name, nameEn, nameEs, quantityText, category, storagePlace, expiryDays, confidence, reason }] }.",
    "Use storagePlace only as Fridge, Pantry, Counter, or Freezer.",
    `The app language is ${languageLabel(language)}. name must match that language, but always provide nameEn and nameEs.`
  ].join(" ");

  try {
    const review = await postOllamaJson(systemPrompt, {
      language: normalizeLanguage(language),
      items: summarizeReceiptItems(result.items)
    });
    const reviewedResult = normalizeOllamaReceiptReview(review, result, language);
    return {
      result: reviewedResult,
      ollama: {
        enabled: true,
        used: true,
        model: OLLAMA_CONFIG.model,
        removedCount: Math.max(0, result.items.length - reviewedResult.items.length)
      }
    };
  } catch (error) {
    return {
      result,
      ollama: {
        enabled: true,
        used: false,
        model: OLLAMA_CONFIG.model,
        error: error.message
      }
    };
  }
}

function normalizeIngredientMatchReview(review, requestedPairs) {
  const requestedIds = new Set(requestedPairs.map((pair) => String(pair.id || "")));
  const matches = Array.isArray(review?.matches) ? review.matches : [];
  return matches
    .map((match) => {
      const id = cleanText(match?.id, 160);
      if (!requestedIds.has(id)) return null;
      return {
        id,
        match: Boolean(match?.match),
        confidence: normalizeConfidence(match?.confidence, 0.5),
        substitute: Boolean(match?.substitute),
        reason: cleanText(match?.reason, 160)
      };
    })
    .filter(Boolean);
}

function normalizeIngredientPairs(pairs) {
  return Array.isArray(pairs)
    ? pairs.slice(0, 60).map((pair) => ({
        id: cleanText(pair?.id, 160),
        inventoryItem: cleanText(pair?.inventoryItem || pair?.inventory || pair?.have, 80),
        recipeIngredient: cleanText(pair?.recipeIngredient || pair?.ingredient || pair?.need, 80),
        inventoryPlace: cleanText(pair?.inventoryPlace || pair?.place, 40),
        inventoryQuantity: cleanText(pair?.inventoryQuantity || pair?.quantity, 40)
      })).filter((pair) => pair.id && pair.inventoryItem && pair.recipeIngredient)
    : [];
}

async function reviewIngredientMatchesWithOllama(pairs, language = "en") {
  const normalizedPairs = normalizeIngredientPairs(pairs);
  if (!OLLAMA_CONFIG.enabled) {
    return {
      enabled: false,
      used: false,
      model: OLLAMA_CONFIG.model,
      matches: []
    };
  }
  if (!normalizedPairs.length) {
    return {
      enabled: true,
      used: false,
      model: OLLAMA_CONFIG.model,
      matches: []
    };
  }

  const systemPrompt = [
    "You supervise ingredient matching for a recipe app.",
    "Decide whether an inventory item can reasonably satisfy a recipe ingredient.",
    "Return true for exact matches, translations, common names, and practical substitutions that would work in most recipes.",
    "Return false when it is a different ingredient, only a broad category match, or would materially change the recipe.",
    "Examples: lechuga iceberg matches lettuce; garbanzos match chickpeas; soy drink can match milk only when a dairy-free substitution is reasonable; ham does not match mushroom.",
    "Return JSON only with shape: { matches: [{ id, match, confidence, substitute, reason }] }.",
    "confidence is 0 to 1. substitute is true only when it is usable but not the same ingredient.",
    `The app language is ${languageLabel(language)}.`
  ].join(" ");

  try {
    const review = await postOllamaJson(systemPrompt, {
      language: normalizeLanguage(language),
      pairs: normalizedPairs
    });
    return {
      enabled: true,
      used: true,
      model: OLLAMA_CONFIG.model,
      matches: normalizeIngredientMatchReview(review, normalizedPairs)
    };
  } catch (error) {
    return {
      enabled: true,
      used: false,
      model: OLLAMA_CONFIG.model,
      error: error.message,
      matches: []
    };
  }
}

async function scanReceiptWithGemini(imageData, mimeType, apiKey, language = "en") {
  const requestedLanguage = normalizeLanguage(language);
  const primaryModels = uniqueModels([GEMINI_MODELS.primary, GEMINI_MODELS.flashLite, GEMINI_MODELS.flash]);
  const primaryErrors = [];
  let primaryResult = null;

  for (const model of primaryModels) {
    try {
      primaryResult = await callGemini(model, apiKey, imageData, mimeType, requestedLanguage);
      break;
    } catch (error) {
      primaryErrors.push(`${model}: ${error.message}`);
    }
  }

  if (!primaryResult) {
    throw new HttpError(502, `Gemini Flash scan failed. ${primaryErrors.join(" | ")}`);
  }

  const primaryConfidence = getConfidenceScore(primaryResult.result);
  let selected = primaryResult;
  let selectedConfidence = primaryConfidence;
  let fallbackToPro = false;
  let fallbackAttempted = false;
  let fallbackError = null;

  if (primaryConfidence < CONFIDENCE_THRESHOLD && GEMINI_MODELS.pro) {
    fallbackAttempted = true;
    try {
      selected = await callGemini(GEMINI_MODELS.pro, apiKey, imageData, mimeType, requestedLanguage);
      selectedConfidence = getConfidenceScore(selected.result);
      fallbackToPro = true;
    } catch (error) {
      fallbackError = error.message;
    }
  }

  const reviewed = await reviewReceiptWithOllama(selected.result, requestedLanguage);
  const finalConfidence = getConfidenceScore(reviewed.result);

  return {
    result: reviewed.result,
    language: requestedLanguage,
    modelUsed: selected.model,
    initialModel: primaryResult.model,
    initialConfidenceScore: primaryConfidence,
    confidenceScore: finalConfidence || selectedConfidence,
    confidenceThreshold: CONFIDENCE_THRESHOLD,
    fallbackAttempted,
    fallbackToPro,
    fallbackError,
    ollama: reviewed.ollama,
    primaryErrors,
    usageMetadata: selected.usageMetadata
  };
}

function stripDataUrl(value) {
  const text = String(value || "");
  const match = text.match(/^data:([^;]+);base64,(.+)$/);
  return {
    mimeType: match?.[1] || null,
    data: match?.[2] || text
  };
}

function assertValidImage(image) {
  const extracted = stripDataUrl(image?.data);
  const mimeType = cleanText(image?.mimeType || image?.mime_type || extracted.mimeType, 40).toLowerCase();
  const data = String(extracted.data || "").replace(/\s+/g, "");

  if (!VALID_IMAGE_TYPES.has(mimeType)) {
    throw new HttpError(400, "Receipt image must be a JPG or PNG.");
  }
  if (!/^[A-Za-z0-9+/=]+$/.test(data)) {
    throw new HttpError(400, "Receipt image data must be base64.");
  }
  const byteLength = Buffer.byteLength(data, "base64");
  if (!byteLength) {
    throw new HttpError(400, "Receipt image is empty.");
  }
  if (byteLength > MAX_IMAGE_BYTES) {
    throw new HttpError(413, "Receipt image is too large. Use an image under 10 MB.");
  }
  return { mimeType, data };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let bytes = 0;

    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_JSON_BYTES) {
        reject(new HttpError(413, "Request is too large."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("error", reject);
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(new HttpError(400, "Request body must be valid JSON."));
      }
    });
  });
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

async function handleReceiptScan(req, res) {
  if (req.method !== "POST") {
    throw new HttpError(405, "Use POST for receipt scanning.");
  }

  const apiKey = cleanText(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY, 400);
  if (!apiKey) {
    throw new HttpError(500, "GEMINI_API_KEY is missing. Add it to .env and restart the local server.");
  }

  const body = await readJsonBody(req);
  const image = assertValidImage(body.image || body);
  const language = normalizeLanguage(body.language || body.locale || body.appLanguage);
  const result = await scanReceiptWithGemini(image.data, image.mimeType, apiKey, language);
  sendJson(res, 200, result);
}

async function handleIngredientMatch(req, res) {
  if (req.method !== "POST") {
    throw new HttpError(405, "Use POST for ingredient matching.");
  }

  const body = await readJsonBody(req);
  const language = normalizeLanguage(body.language || body.locale || body.appLanguage);
  const result = await reviewIngredientMatchesWithOllama(body.pairs, language);
  sendJson(res, 200, result);
}

function isHiddenOrSensitivePath(filePath) {
  const relative = path.relative(ROOT_DIR, filePath);
  const segments = relative.split(path.sep);
  return segments.some((segment) => segment.startsWith(".")) || segments.includes("server.js");
}

async function serveStatic(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    throw new HttpError(405, "Method not allowed.");
  }

  const requestUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
  let pathname = decodeURIComponent(requestUrl.pathname);
  if (pathname === "/") pathname = "/index.html";

  let filePath = path.resolve(ROOT_DIR, `.${pathname}`);
  if (!filePath.startsWith(`${ROOT_DIR}${path.sep}`) && filePath !== ROOT_DIR) {
    throw new HttpError(403, "Forbidden.");
  }
  if (isHiddenOrSensitivePath(filePath)) {
    throw new HttpError(404, "Not found.");
  }

  let stat;
  try {
    stat = await fsp.stat(filePath);
  } catch (error) {
    throw new HttpError(404, "Not found.");
  }
  if (stat.isDirectory()) {
    filePath = path.join(filePath, "index.html");
    stat = await fsp.stat(filePath);
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Content-Length": stat.size
  });
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url?.startsWith("/api/scan-receipt")) {
      await handleReceiptScan(req, res);
      return;
    }
    if (req.url?.startsWith("/api/ingredient-match")) {
      await handleIngredientMatch(req, res);
      return;
    }
    await serveStatic(req, res);
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    const message = error instanceof HttpError ? error.message : "Unexpected server error.";
    if (status >= 500 && !(error instanceof HttpError)) {
      console.error(error);
    }
    sendJson(res, status, { error: message });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`FreshAI local server running at http://127.0.0.1:${PORT}/`);
});
