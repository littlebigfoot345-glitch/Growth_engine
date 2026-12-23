import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand-inline">Growth Engine</p>
          <p>
            Fixed-scope, human-in-the-loop workflow plumbing for 2–50 person U.S. B2B service firms.
            Built inside your own accounts.
          </p>
        </div>
        <div>
          <p className="footer-label">Start here</p>
          <Link href="/audit">Book a 15-minute Workflow Bottleneck Audit</Link>
          <Link href="/checklist">5-Workflow Readiness Checklist</Link>
        </div>
        <div>
          <p className="footer-label">Proof standard</p>
          <p>
            Market figures on this site are third-party 2026 benchmarks, cited in place. We do not
            publish client logos, testimonials, or ROI claims we have not verified.
          </p>
        </div>
      </div>
    </footer>
  );
}
