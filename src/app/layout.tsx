import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yaseen Ron | Freelance Full-Stack Developer",
  description: "Explore Yaseen Ron’s work across online stores, hiring platforms and mobile apps. Based in India and available for freelance projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
