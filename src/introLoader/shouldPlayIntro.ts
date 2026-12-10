import { INTRO_SEEN_KEY } from "./introSeenScript";

let decision: boolean | null = null;

// Memoised per page load: React Strict Mode runs effects twice in development, and the second
// run would otherwise read the flag the first run just wrote.
export function shouldPlayIntro(): boolean {
  if (decision !== null) return decision;
  decision = sessionStorage.getItem(INTRO_SEEN_KEY) === null;
  sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  return decision;
}
