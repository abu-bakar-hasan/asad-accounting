import Image from "next/image";

export function AsadLogo({ className = "h-auto w-56", variant = "full" }: { className?: string; variant?: "full" | "mark" | "light" }) {
  const mark = variant === "mark";
  return <Image src={mark ? "/images/asad-mark.svg" : `/images/asad-accountancy${variant === "light" ? "-light" : ""}.svg`} alt={mark ? "" : "ASAD Accounting & Tax Solution"} width={mark ? 451 : 1625} height={368} className={className} unoptimized />;
}
