import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: "Colombia Justa | Derechos Humanos",
  description:
    "Organización dedicada a la defensa, promoción y protección de los derechos humanos en Colombia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="min-h-screen bg-white text-[#1A1A2E]">
        <Header />

        <main>
          {children}
        </main>

        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}