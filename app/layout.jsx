import "./globals.css";
import { Archivo_Black, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

// Display: heavy industrial headings · Body: Inter · Data/labels: JetBrains Mono
const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const SITE_URL = "https://puneetd05.github.io/PuneetDhaliwal/";
const DESCRIPTION =
  "Puneet Dhaliwal — third-year Mechanical Engineering student at the University of Toronto and Mechanical Design Intern at Intero Integrity. Projects and experience.";

export const metadata = {
  title: "Puneet Dhaliwal · Mechanical Engineering",
  description: DESCRIPTION,
  icons: { icon: asset("favicon.svg") },
  // Link previews (LinkedIn, iMessage, Slack…) use this image: public/og-image.jpg, 1200×627.
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Puneet Dhaliwal",
    title: "Puneet Dhaliwal · Mechanical Engineering",
    description: DESCRIPTION,
    images: [{ url: SITE_URL + "og-image.jpg", width: 1200, height: 627, alt: "Puneet Dhaliwal — Mechanical Engineering portfolio" }],
  },
  twitter: { card: "summary_large_image", images: [SITE_URL + "og-image.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <Navbar />
        {children}
        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed &amp; built in Toronto</span>
        </footer>
      </body>
    </html>
  );
}
