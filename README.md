# DevPortfolio AI — Build While You Code

DevPortfolio AI is an AI-powered developer portfolio generator that analyzes your GitHub repositories to extract skills, generate project summaries, and visualize your activity.

## Getting Started

### 1. Prerequisites
- Node.js (v18 or later)
- PostgreSQL database
- GitHub OAuth App (Client ID and Secret)
- Google Gemini API Key

### 2. Setup Environment
Copy `.env.local.example` to `.env.local` and fill in your credentials.

```bash
cp .env.local.example .env.local
```

To generate a `NEXTAUTH_SECRET`, run:
```bash
openssl rand -base64 32
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Database Migration
```bash
npx prisma migrate dev --name init
```

### 5. Run Locally
```bash
npm run dev
```

## Core Features
- **GitHub Authentication**: Secure sign-in via GitHub.
- **Onboarding Flow**: Easily select which repositories to showcase.
- **AI-Powered Summaries**: Google Gemini analyzes your code to write professional summaries.
- **Skill Extraction**: Automatically identifies tech stacks and expertise.
- **Visualizations**: Interactive charts for commit activity and language usage using Recharts.
- **Webhook Filtering**: Intelligent event processing for selected repositories only.
