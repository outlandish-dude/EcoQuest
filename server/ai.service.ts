import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT, buildUserContextPrompt, AUDITOR_SYSTEM_PROMPT, buildUserAuditPrompt } from './prompts';

export class AiService {
  static async generateCoachResponse(
    message: string, 
    context: any
  ) {
    const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';

    if (!apiKey) {
      return "Hello! I am running in mock mode because no Gemini API key was provided in the .env file. Once you add it, I can provide personalized recommendations based on your data!";
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: SYSTEM_PROMPT,
      });

      const prompt = buildUserContextPrompt(context, message);

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw new Error('Failed to generate response from AI Coach.');
    }
  }

  static async generateCarbonAudit(context: any) {
    const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';

    if (!apiKey) {
      return `# MOCK CARBON AUDIT REPORT

## 1. Biggest Emission Contributor
Your largest category of emissions is **${context.largestContributor || 'Home Energy'}** contributing **${context.breakdown?.energy || 2.4} t CO₂e** (approx **45%** of your total footprint).

## 2. Why It Matters
Carbon dioxide and other greenhouse gases trap solar radiation in the atmosphere, driving global warming, rising sea levels, and severe weather patterns.

## 3. High-Impact Habit Analysis
Based on your inputs, your high emissions in this category are primarily driven by:
- Operating **${context.inputs?.acUnitsCount || 1} air conditioning unit(s)** for **${context.inputs?.acUsageHoursPerDay || 4} hours per day**.
- Monthly electrical consumption of **${context.inputs?.electricityKwhPerMonth || 200} kWh**.

## 4. Personalized Reduction Strategy
1. **Reduce AC use**: Turn down usage by 1 hour daily to save ~180kg CO₂/year.
2. **Switch to LED bulbs**: Upgrade your home lighting fixtures.
3. **Eco cycle laundry**: Use cold water wash settings.`;
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: AUDITOR_SYSTEM_PROMPT,
      });

      const prompt = buildUserAuditPrompt(context);

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error calling Gemini API for Audit:', error);
      throw new Error('Failed to generate response from AI Auditor.');
    }
  }
}
