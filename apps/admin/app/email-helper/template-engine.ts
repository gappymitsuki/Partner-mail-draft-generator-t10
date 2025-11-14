// Template Engine - Variable replacement and template resolution
// テンプレートエンジン - 変数置換とテンプレート選択

import type {
  EmailTemplate,
  TemplateVariables,
  RenderedEmail,
  PartnerType,
  EmailPurpose,
  LanguageCode,
  Tone,
} from "./types";
import { emailTemplates } from "./templates";

/**
 * Replaces template variables ({{varName}}) with actual values
 * 変数プレースホルダーを実際の値に置換
 */
export function replaceVariables(
  template: string,
  variables: TemplateVariables
): string {
  let result = template;

  // Replace all {{varName}} patterns with corresponding values
  Object.entries(variables).forEach(([key, value]) => {
    const pattern = new RegExp(`\\{\\{${key}\\}\\}`, "g");
    result = result.replace(pattern, value || "");
  });

  // Clean up any remaining unreplaced variables (make them empty)
  result = result.replace(/\{\{[^}]+\}\}/g, "");

  return result;
}

/**
 * Finds the best matching template based on criteria
 * 条件に基づいて最適なテンプレートを検索
 *
 * Fallback logic:
 * 1. Try exact match (partnerType + purpose + language + tone)
 * 2. Try ignoring tone
 * 3. Try with partnerType = "OTHER"
 * 4. Return generic fallback template
 */
export function findTemplate(
  partnerType: PartnerType,
  purpose: EmailPurpose,
  language: LanguageCode,
  tone: Tone
): EmailTemplate {
  // 1. Try exact match
  let template = emailTemplates.find(
    (t) =>
      t.partnerType === partnerType &&
      t.purpose === purpose &&
      t.language === language &&
      t.tone === tone
  );

  if (template) return template;

  // 2. Try ignoring tone (match any tone)
  template = emailTemplates.find(
    (t) =>
      t.partnerType === partnerType &&
      t.purpose === purpose &&
      t.language === language
  );

  if (template) return template;

  // 3. Try with partnerType = "OTHER"
  template = emailTemplates.find(
    (t) =>
      t.partnerType === "OTHER" &&
      t.purpose === purpose &&
      t.language === language &&
      t.tone === tone
  );

  if (template) return template;

  // 4. Try OTHER + ignore tone
  template = emailTemplates.find(
    (t) =>
      t.partnerType === "OTHER" &&
      t.purpose === purpose &&
      t.language === language
  );

  if (template) return template;

  // 5. Return generic fallback template for the language
  const fallback = emailTemplates.find(
    (t) =>
      t.id === "fallback-ja" && language === "JA" ||
      t.id === "fallback-en" && language === "EN"
  );

  if (fallback) return fallback;

  // Last resort: return the first template (should never happen with proper setup)
  return emailTemplates[0];
}

/**
 * Renders a complete email from template and variables
 * テンプレートと変数から完全なメールを生成
 */
export function renderTemplate(
  template: EmailTemplate,
  variables: TemplateVariables
): RenderedEmail {
  const subject = replaceVariables(template.subjectTemplate, variables);
  const body = replaceVariables(template.bodyTemplate, variables);

  return {
    subject: subject.trim(),
    body: body.trim(),
    template,
  };
}

/**
 * Main function to generate an email draft
 * メール下書きを生成するメイン関数
 */
export function generateEmailDraft(
  partnerType: PartnerType,
  purpose: EmailPurpose,
  language: LanguageCode,
  tone: Tone,
  variables: TemplateVariables
): RenderedEmail {
  const template = findTemplate(partnerType, purpose, language, tone);
  return renderTemplate(template, variables);
}
