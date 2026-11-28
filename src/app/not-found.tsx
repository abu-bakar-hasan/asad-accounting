"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/container";
import { useLanguage } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="py-24 text-center">
      <Container className="space-y-6 max-w-lg">
        <span className="text-4xl font-mono font-bold text-brand-900 block">
          404
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t("Page not found", "यह पेज नहीं मिला")}
        </h1>
        <p className="text-sm text-muted">
          {t(
            "This link may be broken or moved. Go back to the home page.",
            "यह लिंक बदल गया है या मौजूद नहीं है। होम पेज पर वापस जाएं।"
          )}
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="bg-brand-900 hover:bg-brand-800 text-white font-medium px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2 text-xs"
          >
            <span>{t("Back to Home", "होम पेज पर जाएं")}</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
          </Link>
        </div>
      </Container>
    </main>
  );
}
