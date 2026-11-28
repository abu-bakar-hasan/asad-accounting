"use client";

import { useId } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { useLanguage } from "@/lib/i18n";
import type { Service } from "../types/service";
import { ServiceVisual } from "./service-visual";

export function ExpandingServiceRow({ service, index, expanded, onExpand, onToggle }: {
  service: Service;
  index: number;
  expanded: boolean;
  onExpand: () => void;
  onToggle: () => void;
}) {
  const visualId = useId();
  const { lang, t } = useLanguage();
  const content = lang === "hi" ? service.hi : service;

  return (
    <article
      className="service-expand-row"
      data-expanded={expanded}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") onExpand(); }}
      onKeyDown={(event) => { if (event.key === "Escape" && expanded) onToggle(); }}
    >
      <h3 className="service-expand-heading">
        <button
          type="button"
          className="service-expand-trigger"
          aria-expanded={expanded}
          aria-controls={visualId}
          onClick={onToggle}
          onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) onExpand(); }}
        >
          <span className="service-expand-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="service-expand-copy">
            <span className="service-expand-title">{content.title}</span>
            <span className="service-expand-description">{content.shortDescription}</span>
          </span>
        </button>
      </h3>
      <div id={visualId} className="service-expand-visual" aria-hidden="true"><ServiceVisual service={service} /></div>
      <Link href={`/services/${service.slug}`} className="service-expand-link" aria-label={t(`View ${content.title}`, `${content.title} देखें`)}>
        <span>{t("View details", "पूरी जानकारी")}</span>
        <HugeiconsIcon icon={ArrowUpRight01Icon} size={20} />
      </Link>
    </article>
  );
}
