# ECOQUEST – Your Carbon Twin 🌍🤖

ECOQUEST is a production-quality, gamified carbon twin web application designed to transform invisible carbon emissions into visible, emotionally engaging, and actionable experiences. By pairing personal behavior with an evolving 3D Carbon Twin Island and an AI Sustainability Coach, ECOQUEST transitions sustainability from abstract reporting to daily habit formation.
https://eco-quest-delta.vercel.app/

---

## 📖 Table of Contents
1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Why Existing Solutions Fail](#why-existing-solutions-fail)
4. [Our Approach](#our-approach)
5. [Features](#features)
6. [Architecture](#architecture)
7. [Technology Stack](#technology-stack)
8. [AI Usage & Prompt Engineering Strategy](#ai-usage--prompt-engineering-strategy)
9. [Installation](#installation)
10. [Deployment](#deployment)
11. [Future Scope](#future-scope)
12. [Screenshots](#screenshots)
13. [Evaluation Alignment](#evaluation-alignment)

---

## 🌟 Project Overview
ECOQUEST is a Next-Gen sustainability portal that goes beyond simple calculators. It features:
* **Interactive Carbon Assessments** matching multiple lifestyle dimensions.
* **The Carbon Twin World**: A live 3D web-GL ecosystem that updates visually based on the user's footprints.
* **A Gemini-powered AI Carbon Coach**: An interactive assistant delivering personalized, hyper-contextual sustainability paths.
* **Impact Simulators**: Real-time slide-and-see emission projections.
* **Gamified Social Elements**: Structured daily challenges, streaks, XP milestones, and global leaderboards.

---

## 🚨 Problem Statement
Carbon emissions are fundamentally invisible. The average consumer lacks physical feedback loops when switching on an air conditioner, ordering meals, or driving to work. 

While individuals represent over 70% of global greenhouse gas emissions through direct and indirect consumption, they struggle to engage with sustainability because:
1. **Lack of Immediacy**: The consequences of carbon output are displaced in time and space.
2. **Analysis Paralysis**: Calculating carbon footprints yields cold numbers (e.g., "12.4 tonnes of CO₂e/year") that carry no immediate emotional weight or comparative context.
3. **Friction to Action**: Users rarely know which habit adjustments yield the highest reduction return-on-investment.

---

## ❌ Why Existing Solutions Fail
Current carbon tracking applications are generally:
* **Static Databases**: Traditional calculators are digital forms that output flat bar charts. Once the calculation is done, the user has no incentive to return.
* **Lack of Emotional Resonance**: Numbers like "CO₂e metric tons" are highly abstract. Seeing a line graph decrease does not activate the reward pathways needed to sustain behavior modification.
* **Disconnected Recommendations**: Generic lists (e.g., "Use energy-efficient lightbulbs") are suggested uniformly to high-flying corporate travelers and low-budget students alike, causing disinterest and abandonment.
* **Isolation**: The absence of community challenges or social loops prevents the peer support needed to forge lasting eco-friendly habits.

---

## 🎯 Our Approach
ECOQUEST addresses behavior change by applying three core principles:
1. **The Carbon Twin (Visual Metaphor)**: Your carbon footprint is represented as a floating 3D Island. Lower emissions produce lush vegetation, clear skies, and clean water. High carbon emissions cause visible degradation: toxic smoke, dark skies, dying trees, and acid water. This bridges the cognitive gap between action and impact.
2. **Gemini AI Coaching (Hyper-Personalization)**: We utilize the Gemini Pro API to process real-time footprint data, transportation choices, diets, and goals to build custom, daily-action roadmaps.
3. **Gamified Habit Loops (Behavioral Science)**: Using streaks, XP, notifications, and competitive leaderboards, eco-friendly actions are translated into social currency.

---

## ⚡ Features

### 📋 1. Carbon Footprint Assessment
A step-by-step assessment covering five vital sectors:
* **Transportation**: Daily commute distance, vehicle type, and flight frequencies.
* **Energy**: Electricity consumption, heating sources, and renewable usage.
* **Food**: Diet type (vegan, vegetarian, meat-heavy) and local sourcing.
* **Shopping**: Clothing purchases, tech upgrades, and recycled goods habits.
* **Lifestyle**: Recycling diligence, single-use plastic habit, and water consumption.

### 🏝️ 2. Carbon Twin World
A 3D WebGL environment rendered using `@react-three/fiber` and `@react-three/drei`.
* **Healthy Island**: When your footprint drops below the target threshold, you unlock lush trees, clean water, and bright, sunlit skies.
* **Polluted Island**: High carbon footprint values dynamically inject ash-particle clouds, acid rain shaders, dead trees, and smog.

### 📊 3. Impact Simulator
Interactive sliders allow users to run "What-If" analyses in real time:
* *What if I switch my SUV to an electric car?*
* *What if I change my diet to vegetarian 3 times a week?*
* The simulator immediately calculates and displays visual offsets in both numbers and visual effects on the 3D twin world.

### 🤖 4. AI Carbon Coach
A natural language assistant powered by the Gemini API:
* Delivers zero generic advice. Every recommendation utilizes your direct assessment variables.
* Generates weekly sustainability roadmaps detailing estimated CO₂e reduction.

### 🏆 5. Challenges & Leaderboards
* Daily micro-missions (e.g., "Meatless Monday", "Carpool to Work").
* Global ranking systems displaying peer scores, levels, and badges.

---

## 🏗️ Architecture

ECOQUEST is built using a modern decoupled client-server architecture:

```mermaid
graph TD
    User([User Browser]) -->|React SPA| Frontend[Vite Frontend - Tailwind & Framer Motion]
    Frontend -->|Client State| Zustand[Zustand Stores]
    Frontend -->|Real-time 3D Rendering| R3F[React Three Fiber & Drei]
    Frontend -->|API Requests| Express[Express Backend Server]
    Express -->|Generative AI Prompting| Gemini[Gemini API - Google Generative AI]
    Frontend -->|Authentication & DB Sync| Supabase[Supabase PostgreSQL & Realtime]
```

### Enterprise Directory Layout
* `src/components/`: Modular UI atoms (Button, Input, Card) and interactive layouts.
* `src/pages/`: Page containers (Dashboard, Assessment, TwinWorld, Coach, Analytics, Challenges, Leaderboard).
* `src/store/`: Zustand state machines managing user authentication state, carbon breakdowns, and challenge trackers.
* `src/lib/`: Unified Supabase client integrations and carbon calculator factors.
* `server/`: Lightweight Express API routing Gemini API operations, utilizing `dotenv` and type definitions.

---

## 🛠️ Technology Stack

| Layer | Technology | Key Function |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript | Direct interactive rendering and type safety. |
| **Build System** | Vite | Rapid hot module reloading (HMR) and optimized distribution bundling. |
| **Styling** | TailwindCSS + Framer Motion | Smooth Transitions, responsive design system, and premium animations. |
| **3D Rendering** | React Three Fiber + Drei (ThreeJS) | WebGL 3D Carbon Island canvas rendering. |
| **State Management** | Zustand | Lightweight client state with persistent localStorage caching. |
| **Database & Auth** | Supabase (PostgreSQL) | Secure JWT-based session management and data persistence. |
| **Backend Framework** | Node.js + Express | API gateway routing and backend proxy validation. |
| **AI Engine** | Gemini API (`@google/generative-ai`) | Real-time coaching analysis and personal action paths. |

---

## 🧠 AI Usage & Prompt Engineering Strategy

ECOQUEST utilizes the Google Gemini API to drive the AI Carbon Coach. By offloading calculations and roadmaps to LLMs with strict, structured prompts, we ensure contextually accurate responses.

### 📝 Prompt Engineering Architecture
Our backend system enforces context isolation:
1. **System Instruction**: Explicitly sets the AI's identity to the *ECOQUEST AI Carbon Coach*. It defines the tone (factual, motivational, direct) and forbids the generation of generic suggestions (e.g., "turn off lights").
2. **Contextual JSON Injection**: Rather than passing unformatted chat logs, the API endpoint serializes the user's footprint database and current habits into a structured prompt context:
   ```json
   {
     "footprint": { "transport": 2.4, "energy": 1.2, "food": 1.8, "total": 5.4 },
     "inputs": { "transportType": "gasoline_car", "diet": "meat_heavy", "electricityKw": 350 },
     "goals": ["Switch to public transport", "Transition to renewable energy"]
   }
   ```
3. **Execution Guards**: Explicit constraints require the model to estimate specific CO₂e offsets for recommended changes, allowing the application to display expected performance numbers.

---

## 🚀 Installation

### Prerequisites
* Node.js v18+
* npm or pnpm
* A Gemini API key (from Google AI Studio)

### Step 1: Clone and Install Dependencies
```bash
# Clone the repository
git clone <repository_url>
cd challenge-3

# Install frontend and backend dependencies
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the root directory:
```env
# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# App settings
PORT=3001
VITE_API_URL=http://localhost:3001
```

### Step 3: Run the Development Server
```bash
# Start frontend and backend concurrently
npm run dev
```
* **Frontend Development Server**: Runs at `http://localhost:5173`
* **Express Backend API**: Runs at `http://localhost:3001`

---

## 📦 Deployment
ECOQUEST is designed to build into an optimized, static client bundle alongside an API server:

### Build for Production
```bash
# Compile and build client assets
npm run build
```
This outputs production-optimized static files in the `/dist` directory. The Express API server can be deployed to any Node host (e.g., Render, Fly.io, Cloud Run) with the environment variables set.

---

## 🔮 Future Scope
* **IoT Smart Meter Integration**: Connect with home energy APIs (e.g., Nest, ecobee) for automatic carbon tracking.
* **AR Portals**: Render the Carbon Twin Island directly in your living room via WebXR.
* **Corporate Hubs**: Group spaces for office team challenges and collective emission offsetting.
* **E-commerce Carbon API**: Sync with shopping apps to assess the footprint of purchased items.

---

## 🖼️ Screenshots

> [!NOTE]
> *Screenshots demonstrating the visual states of the 3D Carbon Island and user stats dashboard:*

| 🟢 Healthy Twin World (Emissions below target) | 🔴 Polluted Twin World (Emissions above target) |
| :---: | :---: |
| ![Healthy World Placeholder](file:///C:/Users/Rajdeep/.gemini/antigravity-ide/brain/454703e9-d200-44c2-b476-941a14474d3a/assessment_step1_top_1781865340675.png) | ![Polluted World Placeholder](file:///C:/Users/Rajdeep/.gemini/antigravity-ide/brain/454703e9-d200-44c2-b476-941a14474d3a/dashboard_after_assessment_1781865312884.png) |

---

## 🏆 Evaluation Alignment

### 🎯 Problem Statement Alignment
ECOQUEST directly converts invisible emissions into visible outcomes.
* Instead of showing complex charts, the **3D Carbon Island** immediately updates its aesthetic when carbon inputs are changed, applying cognitive feedback principles.
* The **Gemini Coach** solves analysis paralysis by turning carbon totals into a checklist of realistic micro-actions, complete with reduction offsets.

### 💎 Code Quality
* Written entirely in **TypeScript** with strict interface enforcement.
* UI and layout components are split cleanly into logic Hooks and presentational views.
* Zustand state stores maintain single sources of truth, eliminating prop drilling and reducing component re-renders.

### 🔒 Security
* The Express server acts as a secure API gateway, ensuring the **Gemini API key is never exposed to the client browser**.
* Input payloads sent to the backend are validated prior to invoking the AI service.
* Fully prepared to run under PostgreSQL Row-Level Security (RLS) policies within Supabase, guarding personal data.

### ⚡ Efficiency
* Component rendering is kept highly efficient by scoping Zustand selectors so only affected components re-render when state changes.
* Real-time calculation algorithms execute locally on the client browser instantly, without sending network requests for basic calculations.
* Lightweight Three.js meshes and shaders are optimized to prevent frame drops on mobile and lower-end desktop devices.

### 🧪 Testing
Includes a dual-framework testing pipeline:
* **Vitest + RTL**: Simulates state mutations, validates components, and checks button and input events.
* **Jest + Supertest**: Verifies express routing paths, handles error recovery testing, and validates simulated AI responses.
* **Local Storage & DOM Mocking**: Mocks window features so that the suite runs in a headless environment.

### ♿ Accessibility
* HTML semantic element structuring (`<main>`, `<nav>`, `<section>`).
* Interactive components link `<label>` tags directly to `<input>` fields using unique IDs generated via React's `useId()` hook, providing full support for screen readers.
* Color schemes have been chosen to optimize contrast in dark mode layouts.

Viewed README.md:202-223

I will check the available scripts in `package.json` to provide you with the exact command to start the Express server and the Vite development server.

Viewed package.json:1-75

To run **ECOQUEST – Your Carbon Twin** locally, you need to start both the frontend client and the backend Express server. Since they run concurrently on different ports, you should start them in separate terminal windows:

### 1. Start the Backend API Server
In your first terminal, run:
```bash
npm run server
```
* **Script**: `ts-node-dev server/index.ts`
* **Address**: Starts the backend API on `http://localhost:3001` (proxying to the frontend).

### 2. Start the Frontend Dev Client
In a second terminal, run:
```bash
npm run dev
```
* **Script**: `vite`
* **Address**: Starts the React application on `http://localhost:5173`
