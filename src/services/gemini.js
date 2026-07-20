/**
 * AI Service Layer — Google Gemini.
 *
 * Exposes a single high-level function, `generateFamilyPlan`, that the UI calls.
 * It forces structured JSON output from Gemini, normalizes it, and transparently
 * falls back to an offline "demo brain" when there is no API key or the request
 * fails — so the product always responds.
 */
import { SYSTEM_PROMPT, buildUserPrompt } from "../utils/prompts.js";
import { normalizePlan } from "../utils/helpers.js";
import { mockGenerateFamilyPlan } from "../utils/mockPlan.js";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-2.0-flash";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

/** Is a usable API key configured? */
export function hasApiKey() {
  const k = (API_KEY || "").trim();
  return Boolean(k && k.toLowerCase() !== "your_key_here" && k.length > 20);
}

async function callGemini(message, context) {
  const body = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ role: "user", parts: [{ text: buildUserPrompt(message, context) }] }],
    generationConfig: {
      temperature: 0.75,
      topP: 0.95,
      maxOutputTokens: 2048,
      responseMimeType: "application/json",
    },
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  let res;
  try {
    res = await fetch(`${ENDPOINT}?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!res.ok) {
    let detail = "";
    try {
      const errJson = await res.json();
      detail = errJson?.error?.message || "";
    } catch {
      /* ignore */
    }
    throw new Error(`Gemini API ${res.status}${detail ? `: ${detail}` : ""}`);
  }

  const data = await res.json();

  const blocked = data?.promptFeedback?.blockReason;
  if (blocked) throw new Error(`Request blocked (${blocked})`);

  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
  if (!text) throw new Error("Empty response from Gemini");

  return text;
}

/**
 * Turn a natural-language family situation into a structured plan.
 * @returns {Promise<{ plan: object, source: "gemini"|"offline", error?: string }>}
 */
export async function generateFamilyPlan(message, context = {}) {
  if (!hasApiKey()) {
    return { plan: normalizePlan(mockGenerateFamilyPlan(message)), source: "offline" };
  }

  try {
    const raw = await callGemini(message, context);
    const plan = normalizePlan(raw);

    // If the model returned something structurally empty, use the fallback so
    // the user still sees a useful board.
    const empty =
      !plan.tasks.length && !plan.shopping.length && !plan.events.length && !plan.recommendations.length;
    if (empty) {
      return { plan: normalizePlan(mockGenerateFamilyPlan(message)), source: "offline", error: "empty-response" };
    }

    return { plan, source: "gemini" };
  } catch (err) {
    // Graceful degradation — never leave the user stuck.
    return {
      plan: normalizePlan(mockGenerateFamilyPlan(message)),
      source: "offline",
      error: err?.message || "request-failed",
    };
  }
}
