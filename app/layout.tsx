import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import WhatsAppWidget from "./components/ui/WhatsAppWidget/WhatsAppWidget";
import ChatWidget from "./components/ui/ChatWidget/ChatWidget";
import MobileCTABar from "./components/ui/MobileCTABar/MobileCTABar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amali Estética Avançada | Harmonização Facial em São Paulo",
  description:
    "Referência em harmonização facial com +25 anos de experiência. 5 unidades em São Paulo. Botox, preenchimento labial, bioestimulador e muito mais com segurança e resultados naturais.",
  keywords:
    "harmonização facial, botox, preenchimento labial, bioestimulador, clínica estética, Guarulhos, Barra Funda, Santana, Artur Alvim, Praça da Árvore",
  openGraph: {
    title: "Amali Estética Avançada",
    description: "25 anos transformando vidas com estética de precisão.",
    url: "https://amaliestetica.com.br",
    siteName: "Amali Estética Avançada",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppWidget />
        <ChatWidget />
        <MobileCTABar />
      </body>
    </html>
  );
}
