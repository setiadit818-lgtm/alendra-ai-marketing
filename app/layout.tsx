import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALENDRA AI MARKETING",
  description: "Pusat kendali pemasaran berbasis AI untuk ALENDRA TRANS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}