"use client";

import { useState, useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon, Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { business } from "@/config/business";
import { navigationConfig } from "@/config/navigation";
import { useLanguage } from "@/lib/i18n";
import { AsadLogo } from "./logo";
import { Container } from "./container";
import styles from "./header.module.css";

declare global {
  interface Window {
    liquidGlass?: (element: HTMLElement, options?: Record<string, number>) => {
      supported: boolean;
      refresh: () => void;
      destroy: () => void;
    };
  }
}

function LanguageSwitch() {
  const { lang, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-sage-200 bg-sage-50 p-0.5 text-xs font-semibold"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={lang === "en"}
        suppressHydrationWarning
        className={`rounded-full px-2.5 py-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-800 ${
          lang === "en"
            ? "bg-brand-900 text-white shadow-xs"
            : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={lang === "hi"}
        suppressHydrationWarning
        className={`rounded-full px-2.5 py-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-800 ${
          lang === "hi"
            ? "bg-brand-900 text-white shadow-xs"
            : "text-muted hover:text-foreground"
        }`}
      >
        हिं
      </button>
    </div>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [glassReady, setGlassReady] = useState(false);
  const glassSurface = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!glassReady || !glassSurface.current || !window.liquidGlass) return;
    const glass = window.liquidGlass(glassSurface.current, {
      scale: -60, chroma: 3, border: .12, mapBlur: 8,
      blur: 3, saturate: 1.25, radius: 32, fallbackBlur: 12,
    });
    return () => glass.destroy();
  }, [glassReady]);



  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMobileMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggle.current?.focus();
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(header.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter(element => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      ref={header}


      role={mobileMenuOpen ? "dialog" : undefined}
      aria-modal={mobileMenuOpen ? true : undefined}
      aria-label={mobileMenuOpen ? "Site navigation" : undefined}
      className={`pointer-events-none sticky top-0 z-50 flex h-[72px] items-center sm:h-20 lg:block lg:h-auto lg:py-4 ${mobileMenuOpen ? "bg-background" : ""}`}
    >
      <Script src="/vendor/liquid-glass.js" strategy="afterInteractive" onReady={() => setGlassReady(true)} />
      <Container className="relative w-full"><div ref={glassSurface} className={`${styles.glass} pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full py-1.5 pl-4 pr-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:pl-6`}>
        <Link href="/" onClick={() => setMobileMenuOpen(false)} className="pointer-events-auto flex w-fit items-center gap-2 sm:gap-3 shrink-0 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800">
          <AsadLogo className="hidden h-auto w-[170px] lg:block" />
          <AsadLogo variant="mark" className="h-9 w-auto lg:hidden" />
          <div className="lg:hidden">
            <span className={styles.wordmark}>ASAD</span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 text-sm font-medium lg:flex">
          {navigationConfig.mainNav.map(link => (
            <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`${styles.navButton} rounded-full px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800`}>
              {lang === "hi" ? link.hiTitle : link.title}
            </Link>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2 justify-self-end shrink-0">
          <LanguageSwitch />
          <a href={`tel:${business.phone}`} className="hidden lg:inline-flex bg-brand-800 hover:bg-brand-900 text-white font-medium h-10 px-5 rounded-full items-center justify-center gap-2 text-sm shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800" aria-label={t(`Call ASAD Accounting at ${business.displayPhone}`, `असद अकाउंटिंग को कॉल करें ${business.displayPhone}`)}>
            <HugeiconsIcon icon={Call02Icon} size={16} />
            <span>{business.displayPhone}</span>
          </a>
          <button ref={toggle} type="button" onClick={() => setMobileMenuOpen(open => !open)} className="lg:hidden w-11 h-11 flex items-center justify-center text-foreground cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
            <HugeiconsIcon icon={mobileMenuOpen ? Cancel01Icon : Menu01Icon} size={26} />
          </button>
        </div>
      </div></Container>

      {mobileMenuOpen && (
        <nav ref={menu} id="mobile-navigation" aria-label="Mobile and tablet navigation" className={`${styles.panel} pointer-events-auto fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] sm:top-20 sm:h-[calc(100dvh-80px)] lg:hidden overflow-y-auto overscroll-contain bg-background pb-[max(2rem,env(safe-area-inset-bottom))]`}>
          <Container className="flex min-h-full flex-col justify-center py-10 sm:py-14">
            <ul className="flex flex-col gap-5 sm:gap-7">
              {navigationConfig.mainNav.map((link, index) => (
                <li key={link.href} className={styles.item} style={{ "--link-index": index } as CSSProperties}>
                  <Link href={link.href} onClick={() => setMobileMenuOpen(false)} aria-current={isActive(link.href) ? "page" : undefined} className={`inline-block py-2 text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.15] font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800 ${isActive(link.href) ? "text-brand-700" : "text-foreground hover:text-brand-700"}`}>
                    {lang === "hi" ? link.hiTitle : link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
