# AdLab - Product Requirements Document

## Overview

AdLab is a web application that generates Facebook ad creatives (images + copy) from a brand name, product page URL, and product image. It uses AI to research the brand and product, apply consumer psychology and copywriting best practices, then generate professional advertising assets.

**Owner:** Neil Stephenson  
**Version:** 0.1.0 (Phase 1)  
**Status:** Draft  

---

## Vision

A tool that transforms the ad creative process from hours of manual work to minutes of AI-assisted generation. Input a product, get back ready-to-use Facebook ad creatives with compelling visuals and copy.

**Future State (not Phase 1):** Direct push to Facebook Ads Manager via Marketing API, saved campaigns, user accounts, SaaS model.

---

## Users

**Primary User:** Neil Stephenson (internal tool)  
**Secondary Use:** Showcase on YouTube, potential Prospana client demos  
**Future:** SaaS customers (not Phase 1)

---

## Core Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ INPUT                                                        │
│ • Brand name (text)                                         │
│ • Product page URL                                          │
│ • Product image (upload)                                    │
│ • Number of variations (1-10, default 3)                    │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ RESEARCH PHASE                                               │
│ • Scrape product page (Firecrawl)                           │
│ • Extract: product name, price, features, benefits          │
│ • Scrape brand website (Firecrawl branding format)          │
│ • Extract: colors, fonts, logo, brand personality           │
│ • AI analysis: target audience, pain points, desires        │
│ • Generate "angles" (unique selling propositions)           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ GENERATION PHASE                                             │
│ • For each variation:                                        │
│   - Select angle                                            │
│   - Generate image prompt (incorporating brand style)        │
│   - Generate ad image (Nano Banana Pro / FLUX)              │
│   - Generate copy: headline, primary text, description      │
│   - Generate CTA recommendation                              │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ OUTPUT                                                       │
│ • Ad preview cards (image + copy combined)                  │
│ • Download individual images                                 │
│ • Copy text for each variation                              │
│ • Research summary (for transparency)                       │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Framework | Next.js 14+ (App Router) | Best practices, Vercel-native |
| Language | TypeScript | Type safety, better DX |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI development |
| State | React hooks + Server Actions | Simple, no extra deps |
| Scraping | Firecrawl API | Neil has API key, LLM-ready output |
| Image Gen | fal.ai (FLUX) + Nano Banana Pro | Multiple model options |
| AI/LLM | Anthropic Claude (via API) | Research & copy generation |
| Hosting | Vercel | Neil's preference, easy deploy |
| Storage | Vercel Blob (images) | Simple, integrated |

---

## Environment Variables

```bash
# Required - already configured in .env.local
FIRECRAWL_API_KEY=fc-xxxxx
FAL_KEY=xxxxx:xxxxx
GOOGLE_AI_API_KEY=AIzaxxxxx  # For Nano Banana Pro
ANTHROPIC_API_KEY=sk-ant-xxxxx  # For Claude
```

---

## Project Structure

