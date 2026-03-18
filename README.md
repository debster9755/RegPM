# RegPM: Regulatory Project Manager (AI-Powered)

> An enterprise-grade, AI-driven compliance-to-delivery bridge built for Project Managers, Data Governance Leads, and Compliance Officers in highly regulated industries.

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2015-black?logo=next.js)](https://nextjs.org/)
[![Powered by Claude](https://img.shields.io/badge/Powered%20by-Claude%20API-blueviolet?logo=anthropic)](https://www.anthropic.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## The Problem

Project Managers in **Defense manufacturing** and **iGaming** operate at the collision point of two opposing forces:

- **Rapid delivery speed** demanded by business stakeholders
- **Strict regulatory obligations** imposed by compliance frameworks (ISO 27001, MGA, AML, GDPR)

Traditional PM tools track tasks, but they don't track **regulatory exposure**. Misinterpreting a compliance mandate or losing track of an audit trail across a globally distributed team can lead to massive fines, security breaches, or license revocation.

## The Solution

**RegPM** automates the translation of dense legal and compliance text into actionable Agile workflows, and standardizes global team communication into audit-ready English logs — all powered by the Anthropic Claude API.

---

## Core Features

### 1. Regulation-to-Requirement Translator

Paste complex compliance frameworks (ISO 27001 access control clauses, MGA suspicious transaction mandates, etc.) and the AI instantly generates structured, Jira-ready output:

| Output Section | Description |
|----------------|-------------|
| **User Story** | Agile-formatted story: "As a [role], I want [capability] so that [benefit]" |
| **Acceptance Criteria** | 4-8 specific, testable bullet points directly traceable to the regulation |
| **Compliance Risk Flag** | Consequences of non-compliance with severity rating (LOW / MEDIUM / HIGH / CRITICAL) |

**Key capabilities:**
- Accepts input up to **5,000 words** with live word count
- One-click **Copy Markdown** and **Export JSON** for Jira/Confluence integration
- Quick-fill demo buttons pre-loaded with real-world regulatory samples
- All outputs labeled as "AI-Generated Draft — Requires Human Review"

### 2. Multi-Lingual Global Collaboration Space

For globally distributed teams (Riga, Malta, Paris, and beyond). Team members type project updates in their **native language**, and the AI standardizes the output into professional business English.

- Auto-detects source language (Latvian, French, Spanish, and 50+ others)
- Maintains full message history with original + translated pairs
- Every translation is timestamped for audit compliance
- Quick-fill demo buttons for Latvian, French, and Spanish test inputs

### 3. Automated Audit Trail Generator

Every action in RegPM is automatically logged into a compliance-ready audit trail:

- **Summary metrics:** Total actions, regulations processed, translations completed
- **Activity timeline:** Chronological log with type badges and risk-level indicators
- **One-click JSON export:** Download the full audit trail for external auditors

---

## Target Industry Use Cases

| Industry | Use Case |
|----------|----------|
| **Defense & Aerospace** | Translating NATO/ISO 27001 information security protocols into ERP/CRM development tickets while ensuring "One Tool" governance policies are met |
| **iGaming & Online Casinos** | Converting MGA/UKGC Anti-Money Laundering (AML) and Responsible Gaming mandates into SQL/ETL documentation requirements for BI Data Analysts |
| **FinTech & Banking** | Parsing PCI-DSS and PSD2 regulations into acceptance criteria for payment processing teams |
| **Healthcare & Pharma** | Translating HIPAA/GDPR data protection mandates into actionable engineering requirements |

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | **Next.js 15** (App Router) | Server components, API routes, SSR |
| Language | **TypeScript** | Enterprise-grade type safety |
| Styling | **Tailwind CSS 3.4** | Utility-first with custom dark theme |
| UI Components | **shadcn/ui** (Radix primitives) | Accessible buttons, cards, badges, tabs |
| Animation | **Framer Motion** | Tab transitions, card reveals, skeleton loading |
| AI Engine | **Anthropic Claude API** | Regulatory text analysis and translation |
| Icons | **Lucide React** | Consistent, tree-shakeable icon set |
| Markdown | **react-markdown** + **remark-gfm** | Rich output rendering with GFM support |
| Deployment | **Vercel** | Zero-config hosting with instant public URL |

---

## Architecture

```
                    +-----------------------+
                    |   Next.js Frontend    |
                    |   (App Router)        |
                    +-----------+-----------+
                                |
                    +-----------+-----------+
                    |        Tabs           |
                    |                       |
              +-----+-----+  +------+------+  +------+------+
              | Translator |  | Collab Chat |  | Audit Trail |
              +-----+------+  +------+------+  +------+------+
                    |                |                |
                    v                v                |
           +-------+--------+  +----+--------+       |
           | POST           |  | POST        |       |
           | /api/translate |  | /api/chat   |       |
           +-------+--------+  +----+--------+       |
                    |                |                |
                    v                v                |
              +-----+----------------+-----+         |
              |    Anthropic Claude API    |         |
              |    (claude-sonnet-4)       |         |
              +----------------------------+         |
                                                     |
              +----------------------------+         |
              |    Session State           +---------+
              |    (useAuditLog hook)      |
              +----------------------------+
```

### Directory Structure

```
regpm/
├── app/
│   ├── layout.tsx                 # Root layout — dark theme, metadata, fonts
│   ├── page.tsx                   # Main dashboard — tabbed interface
│   ├── globals.css                # Tailwind directives + custom CSS variables
│   └── api/
│       ├── translate/route.ts     # POST: Regulation text -> structured requirements
│       └── chat/route.ts          # POST: Multilingual text -> English translation
├── components/
│   ├── translator.tsx             # Split-pane: input textarea + markdown output
│   ├── collab-chat.tsx            # Chat interface with message bubbles
│   ├── audit-trail.tsx            # Timeline + metrics cards + JSON export
│   └── ui/
│       ├── button.tsx             # shadcn/ui Button with custom variants
│       ├── card.tsx               # shadcn/ui Card with dark theme
│       └── badge.tsx              # shadcn/ui Badge (risk levels, categories)
├── hooks/
│   └── use-audit-log.ts           # React hook — session-based audit trail state
├── lib/
│   ├── prompts.ts                 # System prompts for Claude API calls
│   ├── mock-data.ts               # Pre-loaded demo data (ISO 27001, MGA, multilingual)
│   └── utils.ts                   # cn() utility for Tailwind class merging
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── postcss.config.js
└── .env.local.example             # Template for environment variables
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.17 or later ([download](https://nodejs.org/))
- **npm** (bundled with Node.js)
- **Anthropic API key** from [console.anthropic.com](https://console.anthropic.com/)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/RegPM.git
cd RegPM

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.local.example .env.local
# Edit .env.local and add your Anthropic API key:
#   ANTHROPIC_API_KEY=sk-ant-api03-...

# 4. Start the development server
npm run dev

# 5. Open in browser
#    http://localhost:3000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run start` | Start production server locally |
| `npm run lint` | Run ESLint checks |

---

## Deployment (Vercel)

### First-Time Setup

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: RegPM MVP"
   gh repo create RegPM --public --push --source=.
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click **"Import"** next to your `RegPM` repository
   - Framework Preset auto-detects **Next.js** (leave as-is)

3. **Add Environment Variable:**
   - Expand **"Environment Variables"**
   - Add: `ANTHROPIC_API_KEY` = `sk-ant-api03-...your-key...`

4. **Click "Deploy"** — Vercel builds and assigns a public URL

### Subsequent Deployments

Vercel auto-deploys on every push to `main`:

```bash
git add .
git commit -m "Your change description"
git push
```

### Environment Variable Security

| Location | Purpose | Visible publicly? |
|----------|---------|-------------------|
| `.env.local` | Local development only | No (in `.gitignore`) |
| **Vercel Dashboard > Settings > Environment Variables** | Production deployment | No (server-side only) |
| GitHub repo code | **NEVER put keys here** | Yes (public repo) |

---

## Demo Workflow

### Workflow 1: Translate a Regulation into Jira Tickets

```
Step 1  →  Open the "Translator" tab (default)
Step 2  →  Click "ISO 27001" quick-fill button (or paste your own text)
Step 3  →  Click "Generate Requirements"
Step 4  →  Review the structured output:
             • User Story (Agile-formatted)
             • Acceptance Criteria (testable bullet points)
             • Compliance Risk Flag (severity + consequences)
Step 5  →  Click "Copy" to copy Markdown → paste into Jira/Confluence
Step 6  →  Or click "Export" to download as JSON
```

### Workflow 2: Standardize Multilingual Team Communication

```
Step 1  →  Switch to the "Collab" tab
Step 2  →  Click a quick-fill button (Latvian, French, or Spanish)
           or type a message in any language
Step 3  →  View the original message + English standardized translation
Step 4  →  Repeat for multiple team members — builds a unified English log
```

### Workflow 3: Export Audit Trail for Compliance

```
Step 1  →  Use the Translator and Collab features (entries auto-log)
Step 2  →  Switch to the "Audit Trail" tab
Step 3  →  Review metrics: total actions, regulations processed, translations
Step 4  →  Click "Export Audit Trail (JSON)" to download
Step 5  →  Hand the JSON file to your compliance officer or external auditor
```

---

## Pre-Loaded Mock Data

Quick-fill buttons are included so recruiters and evaluators can test the app instantly without needing domain expertise:

| Button | Source | Context |
|--------|--------|---------|
| **ISO 27001 Access Control** | ISO 27001:2022 Clause 9.2.3 | Defense — user registration, privileged access, 90-day review cycles |
| **MGA AML Mandate** | MGA Section 4.1 | iGaming — transaction monitoring, SAR generation, 5-year data retention |
| **Latvian** | Riga engineering team | Database migration update with CRM API verification |
| **French** | Destinus Ops (Paris) | Access control compliance report with server log issue |
| **Spanish** | Evolution Studio Ops | Game interface latency issue requiring AWS Athena investigation |

---

## MVP Acceptance Criteria

| # | Criterion | Status |
|---|-----------|--------|
| 1 | System accepts text input up to 5,000 words | Implemented |
| 2 | AI outputs structured Markdown: User Story + Acceptance Criteria + Compliance Risk | Implemented |
| 3 | Chat translates French, Latvian, Spanish inputs into professional English | Implemented |
| 4 | Audit trail logs all interactions with timestamps | Implemented |
| 5 | Export audit trail as JSON with one click | Implemented |
| 6 | Quick-fill buttons with 5 mock datasets functional | Implemented |
| 7 | Dark mode enterprise UI with responsive layout | Implemented |
| 8 | Deployable to Vercel with public URL | Implemented |

---

## Risks & Mitigations

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Data Privacy:** Sensitive regulatory data sent to LLM | High | Anthropic Enterprise API with zero-data-retention; API key server-side only; no data persisted |
| **Hallucination:** AI misinterpreting legal regulation | High | All output labeled "AI-Generated Draft — Requires Human Review"; HITL sign-off required |
| **API Latency:** Claude response > 3 seconds | Medium | Skeleton loading states; timeout error handling; user feedback during processing |
| **Token Limits:** 5,000-word input exceeds context | Low | Claude supports 200K tokens; 5,000 words = ~6,500 tokens — well within limits |

---

## Product Roadmap

| Phase | Milestone | Description |
|-------|-----------|-------------|
| **Phase 1 (MVP)** | Current | Regulation translator, multilingual chat, audit trail export |
| **Phase 2** | Integration | Jira/Confluence API integration, compliance deadline calendar |
| **Phase 3** | Intelligence | Automated repository scanning to flag non-compliant code or data structures |
| **Phase 4** | Enterprise | Role-based access, SSO integration, persistent audit database |

---

## Design System

**Theme:** "Trusted Authority meets Modern Tech" — dark mode command center aesthetic.

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0A0A0F` | Page background |
| Surface | `#12121A` | Cards, panels |
| Primary | `#3B82F6` | CTAs, active states |
| Accent | `#10B981` | Success, compliance pass |
| Warning | `#F59E0B` | Risk flags, caution |
| Danger | `#EF4444` | Critical failures |

**Typography:** Inter (headings + body), JetBrains Mono (code output)

**Animations:** Framer Motion — tab slide transitions (200ms), card fade-up reveals (300ms), button press scale (0.98), skeleton pulse loading states.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## Acknowledgments

- [Anthropic Claude API](https://www.anthropic.com/) — AI engine powering regulatory analysis and translation
- [Next.js](https://nextjs.org/) — React framework for production
- [shadcn/ui](https://ui.shadcn.com/) — Accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
- [Framer Motion](https://www.framer.com/motion/) — Animation library
- [Lucide](https://lucide.dev/) — Icon set

---

<p align="center">
  Built to demonstrate domain expertise at the intersection of <strong>Defense</strong> and <strong>iGaming</strong> compliance.
</p>
