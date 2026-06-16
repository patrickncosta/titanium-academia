"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, sectionIds } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-white/10 bg-background/72 shadow-2xl shadow-black/30 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="font-display text-2xl font-bold uppercase tracking-[0.14em] text-white">
          Titanium<span className="text-titanium">.</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium text-white/66 transition hover:text-white",
                  isActive && "text-white"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-titanium transition-transform",
                    isActive && "scale-x-100"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="default">
            <a href="#contato">Treine Conosco</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="mx-5 mb-4 rounded-3xl border border-white/10 bg-background/92 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/80"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
