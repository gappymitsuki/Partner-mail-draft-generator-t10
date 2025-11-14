"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@gappy/ui";
import { Button, Input, Label, Select, Textarea } from "@gappy/ui";
import {
  PARTNER_TYPE_LABELS,
  EMAIL_PURPOSE_LABELS,
  LANGUAGE_LABELS,
  TONE_LABELS,
  type PartnerType,
  type EmailPurpose,
  type LanguageCode,
  type Tone,
  type TemplateVariables,
} from "./types";
import { generateEmailDraft } from "./template-engine";
import type { RenderedEmail } from "./types";

export default function EmailHelperPage() {
  // Settings state
  const [partnerType, setPartnerType] = useState<PartnerType>("HOTEL");
  const [purpose, setPurpose] = useState<EmailPurpose>("INITIAL_OUTREACH");
  const [language, setLanguage] = useState<LanguageCode>("JA");
  const [tone, setTone] = useState<Tone>("FORMAL");

  // Variables state
  const [variables, setVariables] = useState<TemplateVariables>({
    partnerName: "",
    contactName: "",
    senderName: "浅野充輝",
    meetingContext: "",
    pocName: "",
    valueProposition: "",
    nextAction: "",
    customNote: "",
  });

  // Rendered email state
  const [renderedEmail, setRenderedEmail] = useState<RenderedEmail | null>(
    null
  );

  // Copy feedback state
  const [copyFeedback, setCopyFeedback] = useState<{
    subject?: boolean;
    body?: boolean;
  }>({});

  // Generate email whenever settings or variables change
  useEffect(() => {
    const result = generateEmailDraft(
      partnerType,
      purpose,
      language,
      tone,
      variables
    );
    setRenderedEmail(result);
  }, [partnerType, purpose, language, tone, variables]);

  // Handle variable input changes
  const handleVariableChange = (key: keyof TemplateVariables, value: string) => {
    setVariables((prev) => ({ ...prev, [key]: value }));
  };

  // Copy to clipboard functions
  const copyToClipboard = async (text: string, type: "subject" | "body") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyFeedback({ [type]: true });
      setTimeout(() => {
        setCopyFeedback({});
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
      alert("Failed to copy to clipboard");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold">Email Helper</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Generate high-quality partner email drafts in Japanese and English
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side: Form */}
          <div className="space-y-6">
            {/* Settings Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Partner Type */}
                <div>
                  <Label htmlFor="partnerType">Partner Type</Label>
                  <Select
                    id="partnerType"
                    value={partnerType}
                    onChange={(e) =>
                      setPartnerType(e.target.value as PartnerType)
                    }
                    className="mt-1.5"
                  >
                    {Object.entries(PARTNER_TYPE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label.en} / {label.ja}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Email Purpose */}
                <div>
                  <Label htmlFor="purpose">Email Purpose</Label>
                  <Select
                    id="purpose"
                    value={purpose}
                    onChange={(e) =>
                      setPurpose(e.target.value as EmailPurpose)
                    }
                    className="mt-1.5"
                  >
                    {Object.entries(EMAIL_PURPOSE_LABELS).map(
                      ([key, label]) => (
                        <option key={key} value={key}>
                          {label.en} / {label.ja}
                        </option>
                      )
                    )}
                  </Select>
                </div>

                {/* Language */}
                <div>
                  <Label htmlFor="language">Language</Label>
                  <Select
                    id="language"
                    value={language}
                    onChange={(e) =>
                      setLanguage(e.target.value as LanguageCode)
                    }
                    className="mt-1.5"
                  >
                    {Object.entries(LANGUAGE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Tone */}
                <div>
                  <Label htmlFor="tone">Tone</Label>
                  <Select
                    id="tone"
                    value={tone}
                    onChange={(e) => setTone(e.target.value as Tone)}
                    className="mt-1.5"
                  >
                    {Object.entries(TONE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label.en} / {label.ja}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Template Info */}
                {renderedEmail && (
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Using template:</span>{" "}
                      {renderedEmail.template.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="font-medium">Template ID:</span>{" "}
                      {renderedEmail.template.id}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Variables Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Variables</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Partner Name */}
                <div>
                  <Label htmlFor="partnerName">
                    Partner Name{" "}
                    <span className="text-xs text-muted-foreground">
                      (e.g., "Shibuya Station Hotel")
                    </span>
                  </Label>
                  <Input
                    id="partnerName"
                    value={variables.partnerName || ""}
                    onChange={(e) =>
                      handleVariableChange("partnerName", e.target.value)
                    }
                    placeholder="Partner organization name"
                    className="mt-1.5"
                  />
                </div>

                {/* Contact Name */}
                <div>
                  <Label htmlFor="contactName">
                    Contact Name{" "}
                    <span className="text-xs text-muted-foreground">
                      (e.g., "田中様", "Ms. Tanaka")
                    </span>
                  </Label>
                  <Input
                    id="contactName"
                    value={variables.contactName || ""}
                    onChange={(e) =>
                      handleVariableChange("contactName", e.target.value)
                    }
                    placeholder="Contact person name"
                    className="mt-1.5"
                  />
                </div>

                {/* Sender Name */}
                <div>
                  <Label htmlFor="senderName">
                    Sender Name (Your Name){" "}
                    <span className="text-xs text-muted-foreground">
                      (default: 浅野充輝)
                    </span>
                  </Label>
                  <Input
                    id="senderName"
                    value={variables.senderName || ""}
                    onChange={(e) =>
                      handleVariableChange("senderName", e.target.value)
                    }
                    placeholder="Your name"
                    className="mt-1.5"
                  />
                </div>

                {/* Meeting Context */}
                <div>
                  <Label htmlFor="meetingContext">
                    Meeting Context{" "}
                    <span className="text-xs text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="meetingContext"
                    value={variables.meetingContext || ""}
                    onChange={(e) =>
                      handleVariableChange("meetingContext", e.target.value)
                    }
                    placeholder="e.g., GRICカンファレンスでのご挨拶 / We met at the GRIC conference"
                    className="mt-1.5"
                    rows={2}
                  />
                </div>

                {/* PoC Name */}
                <div>
                  <Label htmlFor="pocName">
                    PoC Name{" "}
                    <span className="text-xs text-muted-foreground">
                      (optional, for PoC proposals)
                    </span>
                  </Label>
                  <Input
                    id="pocName"
                    value={variables.pocName || ""}
                    onChange={(e) =>
                      handleVariableChange("pocName", e.target.value)
                    }
                    placeholder="e.g., Gappy × Shibuya PoC"
                    className="mt-1.5"
                  />
                </div>

                {/* Value Proposition */}
                <div>
                  <Label htmlFor="valueProposition">
                    Value Proposition{" "}
                    <span className="text-xs text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="valueProposition"
                    value={variables.valueProposition || ""}
                    onChange={(e) =>
                      handleVariableChange("valueProposition", e.target.value)
                    }
                    placeholder="Describe the benefit or value you're offering"
                    className="mt-1.5"
                    rows={3}
                  />
                </div>

                {/* Next Action */}
                <div>
                  <Label htmlFor="nextAction">
                    Next Action / CTA{" "}
                    <span className="text-xs text-muted-foreground">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="nextAction"
                    value={variables.nextAction || ""}
                    onChange={(e) =>
                      handleVariableChange("nextAction", e.target.value)
                    }
                    placeholder="e.g., 来週以降で30分ほどオンラインにて詳細をご説明させてください / Would you be available for a 30-minute call next week?"
                    className="mt-1.5"
                    rows={2}
                  />
                </div>

                {/* Custom Note */}
                <div>
                  <Label htmlFor="customNote">
                    Custom Note{" "}
                    <span className="text-xs text-muted-foreground">
                      (optional, additional message)
                    </span>
                  </Label>
                  <Textarea
                    id="customNote"
                    value={variables.customNote || ""}
                    onChange={(e) =>
                      handleVariableChange("customNote", e.target.value)
                    }
                    placeholder="Any additional notes to include in the email"
                    className="mt-1.5"
                    rows={2}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side: Preview */}
          <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            {/* Preview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Email Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {renderedEmail ? (
                  <>
                    {/* Subject */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label className="text-sm font-semibold">Subject:</Label>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            copyToClipboard(renderedEmail.subject, "subject")
                          }
                        >
                          {copyFeedback.subject ? "✓ Copied!" : "Copy Subject"}
                        </Button>
                      </div>
                      <div className="p-3 bg-muted rounded-md border">
                        <p className="text-sm font-medium">
                          {renderedEmail.subject || "(No subject)"}
                        </p>
                      </div>
                    </div>

                    {/* Body */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label className="text-sm font-semibold">Body:</Label>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            copyToClipboard(renderedEmail.body, "body")
                          }
                        >
                          {copyFeedback.body ? "✓ Copied!" : "Copy Body"}
                        </Button>
                      </div>
                      <div className="p-4 bg-muted rounded-md border min-h-[400px] max-h-[600px] overflow-y-auto">
                        <pre className="text-sm whitespace-pre-wrap font-sans">
                          {renderedEmail.body || "(No body content)"}
                        </pre>
                      </div>
                    </div>

                    {/* Copy All Button */}
                    <div className="pt-4 border-t">
                      <Button
                        className="w-full"
                        onClick={() => {
                          const fullEmail = `Subject: ${renderedEmail.subject}\n\n${renderedEmail.body}`;
                          copyToClipboard(fullEmail, "body");
                        }}
                      >
                        Copy Complete Email
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Fill in the form to generate an email preview...
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Email preview updates automatically as you type</li>
                  <li>
                    Switch language to see the same email structure in
                    Japanese/English
                  </li>
                  <li>
                    Optional fields can be left blank - the template will adapt
                  </li>
                  <li>
                    Copy buttons allow easy paste into Gmail or other email
                    clients
                  </li>
                  <li>
                    Templates are optimized for B2B communication with Japanese
                    partners
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
