import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aryaman Patel | Software Engineer",
  description:
    "CS student at Purdue University. AI researcher, full-stack developer, and YouTube educator with 1M+ views.",
  keywords: [
    "Aryaman Patel",
    "Software Engineer",
    "Purdue University",
    "Full Stack Developer",
    "AI Researcher",
  ],
  openGraph: {
    title: "Aryaman Patel | Software Engineer",
    description:
      "CS student at Purdue University. AI researcher, full-stack developer, and YouTube educator.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
