import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Head } from "nextra/components";
import "../styles/landing.css";
import "nextra-theme-docs/style.css";

export const metadata: Metadata = {
  title: { default: "waypoint", template: "%s – waypoint" },
  robots: { index: true, follow: true },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head backgroundColor={{ light: "#ffffff", dark: "#111111" }}>
        <meta name="theme-color" content="#070714" />
      </Head>
      <body>{children}</body>
    </html>
  );
}
