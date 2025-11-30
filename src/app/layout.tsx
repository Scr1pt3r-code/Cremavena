import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reina Cremavena - Energía Cremosa Natural",
  description: "Descubre Reina Cremavena, la bebida de avena colombiana que te brinda energía natural, cremosidad irresistible y nutrición balanceada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${poppins.variable} ${nunito.variable} antialiased`}
        style={{ fontFamily: 'var(--font-poppins), var(--font-nunito), sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
