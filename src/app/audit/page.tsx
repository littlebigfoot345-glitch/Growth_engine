import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Book a 15-Minute Workflow Bottleneck Audit",
  description:
    "Bring one repetitive workflow. Leave with a straight yes or no on whether it is worth automating.",
};

export default function AuditPage() {
  return (
    <section className="section">
      <div className="wrap audit-grid">
        <div>
          <p className="eyebrow">15-minute diagnostic</p>
          <h1>Book a Workflow Bottleneck Audit</h1>
          <p className="section-copy">
            No slide deck and no pressure. You bring one repetitive workflow that annoys your team.
            We map the current tool handoffs live, spot any data or privacy gotchas, and give you a
            straight answer: whether it's worth a fixed-scope build, needs quick SOP cleanup first,
            or should stay manual.
          </p>
          <ul className="plain-list">
            <li>Bring one workflow: lead intake, onboarding, reporting, billing, or triage.</li>
            <li>We'll ask where the copy-paste happens and where a human should approve.</li>
            <li>You'll leave with a yes, a "clean the SOP first," or a keep-it-manual.</li>
          </ul>
          <p className="note">
            Founding Pilot, Clients 1–3: if you later start the 1-Week Audit and proceed to the
            Sprint, 100% of the Audit fee is credited toward the Sprint.
          </p>
        </div>
        <div className="form-card">
          <h2>Request a time</h2>
          <LeadForm
            kind="audit"
            submitLabel="Request My 15-Minute Audit"
            successTitle="We'll follow up to confirm a time."
            successBody="Your bottleneck notes are in. We'll reply by email to lock a 15-minute window. No pitch deck, and no obligation to buy an Audit or Sprint."
          />
        </div>
      </div>
    </section>
  );
}
