import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "yaseen.works | Websites, Apps & AI Agents",
  description: "Yaseen Ron is a freelance full-stack developer based in India. Explore his websites, web and mobile apps, and examples of custom AI agents for everyday work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
