import { HugeiconsIcon } from "@hugeicons/react";
import { Facebook02Icon, InstagramIcon } from "@hugeicons/core-free-icons";
import { business } from "@/config/business";

const socialItems = [
  { label: "Instagram", href: business.instagramUrl, icon: InstagramIcon },
  { label: "Facebook", href: business.facebookUrl, icon: Facebook02Icon },
] as const;

const linkVariants = {
  pill: "inline-flex items-center gap-1.5 rounded-full border border-sage-300 bg-surface px-3 py-1.5 text-xs font-medium text-brand-900 transition-colors hover:border-brand-700 hover:bg-brand-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800",
  inline: "inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-brand-700",
} as const;

/** Renders the firm's verified social profile links using pill or inline styling. */
export function SocialLinks({ variant = "inline" }: { variant?: keyof typeof linkVariants }) {
  return (
    <>
      {socialItems.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkVariants[variant]}
        >
          <HugeiconsIcon icon={icon} size={14} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </>
  );
}
