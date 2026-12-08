import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fontes self-hosted (Fontsource, licença OFL) para que o build não dependa do Google Fonts.
const dmSans = localFont({
  variable: "--font-dm-sans",
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
});

const newsreader = localFont({
  variable: "--font-newsreader",
  src: "./fonts/newsreader-latin-wght-normal.woff2",
  weight: "200 800",
  adjustFontFallback: "Times New Roman",
  style: "normal",
  display: "swap",
});

const ibmPlexMono = localFont({
  variable: "--font-ibm-plex-mono",
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "L&G Directa | Consultoria Empresarial e Governança",
  description:
    "Há 25 anos apoiando organizações em governança corporativa, governança de TI, planejamento estratégico e inteligência de negócios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased bg-background-cream text-brand-dark">
        {children}
      </body>
    </html>
  );
}
