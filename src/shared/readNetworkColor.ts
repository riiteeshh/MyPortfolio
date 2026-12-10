const NETWORK_COLOR_VAR = "--network";

export function readNetworkColor(): string {
  return getComputedStyle(document.documentElement).getPropertyValue(NETWORK_COLOR_VAR).trim();
}
