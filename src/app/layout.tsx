import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "@/styles/tokens.css";
import "@/styles/brand.css";
import "./globals.css";
import "@/styles/shell.css";
import "@/styles/home.css";
import "@/styles/pages.css";
import "@/styles/jobs.css";
import "@/styles/forms.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thefutureworks.org.uk"),
  title: { default: "thefutureworks recruitment", template: "%s — thefutureworks" },
  description: "Permanent and temporary recruitment across Coventry, Warwickshire and the West Midlands.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
