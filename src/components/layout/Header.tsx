"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-950">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <span className="relative flex h-14 w-56 sm:h-16 sm:w-64 shrink-0">
            <Image src="/images/newlogo.jpeg" alt="THE FILINGS logo" fill sizes="(min-width: 640px) 256px, 224px" className="object-contain object-left" />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.filter((link) => link.label !== "Upload Documents").map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium text-white/85 transition-colors hover:text-gold-400",
                  active && "text-gold-400"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-gold-400" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={SITE.phoneHref} variant="outline-light" size="md">
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            Call Now
          </Button>
          <Button href="/upload-documents" variant="gold" size="md">
            Upload Documents
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-950 px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.filter((link) => link.label !== "Upload Documents").map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "border-b border-white/5 py-3 text-sm font-medium text-white/85",
                    active && "text-gold-400"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <Button href={SITE.phoneHref} variant="outline-light" size="md" className="w-full">
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              Call Now
            </Button>
            <Button href="/upload-documents" variant="gold" size="md" className="w-full">
              Upload Documents
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
