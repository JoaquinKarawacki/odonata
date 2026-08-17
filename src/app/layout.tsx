import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Odonata — Estética Facial y Corporal",
  description:
    "Tratamientos faciales, drenaje corporal y masajes terapéuticos en Pocitos y Punta Carretas, Montevideo. Piel saludable, resultados reales — reservá tu turno por WhatsApp.",
  openGraph: {
    title: "Odonata — Estética Facial y Corporal",
    description:
      "Tratamientos faciales, corporales y masajes con protocolos personalizados. Piel saludable, resultados reales.",
    siteName: "Odonata Estética Facial y Corporal",
    locale: "es_UY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-UY"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-100 text-ink-700">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "var(--color-cream-50)",
              border: "1px solid var(--color-blush-500)",
              color: "var(--color-ink-700)",
            },
          }}
        />
      </body>
    </html>
  );
}
