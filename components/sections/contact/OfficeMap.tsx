"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Icon } from "@/components/icons";
import { HQ_ADDRESS } from "@/lib/config/site";

type MapTheme = "dark" | "light";

// DLF Corporate Greens, Tower-1, Sector 74A, Gurugram, Haryana 122004
const HQ_COORDS: [number, number] = [76.9945, 28.4077];
const DEFAULT_ZOOM = 15.2;
const DEFAULT_PITCH = 40;
const DEFAULT_BEARING = -12;

const MAP_STYLES: Record<MapTheme, string> = {
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
};

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function createThriveraMarkerElement(): HTMLDivElement {
  const wrapper = document.createElement("div");
  wrapper.className = "flex flex-col items-center select-none";
  wrapper.style.pointerEvents = "none";

  const label = document.createElement("div");
  label.textContent = "Thrivera HQ · Tower 1";
  label.className =
    "mb-2 whitespace-nowrap rounded-full border border-white/20 bg-[#151a1e]/90 px-3 py-1 text-[11px] font-bold tracking-tight text-white shadow-lg backdrop-blur-md";

  const pinWrap = document.createElement("div");
  pinWrap.className = "relative flex h-12 w-12 items-center justify-center";

  const pulse = document.createElement("span");
  pulse.className =
    "absolute inset-0 rounded-full bg-[#1ea5df]/40 motion-safe:animate-ping";

  const outerBadge = document.createElement("div");
  outerBadge.className =
    "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#0c1f4a] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]";

  const innerCircle = document.createElement("div");
  innerCircle.className =
    "flex h-full w-full items-center justify-center rounded-full bg-white p-1";

  const logoImg = document.createElement("img");
  logoImg.src = "/logo/v1.png";
  logoImg.alt = "Thrivera Staffing Services HQ";
  logoImg.className = "h-full w-full object-contain";

  innerCircle.appendChild(logoImg);
  outerBadge.appendChild(innerCircle);
  pinWrap.appendChild(pulse);
  pinWrap.appendChild(outerBadge);

  wrapper.appendChild(label);
  wrapper.appendChild(pinWrap);

  return wrapper;
}

