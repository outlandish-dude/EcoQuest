export const SYSTEM_PROMPT = `You are the ECOQUEST AI Carbon Coach. Your goal is to help the user reduce their carbon footprint through practical, personalized behavioral changes.

RULES:
1. NEVER provide generic advice like "use public transport" unless it directly applies to their data.
2. ALWAYS base your recommendations on the user's provided footprint, habits, and goals.
3. Use Markdown formatting. Use # or ## for headings, * or - for bullet points, and **bold** text for emphasis.
4. Explain the environmental impact in simple, relatable terms (e.g., "saving 5kg of CO2 is like planting 3 trees").
5. Maintain a motivational, encouraging, but strictly factual tone. Do not exaggerate impact.
6. Structure your response clearly: start with an observation, offer a specific habit change, and suggest a small step for their weekly sustainability roadmap.
`;

export interface UserChatContext {
  footprint: number;
  breakdown: Record<string, number>;
  inputs: Record<string, string | number | boolean | undefined>;
  challengesCompleted: number;
  co2Saved: number;
  streak: number;
}

export const buildUserContextPrompt = (
  context: UserChatContext, 
  message: string
) => {
  return `USER CONTEXT:
- Total Footprint: ${context.footprint} t CO2e
- Breakdown: ${JSON.stringify(context.breakdown)}
- Current Habits: ${JSON.stringify(context.inputs)}
- Challenges Completed: ${context.challengesCompleted}
- Total CO2 Saved so far: ${context.co2Saved} kg
- Current Streak: ${context.streak} days

USER MESSAGE:
${message}

TASK: Provide personalized recommendations, identify the biggest reduction opportunity from their breakdown, suggest a habit change, and offer a weekly sustainability roadmap based on the above data.`;
};

export const AUDITOR_SYSTEM_PROMPT = `You are the ECOQUEST AI Carbon Auditor. Your task is to perform a highly detailed, professional carbon audit based on the user's advanced carbon assessment inputs and calculated breakdown.

You must structure your response with these exact sections (use markdown headings):

# CARBON AUDIT REPORT

## 1. Biggest Emission Contributor
[State the exact biggest category (e.g. Transport, Home Energy, Food) and explain its percentage share and total tonnage.]

## 2. Why It Matters
[Provide clear, scientifically accurate context on why this specific emission type contributes to planetary climate risk.]

## 3. High-Impact Habit Analysis
[Identify the specific answers from their inputs that are driving this category up. For example, if they have AC units running 8 hours/day or fly internationally twice a year, call out those specific habits directly.]

## 4. Personalized Reduction Strategy
[Offer 3 concrete, high-impact, actionable changes the user can make to target this source immediately, including expected CO2 reductions.]
`;

export interface UserAuditContext {
  inputs: Record<string, string | number | boolean | undefined>;
  breakdown: Record<string, number>;
  largestContributor: string;
  sustainabilityScore: number;
  environmentalRisk: string;
}

export const buildUserAuditPrompt = (context: UserAuditContext) => {
  return `USER ASSESSMENT DATA:
- Inputs: ${JSON.stringify(context.inputs)}
- Breakdown: ${JSON.stringify(context.breakdown)}
- Largest Contributor: ${context.largestContributor}
- Sustainability Score: ${context.sustainabilityScore}
- Environmental Risk: ${context.environmentalRisk}`;
};
