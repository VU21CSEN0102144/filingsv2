import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const SOCIALS = [
  {
    name: "Facebook",
    href: "#",
    path: "M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33V22c4.78-.79 8.44-4.94 8.44-9.94z",
  },
  {
    name: "LinkedIn",
    href: "#",
    path: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-3.96 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48z",
  },
  {
    name: "Instagram",
    href: "#",
    path: "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43-.24.61-.52 1.05-.98 1.51-.46.46-.9.74-1.51.98-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.1 4.1 0 0 1-1.51-.98 4.1 4.1 0 0 1-.98-1.51c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.24-.61.52-1.05.98-1.51.46-.46.9-.74 1.51-.98.46-.16 1.26-.35 2.43-.4C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.5.01-4.73.07-.96.04-1.48.2-1.83.34-.46.18-.78.39-1.13.73-.34.35-.55.67-.73 1.13-.14.35-.3.87-.34 1.83-.06 1.23-.07 1.6-.07 4.74s.01 3.5.07 4.73c.04.96.2 1.48.34 1.83.18.46.39.78.73 1.13.35.34.67.55 1.13.73.35.14.87.3 1.83.34 1.23.06 1.6.07 4.73.07s3.5-.01 4.73-.07c.96-.04 1.48-.2 1.83-.34.46-.18.78-.39 1.13-.73.34-.35.55-.67.73-1.13.14-.35.3-.87.34-1.83.06-1.23.07-1.6.07-4.73s-.01-3.5-.07-4.73c-.04-.96-.2-1.48-.34-1.83a2.3 2.3 0 0 0-.73-1.13 2.3 2.3 0 0 0-1.13-.73c-.35-.14-.87-.3-1.83-.34-1.23-.06-1.6-.07-4.73-.07zm0 4.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zm6.28-1.99a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z",
  },
  {
    name: "YouTube",
    href: "#",
    path: "M21.8 8.001s-.2-1.4-.8-2.02c-.77-.8-1.63-.8-2.02-.85C16.1 4.9 12 4.9 12 4.9h-.01s-4.1 0-6.98.23c-.4.05-1.26.05-2.02.85-.6.62-.8 2.02-.8 2.02S2 9.63 2 11.26v1.48c0 1.63.2 3.26.2 3.26s.2 1.4.8 2.02c.77.8 1.77.78 2.22.86 1.6.15 6.8.22 6.8.22s4.1-.01 6.98-.23c.4-.05 1.26-.05 2.02-.85.6-.62.8-2.02.8-2.02s.2-1.63.2-3.26v-1.48c0-1.63-.2-3.26-.2-3.26zM9.98 14.98v-5.5l5.28 2.76-5.28 2.74z",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950 text-white/70">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="mb-4 flex items-center">
            <span className="relative flex h-16 w-64 sm:h-20 sm:w-72 shrink-0">
              <Image src="/images/newlogo.jpeg" alt="THE FILINGS logo" fill sizes="(min-width: 640px) 288px, 256px" className="object-contain object-left" />
            </span>
          </Link>
          <p className="mb-5 max-w-xs text-sm leading-relaxed">
            Smart compliance, simple filing - your trusted partner for tax and business compliance.
          </p>
          <div className="flex gap-3">
            {SOCIALS.filter((social) => social.name === "Instagram").map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-white">Quick Links</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-gold-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-white">Our Services</h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {SERVICES.slice(0, 7).map((service) => (
              <li key={service.slug}>
                <Link href="/services" className="transition-colors hover:text-gold-400">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-white">Contact Us</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
              <span>{SITE.address.line1}<br />{SITE.address.line2}<br />{SITE.address.line3}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
              <a href={SITE.phoneHref} className="hover:text-gold-400">{SITE.phone}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold-400">{SITE.email}</a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.75} />
              <span>Monday to Sunday: 9:00 AM - 9:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Newsletter section removed */}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} THE FILINGS. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-gold-400">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-gold-400">Terms & Conditions</Link>
            <Link href="/refund-policy" className="hover:text-gold-400">Refund Policy</Link>
            <Link href="/disclaimer" className="hover:text-gold-400">Disclaimer</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
