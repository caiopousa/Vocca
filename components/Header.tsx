"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Waveform } from "@phosphor-icons/react/dist/ssr";
import { pageIcons } from "@/lib/icons";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: pageIcons.home },
  { href: "/fontes", label: "Fontes", icon: pageIcons.fontes },
  { href: "/tecnicas", label: "Técnicas", icon: pageIcons.tecnicas },
  { href: "/vocabulario", label: "Vocabulário", icon: pageIcons.vocabulario },
  { href: "/ferramentas", label: "Ferramentas", icon: pageIcons.ferramentas },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="print:hidden border-b border-border-soft">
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

        <nav className="flex items-center gap-1 h-full">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            const LinkIcon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 h-full px-2 text-xs transition-colors ${
                  isActive
                    ? "text-text"
                    : "text-text-muted hover:text-text-dim"
                }`}
              >
                <LinkIcon size={14} weight={isActive ? "bold" : "regular"} />
                <span className="hidden sm:inline">{link.label}</span>
                {isActive && (
                  <span className="absolute left-2 right-2 bottom-0 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
