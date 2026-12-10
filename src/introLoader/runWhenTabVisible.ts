const VISIBILITY_EVENT = "visibilitychange";

// Browsers pause animation frames in background tabs; waiting means a site opened in a new
// background tab still plays its intro when the visitor switches to it.
export function runWhenTabVisible(start: () => void): () => void {
  if (document.visibilityState === "visible") {
    start();
    return () => {};
  }
  const onChange = () => {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener(VISIBILITY_EVENT, onChange);
    start();
  };
  document.addEventListener(VISIBILITY_EVENT, onChange);
  return () => document.removeEventListener(VISIBILITY_EVENT, onChange);
}
