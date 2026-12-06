import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Todo App",
  description: "A full-stack task manager built with Next.js.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}