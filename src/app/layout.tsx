import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { TechBackground } from "@/components/ui/tech-background";
import { IntroProvider, IntroReveal } from "@/components/intro/intro-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { profile } from "@/content/profile";
import { site } from "@/lib/site";
import "./globals.css";

// Primary font (headings + body). Chakra Petch isn't a variable font, so load the weights we use.
const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
// Monospace accents (nav, labels, greeting, pills).
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${profile.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: profile.shortName,
    lastName: profile.name.replace(profile.shortName, "").trim(),
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${chakraPetch.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <IntroProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
          >
            Skip to content
          </a>
          <TechBackground />
          <SmoothScroll />
          <CursorGlow />
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <IntroReveal delay={0.6}>
            <SiteFooter />
          </IntroReveal>
          </IntroProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
