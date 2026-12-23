import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus OS",
  description: "A desktop environment that lives in your browser."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}