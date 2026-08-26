export const ECHO_KEY = "the-file-rates-you";

export const VALID_FOUND = [
  "jwt",
  "shadow",
  "wellknown",
  "robots",
  "echo",
  "header",
  "comment",
  "tag",
  "nested",
  "mode",
  "source",
] as const;

export type Found = (typeof VALID_FOUND)[number];

export function parseFound(raw: string | null | undefined): Found[] {
  if (!raw) return [];
  const parts = raw
    .split(/[,+\s]+/)
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);
  const allowed = new Set<string>(VALID_FOUND);
  const uniq: Found[] = [];
  for (const p of parts) {
    if (allowed.has(p) && !uniq.includes(p as Found)) uniq.push(p as Found);
  }
  return uniq;
}

export function computeScore(found: Found[]): number {
  if (found.length === 0) return 3;
  return Math.min(10, 3 + found.length);
}

export function roast(score: number, found: Found[]): string {
  const has = (k: Found) => found.includes(k);

  if (score >= 10) return "you came to rate a file. the file kept you.";
  if (score === 9) return "one stone left unturned. still dangerous.";
  if (!has("tag") && has("source")) return "read the source. skipped the graveyard. 6th sense, no shovel.";
  if (!has("tag")) return "decoded the door. never opened the vault.";
  if (!has("jwt")) return "walked in the front. missed the token on the floor.";
  if (!has("robots") && !has("wellknown")) return "followed urls. never asked what was disallowed.";
  if (!has("nested")) return "found the example. did not unfold it.";
  if (!has("header") && !has("comment")) return "rendered the page. never inspected it.";
  if (score <= 4) return "brought a key. did not look around.";
  return "close. production would have eaten you slower.";
}

export function verdict(score: number): string {
  if (score >= 10) return "ECHO KEEPS YOU";
  if (score >= 8) return "LISTENING CONFIRMED";
  if (score >= 6) return "SIGNAL LOCKED";
  if (score >= 4) return "NOISE FLOOR";
  return "UNRATED";
}

export function tweetText(score: number, roastLine: string): string {
  return `the .env rated me ${score}/10\n${roastLine}`;
}
