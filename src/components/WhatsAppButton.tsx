import { useTranslation } from "react-i18next";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "250788441241";
const WHATSAPP_MESSAGE =
  "Hello Ecole Internationale La Racine, I would like to make an inquiry about admissions.";

export function WhatsAppButton() {
  const { t } = useTranslation();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition-all transform hover:-translate-y-1 flex-shrink-0"
      aria-label={t("btnWhatsApp")}
    >
      <div className="flex items-center gap-2">
        <Phone size={18} strokeWidth={2.25} />
        <span className="text-sm font-medium hidden sm:block">{t("btnWhatsApp")}</span>
      </div>
      <MessageCircle size={20} strokeWidth={2} />
    </a>
  );
}

export function WhatsAppInline() {
  const { t } = useTranslation();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-md transition-colors"
      aria-label={t("btnWhatsApp")}
    >
      <MessageCircle size={16} strokeWidth={2} />
      {t("btnWhatsApp")}
    </a>
  );
}
