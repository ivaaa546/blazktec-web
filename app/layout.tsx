import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "Solutecgy | Sistemas web y automatización en Guatemala";
const description =
  "Sitios web, sistemas a medida y automatizaciones para ordenar tus ventas, pedidos e información. Pide tu cotización gratis.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["sistemas web", "automatización", "desarrollo web", "digitalización", "software a medida", "Guatemala"],
  authors: [{ name: "Solutecgy" }],
  openGraph: { title, description, type: "website", locale: "es_GT" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
