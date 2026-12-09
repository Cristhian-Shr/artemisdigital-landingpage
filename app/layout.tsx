import type { Metadata } from "next";
import { Montserrat, Instrument_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Artemis Digital | Tráfego pago, sites e agentes de IA",
  description:
    "Campanhas que levam clientes para o WhatsApp, sites que convertem e uma IA que responde, qualifica e agenda. Estratégia, tecnologia e inteligência para sua empresa crescer.",
  openGraph: {
    title: "Artemis Digital",
    description:
      "Seu anúncio traz conversa. A Artemis transforma em cliente: tráfego pago, sites e agentes de IA no WhatsApp.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
