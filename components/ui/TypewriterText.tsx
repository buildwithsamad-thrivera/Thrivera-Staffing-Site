"use client";
import { useEffect, useMemo, useState } from "react";

type Props = {
  phrases: string[];
  className?: string;
};

export function TypewriterText({ phrases, className = "" }: Props) {
  const longestPhrase = useMemo(
    () =>
      phrases.reduce((longest, current) =>
        current.length > longest.length ? current : longest
      , phrases[0] ?? ""),
    [phrases]
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mq.matches);
    updatePreference();
    mq.addEventListener("change", updatePreference);
    return () => mq.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length <= 1) return;

    const currentPhrase = phrases[phraseIndex] ?? "";
    let timeoutId: number;

    if (!isDeleting && displayed === currentPhrase) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayed === "") {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 280);
    } else {
      const nextLength = displayed.length + (isDeleting ? -1 : 1);
      const delay = isDeleting ? 34 : 64;
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, phraseIndex, phrases, reducedMotion]);

  const activeText = reducedMotion ? (phrases[0] ?? "") : displayed;

  return (
    <span className={`inline-grid align-bottom ${className}`}>
      {/* Invisible longest phrase reserves exact wrapped width & height for zero CLS */}
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none pr-2"
      >
        {longestPhrase}
      </span>
      <span className="col-start-1 row-start-1">
        <span>{activeText}</span>
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] animate-pulse rounded-xs bg-accent-400"
          />
        )}
      </span>
    </span>
  );
}
