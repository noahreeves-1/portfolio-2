import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { MotionPreference } from "./components/MotionPreference";
import { HERO, SOCIAL_IMAGE } from "./content";
import { PostHogProviderLazy } from "./PostHogProviderLazy";
import "./globals.css";

const inter = Inter({ axes: ["opsz"], variable: "--font-body", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noahk.im"),
  title: { default: "Noah Kim | Product engineer", template: "%s | Noah Kim" },
  description: HERO.statement,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Noah Kim | Product engineer",
    description: HERO.statement,
    siteName: "Noah Kim",
    images: [SOCIAL_IMAGE],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top" className={`${inter.variable} ${jetbrainsMono.variable} monument-scope`}>
        <PostHogProviderLazy>
          <MotionPreference>
            <Header />
            {children}
            <Footer />
          </MotionPreference>
        </PostHogProviderLazy>
      </body>
    </html>
  );
}
