import { Inter, Poppins, Space_Grotesk } from "next/font/google";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-accent",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://trill-live-upto-a-cuppa.vercel.app"),
  title: {
    default: "Trill - Live Upto A Cuppa | Music Cafe Concept in Baguiati",
    template: "%s | Trill - Live Upto A Cuppa",
  },
  description:
    "A cinematic concept website for Trill - Live Upto A Cuppa, a music-driven cafe hangout in Baguiati near New Town, Kolkata.",
  keywords: [
    "Best Cafe in Baguiati",
    "Cafe in New Town Kolkata",
    "Music Cafe Kolkata",
    "Live Music Cafe Kolkata",
    "Aesthetic Cafe Kolkata",
    "Best Hangout Cafe Kolkata",
    "Coffee Shop Baguiati",
  ],
  openGraph: {
    title: "Trill - Live Upto A Cuppa | Music Cafe Concept in Baguiati",
    description:
      "Immersive concept website for a youth-led coffee, music, and hangout destination in Baguiati / New Town.",
    url: "https://trill-live-upto-a-cuppa.vercel.app",
    siteName: "Trill - Live Upto A Cuppa",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-trill.svg",
        width: 1200,
        height: 630,
        alt: "Trill - Live Upto A Cuppa concept website preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trill - Live Upto A Cuppa | Music Cafe Concept in Baguiati",
    description:
      "A premium, music-inspired cafe concept site blending late-night ambience with social hangout energy.",
    images: ["/og-trill.svg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/trill-clef-mark.png", type: "image/png", sizes: "1024x1024" },
    ],
    shortcut: ["/trill-clef-mark.png"],
    apple: [{ url: "/trill-clef-mark.png", sizes: "1024x1024", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${poppins.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
