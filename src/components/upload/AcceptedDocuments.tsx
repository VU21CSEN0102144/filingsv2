import { CheckCircle2 } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { ACCEPTED_DOCUMENTS } from "@/lib/constants";

export function AcceptedDocuments() {
  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(10,23,48,0.1)] sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-navy-900">Accepted Documents</h3>
      <ul className="mt-6 flex flex-col gap-4">
        {ACCEPTED_DOCUMENTS.map((doc) => (
          <li key={doc.title} className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-500/10 text-gold-600">
              <Icon name={doc.icon} className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-navy-900">{doc.title}</p>
              <p className="text-xs text-navy-900/50">{doc.description}</p>
            </div>
            <CheckCircle2 className="h-5 w-5 shrink-0 text-green-500" strokeWidth={1.75} />
          </li>
        ))}
      </ul>
    </div>
  );
}
