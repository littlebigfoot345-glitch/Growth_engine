"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LeadForm } from "@/components/LeadForm";
import {
  CRITERIA,
  GUARDRAILS,
  WORKFLOWS,
  completedWorkflows,
  emptyScores,
  recommendation,
  workflowTotal,
  type CriterionId,
  type GuardrailId,
  type ScoreMap,
  type WorkflowId,
} from "@/lib/scoring";

export function ChecklistApp() {
  const [scores, setScores] = useState<ScoreMap>(emptyScores);
  const [guardrails, setGuardrails] = useState<GuardrailId[]>([]);

  const rec = useMemo(() => recommendation(scores, guardrails.length), [scores, guardrails.length]);
  const completed = completedWorkflows(scores);

  function setScore(workflowId: WorkflowId, criterionId: CriterionId, value: number) {
    setScores((current) => ({
      ...current,
      [workflowId]: {
        ...current[workflowId],
        [criterionId]: value,
      },
    }));
  }

  function toggleGuardrail(id: GuardrailId) {
    setGuardrails((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const extras = {
    checklist_payload: { scores, guardrails },
    top_workflow: rec.ready ? rec.topWorkflow : "",
    top_score: rec.ready ? rec.topScore : null,
    guardrail_count: guardrails.length,
  };

  return (
    <div className="checklist-page">
      <section className="section checklist-hero">
        <div className="wrap">
          <p className="eyebrow">1-page diagnostic</p>
          <h1>The 5-Workflow Readiness Checklist</h1>
          <p className="lede">A 5-Minute Diagnostic for 2–50 Person B2B Service Firms</p>
          <p className="section-copy">
            Find out which repetitive workflows are ready for safe, human-in-the-loop
            automation—and which ones should stay manual for now.
          </p>
          <p className="section-copy">
            <strong>Why this matters:</strong> 74% of U.S. small businesses are testing AI, yet 82%
            stall before deeper integration and only 6% of AI-using SMB workers automate workflows
            (Bluevine, July 2026; U.S. Chamber Foundation/Ipsos, May 2026). The gap isn't tools—it's
            picking the right workflow and putting guardrails around it.
          </p>
          <div className="cta-row no-print">
            <button type="button" className="btn" onClick={() => window.print()}>
              Print / Save as PDF
            </button>
            <Link href="/audit" className="text-link">
              Or book a 15-minute Workflow Bottleneck Audit
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="mobile-score no-print" aria-live="polite">
            <strong>{rec.ready ? rec.headline : "Score a workflow to see your live result"}</strong>
            <span>Guardrails {guardrails.length} / 4</span>
          </div>
        </div>
        <div className="wrap checklist-layout">
          <div>
            <h2>Part 1: Score Your Top 5 Operational Workflows (3 Minutes)</h2>
            <p className="section-copy">
              Pick the <strong>one</strong> workflow below that annoys your team the most right now,
              or score all five to see which one wins. Rate each row <strong>1 (Low)</strong> to{" "}
              <strong>5 (High)</strong> across the five criteria.
            </p>

            {WORKFLOWS.map((workflow) => {
              const total = workflowTotal(scores[workflow.id]);
              return (
                <article className="workflow-card" key={workflow.id}>
                  <header>
                    <div>
                      <p className="letter">{workflow.letter}</p>
                      <h3>{workflow.name}</h3>
                      <p className="muted">{workflow.detail}</p>
                    </div>
                    <p className="score-pill">
                      {total == null ? "— / 25" : `${total} / 25`}
                    </p>
                  </header>
                  <div className="criteria">
                    {CRITERIA.map((criterion) => (
                      <fieldset key={criterion.id}>
                        <legend>
                          {criterion.label}
                          <span>{criterion.hint}</span>
                        </legend>
                        <div className="scale" role="radiogroup" aria-label={`${workflow.name}: ${criterion.label}`}>
                          {[1, 2, 3, 4, 5].map((value) => {
                            const selected = scores[workflow.id][criterion.id] === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                className={selected ? "on" : ""}
                                aria-pressed={selected}
                                onClick={() => setScore(workflow.id, criterion.id, value)}
                              >
                                {value}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    ))}
                  </div>
                </article>
              );
            })}
            <p className="note">
              Tip: Your highest-scoring workflow is your #1 candidate for a fixed-scope sprint. Do
              not try to automate more than one workflow at a time.
            </p>

            <h2>Part 2: The 4-Point Security & Guardrail Check (2 Minutes)</h2>
            <p className="section-copy">
              Before wiring your top-scoring workflow, check every box that is true today:
            </p>
            <div className="guardrails">
              {GUARDRAILS.map((item) => (
                <label key={item.id} className="check-row">
                  <input
                    type="checkbox"
                    checked={guardrails.includes(item.id)}
                    onChange={() => toggleGuardrail(item.id)}
                  />
                  <span>
                    <strong>{item.title}:</strong> {item.body}
                  </span>
                </label>
              ))}
            </div>
            <p className="note">
              Missing 1–2 boxes? That doesn't mean you can't automate—it means you need a short
              readiness audit to clean up permissions and guardrails before building.
            </p>
          </div>

          <aside className="score-rail">
            <div className="rail-card">
              <p className="eyebrow">Live score</p>
              <h2>Part 3: What Your Top Score Means</h2>
              <ul className="live-totals">
                {WORKFLOWS.map((workflow) => {
                  const total = workflowTotal(scores[workflow.id]);
                  return (
                    <li key={workflow.id}>
                      <span>
                        {workflow.letter}. {workflow.name}
                      </span>
                      <strong>{total == null ? "—" : total}</strong>
                    </li>
                  );
                })}
              </ul>
              <p className="muted">Guardrails checked: {guardrails.length} / 4</p>
              <div className={`band ${rec.ready ? rec.band : ""}`}>
                <strong>{rec.headline}</strong>
                <p>{rec.detail}</p>
              </div>
              <ul className="rubric">
                <li>
                  <strong>19–25 Points (Ready for Plumbing):</strong> High-friction, repeatable, and
                  easy to guardrail. This workflow is a prime candidate for a fixed-scope automation
                  build—typically running on $10–$30/month of Make or n8n plumbing inside your own
                  accounts.
                </li>
                <li>
                  <strong>11–18 Points (Needs Process Cleanup First):</strong> There's real time to
                  recover, but the steps or data handoffs are still inconsistent. Standardize the SOP
                  first so you don't automate chaos.
                </li>
                <li>
                  <strong>5–10 Points (Keep It Manual for Now):</strong> Low volume or high judgment.
                  Don't waste budget automating this—revisit in 6 months.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section print-summary">
        <div className="wrap">
          <h2>Score summary</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Workflow</th>
                  {CRITERIA.map((criterion) => (
                    <th key={criterion.id}>{criterion.label}</th>
                  ))}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {WORKFLOWS.map((workflow) => (
                  <tr key={workflow.id}>
                    <td>
                      {workflow.letter}. {workflow.name}
                    </td>
                    {CRITERIA.map((criterion) => (
                      <td key={criterion.id}>{scores[workflow.id][criterion.id] ?? "—"}</td>
                    ))}
                    <td>{workflowTotal(scores[workflow.id]) ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Guardrails checked: {guardrails.length} / 4
            {guardrails.length
              ? ` (${guardrails
                  .map((id) => GUARDRAILS.find((item) => item.id === id)?.title)
                  .join(", ")})`
              : ""}
          </p>
          <p>
            <strong>{rec.headline}</strong> {rec.detail}
          </p>
          {completed.length === 0 ? <p>No workflow fully scored yet.</p> : null}
        </div>
      </section>

      <section className="section no-print" id="checklist-cta">
        <div className="wrap close-grid">
          <div>
            <h2>Want a Second Pair of Eyes on Your Top Score?</h2>
            <p className="section-copy">
              Book a <strong>15-minute Workflow Bottleneck Audit</strong> (zero pitch deck, zero
              lock-in). Bring your highest-scoring workflow from Part 1. We'll map the current
              handoffs live, flag any data or tool gotchas, and tell you plainly whether it's worth
              a fixed-scope build—or if a 10-minute manual tweak solves it faster.
            </p>
            <Link href="/audit" className="btn">
              Book Your 15-Minute Workflow Bottleneck Audit
            </Link>
          </div>
          <div className="optin-card">
            <p className="eyebrow">Save this score</p>
            <h3>Email me the checklist follow-up</h3>
            <p>We'll store your score with the request so the 15-minute call can start from your numbers.</p>
            <LeadForm
              kind="checklist"
              submitLabel="Save My Score"
              successTitle="Score saved."
              successBody="Thanks. If you want a live mapping next, book the 15-minute Workflow Bottleneck Audit and bring your highest-scoring workflow."
              extras={extras}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
