export const ASSET_BASE = "https://gandhinagaruniversity.online";

export function asset(path: string): string {
  return `${ASSET_BASE}${path}`;
}
