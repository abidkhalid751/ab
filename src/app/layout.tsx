import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/animations";
import { ScrollProgress } from "@/components/motion";
import { site } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} - ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "ABHOSTER helps businesses grow through smart, data-backed digital marketing—SEO, PPC, social media, branding, and performance campaigns.",
  metadataBase: new URL(site.domain),
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
  openGraph: {
    title: `${site.name} - Digital Marketing Agency`,
    description:
      "Accelerate your growth with data-driven marketing strategies trusted by global brands.",
    url: site.domain,
    siteName: site.name,
    type: "website",
    images: [{ url: "/images/logo.png", alt: site.name }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
