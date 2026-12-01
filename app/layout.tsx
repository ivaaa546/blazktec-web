import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solutecgy | Sistemas web y automatización en Guatemala",
  description: "Sistemas web, automatizaciones y sitios a medida para optimizar el trabajo de tu empresa. Solicita una cotización gratuita.",
  keywords: ["sistemas web", "automatización", "desarrollo web", "digitalización", "software a medida", "Guatemala"],
  authors: [{ name: "Solutecgy" }],
  openGraph: {
    title: "Solutecgy | Sistemas web y automatización en Guatemala",
    description: "Sistemas web, automatizaciones y sitios a medida para optimizar el trabajo de tu empresa. Solicita una cotización gratuita.",
    type: "website",
    locale: "es_GT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutecgy | Sistemas web y automatización en Guatemala",
    description: "Sistemas web, automatizaciones y sitios a medida para optimizar el trabajo de tu empresa. Solicita una cotización gratuita.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
