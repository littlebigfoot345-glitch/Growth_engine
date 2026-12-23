# Growth Engine

Conversion site for a productized B2B workflow automation service: fixed-scope audits and sprints for 2–50 person U.S. B2B service firms.

## Pages

- `/` — conversion landing page
- `/checklist` — interactive 5-Workflow Readiness Checklist
- `/audit` — 15-minute Workflow Bottleneck Audit request form

## Local development

```bash
npm install
npm run dev
```

Lead and checklist submissions are stored in Postgres when `DATABASE_URL` is set. Locally, the app uses PGlite in `.pglite/`.

UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) are captured on first landing and stored with each submission.

## Proof standard

This site uses verified 2026 market benchmarks with citations. It does not invent client logos, testimonials, or case studies.
