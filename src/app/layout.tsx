import type { Metadata } from "next";
import { Press_Start_2P, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bardizba Z - Lead Backend Developer",
  description:
    "Software Engineer based in Jakarta, Indonesia. Lead Backend Developer specializing in Golang, PHP, Laravel, and JavaScript.",
  keywords: [
    "Bardizba",
    "Software Engineer",
    "Backend Developer",
    "Golang",
    "PHP",
    "Laravel",
    "Jakarta",
    "Indonesia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${pressStart2P.variable} ${ibmPlexMono.variable} font-mono antialiased`}
      >
        <div className="nes-grid-overlay" />
        {children}
      </body>
    </html>
  );
}
