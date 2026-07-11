import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: "Colombia Justa | Defensa de Derechos Humanos",
  description:
    "ONG dedicada a la defensa, promoción y protección de los derechos humanos en Colombia. Asesoría jurídica, derechos de petición, tutelas y apoyo a víctimas.",
  keywords:
    "derechos humanos, Colombia, ONG, tutelas, derechos de petición, defensor, víctimas, asesoría jurídica",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full scroll-smooth">
      <body className="min-h-screen flex flex-col bg-white text-[#1A1A2E]">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}