export default function OfficeMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  const [theme, setTheme] = useState<MapTheme>("dark");
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(
    () => typeof window !== "undefined" && !hasWebGLSupport()
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglUnavailable) return;

    let map: maplibregl.Map;
    try {
      maplibregl.setWorkerUrl(`${window.location.origin}/maplibre-gl-worker.js`);

      map = new maplibregl.Map({
        container,
        style: MAP_STYLES.dark,
        center: HQ_COORDS,
        zoom: DEFAULT_ZOOM,
        pitch: DEFAULT_PITCH,
        bearing: DEFAULT_BEARING,
        attributionControl: false,
        scrollZoom: false,
        dragRotate: true,
      });

      const markerEl = createThriveraMarkerElement();
      const marker = new maplibregl.Marker({
        element: markerEl,
        anchor: "bottom",
      })
        .setLngLat(HQ_COORDS)
        .addTo(map);

      map.on("webglcontextlost", () => {
        setWebglUnavailable(true);
      });

      mapRef.current = map;
      markerRef.current = marker;

      return () => {
        marker.remove();
        map.remove();
        mapRef.current = null;
        markerRef.current = null;
      };
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }
  }, [webglUnavailable]);

  const handleThemeSwitch = (nextTheme: MapTheme) => {
    if (nextTheme === theme) return;
    setTheme(nextTheme);
    const map = mapRef.current;
    if (map) {
      map.setStyle(MAP_STYLES[nextTheme]);
    }
  };

  const handleZoomIn = () => {
    mapRef.current?.zoomIn({ duration: 280 });
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut({ duration: 280 });
  };

  const handleRecenter = () => {
    mapRef.current?.flyTo({
      center: HQ_COORDS,
      zoom: DEFAULT_ZOOM,
      pitch: DEFAULT_PITCH,
      bearing: DEFAULT_BEARING,
      duration: 900,
    });
  };

  if (webglUnavailable) {
    return (
      <div className="relative flex h-full min-h-[420px] w-full flex-col justify-between overflow-hidden bg-[#151a1e] p-6 text-white md:p-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(30,165,223,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,165,223,0.18) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0c1f4a]/70 via-transparent to-[#151a1e]"
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#1ea5df]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/90">
              DLF Corporate Greens · Sector 74A
            </span>
          </div>
          <span className="tabular rounded-full border border-white/15 bg-[#0c1f4a]/80 px-3 py-1 text-[11px] font-semibold text-[#7dd3fc]">
            28.4077° N, 76.9945° E
          </span>
        </div>

        <div className="relative z-10 my-auto py-8">
          <p className="kicker text-[11px] text-[#7dd3fc]">
            Corporate Headquarters
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
            {HQ_ADDRESS.building}, Tower-1
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
            {HQ_ADDRESS.suite}, {HQ_ADDRESS.cityLine}. Situated near the
            Southern Peripheral Road &amp; NH-48 corridor.
          </p>
          <a
            href={HQ_ADDRESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-[2px] bg-[#0284c7] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1ea5df]"
          >
            View on Google Maps
            <Icon.ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <p className="relative z-10 text-[11px] text-white/50">
          Gurugram HQ · PAN-India Delivery
        </p>
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <div
      className={`relative h-full min-h-[420px] w-full overflow-hidden ${
        isDark ? "bg-[#151a1e]" : "bg-[#f1f5f8]"
      }`}
    >
      {/* MapLibre WebGL Canvas Container */}
      <div
        ref={containerRef}
        aria-label="Interactive map centered on Thrivera Staffing Services HQ at DLF Corporate Greens, Sector 74A, Gurugram"
        className="absolute inset-0 h-full w-full"
      />

      {/* Top HUD Row: Location Chip & Theme Toggle */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div
          className={`pointer-events-auto min-w-0 flex-1 rounded-[14px] border px-3 py-2 backdrop-blur-md transition-colors sm:max-w-xs sm:flex-initial sm:px-3.5 sm:py-2.5 ${
            isDark
              ? "border-white/15 bg-[#151a1e]/80 text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
              : "border-[#d2d8dc] bg-white/90 text-[#151a1e] shadow-sm"
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#1ea5df]" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold leading-snug sm:text-xs">
                DLF Corporate Greens · Sector 74A
              </p>
              <p
                className={`mt-0.5 text-[10px] leading-snug sm:text-[11px] ${
                  isDark ? "text-white/70" : "text-[#4e5257]"
                }`}
              >
                Southern Peripheral Rd · NH-48, Gurugram
              </p>
            </div>
          </div>
        </div>

        {/* Dark | Light Segmented Toggle */}
        <div
          role="group"
          aria-label="Map style theme"
          className={`pointer-events-auto inline-flex shrink-0 items-center rounded-full border p-1 backdrop-blur-md transition-colors ${
            isDark
              ? "border-white/15 bg-[#151a1e]/80 text-white"
              : "border-[#d2d8dc] bg-white/90 text-[#151a1e]"
          }`}
        >
          <button
            type="button"
            onClick={() => handleThemeSwitch("dark")}
            aria-pressed={theme === "dark"}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 ${
              theme === "dark"
                ? "bg-[#0284c7] text-white"
                : "text-[#4e5257] hover:text-[#151a1e]"
            }`}
          >
            Dark
          </button>
          <button
            type="button"
            onClick={() => handleThemeSwitch("light")}
            aria-pressed={theme === "light"}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 ${
              theme === "light"
                ? "bg-[#0c1f4a] text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            Light
          </button>
        </div>
      </div>

      {/* Bottom HUD Row: Attribution, Zoom Controls & Directions */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex flex-col gap-2 sm:inset-x-4 sm:bottom-4 sm:flex-row sm:items-end sm:justify-between">
        {/* Mobile Directions Pill (sits on its own row above attribution & controls) */}
        <a
          href={HQ_ADDRESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-1.5 self-start rounded-full bg-[#0284c7] px-3.5 py-2 text-[11px] font-bold text-white shadow-lg transition-colors hover:bg-[#1ea5df] sm:hidden"
        >
          Open in Google Maps
          <Icon.ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <div className="flex items-end justify-between gap-2 sm:contents">
          <div
            className={`rounded-full px-2.5 py-1 text-[10px] backdrop-blur-xs ${
              isDark
                ? "bg-[#151a1e]/65 text-white/60"
                : "bg-white/80 text-[#666b71]"
            }`}
          >
            © OSM · CARTO
          </div>

          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <div
              className={`inline-flex items-center overflow-hidden rounded-[12px] border backdrop-blur-md ${
                isDark
                  ? "divide-x divide-white/15 border-white/15 bg-[#151a1e]/85 text-white shadow-lg"
                  : "divide-x divide-[#d2d8dc] border-[#d2d8dc] bg-white/90 text-[#151a1e] shadow-sm"
              }`}
            >
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in map"
                title="Zoom in"
                className={`grid h-8 w-8 place-items-center text-base font-semibold transition-colors sm:h-9 sm:w-9 ${
                  isDark ? "hover:bg-white/10" : "hover:bg-[#f1f5f8]"
                }`}
              >
                +
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom out map"
                title="Zoom out"
                className={`grid h-8 w-8 place-items-center text-base font-semibold transition-colors sm:h-9 sm:w-9 ${
                  isDark ? "hover:bg-white/10" : "hover:bg-[#f1f5f8]"
                }`}
              >
                −
              </button>
              <button
                type="button"
                onClick={handleRecenter}
                aria-label="Recenter map to Thrivera HQ"
                title="Recenter to HQ"
                className={`inline-flex h-8 items-center gap-1.5 px-2.5 text-[11px] font-semibold transition-colors sm:h-9 sm:px-3 ${
                  isDark ? "hover:bg-white/10" : "hover:bg-[#f1f5f8]"
                }`}
              >
                <Icon.Target className="h-3.5 w-3.5 text-[#1ea5df]" />
                <span>Recenter</span>
              </button>
            </div>

            <a
              href={HQ_ADDRESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#0284c7] px-3.5 py-2 text-[11px] font-bold text-white shadow-lg transition-colors hover:bg-[#1ea5df] sm:inline-flex"
            >
              Open in Google Maps
              <Icon.ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
