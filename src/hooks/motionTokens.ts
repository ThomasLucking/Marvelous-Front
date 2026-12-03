/** Reads a motion token from CSS at run time, so timing lives in tokens.css only. */
export function motionToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** A duration token ("120ms" or "0.12s") in milliseconds. */
export function motionMs(name: string) {
  const v = motionToken(name);
  return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000;
}
