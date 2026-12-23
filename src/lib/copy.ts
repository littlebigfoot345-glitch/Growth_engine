export const SITE = {
  name: "Growth Engine",
  tagline: "Plumbing, Not Sci-Fi",
  audience: "For 2–50 Person U.S. B2B Service Firms ($500K–$5M Revenue)",
};

export const FAQS = [
  {
    q: "We tried automations before and spent more time babysitting them than doing the work. How is this different?",
    a: "Most fragile automations fail for two reasons: they try to automate messy, inconsistent steps, or they let AI take unsupervised actions. We only wire rule-based workflows where the source data is clean enough to trust, put a human approval gate before anything client-facing, and build explicit exception alerts so broken fields flag you immediately instead of failing silently.",
  },
  {
    q: "How do you protect our client data and privacy?",
    a: "Everything is built inside your own company accounts (Make, n8n, or Zapier) using scoped permissions—never on a mystery third-party server. During the Audit, we document a plain-English data boundary so regulated or sensitive client fields (like tax IDs or confidential legal/financial records) never touch third-party AI prompts.",
  },
  {
    q: "I don't want an open-ended agency retainer with unclear ROI.",
    a: "Neither would we. That's why we never start with a retainer. You can start with a fixed-scope 1-Week Audit ($750–$1,500) that gives you a portable blueprint you own, move to a 2-Week Fixed-Scope Sprint ($2,500–$5,000) only if the math makes sense, and treat the Managed Ops Retainer as 100% optional and cancel-anytime.",
  },
  {
    q: "Where are your client case studies?",
    a: "We're launching this productized offer now, so we don't have published client case studies yet—and we won't invent them. That's why we're offering 3 Founding Pilot spots with 100% of the Audit fee credited toward the Sprint, direct principal delivery, and full ownership inside your own accounts in exchange for honest before/after measurement once the workflow proves itself.",
  },
  {
    q: "Can't we just wire this ourselves in Zapier?",
    a: "You can—and if you have someone internally with the time to map exceptions, handle permissions, and maintain it, you should. Most 2–50 person firms hire us because owners don't have 20 hours to debug webhooks, and architecting cleanly on Make (~$9–$16/mo) or n8n (€20/mo) instead of sprawling Zaps (~$89/mo at higher volume) avoids runaway software bills and fragile setups. Plus, if you do the 1-Week Audit, you're welcome to take our spec and build it in-house.",
  },
  {
    q: "What happens if our team pushes back on using it?",
    a: "Staff resistance is real (17% of firms report it — BCC/Essex via IT Pro, 2026), usually because someone forces a brand-new app on a busy team. We build inside the tools your team already lives in (your current CRM, Slack, email, and billing software) and deliver a plain-English walkthrough so it removes grunt work instead of adding another dashboard.",
  },
  {
    q: "Why start with just one workflow instead of automating our whole business?",
    a: "Because multi-workflow \"transformations\" stall out and burn budget. Fixing one high-friction bottleneck cleanly in 14 days lets you measure real hours saved over 30 days before deciding whether a second workflow is worth funding.",
  },
  {
    q: "What actually happens on the 15-minute Workflow Bottleneck Audit call?",
    a: "No slide deck and no pressure. You bring one repetitive workflow that annoys your team. We map the current tool handoffs live, spot any data or privacy gotchas, and give you a straight answer: whether it's worth a fixed-scope build, needs quick SOP cleanup first, or should stay manual.",
  },
];

export const TEAM_SIZES = ["2–5", "6–15", "16–30", "31–50"] as const;

export const TIME_WINDOWS = [
  "Weekday mornings (ET)",
  "Weekday middays (ET)",
  "Weekday afternoons (ET)",
  "Flexible this week",
] as const;
