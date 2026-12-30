import { readStoreLinks } from "@/lib/stores";
import type { Metadata } from "next";
import { Work_Sans, Noto_Serif_Ethiopic } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  variable: "--font-aden-serif",
  subsets: ["ethiopic", "latin"],
  weight: ["500", "600"],
  display: "swap",
});

const waitlistDescription =
  "Aden Eats is bringing Ethiopian and Eritrean food from local Habesha cooks to the DMV. Join the launch waitlist.";
const launchDescription =
  "Order Ethiopian and Eritrean food from local Habesha cooks in DC, Maryland, and Virginia. Get the Aden Eats app on iPhone and Android.";
const waitlistShare =
  "Habesha food from local cooks is coming to the DMV. Meet Aden Eats and join the launch waitlist.";
const launchShare =
  "Habesha food from local cooks, now in the DMV. Get the Aden Eats app on iPhone and Android.";

export function generateMetadata(): Metadata {
  const live = readStoreLinks() !== null;
  const shareDescription = live ? launchShare : waitlistShare;
  return {
    metadataBase: new URL("https://adeneats.com"),
    alternates: { canonical: "./" },
    applicationName: "Aden Eats",
    title: {
      default: "Aden Eats — Habesha food from local cooks",
      template: "%s · Aden Eats",
    },
    description: live ? launchDescription : waitlistDescription,
    openGraph: {
      type: "website",
      siteName: "Aden Eats",
      locale: "en_US",
      url: "https://adeneats.com",
      title: "Aden Eats — Habesha food from local cooks",
      description: shareDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: "Aden Eats — Habesha food from local cooks",
      description: shareDescription,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${notoSerifEthiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-teff text-injera font-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-teff"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
