export const ATTRIBUTION_KEY = "ge-attribution";

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landing_path: string;
};

const EMPTY: Attribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  referrer: "",
  landing_path: "",
};

function clip(value: string | null | undefined, max = 200) {
  return (value ?? "").trim().slice(0, max);
}

export function readAttributionFromSearch(search: string, path: string, referrer: string): Attribution {
  const params = new URLSearchParams(search);
  return {
    utm_source: clip(params.get("utm_source")),
    utm_medium: clip(params.get("utm_medium")),
    utm_campaign: clip(params.get("utm_campaign")),
    utm_content: clip(params.get("utm_content")),
    utm_term: clip(params.get("utm_term")),
    referrer: clip(referrer, 500),
    landing_path: clip(path, 300),
  };
}

export function loadAttribution(): Attribution {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Attribution>;
    return { ...EMPTY, ...parsed };
  } catch {
    return EMPTY;
  }
}

export function saveAttribution(next: Attribution) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
}

export function captureAttribution() {
  if (typeof window === "undefined") return EMPTY;
  const existing = loadAttribution();
  const incoming = readAttributionFromSearch(
    window.location.search,
    `${window.location.pathname}${window.location.search}`,
    document.referrer,
  );
  const hasUtm = Boolean(
    incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign ||
      incoming.utm_content ||
      incoming.utm_term,
  );
  if (!existing.landing_path) {
    saveAttribution(incoming);
    return incoming;
  }
  if (hasUtm) {
    const merged = {
      ...existing,
      ...incoming,
      landing_path: existing.landing_path || incoming.landing_path,
      referrer: existing.referrer || incoming.referrer,
    };
    saveAttribution(merged);
    return merged;
  }
  return existing;
}
