import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Inter, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

const notoSansSinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "WedLanka – Digital Wedding Invitations | Sri Lanka",
    template: "%s — WedLanka",
  },
  description:
    "WedLanka – Sri Lanka's premium digital wedding invitation platform. Create stunning Sinhala & English wedding invitations. Share via WhatsApp & Facebook.",
  keywords: [
    "wedding invitation",
    "Sri Lanka",
    "digital invitation",
    "Sinhala wedding",
    "online invitation",
    "WedLanka",
  ],
  authors: [{ name: "WedLanka" }],
  openGraph: {
    title: "WedLanka – Digital Wedding Invitations for Sri Lankan Couples",
    description:
      "Create beautiful digital wedding invitations in Sinhala & English. Share via WhatsApp & Facebook.",
    type: "website",
    url: "https://wedlanka.lk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${greatVibes.variable} ${notoSansSinhala.variable}`}
    >
      <body style={{ fontFamily: "var(--font-body), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
