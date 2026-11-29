import "./globals.css";
import { Archivo_Black, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

// Display: heavy industrial headings · Body: Inter · Data/labels: JetBrains Mono
const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  title: "Puneet Dhaliwal · Mechanical Engineering",
  description:
    "Puneet Dhaliwal — Mechanical Engineering student at the University of Toronto. Projects, experience, and skills.",
  icons: { icon: asset("favicon.svg") },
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
