"use client";
import { useState } from "react";

export type AccordionItem = {
  q: string;
  a: string;
};

export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="divide-y divide-border-default border-y border-border-default">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-navy-900"
            >
              <span className="flex items-start gap-4">
                <span className="tabular mt-1 text-xs font-bold text-accent-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-semibold leading-snug text-ink md:text-lg">
                  {item.q}
                </span>
              </span>
              <span
                className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                  isOpen
                    ? "rotate-45 border-navy-900 bg-navy-900 text-white"
                    : "border-border-default bg-surface-subtle text-ink-muted"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-ink-muted md:text-[15px]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
