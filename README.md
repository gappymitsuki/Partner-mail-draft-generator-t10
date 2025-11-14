# Gappy - Email Helper Tool

Internal tool for generating high-quality partner email drafts in Japanese and English.

## Overview

The Email Helper is an internal web tool that helps the Gappy team quickly generate professional outreach and follow-up emails to:

- Hotels
- DMOs (Destination Marketing Organizations)
- Tourist Information Centers
- Activity Providers
- Other partners

Emails can be generated in both **Japanese** and **English** with appropriate business tone and structure.

## Features

- ✅ **Template-based email generation** with variable replacement
- ✅ **Multiple partner types** and email purposes
- ✅ **Bilingual support** (Japanese & English)
- ✅ **Tone selection** (Formal / Friendly)
- ✅ **Live preview** - see changes as you type
- ✅ **One-click copy** to clipboard
- ✅ **Type-safe TypeScript** implementation
- ✅ **Extensible architecture** - easy to add new templates

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **UI Components:** Custom component library (`@gappy/ui`)
- **Node:** 20+

## Project Structure

```
Partner-mail-draft-generator-t10/
├── apps/
│   └── admin/
│       ├── app/
│       │   ├── email-helper/
│       │   │   ├── page.tsx              # Main Email Helper UI
│       │   │   ├── types.ts              # Domain types & enums
│       │   │   ├── templates.ts          # Email template registry
│       │   │   └── template-engine.ts    # Template resolution & rendering logic
│       │   ├── layout.tsx
│       │   ├── page.tsx                  # Admin home page
│       │   └── globals.css
│       ├── package.json
│       ├── tsconfig.json
│       ├── tailwind.config.ts
│       └── next.config.js
├── packages/
│   └── ui/
│       └── src/
│           ├── button.tsx
│           ├── card.tsx
│           ├── input.tsx
│           ├── label.tsx
│           ├── select.tsx
│           └── textarea.tsx
└── package.json
```

## How to Run

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The admin app will start on `http://localhost:3001`

### 3. Access Email Helper

Open your browser and navigate to:

```
http://localhost:3001/email-helper
```

## Usage

### Step 1: Select Settings

1. **Partner Type**: Choose the type of partner (Hotel, DMO, Info Center, Activity Provider, Other)
2. **Email Purpose**: Select what the email is for (Initial Outreach, Follow-up, PoC Proposal, etc.)
3. **Language**: Choose Japanese (日本語) or English
4. **Tone**: Select Formal or Friendly

### Step 2: Fill in Variables

Fill in the relevant fields:

- **Partner Name**: Organization name (e.g., "Shibuya Station Hotel")
- **Contact Name**: Person's name (e.g., "田中様", "Ms. Tanaka")
- **Sender Name**: Your name (defaults to "浅野充輝")
- **Meeting Context**: Where/how you met (optional)
- **PoC Name**: Name of the proof-of-concept project (optional)
- **Value Proposition**: The benefit you're offering (optional)
- **Next Action**: Call-to-action (optional)
- **Custom Note**: Any additional message (optional)

### Step 3: Copy Email

- The preview updates automatically as you type
- Click **"Copy Subject"** to copy just the subject line
- Click **"Copy Body"** to copy just the email body
- Click **"Copy Complete Email"** to copy subject + body together

## Example Usage

### Example 1: Hotel Initial Outreach (Japanese)

**Settings:**
- Partner Type: Hotel
- Purpose: Initial Outreach
- Language: Japanese
- Tone: Formal

**Variables:**
```
Partner Name: 渋谷ステーションホテル
Contact Name: 田中様
Sender Name: 浅野充輝
Meeting Context: 先日のGRICカンファレンスでのご挨拶
Value Proposition: チェックイン前後の『1〜2時間の空き時間』に、ホテル発の体験消費を生み出す仕組み
Next Action: 来週以降で30分ほどオンラインにて詳細をご説明させてください
```

**Generated Email:**

Subject: `【Gappy】渋谷ステーションホテル様 ご提案：チェックイン前後の空き時間活用について`

Body:
```
田中様

いつもお世話になっております。
株式会社Gappyの浅野充輝と申します。

先日のGRICカンファレンスでのご挨拶

この度、渋谷ステーションホテル様にてご宿泊されるお客様向けに、チェックイン前後の「スキマ時間」を有効活用いただける仕組みをご提案させていただきたく、ご連絡いたしました。

Gappyは、訪日観光客が持つ「1〜3時間の空き時間」に特化したAI活用プラットフォームです。チェックイン前後の『1〜2時間の空き時間』に、ホテル発の体験消費を生み出す仕組み

ご興味をお持ちいただけましたら、来週以降で30分ほどオンラインにて詳細をご説明させてください

何卒よろしくお願いいたします。

---
浅野充輝
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp
```

