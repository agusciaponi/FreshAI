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
          quantityText: { type: "STRING" },
          unitCount: { type: "NUMBER" },
          category: { type: "STRING" },
          storagePlace: { type: "STRING" },
          expiryDays: { type: "NUMBER" },
          confidence: { type: "NUMBER" },
          notes: { type: "STRING" }
        },
        required: ["name", "quantityText", "storagePlace", "expiryDays", "confidence"]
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

function clampNumber(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function cleanText(value, maxLength = 120) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.slice(0, maxLength);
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

function applyReceiptHeuristics(item) {
  const matchText = stripAccents(`${item.rawText} ${item.name}`);

  if (matchText.includes("canon") && matchText.includes("rucu")) {
    return {
      ...item,
      name: "Lamb's lettuce and arugula salad",
      category: "Produce",
      storagePlace: "Fridge",
      expiryDays: 4
    };
  }
  if (/\bpescado\b/.test(matchText)) {
    return { ...item, name: "Fish", category: "Protein", storagePlace: "Fridge", expiryDays: 2 };
  }
  if (/\b(lacon|carpaccio)\b/.test(matchText)) {
    return { ...item, category: "Protein", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 5, 5) };
  }
  if (/\bqueso\b/.test(matchText)) {
    return { ...item, name: "Cheese", category: "Dairy", storagePlace: "Fridge", expiryDays: Math.min(item.expiryDays ?? 14, 14) };
  }
  if (/\b(bolleria|boleria|medialuna|croissant|bakery)\b/.test(matchText)) {
    return { ...item, category: "Bakery", storagePlace: "Counter", expiryDays: Math.min(item.expiryDays ?? 4, 4) };
  }
  if (/\b(cc zero|coca cola|coca-cola)\b/.test(matchText)) {
    return { ...item, name: "Coca-Cola Zero", category: "Drinks", storagePlace: "Pantry", expiryDays: 365 };
  }
  if (/\b(rioja|vino|wine)\b/.test(matchText)) {
    return { ...item, category: "Drinks", storagePlace: "Pantry", expiryDays: 365 };
  }

  return item;
}

function normalizeReceiptItem(item) {
  const name = cleanText(item?.name || item?.productName || item?.item || item?.rawText, 80);
  if (name.length < 2) return null;
  if (isNonFoodReceiptLine(item?.rawText, name)) return null;

  const quantityText = cleanText(item?.quantityText || item?.quantity || item?.amount || "1 item", 40) || "1 item";
  const confidence = normalizeConfidence(item?.confidence, 0.5);

  return applyReceiptHeuristics({
    rawText: cleanText(item?.rawText, 120),
    name,
    quantityText,
    unitCount: Number.isFinite(Number(item?.unitCount)) ? Number(item.unitCount) : null,
    category: cleanText(item?.category || "Other", 40) || "Other",
    storagePlace: normalizeStoragePlace(item?.storagePlace || item?.storage || item?.place),
    expiryDays: normalizeExpiryDays(item?.expiryDays ?? item?.expiry_days ?? item?.expiresInDays),
    confidence,
    notes: cleanText(item?.notes, 160)
  });
}

function normalizeReceiptResult(result) {
  const source = Array.isArray(result) ? { items: result, overallConfidence: 0.5 } : result || {};
  const items = Array.isArray(source.items)
    ? source.items.map(normalizeReceiptItem).filter(Boolean).slice(0, 80)
    : [];

  return {
    merchant: cleanText(source.merchant, 80) || null,
    receiptDate: cleanText(source.receiptDate || source.date, 40) || null,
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

function createReceiptPrompt() {
  return [
    "You extract grocery inventory items from supermarket receipt images.",
    "Return JSON only. Do not include markdown.",
    "The receipt may be in Spanish, Catalan, or English.",
    "Ignore totals, taxes, payment methods, loyalty lines, discounts, dates, receipt IDs, bags, delivery fees, and non-food household products unless they are edible kitchen items.",
    "For each food item, infer a clean consumer-facing English name, a quantityText, the best storagePlace, and approximate expiryDays from purchase.",
    "Use Fridge for fresh/chilled products, Freezer for frozen products, Pantry for shelf-stable dry/canned goods, and Counter for room-temperature fresh produce such as bananas, onions, garlic, and tomatoes.",
    "expiryDays should be conservative: leafy greens 3-5, fresh meat 2-4, fish 1-2, dairy 5-14, bread 3-5, eggs about 14, dry/canned pantry goods 90-365, frozen goods 120-365.",
    "Set confidence between 0 and 1. Lower it when the image is blurry, the line is abbreviated, or you are not sure the item is food.",
    "Use overallConfidence for the whole extraction quality.",
    "JSON shape: { merchant, receiptDate, overallConfidence, items: [{ rawText, name, quantityText, unitCount, category, storagePlace, expiryDays, confidence, notes }] }"
  ].join(" ");
}

function createGeminiRequest(imageData, mimeType, useSchema) {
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
          { text: createReceiptPrompt() },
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

async function callGemini(model, apiKey, imageData, mimeType) {
  async function request(useSchema) {
    const payload = await postGemini(model, apiKey, createGeminiRequest(imageData, mimeType, useSchema));
    const result = normalizeReceiptResult(parseModelJson(extractGeminiText(payload)));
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

async function scanReceiptWithGemini(imageData, mimeType, apiKey) {
  const primaryModels = uniqueModels([GEMINI_MODELS.primary, GEMINI_MODELS.flashLite, GEMINI_MODELS.flash]);
  const primaryErrors = [];
  let primaryResult = null;

  for (const model of primaryModels) {
    try {
      primaryResult = await callGemini(model, apiKey, imageData, mimeType);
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
      selected = await callGemini(GEMINI_MODELS.pro, apiKey, imageData, mimeType);
      selectedConfidence = getConfidenceScore(selected.result);
      fallbackToPro = true;
    } catch (error) {
      fallbackError = error.message;
    }
  }

  return {
    result: selected.result,
    modelUsed: selected.model,
    initialModel: primaryResult.model,
    initialConfidenceScore: primaryConfidence,
    confidenceScore: selectedConfidence,
    confidenceThreshold: CONFIDENCE_THRESHOLD,
    fallbackAttempted,
    fallbackToPro,
    fallbackError,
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
  const result = await scanReceiptWithGemini(image.data, image.mimeType, apiKey);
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
