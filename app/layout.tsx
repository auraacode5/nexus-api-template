import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus API — The developer gateway that scales with you",
  description: "One key. Every API. Full control. Nexus routes, monitors, and scales your API infrastructure.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
