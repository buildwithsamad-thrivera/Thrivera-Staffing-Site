"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icons";
import { getWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/config/site";
import { getService } from "@/lib/services";

function buildContextMessage(pathname: string): string {
  if (pathname.startsWith("/services/")) {
    const slug = pathname.replace("/services/", "").split("/")[0];
    const svc = getService(slug);
    if (svc) {
      return `Hi Thrivera team, I would like to discuss ${svc.title}.`;
    }
  }
  if (pathname.startsWith("/services")) {
    return "Hi Thrivera team, I would like to explore your staffing and HR solutions.";
  }
  if (pathname.startsWith("/careers")) {
    return "Hi Thrivera team, I have a question regarding career opportunities at Thrivera.";
  }
  if (pathname.startsWith("/contact")) {
    return "Hi Thrivera team, I would like to connect regarding a staffing inquiry.";
  }
  return "Hi Thrivera team, I would like to enquire about your enterprise staffing and workforce solutions.";
}

export function WhatsAppFloat() {
  const pathname = usePathname() || "/";
  const [hovered, setHovered] = useState(false);

  const href = useMemo(
    () => getWhatsAppUrl(buildContextMessage(pathname)),
    [pathname]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none hidden rounded-[10px] border border-border-default bg-white px-3.5 py-2 text-right card-shadow-md sm:block"
          >
            <p className="text-xs font-bold text-ink">Chat on WhatsApp</p>
            <p className="tabular text-[11px] text-ink-muted">
              {WHATSAPP_DISPLAY}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
        className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-navy-900 px-4 text-white card-shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b6e4f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
      >
        <span className="relative grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white transition-transform duration-200 group-hover:scale-105">
          <Icon.MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden text-xs font-bold tracking-wide sm:inline">
          WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
