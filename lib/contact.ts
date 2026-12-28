/**
 * Single source of truth for every contact point (WhatsApp, TikTok).
 * Never hardcode these links in a component: import them from here.
 */

/** Public WhatsApp number shown in the TikTok bio. */
export const WHATSAPP_NUMBER = "237678990261";
export const WHATSAPP_NUMBER_DISPLAY = "+237 678 990 261";

export const TIKTOK_HANDLE = "@yerimanaari";
export const TIKTOK_URL = "https://www.tiktok.com/@yerimanaari";

/** Facebook page (link given on 27 Dec 2026, without its tracking parameters). */
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597020440990";

/**
 * TikTok audience, read on the profile on 25 Dec 2026.
 * Update by hand when it grows (shown as social proof on the home page).
 */
export const TIKTOK_FOLLOWERS = "14,9 k";
export const TIKTOK_LIKES = "50,5 k";

/** wa.me link to the public WhatsApp number, optionally with a prefilled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
