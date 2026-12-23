import { z } from "zod";
import { CRITERIA, GUARDRAILS, WORKFLOWS } from "./scoring";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value ?? "");

const attributionSchema = {
  utm_source: optionalText(200),
  utm_medium: optionalText(200),
  utm_campaign: optionalText(200),
  utm_content: optionalText(200),
  utm_term: optionalText(200),
  referrer: optionalText(500),
  landing_path: optionalText(300),
};

const scoreValue = z.number().int().min(1).max(5).nullable();

const checklistPayloadSchema = z
  .object({
    scores: z.record(
      z.enum(WORKFLOWS.map((workflow) => workflow.id) as [string, ...string[]]),
      z.record(
        z.enum(CRITERIA.map((criterion) => criterion.id) as [string, ...string[]]),
        scoreValue,
      ),
    ),
    guardrails: z.array(z.enum(GUARDRAILS.map((item) => item.id) as [string, ...string[]])).max(4),
  })
  .optional();

export const leadSchema = z
  .object({
    kind: z.enum(["audit", "checklist"]),
    name: optionalText(80),
    email: z
      .string()
      .trim()
      .min(1, "Enter your email.")
      .email("Enter a valid work email.")
      .max(160),
    company: optionalText(120),
    team_size: optionalText(40),
    bottleneck: optionalText(2000),
    preferred_window: optionalText(80),
    checklist_payload: checklistPayloadSchema,
    top_workflow: optionalText(160),
    top_score: z.number().int().min(5).max(25).nullable().optional(),
    guardrail_count: z.number().int().min(0).max(4).nullable().optional(),
    website: optionalText(200),
    ...attributionSchema,
  })
  .superRefine((value, ctx) => {
    if (value.kind === "audit") {
      if (value.name.length < 2) {
        ctx.addIssue({ code: "custom", path: ["name"], message: "Enter your name." });
      }
      if (value.company.length < 2) {
        ctx.addIssue({ code: "custom", path: ["company"], message: "Enter your company name." });
      }
      if (!value.team_size) {
        ctx.addIssue({ code: "custom", path: ["team_size"], message: "Select a team size." });
      }
      if (value.bottleneck.length < 10) {
        ctx.addIssue({
          code: "custom",
          path: ["bottleneck"],
          message: "Describe the manual bottleneck in a sentence or two.",
        });
      }
      if (!value.preferred_window) {
        ctx.addIssue({
          code: "custom",
          path: ["preferred_window"],
          message: "Select a preferred time window.",
        });
      }
    }
  });

export type LeadInput = z.infer<typeof leadSchema>;
