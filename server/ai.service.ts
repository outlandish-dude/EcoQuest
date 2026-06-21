import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  SYSTEM_PROMPT,
  buildUserContextPrompt,
  AUDITOR_SYSTEM_PROMPT,
  buildUserAuditPrompt,
} from './prompts.js';

// ── API Key Resolution ────────────────────────────────────────────────────────
// Only use GEMINI_API_KEY — VITE_ prefixed variables are compiled into the
// frontend bundle and must never be relied upon in backend / Render environments.
function getApiKey(): string {
  return process.env.GEMINI_API_KEY || '';
}

// ── Error Helpers ─────────────────────────────────────────────────────────────
// Classifies known Gemini API errors into user-friendly messages.
// We inspect the error message string rather than importing Gemini error classes
// to avoid ESM re-export resolution issues with ts-node.
function classifyGeminiError(error: unknown, context: string): Error {
  const raw = error instanceof Error ? error.message : String(error);

  let friendly: string;

  if (raw.includes('API_KEY_INVALID') || raw.includes('401')) {
    friendly =
      'Gemini API key is invalid or expired. Please check GEMINI_API_KEY on your server.';
  } else if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    friendly =
      'Gemini API quota exceeded. Please wait a moment or upgrade your usage tier.';
  } else if (raw.includes('SAFETY') || raw.includes('blocked')) {
    friendly =
      'The request was blocked by Gemini safety filters. Please rephrase your message.';
  } else if (raw.includes('503') || raw.includes('unavailable')) {
    friendly =
      'The Gemini API is temporarily unavailable. Please try again shortly.';
  } else {
    friendly = 'The AI service encountered an unexpected error. Please try again.';
  }

  console.error(`[AiService] ${context} — ${raw}`);
  return new Error(friendly);
}

// ── Service ───────────────────────────────────────────────────────────────────
export class AiService {
  /**
   * Generate a personalised coaching reply from the Gemini model.
   * Falls back to a static message when no API key is configured so that
   * local development without a key still works.
   */
  static async generateCoachResponse(
    message: string,
    context: Record<string, unknown>
  ): Promise<string> {
    const apiKey = getApiKey();

    if (!apiKey) {
      console.warn('[AiService] GEMINI_API_KEY is not set — returning mock coach response.');
      return (
        "Hi! I'm running in mock mode because no Gemini API key is configured on the server. " +
        'Set the GEMINI_API_KEY environment variable on Render and I will provide real, ' +
        'personalised recommendations based on your carbon data.'
      );
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: SYSTEM_PROMPT,
      });

      const prompt = buildUserContextPrompt(context, message);
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error: unknown) {
      throw classifyGeminiError(error, 'generateCoachResponse failed');
    }
  }

  /**
   * Generate a detailed carbon audit report from the Gemini model.
   * Falls back to a static markdown template when no API key is configured.
   */
  static async generateCarbonAudit(context: Record<string, unknown>): Promise<string> {
    const apiKey = getApiKey();

    if (!apiKey) {
      console.warn('[AiService] GEMINI_API_KEY is not set — returning mock audit response.');
      return buildMockAuditReport(context);
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: AUDITOR_SYSTEM_PROMPT,
      });

      const prompt = buildUserAuditPrompt(context);
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error: unknown) {
      throw classifyGeminiError(error, 'generateCarbonAudit failed');
    }
  }
}

// ── Mock Fallback ─────────────────────────────────────────────────────────────
// Kept separate so it's easy to expand without touching service logic.
function buildMockAuditReport(context: Record<string, unknown>): string {
  const largest = (context.largestContributor as string) || 'Home Energy';
  const breakdown = context.breakdown as Record<string, number> | undefined;
  const inputs = context.inputs as Record<string, number> | undefined;
  const energyKg = breakdown?.energy ?? 2.4;
  const acUnits = inputs?.acUnitsCount ?? 1;
  const acHours = inputs?.acUsageHoursPerDay ?? 4;
  const electricity = inputs?.electricityKwhPerMonth ?? 200;

  return `# MOCK CARBON AUDIT REPORT

> ⚠️ This is a placeholder report. Set \`GEMINI_API_KEY\` on your server to receive a real AI-generated audit.

## 1. Biggest Emission Contributor
Your largest emission category is **${largest}**, contributing approximately **${energyKg} t CO₂e** to your total footprint.

## 2. Why It Matters
Greenhouse gases trap solar radiation, accelerating global warming, rising sea levels, and extreme weather events. Reducing high-impact categories has an outsized effect.

## 3. High-Impact Habit Analysis
Based on your inputs, emissions in this category are primarily driven by:
- **${acUnits} air conditioning unit(s)** running for **${acHours} hours/day**
- Monthly electricity consumption of **${electricity} kWh**

## 4. Personalised Reduction Strategy
1. **Reduce AC use by 1 hour daily** — saves ~180 kg CO₂/year
2. **Switch to LED lighting** — up to 75% less energy vs incandescent
3. **Use eco/cold-water wash cycles** — saves ~50 kg CO₂/year per household

## 5. Next Steps
Complete your EcoQuest assessment to receive a fully personalised, AI-generated audit.`;
}
