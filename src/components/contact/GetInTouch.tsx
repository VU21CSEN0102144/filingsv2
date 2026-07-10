import { MapPin, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";

const ITEMS = [
  {
    icon: MapPin,
    title: "Office Address",
    lines: [SITE.address.line1, SITE.address.line2, SITE.address.line3],
  },
  { icon: Phone, title: "Mobile Number", lines: [SITE.phone] },
  { icon: MessageCircle, title: "WhatsApp Number", lines: [SITE.phone] },
  { icon: Mail, title: "Email Address", lines: [SITE.email] },
  { icon: Clock, title: "Working Hours", lines: [SITE.hours.weekday] },
];

export function GetInTouch() {
  return (
    <div>
      <h3 className="font-serif text-2xl font-semibold text-navy-900">Get In Touch</h3>
      <span className="mt-3 mb-6 block h-[3px] w-14 rounded-full bg-gold-500" />
      <ul className="flex flex-col gap-4">
        {ITEMS.map((item) => (
          <li
            key={item.title}
            className="flex items-start gap-4 rounded-xl border border-navy-900/10 bg-white p-4 shadow-[0_4px_20px_-8px_rgba(10,23,48,0.1)]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
              <item.icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-semibold text-navy-900">{item.title}</p>
              {item.lines.map((line) => (
                <p key={line} className="text-xs leading-relaxed text-navy-900/55">
                  {line}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
