import { SiWhatsapp } from "react-icons/si";

const WA_URL =
  "https://wa.me/919946256859?text=Hi%2C%20I%27m%20interested%20in%20Neelikeshadhi%20Haircare%20products.%20Please%20share%20more%20details.";

export function FloatingWhatsApp() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-[#0f1a14] shadow-elevated hover:scale-105 transition-smooth group"
      aria-label="Chat on WhatsApp"
      data-ocid="floating_whatsapp.button"
    >
      <SiWhatsapp className="w-5 h-5 flex-shrink-0" />
      <span className="text-xs font-body font-semibold tracking-wide hidden sm:inline overflow-hidden max-w-0 group-hover:max-w-[8rem] transition-all duration-300 whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
}