### Example 2: DMO PoC Proposal (Japanese)

**Settings:**
- Partner Type: DMO
- Purpose: PoC Proposal
- Language: Japanese
- Tone: Formal

**Variables:**
```
Partner Name: 渋谷区観光協会
Contact Name: 佐藤様
Sender Name: 浅野充輝
Meeting Context: 先月のオンラインミーティング
PoC Name: Gappyを活用した渋谷周辺のスキマ時間DX PoC
Value Proposition: 訪日観光客の滞在時間を延ばし、地域の隠れた魅力を発掘・発信することで、新たな観光消費を創出
Next Action: 来週中にオンラインにて詳細をご説明させていただけますでしょうか
```

### Example 3: Hotel Follow-up (English, Friendly)

**Settings:**
- Partner Type: Hotel
- Purpose: Follow-up
- Language: English
- Tone: Friendly

**Variables:**
```
Partner Name: Shibuya Station Hotel
Contact Name: Ms. Tanaka
Sender Name: Mitsuki Asano
Meeting Context: We spoke at the GRIC conference last week
Value Proposition: Our platform helps your guests make the most of their gap time before check-in or after check-out, creating new experience opportunities
Next Action: Would you be available for a 30-minute call next week to discuss further?
```

**Generated Email:**

Subject: `Following up: Gappy x Shibuya Station Hotel Partnership`

Body:
```
Hi Ms. Tanaka,

I hope you're doing well!

We spoke at the GRIC conference last week

I wanted to follow up on our recent conversation about enhancing the guest experience at Shibuya Station Hotel during gap time periods.

Our platform helps your guests make the most of their gap time before check-in or after check-out, creating new experience opportunities

Would you be available for a 30-minute call next week to discuss further?

Looking forward to hearing from you!

Best,

Mitsuki Asano
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp
```

## Adding New Templates

Templates are defined in `apps/admin/app/email-helper/templates.ts`.

To add a new template:

1. Add a new `EmailTemplate` object to the `emailTemplates` array:

```typescript
{
  id: "unique-template-id",
  partnerType: "HOTEL", // or other type
  purpose: "INITIAL_OUTREACH", // or other purpose
  language: "JA", // or "EN"
  tone: "FORMAL", // or "FRIENDLY"
  subjectTemplate: "Your subject with {{variables}}",
  bodyTemplate: `Your email body with {{variables}}

Multiple lines are supported.

{{customNote}}
`,
  description: "Description of when to use this template",
}
```

2. Use `{{variableName}}` syntax for dynamic content

Available variables:
- `{{partnerName}}`
- `{{contactName}}`
- `{{senderName}}`
- `{{meetingContext}}`
- `{{pocName}}`
- `{{valueProposition}}`
- `{{nextAction}}`
- `{{customNote}}`

## Architecture

### Template Engine

The template engine (`template-engine.ts`) provides three main functions:

1. **`findTemplate()`**: Finds the best matching template based on partner type, purpose, language, and tone
   - Uses fallback logic if no exact match is found
   - Tries: exact match → ignore tone → use "OTHER" partner type → language fallback

2. **`replaceVariables()`**: Replaces `{{varName}}` placeholders with actual values
   - Safe string replacement (no evaluation)
   - Missing variables are replaced with empty strings

3. **`generateEmailDraft()`**: Main function that combines template finding and variable replacement

### Type Safety

All components use strict TypeScript:
- No `any` types
- Proper enum types for settings
- Typed template variables
- Full type checking on form inputs and outputs

## Future Enhancements

TODO items for future development:

1. **AI Integration**: Connect to LLM API to polish templates into more natural language
2. **Analytics**: Track which templates are used most frequently
3. **Preset Management**: Save frequently used variable presets per partner
4. **Custom Templates**: Allow users to create and save custom templates via UI
5. **A/B Testing**: Test different subject lines and measure effectiveness
6. **Email Sending**: Integrate with email service to send directly from the tool

## Best Practices

### For Japanese Templates:
- Use proper business email format (いつもお世話になっております。)
- Include polite closings (何卒よろしくお願いいたします。)
- Use appropriate honorifics (様、さん)
- Maintain formal tone by default

### For English Templates:
- Keep concise and professional
- Include clear call-to-action
- Use appropriate closings (Best regards, Looking forward to hearing from you)
- Adapt tone based on relationship (Formal vs. Friendly)

## Support

For issues or questions about the Email Helper tool, please contact the Gappy development team.

---

**Built with ❤️ by the Gappy team**
