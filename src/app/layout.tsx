import type { Metadata } from "next";
// 1. Importamos la nueva fuente elegante
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// 2. Configuramos Playfair Display para títulos
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-playfair',
});

// 3. Mantenemos Montserrat solo para los textos largos (párrafos)
const montserrat = Montserrat({ 
  subsets: ["latin"],
  display: 'swap', 
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: "Pastelería de Autor",
  description: "Elaboración artesanal con los mejores ingredientes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      {/* Aplicamos las dos fuentes y mantenemos el fondo crema del logo */}
      <body className={`${playfair.variable} ${montserrat.variable} font-sans antialiased bg-[#FDFBF7]`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}