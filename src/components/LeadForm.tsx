"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { loadAttribution } from "@/lib/attribution";
import { TEAM_SIZES, TIME_WINDOWS } from "@/lib/copy";

type Kind = "audit" | "checklist";

type Props = {
  kind: Kind;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  compact?: boolean;
  extras?: Record<string, unknown>;
};

export function LeadForm({ kind, submitLabel, successTitle, successBody, compact, extras }: Props) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const defaults = useMemo(
    () => ({
      name: "",
      email: "",
      company: "",
      team_size: "",
      bottleneck: "",
      preferred_window: "",
    }),
    [],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    setFieldErrors({});

    const form = new FormData(event.currentTarget);
    const attribution = loadAttribution();
    const payload = {
      kind,
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      team_size: String(form.get("team_size") ?? ""),
      bottleneck: String(form.get("bottleneck") ?? ""),
      preferred_window: String(form.get("preferred_window") ?? ""),
      website: String(form.get("website") ?? ""),
      ...attribution,
      ...extras,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };
      if (!response.ok) {
        setFieldErrors(body.fieldErrors ?? {});
        setError(body.error ?? "Something went wrong. Try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Request received</p>
        <h3>{successTitle}</h3>
        <p>{successBody}</p>
        {kind === "checklist" ? (
          <p className="after-optin">
            <Link href="/checklist">Open the 5-Workflow Readiness Checklist</Link>
          </p>
        ) : (
          <p className="after-optin">
            <Link href="/checklist">Score your workflows while you wait</Link>
          </p>
        )}
      </div>
    );
  }

  return (
    <form className={`lead-form ${compact ? "compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {kind === "audit" || !compact ? (
        <label>
          Name
          <input name="name" defaultValue={defaults.name} autoComplete="name" required={kind === "audit"} />
          {fieldErrors.name ? <span className="field-error">{fieldErrors.name}</span> : null}
        </label>
      ) : null}

      <label>
        Work email
        <input name="email" type="email" defaultValue={defaults.email} autoComplete="email" required />
        {fieldErrors.email ? <span className="field-error">{fieldErrors.email}</span> : null}
      </label>

      {kind === "audit" ? (
        <>
          <label>
            Company
            <input name="company" defaultValue={defaults.company} autoComplete="organization" required />
            {fieldErrors.company ? <span className="field-error">{fieldErrors.company}</span> : null}
          </label>
          <label>
            Team size
            <select name="team_size" defaultValue="" required>
              <option value="" disabled>
                Select team size
              </option>
              {TEAM_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} people
                </option>
              ))}
            </select>
            {fieldErrors.team_size ? <span className="field-error">{fieldErrors.team_size}</span> : null}
          </label>
          <label className="full">
            Biggest manual bottleneck
            <textarea
              name="bottleneck"
              rows={4}
              required
              placeholder="Example: inbound form leads sit in Gmail until someone copies them into HubSpot and drafts a reply."
            />
            {fieldErrors.bottleneck ? <span className="field-error">{fieldErrors.bottleneck}</span> : null}
          </label>
          <label className="full">
            Preferred time window
            <select name="preferred_window" defaultValue="" required>
              <option value="" disabled>
                Select a window
              </option>
              {TIME_WINDOWS.map((window) => (
                <option key={window} value={window}>
                  {window}
                </option>
              ))}
            </select>
            {fieldErrors.preferred_window ? (
              <span className="field-error">{fieldErrors.preferred_window}</span>
            ) : null}
          </label>
        </>
      ) : (
        <label>
          Company <span className="optional">(optional)</span>
          <input name="company" autoComplete="organization" />
        </label>
      )}

      {error ? <p className="form-error full">{error}</p> : null}

      <div className="full form-actions">
        <button className="btn" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </button>
        <p className="fine-print">
          We use this to reply about your workflow. We do not sell your details. Market benchmarks on
          this site are not a promise of hours saved for your firm.
        </p>
      </div>
    </form>
  );
}
