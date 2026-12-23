import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            GE
          </span>
          <span>
            <strong>Growth Engine</strong>
            <em>Plumbing, Not Sci-Fi</em>
          </span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#mechanism">How it works</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#pilot">Founding Pilot</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/checklist">Checklist</Link>
        </nav>
        <Link href="/audit" className="btn btn-small">
          Book a 15-min audit
        </Link>
      </div>
      <nav className="nav-mobile wrap" aria-label="Primary mobile">
        <Link href="/#mechanism">How it works</Link>
        <Link href="/#pricing">Pricing</Link>
        <Link href="/#pilot">Pilot</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/checklist">Checklist</Link>
      </nav>
    </header>
  );
}