```
adlab/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home / input form
│   ├── generate/
│   │   └── page.tsx         # Generation flow + results
│   ├── api/
│   │   ├── research/
│   │   │   └── route.ts     # Scraping + analysis endpoint
│   │   ├── generate-image/
│   │   │   └── route.ts     # Image generation endpoint
│   │   └── generate-copy/
│   │       └── route.ts     # Copy generation endpoint
│   └── globals.css
├── components/
│   ├── ui/                  # shadcn components
│   ├── InputForm.tsx        # Main input form
│   ├── AdPreview.tsx        # Single ad preview card
│   ├── AdGallery.tsx        # Grid of previews
│   ├── ResearchSummary.tsx  # Collapsible research display
│   └── ImageUpload.tsx      # Product image uploader
├── lib/
│   ├── firecrawl.ts         # Firecrawl client
│   ├── fal.ts               # fal.ai client
│   ├── nanoBanana.ts        # Nano Banana Pro client
│   ├── claude.ts            # Anthropic client
│   ├── prompts/
│   │   ├── research.ts      # Research analysis prompts
│   │   ├── angles.ts        # Angle generation prompts
│   │   ├── imagePrompt.ts   # Image prompt generation
│   │   └── adCopy.ts        # Ad copy generation
│   └── types.ts             # Shared TypeScript types
├── public/
├── .env.local               # API keys (not committed)
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

---

## Phases

### Phase 1: Foundation
**Goal:** Project setup, basic UI shell, environment configured  
**Acceptance Criteria:**
- [ ] `npm run dev` starts without errors
- [ ] Home page renders with placeholder form
- [ ] All environment variables load correctly
- [ ] Tailwind + shadcn/ui working
- [ ] Vercel deployment succeeds (empty shell)

**Estimated time:** 10-15 minutes

---

### Phase 2: Input Form
**Goal:** Complete input form with validation  
**Acceptance Criteria:**
- [ ] Brand name text input (required, min 2 chars)
- [ ] Product URL input (required, valid URL format)
- [ ] Image upload (required, accepts jpg/png/webp, max 5MB)
- [ ] Variation count selector (1-10, default 3)
- [ ] Form validates before submission
- [ ] Submit button disabled until valid
- [ ] Image preview shown after upload

**Dependencies:** Phase 1  
**Estimated time:** 15-20 minutes

---

### Phase 3: Research Pipeline
**Goal:** Scrape and analyze product + brand  
**Acceptance Criteria:**
- [ ] `/api/research` endpoint accepts POST with brandName, productUrl
- [ ] Firecrawl scrapes product page, returns markdown + structured data
- [ ] Firecrawl scrapes brand homepage with `branding` format
- [ ] Claude analyzes scraped content and returns:
  - Product: name, price, features (array), benefits (array)
  - Brand: colors, personality, target audience
  - Angles: 3-5 unique selling propositions
- [ ] Response time < 30 seconds
- [ ] Errors handled gracefully with user-friendly messages

**Dependencies:** Phase 2  
**Estimated time:** 20-30 minutes

---

### Phase 4: Image Generation
**Goal:** Generate ad images from prompts  
**Acceptance Criteria:**
- [ ] `/api/generate-image` endpoint accepts POST with:
  - productImage (base64 or URL)
  - angle (string)
  - brandColors (array)
  - style (string)
- [ ] Generates image prompt incorporating:
  - Product image as reference
  - Brand colors and style
  - Selected angle/USP
  - Facebook ad best practices (1:1 or 4:5 ratio)
- [ ] Calls Nano Banana Pro (or FLUX as fallback)
- [ ] Returns generated image URL
- [ ] Response time < 60 seconds
- [ ] Handles API failures with retry (max 2)

**Dependencies:** Phase 3  
**Estimated time:** 20-30 minutes

---

### Phase 5: Copy Generation
**Goal:** Generate ad copy for each variation  
**Acceptance Criteria:**
- [ ] `/api/generate-copy` endpoint accepts POST with:
  - researchData (from Phase 3)
  - angle (string)
  - variationIndex (number)
- [ ] Returns structured copy:
  - headline (max 40 chars)
  - primaryText (max 125 chars for display, full version too)
  - description (max 30 chars)
  - cta (from: Shop Now, Learn More, Sign Up, Get Offer)
- [ ] Copy follows Facebook ad best practices
- [ ] Uses consumer psychology (urgency, social proof, benefits > features)
- [ ] Each variation has distinct angle/approach

**Dependencies:** Phase 3  
**Estimated time:** 15-20 minutes

---

### Phase 6: Preview & Output
**Goal:** Display generated ads, enable downloads  
**Acceptance Criteria:**
- [ ] AdPreview component shows:
  - Generated image (1:1 ratio display)
  - Headline overlay or below
  - Primary text
  - Description
  - CTA button (visual only)
- [ ] AdGallery displays all variations in grid
- [ ] "Download Image" button for each variation
- [ ] "Copy Text" button copies all copy to clipboard
- [ ] ResearchSummary shows collapsible analysis data
- [ ] Loading states during generation
- [ ] Mobile responsive (stacked on small screens)

**Dependencies:** Phase 4, Phase 5  
**Estimated time:** 20-30 minutes

---

### Phase 7: Polish & Error Handling
**Goal:** Production-ready UX  
**Acceptance Criteria:**
- [ ] Global error boundary
- [ ] Toast notifications for success/error
- [ ] Retry buttons on failures
- [ ] Progress indicator during generation
- [ ] Empty states for no results
- [ ] Favicon and meta tags
- [ ] OG image for sharing
- [ ] Basic analytics (Vercel Analytics)

**Dependencies:** Phase 6  
**Estimated time:** 15-20 minutes

---

## Facebook Ad Specifications

**Image Requirements:**
- Recommended: 1080 x 1080 px (1:1) or 1080 x 1350 px (4:5)
- Minimum: 600 x 600 px
- Max file size: 30MB
- Formats: JPG, PNG

**Copy Limits:**
- Headline: 40 characters (recommended)
- Primary text: 125 characters visible (up to 3 paragraphs)
- Description: 30 characters (recommended)
- Text on image: < 20% of image area (not enforced but affects delivery)

---

## Copy Best Practices (for prompts)

- Lead with benefits, not features
- Use power words: "Free", "New", "Instant", "Proven"
- Create urgency without being spammy
- Speak to one person, not a crowd
- Include social proof where possible
- Match copy tone to brand personality
- Short sentences, easy to scan
- Strong CTA that creates curiosity

---

## Boundaries

### DO NOT CHANGE (once built):
- API route signatures
- Environment variable names
- Type definitions in `lib/types.ts`

### NOT IN PHASE 1:
- User authentication
- Saved campaigns / history
- Facebook Marketing API integration
- Batch processing
- A/B testing features
- Payment / billing

### NEVER:
- Commit API keys or `.env.local`
- Store user data without consent
- Make external API calls without error handling
- Leave console.log statements in production

---

## Commands

```bash
# Development
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check

# Deployment
vercel               # Deploy to preview
vercel --prod        # Deploy to production
```

---

## Testing Checklist (Manual - Phase 1)

- [ ] Can enter brand name, product URL, upload image
- [ ] Generation completes without errors
- [ ] At least 3 variations generated
- [ ] Images display correctly
- [ ] Copy is readable and makes sense
- [ ] Download works
- [ ] Mobile view is usable

---

## Open Questions (to resolve during dev)

1. Should we cache research results for same brand/product?
2. Image model preference: Nano Banana Pro vs FLUX for different styles?
3. Do we need rate limiting on API routes?

---

## Success Criteria

Phase 1 is complete when:
1. Live on Vercel at a working URL
2. Can input brand + product + image
3. Generates 3+ ad variations with images and copy
4. Can download images and copy text
5. Neil can demo it on YouTube without embarrassment

---

*Last updated: 2026-01-29*
