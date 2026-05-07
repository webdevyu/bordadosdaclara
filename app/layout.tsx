import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bordados da Clara | Feito à mão",
  description:
    "Links importantes do Bordados da Clara: catálogo, orçamento, encomendas e redes sociais.",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.variable} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
