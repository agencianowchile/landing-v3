import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agencia Now Chile | Business and Ads Accelerator",
  description: "Business and Ads Accelerator: anuncios, creativos y optimización para atraer prospectos calificados y nuevas oportunidades comerciales.",
  keywords: ["leads calificados", "marketing de performance", "Agencia Now Chile", "Meta Ads", "VSL Funnel"],
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CL"><body>{children}</body></html>;
}
