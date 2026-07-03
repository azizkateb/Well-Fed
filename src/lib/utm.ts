export type UtmData = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landing_url: string;
  referrer: string;
};

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const EMPTY: UtmData = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  landing_url: "",
  referrer: "",
};

/**
 * يقرأ بارامترات UTM من رابط الصفحة لمعرفة مصدر كل عميل.
 */
export function getUtmData(): UtmData {
  if (typeof window === "undefined") return EMPTY;

  const params = new URLSearchParams(window.location.search);
  const data: UtmData = { ...EMPTY };

  for (const key of UTM_KEYS) {
    data[key] = params.get(key) ?? "";
  }
  data.landing_url = window.location.href;
  data.referrer = document.referrer || "";

  return data;
}
