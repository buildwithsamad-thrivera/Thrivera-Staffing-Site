"use client";

import dynamic from "next/dynamic";
import { MapSkeleton } from "./MapSkeleton";

const OfficeMap = dynamic(() => import("./OfficeMap"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

export function OfficeMapLoader() {
  return <OfficeMap />;
}
