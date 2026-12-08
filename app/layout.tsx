import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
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
      <body className="font-sans antialiased bg-[#faf8f4] text-[#172026]">
        {children}
      </body>
    </html>
  );
}
