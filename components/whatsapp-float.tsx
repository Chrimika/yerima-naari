import { WhatsAppIcon } from "@/components/icons";
import { WHATSAPP_GROUP_URL } from "@/lib/contact";

/** Always-visible shortcut to the community group (WhatsApp green so it is recognised at once). */
export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Rejoindre le groupe WhatsApp"
      className="group fixed z-50 right-4 bottom-4 sm:right-6 sm:bottom-6 flex items-center gap-2 rounded-full bg-[#25D366] text-white pl-4 pr-4 sm:pr-5 h-14 shadow-[0_14px_30px_-10px_rgb(37_211_102/0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-orange-light"
    >
      <WhatsAppIcon className="w-6 h-6" />
      <span className="hidden sm:inline font-semibold text-sm">Groupe WhatsApp</span>
    </a>
  );
}
