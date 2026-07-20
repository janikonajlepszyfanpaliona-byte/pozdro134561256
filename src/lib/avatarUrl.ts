/**
 * Proxuje URL avatara przez nasz API route żeby ominąć blokady CORS/Referer YouTube CDN
 */
export function avatarUrl(originalUrl: string): string {
  return `/api/avatar?url=${encodeURIComponent(originalUrl)}`;
}
