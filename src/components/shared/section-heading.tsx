import React from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  align = "left",
  as = "h2",
  className,
}: {
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const Heading = as;

  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl",
        className
      )}
    >
      <Heading
        className={cn(
          "font-bold tracking-tight text-foreground",
          as === "h1"
            ? "text-3xl sm:text-5xl leading-[1.12]"
            : "text-3xl sm:text-4xl"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-muted text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
