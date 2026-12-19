import type { Metadata, Viewport } from "next";
import runwayMarkup from "./runwayMarkup";

export const metadata: Metadata = {
  title: "Try the Look — Runway",
  description:
    "Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.",
  openGraph: {
    title: "Try the Look — Runway",
    description:
      "Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function Page() {
  return (
    <>
      {/* Body markup is emitted verbatim so the variant JSON blocks and every data-* hook survive. */}
      <div dangerouslySetInnerHTML={{ __html: runwayMarkup }} />
      <script defer src="/runway.js" />
    </>
  );
}
