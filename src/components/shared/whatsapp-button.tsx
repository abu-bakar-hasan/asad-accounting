"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n";
import { business } from "@/config/business";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  text,
  hiText,
  className,
}: {
  text?: string;
  hiText?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  const label = t(text ?? "Chat on WhatsApp", hiText ?? "WhatsApp पर बात करें");
  const message = t(
    "Hello Asad ji, I need help with accounting or tax work.",
    "नमस्ते असद जी, मुझे अकाउंटिंग या टैक्स के काम में मदद चाहिए।"
  );

  return (
    <a
      href={getWhatsAppUrl(business.phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "bg-brand-900 hover:bg-brand-800 text-white font-medium px-6 py-3.5 rounded-xl transition-colors inline-flex items-center justify-center gap-2 text-sm shadow-sm",
        className
      )}
    >
      <span>{label}</span>
      <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} />
    </a>
  );
}
