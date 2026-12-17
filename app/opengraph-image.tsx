import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Thrivera Staffing Services — Enterprise Workforce & Compliance Partner";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const logoBase64 = await readFile(
  join(process.cwd(), "public", "logo", "v1.png"),
  "base64"
);
const logoSrc = `data:image/png;base64,${logoBase64}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background:
            "linear-gradient(135deg, #0c1f4a 0%, #101b36 55%, #151a1e 100%)",
          color: "#ffffff",
          position: "relative",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top cyan accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #1ea5df 0%, #0284c7 65%, #0c1f4a 100%)",
          }}
        />

        {/* Header row: Logo + Wordmark & Region Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 14,
                backgroundColor: "#ffffff",
                padding: 8,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt=""
                width={48}
                height={48}
                style={{ objectFit: "contain" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#ffffff",
                  lineHeight: 1.1,
                }}
              >
                THRIVERA
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  color: "#7dd3fc",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                Staffing Services
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderRadius: 100,
              border: "1px solid rgba(30, 165, 223, 0.45)",
              backgroundColor: "rgba(30, 165, 223, 0.14)",
              padding: "10px 20px",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#7dd3fc",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 100,
                backgroundColor: "#1ea5df",
              }}
            />
            <span>PAN-INDIA ENTERPRISE STAFFING</span>
          </div>
        </div>

        {/* Center Hero Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              width: 72,
              height: 4,
              borderRadius: 2,
              backgroundColor: "#1ea5df",
            }}
          />
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: "#ffffff",
            }}
          >
            Compliant Workforce Solutions Built for Scale
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              lineHeight: 1.45,
              color: "rgba(255, 255, 255, 0.78)",
              maxWidth: 820,
            }}
          >
            End-to-end staffing, permanent hiring, payroll management, and
            statutory compliance for Indian and MNC enterprises.
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: 24,
            fontSize: 18,
            fontWeight: 600,
            color: "rgba(255, 255, 255, 0.88)",
          }}
        >
          <span>
            85+ Enterprise Clients · Audit-Ready Compliance · PAN-India Delivery
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: "#1ea5df",
              letterSpacing: "0.02em",
            }}
          >
            thrivera.in
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
