// Example usage and manual testing of the Email Helper
// Run this file with: npx tsx apps/admin/app/email-helper/example-test.ts

import { generateEmailDraft } from "./template-engine";
import type { TemplateVariables } from "./types";

console.log("=".repeat(80));
console.log("EMAIL HELPER - EXAMPLE TESTS");
console.log("=".repeat(80));
console.log();

// Example 1: Hotel Initial Outreach (Japanese, Formal)
console.log("📧 Example 1: Hotel Initial Outreach (Japanese, Formal)");
console.log("-".repeat(80));

const vars1: TemplateVariables = {
  partnerName: "渋谷ステーションホテル",
  contactName: "田中様",
  senderName: "浅野充輝",
  meetingContext: "先日のGRICカンファレンスでのご挨拶",
  pocName: "Gappyを活用した渋谷周辺のスキマ時間DX PoC",
  valueProposition:
    "チェックイン前後の『1〜2時間の空き時間』に、ホテル発の体験消費を生み出す仕組み",
  nextAction: "来週以降で30分ほどオンラインにて詳細をご説明させてください",
};

const email1 = generateEmailDraft("HOTEL", "INITIAL_OUTREACH", "JA", "FORMAL", vars1);

console.log("Subject:", email1.subject);
console.log();
console.log("Body:");
console.log(email1.body);
console.log();
console.log("Template Used:", email1.template.id);
console.log("=".repeat(80));
console.log();

// Example 2: DMO PoC Proposal (Japanese, Formal)
console.log("📧 Example 2: DMO PoC Proposal (Japanese, Formal)");
console.log("-".repeat(80));

const vars2: TemplateVariables = {
  partnerName: "渋谷区観光協会",
  contactName: "佐藤様",
  senderName: "浅野充輝",
  meetingContext: "先月のオンラインミーティング",
  pocName: "Gappyを活用した渋谷周辺のスキマ時間DX PoC",
  valueProposition:
    "訪日観光客の滞在時間を延ばし、地域の隠れた魅力を発掘・発信することで、新たな観光消費を創出",
  nextAction: "来週中にオンラインにて詳細をご説明させていただけますでしょうか",
};

const email2 = generateEmailDraft("DMO", "POC_PROPOSAL", "JA", "FORMAL", vars2);

console.log("Subject:", email2.subject);
console.log();
console.log("Body:");
console.log(email2.body);
console.log();
console.log("Template Used:", email2.template.id);
console.log("=".repeat(80));
console.log();

// Example 3: Hotel Follow-up (English, Friendly)
console.log("📧 Example 3: Hotel Follow-up (English, Friendly)");
console.log("-".repeat(80));

const vars3: TemplateVariables = {
  partnerName: "Shibuya Station Hotel",
  contactName: "Ms. Tanaka",
  senderName: "Mitsuki Asano",
  meetingContext: "We spoke at the GRIC conference last week",
  valueProposition:
    "Our platform helps your guests make the most of their gap time before check-in or after check-out, creating new experience opportunities",
  nextAction:
    "Would you be available for a 30-minute call next week to discuss further?",
};

const email3 = generateEmailDraft("HOTEL", "FOLLOW_UP", "EN", "FRIENDLY", vars3);

console.log("Subject:", email3.subject);
console.log();
console.log("Body:");
console.log(email3.body);
console.log();
console.log("Template Used:", email3.template.id);
console.log("=".repeat(80));
console.log();

// Example 4: Activity Provider Initial Outreach (English, Friendly)
console.log("📧 Example 4: Activity Provider Initial Outreach (English, Friendly)");
console.log("-".repeat(80));

const vars4: TemplateVariables = {
  partnerName: "Tokyo Cooking Class",
  contactName: "John",
  senderName: "Mitsuki Asano",
  meetingContext: "I found your amazing cooking classes on Instagram",
  valueProposition:
    "We connect you with international travelers who suddenly have 1-3 hours free and are looking for authentic local experiences",
  nextAction: "Would you like to hop on a quick call to learn more?",
};

const email4 = generateEmailDraft(
  "ACTIVITY_PROVIDER",
  "INITIAL_OUTREACH",
  "EN",
  "FRIENDLY",
  vars4
);

console.log("Subject:", email4.subject);
console.log();
console.log("Body:");
console.log(email4.body);
console.log();
console.log("Template Used:", email4.template.id);
console.log("=".repeat(80));
console.log();

// Example 5: Thank You Email (Japanese, Formal)
console.log("📧 Example 5: Thank You Email (Japanese, Formal)");
console.log("-".repeat(80));

const vars5: TemplateVariables = {
  partnerName: "渋谷ステーションホテル",
  contactName: "田中様",
  senderName: "浅野充輝",
  meetingContext: "本日のZoomミーティング",
  valueProposition:
    "今後、具体的な連携内容について資料を作成し、再度ご提案させていただきます",
  nextAction: "改めて来週中にご連絡させていただきます",
};

const email5 = generateEmailDraft("HOTEL", "THANK_YOU", "JA", "FORMAL", vars5);

console.log("Subject:", email5.subject);
console.log();
console.log("Body:");
console.log(email5.body);
console.log();
console.log("Template Used:", email5.template.id);
console.log("=".repeat(80));
console.log();

console.log("✅ All examples generated successfully!");
console.log();
console.log("To run the web app:");
console.log("  npm run dev");
console.log("  Open http://localhost:3001/email-helper");
