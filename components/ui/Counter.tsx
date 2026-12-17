"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

export function Counter({
  to,
  prefix = "",
  suffix = "",
  duration = 1400,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: duration / 1000,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setN(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

export function AnimatedStatValue({
  value,
  duration = 1400,
}: {
  value: string;
  duration?: number;
}) {
  const match = value.trim().match(/^([^\d]*)(\d+)([^\d]*)$/);
  if (!match) {
    return <span>{value}</span>;
  }

  const [, prefix, numStr, suffix] = match;
  const target = Number.parseInt(numStr, 10);

  return (
    <Counter
      to={target}
      prefix={prefix}
      suffix={suffix}
      duration={duration}
    />
  );
}
