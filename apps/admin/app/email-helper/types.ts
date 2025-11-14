// Email Helper Domain Types
// メールヘルパーのドメイン型定義

export type PartnerType =
  | "HOTEL"
  | "DMO"
  | "INFO_CENTER"
  | "ACTIVITY_PROVIDER"
  | "OTHER";

export type EmailPurpose =
  | "INITIAL_OUTREACH"
  | "FOLLOW_UP"
  | "POC_PROPOSAL"
  | "REPORT_SHARE"
  | "THANK_YOU"
  | "OTHER";

export type LanguageCode = "JA" | "EN";

export type Tone = "FORMAL" | "FRIENDLY";

// Human-readable labels for UI
export const PARTNER_TYPE_LABELS: Record<PartnerType, { en: string; ja: string }> = {
  HOTEL: { en: "Hotel", ja: "ホテル" },
  DMO: { en: "DMO (Destination Marketing Organization)", ja: "DMO（観光協会・自治体）" },
  INFO_CENTER: { en: "Tourist Info Center", ja: "観光案内所" },
  ACTIVITY_PROVIDER: { en: "Activity Provider", ja: "体験・アクティビティ提供者" },
  OTHER: { en: "Other", ja: "その他" },
};

export const EMAIL_PURPOSE_LABELS: Record<EmailPurpose, { en: string; ja: string }> = {
  INITIAL_OUTREACH: { en: "Initial Outreach", ja: "新規アウトリーチ" },
  FOLLOW_UP: { en: "Follow-up", ja: "フォローアップ" },
  POC_PROPOSAL: { en: "PoC Proposal", ja: "PoC提案" },
  REPORT_SHARE: { en: "Report Sharing", ja: "レポート共有" },
  THANK_YOU: { en: "Thank You", ja: "お礼" },
  OTHER: { en: "Other", ja: "その他" },
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  JA: "日本語",
  EN: "English",
};

export const TONE_LABELS: Record<Tone, { en: string; ja: string }> = {
  FORMAL: { en: "Formal", ja: "フォーマル" },
  FRIENDLY: { en: "Friendly", ja: "フレンドリー" },
};

// Template interface
export interface EmailTemplate {
  id: string;
  partnerType: PartnerType;
  purpose: EmailPurpose;
  language: LanguageCode;
  tone: Tone;
  subjectTemplate: string;
  bodyTemplate: string;
  description: string; // Internal explanation of when to use this template
}

// Template variables that users will fill in
export interface TemplateVariables {
  partnerName?: string;
  contactName?: string;
  senderName?: string;
  meetingContext?: string;
  pocName?: string;
  valueProposition?: string;
  nextAction?: string;
  customNote?: string;
}

// Rendered email output
export interface RenderedEmail {
  subject: string;
  body: string;
  template: EmailTemplate;
}
