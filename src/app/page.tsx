import Link from "next/link";
import { Faq } from "@/components/Faq";
import { LeadForm } from "@/components/LeadForm";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">For 2–50 Person U.S. B2B Service Firms ($500K–$5M Revenue)</p>
            <h1>Stop Paying for AI Tools That Don't Talk to Each Other. Fix One Operational Bottleneck in 14 Days.</h1>
            <p className="lede">
              Fixed-scope, human-in-the-loop workflow plumbing connecting your existing CRM, inbox,
              project tracker, and billing tools—built inside your own accounts, with zero mystery
              retainers.
            </p>
            <div className="cta-row">
              <Link href="/audit" className="btn">
                Book a 15-Minute Workflow Bottleneck Audit
              </Link>
              <Link href="/checklist" className="text-link">
                Or grab the free 1-page <strong>5-Workflow Readiness Checklist</strong> (5-minute
                self-score)
              </Link>
            </div>
            <ul className="trust-bar">
              <li>Built inside <em>your</em> Make, n8n, or Zapier accounts</li>
              <li>Mandatory human approval before anything touches a client</li>
              <li>Fixed scope & clear turnaround—no open-ended retainers</li>
            </ul>
          </div>
          <aside className="hero-panel" aria-label="Offer snapshot">
            <p className="panel-kicker">Fixed-scope ladder</p>
            <ol>
              <li>
                <span>01</span>
                <div>
                  <strong>1-Week Audit</strong>
                  <p>$750–$1,500 · blueprint you keep</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>2-Week Sprint</strong>
                  <p>$2,500–$5,000 · one workflow, live</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Optional Retainer</strong>
                  <p>$1,000–$2,500/mo · cancel anytime</p>
                </div>
              </li>
            </ol>
            <p className="panel-note">Founding Pilot: Clients 1–3 get 100% of the Audit fee credited toward the Sprint.</p>
          </aside>
        </div>
      </section>

      <section className="section" id="problem">
        <div className="wrap">
          <p className="eyebrow">The problem</p>
          <h2>You Don't Have an AI Tool Problem. You Have a Plumbing Problem.</h2>
          <p className="section-copy">
            Most small agencies, bookkeeping firms, recruiting shops, and consultancies are already
            paying for AI subscriptions. Yet your team is still manually copying lead details from
            forms into your CRM, rebuilding client kickoff folders from scratch, pulling Friday
            status numbers by hand, and chasing late invoices.
          </p>
          <p className="section-copy">You aren't behind—the data shows almost everyone is stuck in the exact same spot:</p>
          <div className="stat-grid">
            <article>
              <p className="stat">74% / 82%</p>
              <p>
                of U.S. small businesses are actively using or testing AI—yet <strong>82%</strong> hit
                roadblocks preventing deeper integration, and <strong>24%</strong> report seeing no
                ROI yet because they're stuck in trial-and-error{" "}
                <cite>(Bluevine, July 2026, n=942)</cite>.
              </p>
            </article>
            <article>
              <p className="stat">14–15%</p>
              <p>
                of surveyed SMBs have integrated AI into core operations{" "}
                <cite>(Goldman Sachs 10,000 Small Businesses / Alumni surveys, 2026, via Forbes)</cite>.
              </p>
            </article>
            <article>
              <p className="stat">6%</p>
              <p>
                of AI-using SMB workers actually automate workflows{" "}
                <cite>(U.S. Chamber of Commerce Foundation & Ipsos, May 2026)</cite>.
              </p>
            </article>
            <article>
              <p className="stat">46%</p>
              <p>
                of technical leaders point to integrating with existing systems. Fewer than{" "}
                <strong>15%</strong> cite budget as the main blocker, and roughly{" "}
                <strong>two-thirds</strong> point to disconnected data silos{" "}
                <cite>(Anthropic 2026; Jitterbit 2026)</cite>.
              </p>
            </article>
          </div>
          <p className="section-copy">
            Buying another chat seat won't connect your pipes. And bolting on hype-driven
            "autonomous bots" without guardrails usually makes things worse—Gartner projects{" "}
            <strong>more than 40% of agentic AI projects will fail</strong> due to escalating costs,
            unclear business value, or inadequate risk controls <cite>(IT Pro, Dec 2026)</cite>.
          </p>
          <p className="section-copy">
            Meanwhile, the SMBs that <em>do</em> get past shallow trial-and-error see real capacity
            return: in Bluevine's July 2026 survey, <strong>48% of AI-using SMBs reported saving 4+
            hours per week per team member</strong>. That is a market benchmark, not a guarantee for
            your firm. The difference isn't better prompts—it's reliable operational plumbing.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="mechanism">
        <div className="wrap">
          <p className="eyebrow">The mechanism</p>
          <h2>How Safe, Human-in-the-Loop Automation Actually Works</h2>
          <p className="section-copy">
            <strong>78% of U.S. SMBs still don't trust AI to handle basic tasks</strong>, with{" "}
            <strong>33% citing data security and privacy</strong> (up 10 points from 2025) and{" "}
            <strong>31% citing accuracy concerns</strong> <cite>(Bluevine, July 2026)</cite>. That
            skepticism is healthy.
          </p>
          <p className="section-copy">
            We don't build unsupervised bots that email your clients or overwrite financial records.
            Every build follows three non-negotiable engineering rules:
          </p>
          <div className="rule-grid">
            <article>
              <p className="rule-num">01</p>
              <h3>Deterministic Plumbing First</h3>
              <p>
                Rule-based workflows handle the repetitive copy-paste (logging form entries, checking
                CRM duplicates, creating kickoff folders, drafting routine updates) so behavior is
                predictable.
              </p>
            </article>
            <article>
              <p className="rule-num">02</p>
              <h3>A Human on the Approval Switch</h3>
              <p>
                Anything client-facing or financially sensitive stops at a mandatory human approval
                gate—like a Slack confirmation button or an email Draft folder. Nothing sends until
                your team reviews and approves it.
              </p>
            </article>
            <article>
              <p className="rule-num">03</p>
              <h3>100% Client Account Ownership & Data Boundaries</h3>
              <p>
                Every workflow is built inside <em>your</em> Make, n8n, or Zapier workspace with
                scoped permissions and a plain-English data-handling checklist specifying which
                fields stay out of third-party AI prompts. If you ever want to pause or edit a
                workflow, you hold the keys.
              </p>
            </article>
          </div>

          <div className="example-card">
            <p className="eyebrow">Illustrative Example: Guardrailed Lead Intake Workflow</p>
            <p className="note">Illustrative architecture pattern—not a client case study.</p>
            <ol className="flow">
              <li>
                <strong>Trigger:</strong> Prospect submits your website inquiry form.
              </li>
              <li>
                <strong>Log & Enrich (Deterministic):</strong> Workflow checks your CRM for
                duplicates, creates or updates the contact record, and logs the source.
              </li>
              <li>
                <strong>Stage Draft (Bounded AI):</strong> Using your approved service scope, the
                workflow drafts a short, plain-English reply and 2–3 discovery questions.
              </li>
              <li>
                <strong>Human Gate (Mandatory):</strong> The draft lands in Slack or your email
                Drafts folder with the CRM link. A team member reviews it and clicks send.
              </li>
              <li>
                <strong>Exception Alert:</strong> Missing field or API hiccup? The workflow alerts a
                human immediately instead of guessing.
              </li>
            </ol>
          </div>

          <h3 className="subhead">Transparent Underlying Software Costs (2026 Benchmarks)</h3>
          <p className="section-copy">
            You pay your automation platform directly—no hidden markups. For typical multi-step
            workflows (~1,000 automated runs at higher multi-step volume,{" "}
            <cite>TrustLoud / OpsThrive, Dec 2026</cite>):
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Typical 2026 cost</th>
                  <th>Best fit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Make (Core)</td>
                  <td>~$9–$16/month</td>
                  <td>Visual multi-step SaaS plumbing (HubSpot, Slack, Google Workspace, QuickBooks).</td>
                </tr>
                <tr>
                  <td>n8n Cloud</td>
                  <td>€20/month</td>
                  <td>Deeper customization or a future self-hosted path for stricter data control.</td>
                </tr>
                <tr>
                  <td>Zapier</td>
                  <td>~$89/month at higher multi-step volume</td>
                  <td>Niche connectors, though unoptimized Zaps get expensive fast.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="section-copy">
            Choosing the right platform and batching triggers cleanly typically cuts underlying
            automation software costs by 70%+ compared to sprawling, unoptimized multi-step Zaps.
          </p>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="wrap">
          <p className="eyebrow">The offer</p>
          <h2>Scoped Like Engineering. Priced Up Front.</h2>
          <p className="section-copy">
            Larger custom agencies often charge $3,000–$15,000/month on open-ended discovery
            retainers <cite>(DevShopVault, 2026)</cite>. We break the work into clear, fixed-scope
            steps so you never pay for a mystery box.
          </p>
          <div className="price-grid">
            <article>
              <p className="step">Step 1</p>
              <h3>1-Week Workflow & AI Readiness Audit</h3>
              <p className="price">$750–$1,500 <span>Fixed Scope</span></p>
              <p className="muted">For firms that want a clear blueprint before committing to a build.</p>
              <ul>
                <li>Live walkthrough and scoring of your top 5 operational workflows (Lead Intake, Client Onboarding, Status Reporting, Billing Handoffs, Internal Triage).</li>
                <li>Selection of the single highest-leverage bottleneck to fix first.</li>
                <li>Plain-English data-handling and security guardrail checklist for your stack.</li>
                <li>Complete technical build specification + exact monthly software cost estimate (Make, n8n, or Zapier).</li>
                <li><strong>Yours to keep:</strong> Hand the blueprint to your internal team, or roll it straight into Step 2.</li>
              </ul>
            </article>
            <article className="featured">
              <p className="step">Step 2</p>
              <h3>2-Week Fixed-Scope Workflow Sprint</h3>
              <p className="price">$2,500–$5,000 <span>Fixed Scope</span></p>
              <p className="muted">For firms ready to eliminate one recurring bottleneck in 14 days.</p>
              <ul>
                <li>End-to-end build and testing of one agreed workflow inside your own accounts.</li>
                <li>Mandatory human-in-the-loop approval gates and exception alerts.</li>
                <li>Clean documentation, SOPs, and a recorded walkthrough for your team (so staff actually adopt it without friction).</li>
                <li>14-day post-launch stabilization check to verify smooth live runs.</li>
              </ul>
            </article>
            <article>
              <p className="step">Step 3</p>
              <h3>Optional Managed Ops Retainer</h3>
              <p className="price">$1,000–$2,500/month <span>Cancel Anytime</span></p>
              <p className="muted">Only if you want ongoing maintenance and new workflows wired each month.</p>
              <ul>
                <li>Proactive monitoring and fixes when connected SaaS APIs or fields change.</li>
                <li>Monthly workflow tuning or incremental new plumbing builds.</li>
                <li>Zero long-term contracts—pause or cancel anytime, and every workflow stays in your accounts.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-ink" id="pilot">
        <div className="wrap">
          <p className="eyebrow light">Launch offer</p>
          <h2>Founding Pilot Program (3 Spots Open)</h2>
          <p className="section-copy light">
            Here is the honest truth: we are launching this productized service now, which means we
            do not have a wall of client logos or fabricated ROI claims to show you yet. Instead of
            pretending we do, we are opening <strong>3 Founding Pilot spots</strong> with direct
            upside for early clients:
          </p>
          <div className="pilot-grid">
            <article>
              <h3>100% Audit-to-Sprint Credit</h3>
              <p>
                If you start with the 1-Week Workflow & AI Readiness Audit ($750–$1,500) and decide
                to move forward with the 2-Week Sprint, your full Audit fee is credited toward the
                Sprint price.
              </p>
            </article>
            <article>
              <h3>Direct Principal Delivery</h3>
              <p>You work directly with the builder from diagnostic through deployment and team walkthrough.</p>
            </article>
            <article>
              <h3>What we ask in return</h3>
              <p>
                Candid feedback on the experience, a 30-day before/after time-tracking check on the
                workflow we built, and—<em>only if the workflow delivers verified value</em>—permission
                to publish the real before/after results (named or anonymized, your choice).
              </p>
            </article>
          </div>
          <p className="section-copy light">
            No fake countdowns. Once 3 Founding Pilot clients are active, we close pilot terms while
            we build and document those deployments.
          </p>
          <Link href="/audit" className="btn btn-light">
            Apply for a Founding Pilot Slot (Book Your 15-Min Bottleneck Audit)
          </Link>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap narrow">
          <p className="eyebrow">FAQ</p>
          <h2>Straight Answers to Common Questions</h2>
          <Faq />
        </div>
      </section>

      <section className="section section-alt" id="start">
        <div className="wrap close-grid">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Ready to See Which Workflow Is Worth Fixing First?</h2>
            <p className="section-copy">
              Bring one repetitive process to a 15-minute Workflow Bottleneck Audit. You'll leave
              with a clear yes or no on whether it's ready for safe, fixed-scope plumbing—even if we
              never work together.
            </p>
            <Link href="/audit" className="btn">
              Book Your 15-Minute Workflow Bottleneck Audit
            </Link>
          </div>
          <div className="optin-card">
            <p className="eyebrow">Not ready for a call yet?</p>
            <h3>Get the free 1-Page "5-Workflow Readiness Checklist"</h3>
            <p>
              Score your firm's Lead Intake, Onboarding, Reporting, Billing, and Triage in 5 minutes.
            </p>
            <LeadForm
              kind="checklist"
              compact
              submitLabel="Send Me the Checklist"
              successTitle="Your checklist is ready."
              successBody="Open the interactive 5-Workflow Readiness Checklist and score Lead Intake, Onboarding, Reporting, Billing, and Triage. We'll keep your email on file if you want a second pair of eyes later."
            />
          </div>
        </div>
      </section>
    </>
  );
}
