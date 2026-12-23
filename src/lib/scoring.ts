export const CRITERIA = [
  {
    id: "volume",
    label: "Weekly Volume",
    hint: "Happens 5+ times/wk?",
  },
  {
    id: "rules",
    label: "Rule-Based Steps",
    hint: "Same steps 80%+ of the time?",
  },
  {
    id: "handoffs",
    label: "Tool Handoffs",
    hint: "Manual copy-paste across 2+ apps?",
  },
  {
    id: "cost",
    label: "Error / Drop-Off Cost",
    hint: "Missed leads, late bills, rework?",
  },
  {
    id: "approval",
    label: "Clear Human Check",
    hint: "Easy to approve a draft before sending?",
  },
] as const;

export type CriterionId = (typeof CRITERIA)[number]["id"];

export const WORKFLOWS = [
  {
    id: "lead-intake",
    letter: "A",
    name: "Lead Intake & Qualification",
    detail: "Form/email → CRM → first reply draft",
  },
  {
    id: "onboarding",
    letter: "B",
    name: "Client Onboarding & Kickoff",
    detail: "Signed deal → folders, tasks, intake form, invoice",
  },
  {
    id: "reporting",
    letter: "C",
    name: "Recurring Status / Client Reporting",
    detail: "Pulling metrics → drafting weekly update",
  },
  {
    id: "billing",
    letter: "D",
    name: "Billing & Invoice Handoffs",
    detail: "Approved hours/milestones → draft invoice & reminders",
  },
  {
    id: "triage",
    letter: "E",
    name: "Internal Triage & SOP Routing",
    detail: "Inbox/Slack request → categorized task + SOP link",
  },
] as const;

export type WorkflowId = (typeof WORKFLOWS)[number]["id"];

export const GUARDRAILS = [
  {
    id: "ownership",
    title: "Account Ownership",
    body: "We control the admin logins for the core tools involved (CRM, email, project tracker, billing) and can keep any automation platform (Make, n8n, or Zapier) inside our own company account.",
  },
  {
    id: "source-data",
    title: "Clean-Enough Source Data",
    body: "The required fields (client name, email, deal stage, invoice amount) actually exist in a consistent place—even if they aren't perfect yet.",
  },
  {
    id: "human-gate",
    title: "Human-in-the-Loop Gate Defined",
    body: "We know the exact point where a human reviews and approves output before anything touches a client or moves money.",
  },
  {
    id: "data-boundary",
    title: "Data Boundary Clear",
    body: "We know which fields are safe to pass through standard APIs and which sensitive client records (e.g., tax IDs, regulated legal/financial docs) must stay out of third-party AI prompts.",
  },
] as const;

export type GuardrailId = (typeof GUARDRAILS)[number]["id"];

export type ScoreMap = Record<WorkflowId, Record<CriterionId, number | null>>;

export function emptyScores(): ScoreMap {
  return Object.fromEntries(
    WORKFLOWS.map((workflow) => [
      workflow.id,
      Object.fromEntries(CRITERIA.map((criterion) => [criterion.id, null])),
    ]),
  ) as ScoreMap;
}

export function workflowTotal(scores: Record<CriterionId, number | null>): number | null {
  const values = CRITERIA.map((criterion) => scores[criterion.id]);
  if (values.some((value) => value == null)) return null;
  return values.reduce<number>((sum, value) => sum + (value ?? 0), 0);
}

export type ScoreBand = "ready" | "cleanup" | "manual";

export function interpretScore(score: number): {
  band: ScoreBand;
  title: string;
  body: string;
} {
  if (score >= 19) {
    return {
      band: "ready",
      title: "Ready for Plumbing",
      body: "High-friction, repeatable, and easy to guardrail. This workflow is a prime candidate for a fixed-scope automation build—typically running on $10–$30/month of Make or n8n plumbing inside your own accounts.",
    };
  }
  if (score >= 11) {
    return {
      band: "cleanup",
      title: "Needs Process Cleanup First",
      body: "There's real time to recover, but the steps or data handoffs are still inconsistent. Standardize the SOP first so you don't automate chaos.",
    };
  }
  return {
    band: "manual",
    title: "Keep It Manual for Now",
    body: "Low volume or high judgment. Don't waste budget automating this—revisit in 6 months.",
  };
}

export function completedWorkflows(scores: ScoreMap) {
  return WORKFLOWS.map((workflow) => {
    const total = workflowTotal(scores[workflow.id]);
    return { ...workflow, total };
  }).filter((workflow) => workflow.total != null) as Array<
    (typeof WORKFLOWS)[number] & { total: number }
  >;
}

export function topWorkflows(scores: ScoreMap) {
  const completed = completedWorkflows(scores);
  if (completed.length === 0) return [];
  const top = Math.max(...completed.map((workflow) => workflow.total));
  return completed.filter((workflow) => workflow.total === top);
}

export function recommendation(scores: ScoreMap, guardrailCount: number) {
  const leaders = topWorkflows(scores);
  if (leaders.length === 0) {
    return {
      ready: false,
      headline: "Score at least one workflow to see a recommendation.",
      detail:
        "Rate each criterion from 1 (Low) to 5 (High). Your highest-scoring workflow is the first candidate to inspect—not a mandate to automate everything.",
    };
  }

  const top = leaders[0];
  const interpretation = interpretScore(top.total);
  const names = leaders.map((workflow) => workflow.name).join(" and ");
  const missing = 4 - guardrailCount;

  let guardrailNote =
    "All four guardrail boxes are checked. That does not replace a live mapping, but the control points look defined.";
  if (missing >= 3) {
    guardrailNote =
      "Three or more guardrail boxes are still open. Clean up account ownership, source fields, the human approval point, and the data boundary before any build.";
  } else if (missing >= 1) {
    guardrailNote =
      "Missing 1–2 boxes does not mean you can't automate. It means a short readiness audit should clean up permissions and guardrails before building.";
  }

  let nextStep =
    "Book a 15-minute Workflow Bottleneck Audit. Bring this workflow. We'll map the handoffs live and give you a straight yes or no.";
  if (interpretation.band === "manual") {
    nextStep =
      "Keep this workflow manual for now. If another scored workflow is higher, inspect that one next. A 15-minute call can still confirm whether a different handoff is the better first fix.";
  } else if (interpretation.band === "cleanup" || missing >= 1) {
    nextStep =
      "The cleanest next step is usually a 1-Week Workflow & AI Readiness Audit: map the stack, lock the data boundary, and leave with a blueprint you own. Start with the free 15-minute bottleneck call.";
  }

  return {
    ready: true,
    headline: `${names}: ${top.total} / 25 — ${interpretation.title}`,
    detail: `${interpretation.body} ${guardrailNote} ${nextStep}`,
    topScore: top.total,
    topWorkflow: names,
    band: interpretation.band,
  };
}
