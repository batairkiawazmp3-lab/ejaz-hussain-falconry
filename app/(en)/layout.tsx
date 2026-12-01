import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { site } from "@/config/site";
import { RootDocument } from "@/components/layout/RootDocument";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("en");
export const viewport: Viewport = { themeColor: site.seo.themeColor, colorScheme: "dark" };

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
