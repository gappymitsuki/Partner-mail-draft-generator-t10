// Email Templates Registry
// メールテンプレートレジストリ

import type { EmailTemplate } from "./types";

export const emailTemplates: EmailTemplate[] = [
  // ========================================
  // HOTEL - JAPANESE
  // ホテル向け - 日本語
  // ========================================
  {
    id: "hotel-initial-ja-formal",
    partnerType: "HOTEL",
    purpose: "INITIAL_OUTREACH",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 ご提案：チェックイン前後の空き時間活用について",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

この度、{{partnerName}}様にてご宿泊されるお客様向けに、チェックイン前後の「スキマ時間」を有効活用いただける仕組みをご提案させていただきたく、ご連絡いたしました。

Gappyは、訪日観光客が持つ「1〜3時間の空き時間」に特化したAI活用プラットフォームです。{{valueProposition}}

ご興味をお持ちいただけましたら、{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "ホテル向けの新規アウトリーチメールテンプレート（フォーマル）",
  },
  {
    id: "hotel-followup-ja-formal",
    partnerType: "HOTEL",
    purpose: "FOLLOW_UP",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 フォローアップ：先日のご提案について",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

その節は貴重なお時間をいただき、誠にありがとうございました。
ご検討状況はいかがでしょうか。

{{valueProposition}}

もしご不明点やご質問がございましたら、お気軽にお申し付けください。
{{nextAction}}

{{customNote}}

引き続き、何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "ホテル向けのフォローアップメールテンプレート（フォーマル）",
  },
  {
    id: "hotel-poc-ja-formal",
    partnerType: "HOTEL",
    purpose: "POC_PROPOSAL",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{pocName}} PoC実施のご提案",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

先日のお打ち合わせでご興味をお持ちいただきました「{{pocName}}」について、具体的なPoC実施プランをご提案させていただきます。

■ PoCの目的
{{valueProposition}}

■ 実施内容
・期間：2〜4週間を想定
・対象：{{partnerName}}様にご宿泊の訪日観光客
・KPI：Gappy経由での体験予約数、お客様満足度など

■ 期待される効果
・チェックイン前後の空き時間における新たな顧客体験創出
・周辺エリアの観光促進による地域連携
・宿泊体験の付加価値向上

{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "ホテル向けのPoC提案メールテンプレート（フォーマル）",
  },
  {
    id: "hotel-thankyou-ja-formal",
    partnerType: "HOTEL",
    purpose: "THANK_YOU",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 お打ち合わせのお礼",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

本日は貴重なお時間をいただき、誠にありがとうございました。
{{partnerName}}様のお客様体験向上への想いを直接お伺いでき、大変勉強になりました。

{{valueProposition}}

{{nextAction}}

{{customNote}}

引き続き、どうぞよろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "ホテル向けのお礼メールテンプレート（フォーマル）",
  },

  // ========================================
  // HOTEL - ENGLISH
  // ホテル向け - 英語
  // ========================================
  {
    id: "hotel-initial-en-formal",
    partnerType: "HOTEL",
    purpose: "INITIAL_OUTREACH",
    language: "EN",
    tone: "FORMAL",
    subjectTemplate: "Gappy Partnership Proposal: Enhancing Guest Experience During Gap Time",
    bodyTemplate: `Dear {{contactName}},

I hope this message finds you well.

My name is {{senderName}} from Gappy, Inc. {{meetingContext}}

I'm reaching out to introduce an innovative solution for {{partnerName}} that enhances your guests' experience during the "gap time" before check-in or after check-out.

Gappy is an AI-powered platform specializing in helping inbound travelers in Japan make the most of their 1-3 hour gaps. {{valueProposition}}

{{nextAction}}

{{customNote}}

I look forward to hearing from you.

Best regards,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Hotel initial outreach email template (formal, English)",
  },
  {
    id: "hotel-followup-en-friendly",
    partnerType: "HOTEL",
    purpose: "FOLLOW_UP",
    language: "EN",
    tone: "FRIENDLY",
    subjectTemplate: "Following up: Gappy x {{partnerName}} Partnership",
    bodyTemplate: `Hi {{contactName}},

I hope you're doing well!

{{meetingContext}}

I wanted to follow up on our recent conversation about enhancing the guest experience at {{partnerName}} during gap time periods.

{{valueProposition}}

{{nextAction}}

{{customNote}}

Looking forward to hearing from you!

Best,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Hotel follow-up email template (friendly, English)",
  },
  {
    id: "hotel-poc-en-formal",
    partnerType: "HOTEL",
    purpose: "POC_PROPOSAL",
    language: "EN",
    tone: "FORMAL",
    subjectTemplate: "PoC Proposal: {{pocName}}",
    bodyTemplate: `Dear {{contactName}},

Thank you for your interest in collaborating with Gappy.

{{meetingContext}}

I'm pleased to present a detailed Proof of Concept (PoC) proposal for "{{pocName}}".

■ PoC Objectives
{{valueProposition}}

■ Scope
- Duration: 2-4 weeks
- Target: International guests staying at {{partnerName}}
- KPIs: Bookings via Gappy, guest satisfaction scores, engagement metrics

■ Expected Outcomes
- Enhanced guest experience during gap time periods
- Increased local tourism engagement
- Strengthened hotel value proposition

{{nextAction}}

{{customNote}}

Best regards,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Hotel PoC proposal email template (formal, English)",
  },

  // ========================================
  // DMO - JAPANESE
  // DMO（観光協会・自治体）向け - 日本語
  // ========================================
  {
    id: "dmo-initial-ja-formal",
    partnerType: "DMO",
    purpose: "INITIAL_OUTREACH",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 ご提案：訪日観光客のスキマ時間活用による地域活性化",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

この度、{{partnerName}}様の地域における訪日観光客の「スキマ時間」活用を通じた地域活性化についてご提案させていただきたく、ご連絡いたしました。

Gappyは、訪日観光客が持つ「1〜3時間の空き時間」を地域の魅力発見につなげるAI活用プラットフォームです。{{valueProposition}}

地域の隠れた魅力を訪日観光客に届け、新たな観光消費を創出することで、地域全体の活性化に貢献できると考えております。

ご興味をお持ちいただけましたら、{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "DMO向けの新規アウトリーチメールテンプレート（フォーマル）",
  },
  {
    id: "dmo-poc-ja-formal",
    partnerType: "DMO",
    purpose: "POC_PROPOSAL",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{pocName}} 実証実験のご提案",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

「{{pocName}}」の実証実験について、具体的なプランをご提案させていただきます。

■ 実証実験の目的
{{valueProposition}}

■ 実施内容
・期間：1〜3ヶ月を想定
・対象エリア：{{partnerName}}様の管轄地域
・対象者：訪日観光客（特に個人旅行者）
・施策：AIによるパーソナライズされた「スキマ時間」プラン提案

■ 期待される効果
・訪日観光客の滞在時間延長と消費拡大
・地域の隠れた魅力の発掘と発信
・地域事業者との連携促進

■ 測定指標
・Gappy利用者数、体験予約数
・地域内での消費金額
・利用者満足度調査

{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "DMO向けのPoC提案メールテンプレート（フォーマル）",
  },
  {
    id: "dmo-report-ja-formal",
    partnerType: "DMO",
    purpose: "REPORT_SHARE",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{pocName}} 実施レポートのご共有",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

「{{pocName}}」の実施レポートを取りまとめましたので、ご共有させていただきます。

■ 実施概要
{{valueProposition}}

■ 主な成果
・[添付レポートに詳細を記載]

詳細は添付のレポートをご覧いただければ幸いです。
{{nextAction}}

{{customNote}}

引き続き、どうぞよろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "DMO向けのレポート共有メールテンプレート（フォーマル）",
  },

  // ========================================
  // DMO - ENGLISH
  // DMO向け - 英語
  // ========================================
  {
    id: "dmo-initial-en-formal",
    partnerType: "DMO",
    purpose: "INITIAL_OUTREACH",
    language: "EN",
    tone: "FORMAL",
    subjectTemplate: "Partnership Proposal: Leveraging Gap Time for Regional Tourism Growth",
    bodyTemplate: `Dear {{contactName}},

I hope this message finds you well.

My name is {{senderName}} from Gappy, Inc. {{meetingContext}}

I'm reaching out to propose an innovative approach to regional tourism development through "gap time" optimization for inbound travelers.

Gappy is an AI-powered platform that helps international visitors in Japan discover local attractions during their 1-3 hour gaps between activities. {{valueProposition}}

By connecting travelers with hidden local gems during their gap time, we can drive new tourism spending and promote regional revitalization.

{{nextAction}}

{{customNote}}

I look forward to discussing this opportunity with you.

Best regards,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "DMO initial outreach email template (formal, English)",
  },

  // ========================================
  // INFO_CENTER - JAPANESE
  // 観光案内所向け - 日本語
  // ========================================
  {
    id: "info-initial-ja-formal",
    partnerType: "INFO_CENTER",
    purpose: "INITIAL_OUTREACH",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 連携のご提案：訪日観光客への情報提供強化",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

この度、{{partnerName}}様を訪れる訪日観光客への情報提供サービスを強化する取り組みについて、ご提案させていただきたくご連絡いたしました。

Gappyは、訪日観光客の「スキマ時間」に最適な体験を提案するAIプラットフォームです。{{valueProposition}}

観光案内所でのご案内と連携することで、より多くの訪日観光客に地域の魅力をお届けできると考えております。

ご興味をお持ちいただけましたら、{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "観光案内所向けの新規アウトリーチメールテンプレート（フォーマル）",
  },
  {
    id: "info-followup-ja-friendly",
    partnerType: "INFO_CENTER",
    purpose: "FOLLOW_UP",
    language: "JA",
    tone: "FRIENDLY",
    subjectTemplate: "【Gappy】{{partnerName}}様 ご検討状況の確認",
    bodyTemplate: `{{contactName}}

お世話になっております。
Gappyの{{senderName}}です。

{{meetingContext}}

先日はお時間をいただきありがとうございました！
その後、ご検討状況はいかがでしょうか。

{{valueProposition}}

{{nextAction}}

{{customNote}}

引き続きよろしくお願いいたします！

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "観光案内所向けのフォローアップメールテンプレート（フレンドリー）",
  },

  // ========================================
  // ACTIVITY_PROVIDER - JAPANESE
  // 体験・アクティビティ提供者向け - 日本語
  // ========================================
  {
    id: "activity-initial-ja-formal",
    partnerType: "ACTIVITY_PROVIDER",
    purpose: "INITIAL_OUTREACH",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 掲載のご提案：訪日観光客への新たな集客チャネル",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

この度、{{partnerName}}様が提供される体験・アクティビティを、訪日観光客の新たな集客チャネルとしてご紹介させていただきたく、ご連絡いたしました。

Gappyは、訪日観光客の「スキマ時間（1〜3時間）」に最適な体験を提案するAIプラットフォームです。{{valueProposition}}

「突然の空き時間ができた」「次の予定まで2時間ある」といったタイミングで、{{partnerName}}様の体験を訪日観光客にご提案いたします。

ご興味をお持ちいただけましたら、{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "アクティビティ提供者向けの新規アウトリーチメールテンプレート（フォーマル）",
  },
  {
    id: "activity-poc-ja-formal",
    partnerType: "ACTIVITY_PROVIDER",
    purpose: "POC_PROPOSAL",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{pocName}} トライアル掲載のご提案",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

「{{pocName}}」として、{{partnerName}}様の体験をGappyプラットフォームにトライアル掲載させていただくご提案です。

■ トライアルの内容
{{valueProposition}}

■ 実施内容
・期間：1〜2ヶ月
・掲載費用：無料（トライアル期間中）
・対象：Gappyを利用する訪日観光客

■ 期待される効果
・新たな顧客層へのリーチ
・スキマ時間需要の獲得
・予約率の向上

{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "アクティビティ提供者向けのPoC提案メールテンプレート（フォーマル）",
  },

  // ========================================
  // ACTIVITY_PROVIDER - ENGLISH
  // アクティビティ提供者向け - 英語
  // ========================================
  {
    id: "activity-initial-en-friendly",
    partnerType: "ACTIVITY_PROVIDER",
    purpose: "INITIAL_OUTREACH",
    language: "EN",
    tone: "FRIENDLY",
    subjectTemplate: "Partnership Opportunity: Reach More International Travelers with Gappy",
    bodyTemplate: `Hi {{contactName}},

I hope you're doing well!

My name is {{senderName}} from Gappy. {{meetingContext}}

I'm reaching out because I think {{partnerName}} would be a perfect fit for our platform.

Gappy helps international travelers in Japan discover amazing activities during their 1-3 hour "gap time" between plans. {{valueProposition}}

We'd love to feature {{partnerName}} and connect you with travelers who have unexpected free time and are looking for something great to do.

{{nextAction}}

{{customNote}}

Looking forward to chatting!

Best,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Activity provider initial outreach email template (friendly, English)",
  },

  // ========================================
  // OTHER / GENERIC - JAPANESE
  // その他・汎用 - 日本語
  // ========================================
  {
    id: "other-initial-ja-formal",
    partnerType: "OTHER",
    purpose: "INITIAL_OUTREACH",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 ご提案：訪日観光客向けサービス連携について",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

この度、{{partnerName}}様とのサービス連携についてご提案させていただきたく、ご連絡いたしました。

Gappyは、訪日観光客の「スキマ時間」活用を支援するAIプラットフォームです。{{valueProposition}}

{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "汎用的な新規アウトリーチメールテンプレート（フォーマル）",
  },
  {
    id: "other-followup-ja-formal",
    partnerType: "OTHER",
    purpose: "FOLLOW_UP",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 フォローアップ",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

先日はお時間をいただき、誠にありがとうございました。
ご検討状況はいかがでしょうか。

{{valueProposition}}

{{nextAction}}

{{customNote}}

引き続き、何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "汎用的なフォローアップメールテンプレート（フォーマル）",
  },
  {
    id: "other-thankyou-ja-formal",
    partnerType: "OTHER",
    purpose: "THANK_YOU",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】お打ち合わせのお礼",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}です。

{{meetingContext}}

本日は貴重なお時間をいただき、誠にありがとうございました。

{{valueProposition}}

{{nextAction}}

{{customNote}}

引き続き、どうぞよろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "汎用的なお礼メールテンプレート（フォーマル）",
  },

  // ========================================
  // OTHER / GENERIC - ENGLISH
  // その他・汎用 - 英語
  // ========================================
  {
    id: "other-initial-en-formal",
    partnerType: "OTHER",
    purpose: "INITIAL_OUTREACH",
    language: "EN",
    tone: "FORMAL",
    subjectTemplate: "Partnership Opportunity with Gappy",
    bodyTemplate: `Dear {{contactName}},

I hope this message finds you well.

My name is {{senderName}} from Gappy, Inc. {{meetingContext}}

I'm reaching out to explore potential collaboration opportunities between Gappy and {{partnerName}}.

Gappy is an AI-powered platform that helps inbound travelers in Japan optimize their "gap time" - those 1-3 hour periods between activities. {{valueProposition}}

{{nextAction}}

{{customNote}}

I look forward to hearing from you.

Best regards,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Generic initial outreach email template (formal, English)",
  },
  {
    id: "other-thankyou-en-friendly",
    partnerType: "OTHER",
    purpose: "THANK_YOU",
    language: "EN",
    tone: "FRIENDLY",
    subjectTemplate: "Thanks for meeting with us!",
    bodyTemplate: `Hi {{contactName}},

Thanks so much for taking the time to meet with us today! {{meetingContext}}

It was great to learn more about {{partnerName}} and discuss potential collaboration opportunities.

{{valueProposition}}

{{nextAction}}

{{customNote}}

Looking forward to staying in touch!

Best,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "Generic thank you email template (friendly, English)",
  },

  // ========================================
  // FALLBACK TEMPLATES
  // フォールバックテンプレート
  // ========================================
  {
    id: "fallback-ja",
    partnerType: "OTHER",
    purpose: "OTHER",
    language: "JA",
    tone: "FORMAL",
    subjectTemplate: "【Gappy】{{partnerName}}様 ご連絡",
    bodyTemplate: `{{contactName}}

いつもお世話になっております。
株式会社Gappyの{{senderName}}と申します。

{{meetingContext}}

{{valueProposition}}

{{nextAction}}

{{customNote}}

何卒よろしくお願いいたします。

---
{{senderName}}
株式会社Gappy
Email: [your-email]
Web: https://gappy.jp`,
    description: "日本語フォールバックテンプレート（条件に合致するテンプレートがない場合に使用）",
  },
  {
    id: "fallback-en",
    partnerType: "OTHER",
    purpose: "OTHER",
    language: "EN",
    tone: "FORMAL",
    subjectTemplate: "Message from Gappy",
    bodyTemplate: `Dear {{contactName}},

{{meetingContext}}

{{valueProposition}}

{{nextAction}}

{{customNote}}

Best regards,

{{senderName}}
Gappy, Inc.
Email: [your-email]
Web: https://gappy.jp`,
    description: "English fallback template (used when no matching template is found)",
  },
];

// TODO: Future enhancements
// - Connect to LLM API to polish templates into more natural language
// - Add analytics to track which templates are used most frequently
// - Allow custom template creation and saving via UI
// - Store frequently used variable presets per partner
// - Add A/B testing for subject lines
