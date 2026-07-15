"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Waveform } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/fontes", label: "Fontes" },
  { href: "/tecnicas", label: "Técnicas" },
  { href: "/vocabulario", label: "Vocabulário" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border-soft">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-bg-3 border border-bg-5 text-accent">
            <Waveform size={16} weight="bold" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold text-text">Vocca</span>
            <span className="text-2xs text-text-muted">rotina de inglês</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 py-1 rounded-sm text-xs transition-colors ${
                  isActive
                    ? "text-text bg-bg-4"
                    : "text-text-muted hover:text-text-dim hover:bg-bg-4"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
