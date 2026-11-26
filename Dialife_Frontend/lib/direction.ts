import type { Direction } from "@/types";

const RTL_LANGUAGES = new Set(["fa", "ar", "he", "ur", "ps", "ckb"]);

/** Derive a text direction from a language tag (`fa`, `fa-IR`, ...). */
export function getDirection(lang: string): Direction {
  const primary = lang.toLowerCase().split("-")[0] ?? "";
  return RTL_LANGUAGES.has(primary) ? "rtl" : "ltr";
}

export function isRtl(lang: string): boolean {
  return getDirection(lang) === "rtl";
}
