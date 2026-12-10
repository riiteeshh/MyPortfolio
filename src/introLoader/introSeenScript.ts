export const INTRO_SEEN_KEY = "intro-seen";
const INTRO_SEEN_ATTRIBUTE = "data-intro-seen";

// Runs in <head> before first paint so a returning visitor never sees the overlay flash.
// Blocked storage throws; the catch leaves the attribute unset, so the intro simply plays.
export const INTRO_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}"))document.documentElement.setAttribute("${INTRO_SEEN_ATTRIBUTE}","")}catch(e){}`;
