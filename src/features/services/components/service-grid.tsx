"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import type { Service, ServiceCategory } from "../types/service";
import { ServiceCard } from "./service-card";

export function ServiceGrid({
  services,
  categories,
}: {
  services: Service[];
  categories: ServiceCategory[];
}) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat])),
    [categories]
  );

  const serviceIndexMap = useMemo(
    () => new Map(services.map((service, idx) => [service.slug, idx])),
    [services]
  );

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeCategory === "all"
              ? "bg-brand-900 text-white shadow-xs"
              : "bg-surface border border-border text-muted hover:text-foreground hover:border-sage-300"
          }`}
        >
          {t(`All Services (${services.length})`, `सभी सेवाएं (${services.length})`)}
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            suppressHydrationWarning
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeCategory === cat.id
                ? "bg-brand-900 text-white shadow-xs"
                : "bg-surface border border-border text-muted hover:text-foreground hover:border-sage-300"
            }`}
          >
            {lang === "hi" ? cat.hi.name : cat.name}
          </button>
        ))}
      </div>

      {/* Grid of Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredServices.map((service) => {
          const category = categoryMap.get(service.category);
          return (
            <ServiceCard
              key={service.slug}
              service={service}
              categoryName={category?.name}
              categoryDescription={category?.description}
              hiCategoryName={category?.hi.name}
              hiCategoryDescription={category?.hi.description}
              toneIndex={serviceIndexMap.get(service.slug) ?? 0}
            />
          );
        })}
      </div>
    </div>
  );
}
