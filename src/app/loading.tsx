"use client";

import { Container } from "@/components/layout/container";
import { useLanguage } from "@/lib/i18n";

export default function Loading() {
  const { t } = useLanguage();

  return (
    <div className="py-24 text-center">
      <Container className="space-y-4 max-w-sm">
        <div className="w-8 h-8 rounded-full border-2 border-brand-900 border-t-transparent animate-spin mx-auto"></div>
        <p className="text-xs text-muted">{t("Loading...", "लोड हो रहा है...")}</p>
      </Container>
    </div>
  );
}
