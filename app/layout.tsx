import type { Metadata, Viewport } from "next";
import { Zilla_Slab, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/actions/settings";

// Zilla Slab: a stocky, square-shouldered slab with the build of the breed.
// Atkinson Hyperlegible: made for legibility, so prices, ages and weights read
// cleanly at small sizes. next/font self-hosts both and preloads them.
const display = Zilla_Slab({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-display",
  display: "swap"
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap"
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();

  return {
    title: {
      default: settings.siteName,
      template: `%s | ${settings.siteName}`
    },
    description:
      "A family kennel breeding American Bullies for health, temperament and pedigree: dogs for sale, available studs and upcoming litters.",
    icons: settings.logoUrl ? { icon: settings.logoUrl } : undefined,
    openGraph: {
      siteName: settings.siteName,
      type: "website",
      images: settings.logoUrl ? [{ url: settings.logoUrl }] : undefined
    }
  };
}

export const viewport: Viewport = {
  themeColor: "#2F4030"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-bg font-body text-text antialiased">{children}</body>
    </html>
  );
}
